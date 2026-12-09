// Nightly sync of outside sources into the metrics table: today Search Console, later the Google Business Profile.
// Run by /api/cron/sync (04:30 UTC) and by hand from the panel. Every client and source is synced on its own: one
// failure is logged in the sync state ("sync" items) and never stops the others. Writing a day replaces it, so
// re-running is always safe. The first run per client loads the full history (16 months), later runs the last 5
// days, which Google keeps correcting for 2–3 days.
import { loadAll } from './panel-store';
import { googleReady, gscSites, gscQuery, serviceEmail, GoogleError } from './google';
import { gscDays, pickProperty, recentRange } from './gsc';
import { loadSyncStates, metricsReady, putDays, saveSyncState, type SyncState } from './metrics-store';
import { ukDay } from './metrics';
import { OWN_CLIENT } from '../data/panel';
import { BUSINESS } from '../data/business';
import { CLIENT_ACTIVE } from './client-config';

export type Target = { id: string; name: string; site: string; plan: string };

/** Tradesbury itself (client 0) and every active client with a website. */
export async function syncTargets(): Promise<Target[]> {
  const own: Target = { id: OWN_CLIENT, name: BUSINESS.name, site: BUSINESS.siteUrl, plan: 'Pro' };
  const data = await loadAll();
  const clients = data.source === 'sheet'
    ? data.clients.filter((c) => CLIENT_ACTIVE.includes(c.status) && c.site).map((c) => ({ id: c.id, name: c.name, site: c.site, plan: c.plan }))
    : [];
  return [own, ...clients];
}

export type SyncResult = { client: string; source: string; ok: boolean; days?: number; note?: string; error?: string };

const HISTORY_DAYS = 486; // Search Console keeps 16 months
const RECENT_DAYS = 5;

async function syncGscOne(t: Target, sites: string[], prev: SyncState | undefined, today: string): Promise<SyncResult> {
  const state: SyncState = prev ? { ...prev } : { client: t.id, source: 'gsc', failures: 0 };
  try {
    const property = pickProperty(t.site, sites);
    if (!property) throw new GoogleError(403, `brak dostępu: dodaj ${serviceEmail()} jako użytkownika w Search Console dla ${t.site}`);
    // Backfill in chunks of ~4 months, so one (date, query) answer stays well under the row limit.
    const ranges: { from: string; to: string }[] = [];
    if (!state.backfilled) {
      for (let end = 1; end < HISTORY_DAYS; end += 122) ranges.push(recentRange(today, Math.min(122, HISTORY_DAYS - end), end));
    } else ranges.push(recentRange(today, RECENT_DAYS, 0));
    let days = 0;
    let lastDay = state.lastDay || '';
    for (const r of ranges) {
      const q = { startDate: r.from, endDate: r.to };
      const [totals, queries, pages] = await Promise.all([
        gscQuery(property, { ...q, dimensions: ['date'] }),
        gscQuery(property, { ...q, dimensions: ['date', 'query'] }),
        gscQuery(property, { ...q, dimensions: ['date', 'page'] }),
      ]);
      const byDay = gscDays(totals, queries, pages);
      days += await putDays(t.id, 'gsc#', byDay);
      for (const d of byDay.keys()) if (d > lastDay) lastDay = d;
    }
    Object.assign(state, { lastOk: new Date().toISOString(), lastDay, failures: 0, backfilled: true, note: property, lastError: undefined, lastErrorAt: undefined });
    await saveSyncState(state);
    return { client: t.id, source: 'gsc', ok: true, days, note: property };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    Object.assign(state, { failures: state.failures + 1, lastError: msg, lastErrorAt: new Date().toISOString() });
    await saveSyncState(state).catch(() => {});
    console.error(`[sync] gsc ${t.id}:`, msg);
    return { client: t.id, source: 'gsc', ok: false, error: msg };
  }
}

/** Runs the sync for every target (or one client), three at a time. */
export async function runSync(only?: string): Promise<{ ok: boolean; ready: { db: boolean; google: boolean }; results: SyncResult[] }> {
  const ready = { db: metricsReady(), google: googleReady() };
  if (!ready.db || !ready.google) return { ok: false, ready, results: [] };
  const today = ukDay();
  const targets = (await syncTargets()).filter((t) => !only || t.id === only);
  const states = new Map((await loadSyncStates()).map((s) => [`${s.client}#${s.source}`, s]));
  let sites: string[] = [];
  try {
    sites = await gscSites();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, ready, results: targets.map((t) => ({ client: t.id, source: 'gsc', ok: false, error: msg })) };
  }
  const results: SyncResult[] = [];
  const queue = [...targets];
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let t = queue.shift(); t; t = queue.shift()) results.push(await syncGscOne(t, sites, states.get(`${t.id}#gsc`), today));
  }));
  return { ok: results.every((r) => r.ok), ready, results };
}
