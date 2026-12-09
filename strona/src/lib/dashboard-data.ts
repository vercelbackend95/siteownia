// Gathers one client's dashboard inputs from the stores (metrics table, sheet) and builds the model. Without the
// metrics table (no AWS keys yet) it builds the same model from made-up but plausible example numbers, clearly
// flagged as an example, so the panel can be seen and checked before anything is connected.
import { loadDays, metricsReady } from './metrics-store';
import { buildDashboard, neededFrom, type Dashboard, type EnquiryLite, type Inputs } from './dashboard';
import { daysBetween, ukDay, type Day } from './metrics';
import type { Monitored } from './panel-store';

export type ClientRef = { id: string; plan: string };
export type DashboardResult = { dashboard: Dashboard; sample: boolean; error?: string; connected: { counter: boolean; gsc: boolean } };

export const fullPlan = (plan: string) => ['Wzrost', 'Pro'].includes(plan);

/** Uptime % of the client's site over the monitor's window (or of Tradesbury's own pages for client 0). */
export function uptimeFor(clientId: string, own: boolean, monitoring: Monitored[]): number | null {
  const rows = monitoring.filter((m) => (own ? !/^(site|form):|^form-test$/.test(m.key) : m.key === `site:${clientId}`) && m.uptime !== null);
  if (!rows.length) return null;
  return Math.round((rows.reduce((a, m) => a + (m.uptime as number), 0) / rows.length) * 10) / 10;
}

export type InputsResult = { inputs: Inputs; sample: boolean; error?: string; connected: { counter: boolean; gsc: boolean } };

/** The stored days, enquiries and uptime of one client, ready for buildDashboard / buildRangeModel. */
export async function loadInputs(c: ClientRef, enquiries: EnquiryLite[], uptime: number | null, opts: { own?: boolean } = {}): Promise<InputsResult> {
  const today = ukDay();
  const full = !!opts.own || fullPlan(c.plan);
  if (!metricsReady()) {
    const s = sampleInputs(today, c.id);
    return { sample: true, connected: { counter: false, gsc: false }, inputs: { today, ...s, counterConnected: true, gscConnected: true, uptime: uptime ?? 99.9, full } };
  }
  const from = neededFrom(today);
  const [counter, gsc] = await Promise.all([loadDays(c.id, from, today), loadDays(c.id, from, today, 'gsc#')]);
  const error = [counter.error, gsc.error].filter(Boolean).join('; ') || undefined;
  return {
    sample: false, error,
    connected: { counter: counter.ok, gsc: gsc.days.length > 0 },
    inputs: { today, counter: counter.days, counterConnected: counter.ok, gsc: gsc.days, gscConnected: gsc.days.length > 0, enquiries, uptime, full },
  };
}

export async function loadDashboard(c: ClientRef, enquiries: EnquiryLite[], uptime: number | null, opts: { own?: boolean } = {}): Promise<DashboardResult> {
  const r = await loadInputs(c, enquiries, uptime, opts);
  return { sample: r.sample, error: r.error, connected: r.connected, dashboard: buildDashboard(r.inputs) };
}

// ---------- Example numbers: a small trade business whose site has been live a few months and is growing ----------

function rng(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}

export function sampleInputs(today: string, seed: string): { counter: Day[]; gsc: Day[]; enquiries: EnquiryLite[] } {
  const r = rng(seed);
  const all = daysBetween(neededFrom(today), today);
  const counter: Day[] = [];
  const gsc: Day[] = [];
  const enquiries: EnquiryLite[] = [];
  const pois = (mean: number) => { let k = 0, p = 1; const L = Math.exp(-mean); do { k++; p *= r(); } while (p > L && k < 200); return k - 1; };
  all.forEach((day, i) => {
    const growth = 0.45 + 0.75 * (i / all.length);
    const dow = new Date(day + 'T12:00:00Z').getUTCDay();
    const wk = dow === 0 ? 0.6 : dow === 6 ? 0.75 : 1;
    const m = growth * wk;
    const src = { google: pois(9 * m), maps: pois(4 * m), ai: pois(0.7 * m), direct: pois(3 * m), social: pois(1.2 * m), bing: pois(0.6 * m), referral: pois(0.5 * m) };
    const entry = Object.values(src).reduce((a, b) => a + b, 0);
    const view = entry + pois(entry * 0.8);
    const formStart = pois(entry * 0.06);
    const formSubmit = Math.min(formStart, pois(formStart * 0.55));
    const tel = pois(entry * 0.07);
    const wa = pois(entry * 0.02);
    const counts: Record<string, number> = {
      'ev:view': view, 'ev:entry': entry, 'ev:unique': Math.round(entry * 0.92), 'ev:tel': tel, 'ev:whatsapp': wa, 'ev:email': pois(0.3),
      'ev:form_start': formStart, 'ev:form_submit': formSubmit, 'ev:cta': pois(entry * 0.12),
      'dev:mobile': Math.round(view * 0.74), 'dev:desktop': view - Math.round(view * 0.74),
      'page:/': Math.round(view * 0.45), 'page:/services/': Math.round(view * 0.2), 'page:/boiler-repair/': Math.round(view * 0.15), 'page:/contact/': Math.round(view * 0.12), 'page:/reviews/': Math.round(view * 0.08),
      'land:/': Math.round(entry * 0.6), 'land:/boiler-repair/': Math.round(entry * 0.25), 'land:/services/': Math.round(entry * 0.15),
      'tel@:/': Math.round(tel * 0.6), 'tel@:/contact/': tel - Math.round(tel * 0.6), 'form_submit@:/contact/': formSubmit,
      'cta:get-a-free-quote': pois(entry * 0.08), 'cta:call-now': pois(entry * 0.04),
    };
    for (const [k, v] of Object.entries(src)) counts[`src:${k}`] = v;
    if (src.ai) { counts['ai:chatgpt'] = Math.ceil(src.ai * 0.7); counts['ai:perplexity'] = src.ai - Math.ceil(src.ai * 0.7); }
    if (src.social) counts['ref:facebook.com'] = src.social;
    counter.push({ day, counts });
    // Search Console stops 2 days before today.
    if (day <= all[all.length - 3]) {
      const impr = Math.round(40 * m + r() * 20);
      const clicks = Math.round(impr * (0.05 + 0.03 * growth));
      const pos = 14 - 6 * (i / all.length) + r();
      const g: Record<string, number> = { clicks, impr, posw: Math.round(pos * impr * 100) / 100 };
      const qs: [string, number, number][] = [['emergency plumber poole', 0.3, 4], ['boiler repair bournemouth', 0.25, 6], ['plumber near me', 0.2, 11], ['boiler service poole', 0.15, 7], ['tj plumbing', 0.1, 1.2]];
      for (const [q, share, qpos] of qs) {
        const qi = Math.round(impr * share);
        g[`qi:${q}`] = qi; g[`qc:${q}`] = Math.round(clicks * share * (qpos < 5 ? 1.6 : 0.7)); g[`qw:${q}`] = Math.round((qpos + (r() - 0.5)) * qi * 100) / 100;
      }
      for (const [p, share] of [['/', 0.5], ['/boiler-repair/', 0.35], ['/services/', 0.15]] as [string, number][]) {
        const pi = Math.round(impr * share);
        g[`pi:${p}`] = pi; g[`pc:${p}`] = Math.round(clicks * share); g[`pw:${p}`] = Math.round(pos * pi * 100) / 100;
      }
      gsc.push({ day, counts: g });
    }
    const leads = pois(0.55 * m);
    for (let j = 0; j < leads; j++) {
      const missed = r() < 0.25;
      enquiries.push({ date: `${day}T${String(8 + Math.floor(r() * 10)).padStart(2, '0')}:15:00.000Z`, source: missed ? 'missed-call' : r() < 0.7 ? 'web /contact/' : 'web /', status: r() < 0.5 ? 'Wygrane' : 'Oferta wysłana' });
    }
  });
  return { counter, gsc, enquiries };
}
