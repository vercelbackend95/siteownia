// GET /panel/api/metryki?client=<id>&from=yyyy-mm-dd&to=yyyy-mm-dd: one client's counted days, summed up
// (logged-in owner only). Default: Tradesbury itself, the last 30 days.
import type { APIRoute } from 'astro';
import { loggedIn, json } from '../../../lib/panel-auth';
import { loadDays } from '../../../lib/metrics-store';
import { summarise, ukDay } from '../../../lib/metrics';
import { OWN_CLIENT } from '../../../data/panel';

export const prerender = false;

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export const GET: APIRoute = async ({ cookies, url }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  const client = url.searchParams.get('client') || OWN_CLIENT;
  const to = DATE.test(url.searchParams.get('to') || '') ? url.searchParams.get('to')! : ukDay();
  const d = new Date(to + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - 29);
  const from = DATE.test(url.searchParams.get('from') || '') ? url.searchParams.get('from')! : d.toISOString().slice(0, 10);
  if (from > to) return json(400, { ok: false, error: 'from > to' });
  const r = await loadDays(client, from, to);
  return json(r.ok ? 200 : 502, { ok: r.ok, connected: r.connected, error: r.error, client, ...summarise(r.days, from, to) });
};
