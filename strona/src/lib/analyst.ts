// The AI analyst: once a week (Monday) and once a month (the 1st) Claude reads each client's numbers and writes the
// note on top of their panel and report. Scheduled runs go through the Message Batches API (half price, done within
// the hour; /api/cron/analiza sends, /api/cron/analiza-odbior collects). "Write now" in the panel calls the
// Messages API directly. Every answer must pass the number check (lib/analyst-core.ts); one that fails gets one
// corrected retry, and if that fails too the panel keeps the facts-only template. Without ANTHROPIC_API_KEY nothing
// runs and the panel shows the template.
import Anthropic from '@anthropic-ai/sdk';
import { getSecret } from 'astro:env/server';
import { loadAll } from './panel-store';
import { loadInputs, fullPlan, uptimeFor } from './dashboard-data';
import { buildModel, buildRangeModel, monthRange, type Model } from './dashboard';
import { saveInsight } from './insight-store';
import { ddb, table, metricsReady, claimLock, releaseLock } from './metrics-store';
import { ukDay } from './metrics';
import {
  ANSWER_SCHEMA, allowedNumbers, badNumbers, factSheet, shapeProblems, systemPrompt, toInsight, userPrompt,
  type Answer, type ClientInfo, type Kind,
} from './analyst-core';
import { CLIENT_ACTIVE } from './client-config';
import { OWN_CLIENT } from '../data/panel';
import { BUSINESS } from '../data/business';

export const ANALYST_MODEL = 'claude-opus-5-5';
const MAX_TOKENS = 12000; // thinking is always on for this model and counts towards it

export const analystReady = () => !!getSecret('ANTHROPIC_API_KEY');
const api = () => new Anthropic({ apiKey: getSecret('ANTHROPIC_API_KEY'), authToken: null, maxRetries: 3, timeout: 120_000 });

type Job = { client: ClientInfo; kind: Kind; facts: ReturnType<typeof factSheet>; from: string; to: string };

/** Tradesbury and every active client on Growth or Pro (the AI note is part of the full report). */
async function targets(only?: string): Promise<{ info: ClientInfo; plan: string; enquiries: { date: string; source: string; status: string }[]; uptime: number | null; own: boolean }[]> {
  const data = await loadAll();
  const pick = (id: string) => data.enquiries.filter((e) => (id === OWN_CLIENT ? !e.client || e.client === OWN_CLIENT : e.client === id)).map((e) => ({ date: e.date, source: e.source, status: e.status }));
  const own = { info: { id: OWN_CLIENT, name: BUSINESS.name, lang: 'pl' as const, own: true }, plan: 'Pro', enquiries: pick(OWN_CLIENT), uptime: uptimeFor(OWN_CLIENT, true, data.monitoring), own: true };
  const clients = data.source === 'sheet'
    ? data.clients.filter((c) => CLIENT_ACTIVE.includes(c.status) && fullPlan(c.plan)).map((c) => ({
      info: { id: c.id, name: c.name, lang: (c.lang === 'pl' ? 'pl' : 'en') as 'pl' | 'en' },
      plan: c.plan, enquiries: pick(c.id), uptime: uptimeFor(c.id, false, data.monitoring), own: false,
    }))
    : [];
  return [own, ...clients].filter((t) => !only || t.info.id === only);
}

/** The model the note is about: the last 7 days (run on Monday = last Monday to Sunday) or the last calendar month. */
function periodModel(inputs: Parameters<typeof buildModel>[0], kind: Kind): Model {
  return kind === 'week' ? buildModel(inputs, 7) : buildRangeModel(inputs, monthRange(inputs.today));
}

async function jobs(kind: Kind, only?: string): Promise<{ jobs: Job[]; skipped: { client: string; why: string }[] }> {
  const out: Job[] = [];
  const skipped: { client: string; why: string }[] = [];
  for (const t of await targets(only)) {
    const r = await loadInputs({ id: t.info.id, plan: t.plan }, t.enquiries, t.uptime, { own: t.own });
    if (r.sample) { skipped.push({ client: t.info.id, why: 'brak bazy metryk (przykładowe liczby)' }); continue; }
    const m = periodModel(r.inputs, kind);
    const anything = (m.tiles.visits.value || 0) + (m.tiles.enquiries.value || 0) + (m.tiles.google.value || 0);
    if (!anything) { skipped.push({ client: t.info.id, why: 'brak danych w tym okresie' }); continue; }
    out.push({ client: t.info, kind, facts: factSheet(m, t.info, kind, buildModel(r.inputs, 90)), from: m.from, to: m.to });
  }
  return { jobs: out, skipped };
}

const params = (j: Job, extra: Anthropic.MessageParam[] = []): Anthropic.MessageCreateParamsNonStreaming => ({
  model: ANALYST_MODEL,
  max_tokens: MAX_TOKENS,
  system: systemPrompt(j.client.lang, j.client.own),
  messages: [{ role: 'user', content: userPrompt(j.facts) }, ...extra],
  output_config: { effort: 'medium', format: { type: 'json_schema', schema: ANSWER_SCHEMA as unknown as Record<string, unknown> } },
});

/** The JSON answer from a message, or the reason there is none. */
function readAnswer(msg: Anthropic.Message): { answer?: Answer; error?: string } {
  if (msg.stop_reason === 'refusal') return { error: 'odmowa modelu' };
  if (msg.stop_reason === 'max_tokens') return { error: 'za długa odpowiedź (max_tokens)' };
  const text = msg.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('');
  try {
    const a = JSON.parse(text) as Answer;
    if (typeof a.quote !== 'string' || !Array.isArray(a.points) || !Array.isArray(a.tips)) return { error: 'zły kształt JSON' };
    return { answer: a };
  } catch { return { error: 'odpowiedź to nie JSON' }; }
}

function problems(j: Job, a: Answer): string[] {
  const bad = badNumbers(a, allowedNumbers(j.facts));
  return [...shapeProblems(a), ...(bad.length ? [`these numbers are not in the facts: ${bad.join(', ')}`] : [])];
}

/** One direct call, plus one corrected retry if the answer fails the checks. */
async function writeOne(j: Job, first?: Answer): Promise<{ ok: boolean; error?: string }> {
  const client = api();
  let answer = first;
  let issues = answer ? problems(j, answer) : [];
  for (let attempt = 0; attempt < 2; attempt++) {
    if (!answer || issues.length) {
      const fix: Anthropic.MessageParam[] = answer && issues.length
        ? [{ role: 'assistant', content: JSON.stringify(answer) }, { role: 'user', content: `Please fix and return the whole note again: ${issues.join('; ')}. Use only numbers from the facts.` }]
        : [];
      const msg = await client.messages.create(params(j, fix));
      const r = readAnswer(msg);
      if (!r.answer) return { ok: false, error: r.error };
      answer = r.answer;
      issues = problems(j, answer);
    }
    if (!issues.length) break;
  }
  if (!answer || issues.length) return { ok: false, error: `odrzucone przez kontrolę liczb: ${issues.join('; ')}` };
  await saveInsight(j.client.id, toInsight(answer, j, j.client, j.kind, ANALYST_MODEL));
  return { ok: true };
}

export type AnalystResult = { client: string; ok: boolean; error?: string };

/** "Write now" from the panel: direct calls, results right away. */
export async function analyseNow(kind: Kind, only?: string): Promise<{ ok: boolean; results: AnalystResult[]; skipped: { client: string; why: string }[]; error?: string }> {
  if (!analystReady()) return { ok: false, results: [], skipped: [], error: 'brak ANTHROPIC_API_KEY' };
  const { jobs: list, skipped } = await jobs(kind, only);
  const results: AnalystResult[] = [];
  for (const j of list) {
    try { results.push({ client: j.client.id, ...(await writeOne(j)) }); }
    catch (err) { results.push({ client: j.client.id, ok: false, error: err instanceof Error ? err.message : String(err) }); }
  }
  return { ok: results.every((r) => r.ok), results, skipped };
}

// ---------- Scheduled runs: one batch per run, collected by the hourly cron ----------

type Pending = { batchId: string; kind: Kind; created: string; jobs: Job[] };

async function savePending(p: Pending) {
  await ddb('PutItem', { TableName: table(), Item: { pk: { S: 'batch' }, sk: { S: `${p.kind}#${p.created}` }, batchId: { S: p.batchId }, data: { S: JSON.stringify(p) } } });
}
async function loadPending(): Promise<Pending[]> {
  const a = await ddb<{ Items?: { data?: { S?: string } }[] }>('Query', { TableName: table(), KeyConditionExpression: 'pk = :pk', ExpressionAttributeValues: { ':pk': { S: 'batch' } } });
  return (a.Items || []).map((it) => JSON.parse(it.data?.S || 'null') as Pending).filter(Boolean);
}
async function dropPending(p: Pending) {
  await ddb('DeleteItem', { TableName: table(), Key: { pk: { S: 'batch' }, sk: { S: `${p.kind}#${p.created}` } } });
}

/** Cron: sends this week's or month's notes as one batch. */
export async function submitBatch(kind: Kind): Promise<{ ok: boolean; batchId?: string; count: number; skipped: { client: string; why: string }[]; error?: string }> {
  if (!analystReady()) return { ok: false, count: 0, skipped: [], error: 'brak ANTHROPIC_API_KEY' };
  if (!metricsReady()) return { ok: false, count: 0, skipped: [], error: 'brak bazy metryk' };
  // One batch per kind and day, even if the cron fires twice (each batch costs money).
  const lock = `batch#${kind}#${ukDay()}`;
  if (!(await claimLock(lock, 3 * 86400))) return { ok: true, count: 0, skipped: [], error: 'ta analiza już dziś poszła' };
  try {
    const { jobs: list, skipped } = await jobs(kind);
    if (!list.length) return { ok: true, count: 0, skipped };
    const batch = await api().messages.batches.create({
      requests: list.map((j) => ({ custom_id: j.client.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64), params: params(j) })),
    });
    await savePending({ batchId: batch.id, kind, created: new Date().toISOString(), jobs: list });
    return { ok: true, batchId: batch.id, count: list.length, skipped };
  } catch (err) {
    await releaseLock(lock); // nothing was sent: a manual re-run may try again
    throw err;
  }
}

/** Cron (hourly): saves the notes of finished batches. A failed or rejected note gets one direct retry. */
export async function collectBatches(): Promise<{ ok: boolean; collected: AnalystResult[]; waiting: number; error?: string }> {
  if (!analystReady() || !metricsReady()) return { ok: true, collected: [], waiting: 0 };
  // Two collectors at once would write (and pay for) the retries twice.
  if (!(await claimLock('collect', 900))) return { ok: true, collected: [], waiting: 0, error: 'odbiór już trwa' };
  try { return await collect(); } finally { await releaseLock('collect'); }
}

async function collect(): Promise<{ ok: boolean; collected: AnalystResult[]; waiting: number; error?: string }> {
  const client = api();
  const collected: AnalystResult[] = [];
  let waiting = 0;
  for (const p of await loadPending()) {
    const b = await client.messages.batches.retrieve(p.batchId).catch((err) => {
      console.error('[analyst] batch', p.batchId, err instanceof Error ? err.message : err);
      return null;
    });
    if (!b) { waiting++; continue; } // the API is down for a moment: next hour
    if (b.processing_status !== 'ended') {
      // A batch never takes more than 24 h; one older than 2 days is lost, so its notes are written directly.
      if (Date.now() - Date.parse(p.created) < 48 * 3600e3) { waiting++; continue; }
    }
    const byId = new Map(p.jobs.map((j) => [j.client.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64), j]));
    const done = new Set<string>();
    if (b.processing_status === 'ended') {
      for await (const r of await client.messages.batches.results(p.batchId)) {
        const j = byId.get(r.custom_id);
        if (!j) continue;
        done.add(r.custom_id);
        try {
          const first = r.result.type === 'succeeded' ? readAnswer(r.result.message).answer : undefined;
          collected.push({ client: j.client.id, ...(await writeOne(j, first)) });
        } catch (err) { collected.push({ client: j.client.id, ok: false, error: err instanceof Error ? err.message : String(err) }); }
      }
    }
    for (const [id, j] of byId) {
      if (done.has(id)) continue;
      try { collected.push({ client: j.client.id, ...(await writeOne(j)) }); }
      catch (err) { collected.push({ client: j.client.id, ok: false, error: err instanceof Error ? err.message : String(err) }); }
    }
    await dropPending(p);
  }
  return { ok: collected.every((c) => c.ok), collected, waiting };
}
