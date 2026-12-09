// POST /panel/api/analiza {kind: 'week'|'month', client?}: writes the AI note now (logged-in owner only), without
// waiting for Monday or the 1st. Direct API calls, so results come back in the answer (about 10–30 s per client).
import type { APIRoute } from 'astro';
import { loggedIn, json, sameOrigin } from '../../../lib/panel-auth';
import { analyseNow } from '../../../lib/analyst';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  if (!sameOrigin(request)) return json(403, { ok: false, error: 'origin' });
  const body = (await request.json().catch(() => ({}))) as { kind?: string; client?: string };
  try {
    return json(200, await analyseNow(body.kind === 'month' ? 'month' : 'week', body.client || undefined));
  } catch (err) {
    return json(500, { ok: false, error: err instanceof Error ? err.message : String(err) });
  }
};
