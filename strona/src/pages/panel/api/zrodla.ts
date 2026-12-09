// /panel/api/zrodla: the data sources of the reports (logged-in owner only).
// GET: what is connected (database, Google service account), the address to add in Search Console, every sync state.
// POST {client?}: runs the sync now (one client or all).
import type { APIRoute } from 'astro';
import { loggedIn, json, sameOrigin } from '../../../lib/panel-auth';
import { loadSyncStates, metricsReady } from '../../../lib/metrics-store';
import { googleReady, serviceEmail } from '../../../lib/google';
import { runSync } from '../../../lib/sync';

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  let states: Awaited<ReturnType<typeof loadSyncStates>> = [];
  let error = '';
  try { states = await loadSyncStates(); } catch (err) { error = err instanceof Error ? err.message : String(err); }
  return json(200, { ok: !error, error, db: metricsReady(), google: googleReady(), serviceEmail: serviceEmail(), states });
};

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  if (!sameOrigin(request)) return json(403, { ok: false, error: 'origin' });
  const body = (await request.json().catch(() => ({}))) as { client?: string };
  return json(200, await runSync(body.client || undefined));
};
