// Sending the reports. Monthly: on the 1st /api/cron/report makes a draft per client (after the AI note for the
// month is in), Bartek can look at them in /panel/raporty/ and hold one; 24 h later /api/cron/raporty sends whatever
// is still a draft. Weekly: Monday mornings, only to clients who asked for it (switch in /panel/raporty/).
// Every email is built at sending time from the stored numbers, so the preview and the sent email match.
import { loadAll, type Client } from './panel-store';
import { loadInputs, fullPlan, uptimeFor } from './dashboard-data';
import { buildModel, buildRangeModel, type Model } from './dashboard';
import { insightFor } from './insight-store';
import { templateInsight, type Insight } from './insights';
import { buildReportMail } from './report-mail';
import { createDraft, loadDraft, loadDrafts, loadPrefs, saveDraft, type Draft } from './report-store';
import { panelLink, reportLink } from './client-link';
import { sendAny } from './mailer';
import { claimLock, metricsReady, releaseLock } from './metrics-store';
import { CLIENT_ACTIVE } from './client-config';
import { OWN_CLIENT } from '../data/panel';
import { BUSINESS } from '../data/business';
import { getSecret } from 'astro:env/server';

const ORIGIN = () => BUSINESS.siteUrl;

/** Clients who get the monthly email: active, on a monthly plan, with an email address for it. */
export const reportable = (c: Client) => CLIENT_ACTIVE.includes(c.status) && ['Start', 'Wzrost', 'Pro'].includes(c.plan) && !!c.notifyEmail;

/** Calendar month yyyy-mm and the month before it. */
export function ymRange(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  const day = (yy: number, mm: number, dd: number) => new Date(Date.UTC(yy, mm - 1, dd)).toISOString().slice(0, 10);
  return { from: day(y, m, 1), to: day(y, m + 1, 0), prevFrom: day(y, m - 1, 1), prevTo: day(y, m, 0) };
}

export function lastMonth(now = new Date()) {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  return d.toISOString().slice(0, 7);
}

export type ReportView = {
  client: { id: string; name: string; person: string; site: string; lang: 'pl' | 'en'; plan: string; email: string; full: boolean };
  model: Model; note: Insight; sample: boolean;
  mail: ReturnType<typeof buildReportMail>;
  links: { panel: string; report: string };
};

type Loaded = Awaited<ReturnType<typeof loadAll>>;

function clientRef(data: Loaded, id: string) {
  if (id === OWN_CLIENT) return { id, name: BUSINESS.name, person: BUSINESS.firstName, site: BUSINESS.siteUrl, lang: 'pl' as const, plan: 'Pro', email: 'owner', own: true };
  const c = data.clients.find((x) => x.id === id);
  if (!c) return null;
  return { id, name: c.name, person: c.person, site: c.site, lang: (c.lang === 'pl' ? 'pl' : 'en') as 'pl' | 'en', plan: c.plan, email: c.notifyEmail, own: false };
}

/** Everything one report needs (the email, the web page, the preview). `ym` = month, or 'week' for the last 7 days. */
export async function reportView(id: string, period: string, data?: Loaded): Promise<ReportView | null> {
  data = data || await loadAll();
  const c = clientRef(data, id);
  if (!c) return null;
  const enquiries = data.enquiries.filter((e) => (c.own ? !e.client || e.client === OWN_CLIENT : e.client === id)).map((e) => ({ date: e.date, source: e.source, status: e.status }));
  const r = await loadInputs({ id, plan: c.plan }, enquiries, uptimeFor(id, c.own, data.monitoring), { own: c.own });
  const week = period === 'week';
  const model = week ? buildModel(r.inputs, 7) : buildRangeModel(r.inputs, ymRange(period));
  const stored = r.sample ? null : await insightFor(id, week ? 'week' : 'month', model.from, c.lang);
  const note = stored || templateInsight(model, c.lang, week ? 'week' : 'month');
  const full = c.own || fullPlan(c.plan);
  const links = { panel: c.own ? `${ORIGIN()}/panel/klient/` : panelLink(ORIGIN(), id), report: c.own ? `${ORIGIN()}/panel/raport/?klient=${id}&miesiac=${week ? lastMonth() : period}` : reportLink(ORIGIN(), id, week ? lastMonth() : period) };
  const mail = buildReportMail(week ? 'week' : 'month', { name: c.name, person: c.person, site: c.site, lang: c.lang, full }, model, note, week ? { panel: links.panel } : links);
  return { client: { id, name: c.name, person: c.person, site: c.site, lang: c.lang, plan: c.plan, email: c.email, full }, model, note, sample: r.sample, mail, links };
}

/** Cron, the 1st: one draft per client for last month, then a note to Bartek. */
export async function createMonthlyDrafts(ym = lastMonth()): Promise<{ ok: boolean; created: string[]; existing: string[] }> {
  const data = await loadAll();
  const created: string[] = [], existing: string[] = [];
  const now = new Date();
  for (const c of data.clients.filter(reportable)) {
    const d: Draft = { ym, client: c.id, status: 'draft', created: now.toISOString(), sendAfter: new Date(now.getTime() + 24 * 3600e3).toISOString(), to: c.notifyEmail };
    (await createDraft(d) ? created : existing).push(c.name);
  }
  if (created.length) {
    await sendAny({
      to: 'owner',
      subject: `Raporty za ${ym}: ${created.length} czeka 24 h`,
      text: `Szkice raportów za ${ym} są gotowe: ${created.join(', ')}.\n\nPrzejrzyj je w panelu: ${ORIGIN()}/panel/raporty/?miesiac=${ym}\nJeśli nic nie zrobisz, wyjdą same za 24 godziny. Wstrzymany raport nie wyjdzie.`,
    });
  }
  return { ok: true, created, existing };
}

/**
 * Sends one month's report to the client now (from the cron after 24 h, or "Send now" in the panel). A lock per
 * month and client means two senders at once (a doubled cron, a click during the cron run) send it once. With
 * `onlyIfDue` (the cron) the draft is read again under the lock and skipped unless it is still waiting to go out.
 */
export async function sendMonthly(d: Draft, data?: Loaded, onlyIfDue = false): Promise<Draft | null> {
  const lock = `send#${d.ym}#${d.client}`;
  if (metricsReady() && !(await claimLock(lock, 600))) return null;
  try {
    if (onlyIfDue) {
      const now = await loadDraft(d.ym, d.client);
      if (!now || now.status !== 'draft' || Date.parse(now.sendAfter) > Date.now()) return null;
      d = now;
    }
    const v = await reportView(d.client, d.ym, data);
    if (!v) return await keep({ ...d, status: 'failed', error: 'nie ma takiego klienta' });
    if (!v.client.email) return await keep({ ...d, status: 'failed', error: 'klient nie ma e-maila' });
    const sent = await sendAny({ to: v.client.email, subject: v.mail.subject, text: v.mail.text, html: v.mail.html, replyTo: getSecret('LEAD_NOTIFY_TO') || undefined });
    return await keep(sent.ok
      ? { ...d, status: 'sent', sentAt: new Date().toISOString(), via: sent.via, to: v.client.email, error: undefined }
      : { ...d, status: 'failed', via: sent.via, to: v.client.email, error: sent.via === 'none' ? 'brak wysyłki maili (SES ani arkusz)' : 'wysyłka się nie udała' });
  } finally {
    if (metricsReady()) await releaseLock(lock);
  }
}
const keep = async (d: Draft) => { await saveDraft(d); return d; };

/** Cron, hourly: sends drafts whose 24 h have passed. */
export async function sendDueDrafts(): Promise<{ sent: string[]; failed: string[] }> {
  if (!metricsReady()) return { sent: [], failed: [] };
  const due = (await loadDrafts()).filter((d) => d.status === 'draft' && Date.parse(d.sendAfter) <= Date.now());
  if (!due.length) return { sent: [], failed: [] };
  const data = await loadAll();
  const sent: string[] = [], failed: string[] = [];
  for (const d of due) {
    const r = await sendMonthly(d, data, true);
    if (!r) continue; // someone else is sending it, or it changed meanwhile
    (r.status === 'sent' ? sent : failed).push(`${d.client}${r.error ? `: ${r.error}` : ''}`);
  }
  if (failed.length) await sendAny({ to: 'owner', subject: `Raporty: ${failed.length} nie wyszło`, text: `${failed.join('\n')}\n\n${ORIGIN()}/panel/raporty/` });
  return { sent, failed };
}

/** Cron, Monday 08:00 UTC: the weekly email to clients who switched it on. */
export async function sendWeekly(): Promise<{ sent: string[]; failed: string[] }> {
  const prefs = await loadPrefs();
  const ids = [...prefs].filter(([, p]) => p.weekly).map(([id]) => id);
  if (!ids.length) return { sent: [], failed: [] };
  const data = await loadAll();
  const sent: string[] = [], failed: string[] = [];
  for (const id of ids) {
    const c = data.clients.find((x) => x.id === id);
    if (id !== OWN_CLIENT && (!c || !CLIENT_ACTIVE.includes(c.status))) continue;
    const v = await reportView(id, 'week', data);
    if (!v || v.sample || !v.client.email) { failed.push(`${id}: brak danych lub e-maila`); continue; }
    // Once per client and week, however many times the cron runs (the lock simply runs out after 5 days).
    if (!(await claimLock(`weekly#${v.model.from}#${id}`, 5 * 86400))) continue;
    const r = await sendAny({ to: v.client.email, subject: v.mail.subject, text: v.mail.text, html: v.mail.html, replyTo: getSecret('LEAD_NOTIFY_TO') || undefined });
    if (!r.ok) await releaseLock(`weekly#${v.model.from}#${id}`);
    (r.ok ? sent : failed).push(id);
  }
  return { sent, failed };
}
