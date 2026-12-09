// GET /api/cron/sync: Vercel Cron at 04:30 UTC (strona/vercel.json): Search Console (later Business Profile) for
// Tradesbury and every active client into the metrics table. ?client=<id> syncs one.
import type { APIRoute } from 'astro';
import { cronAuthorised, jsonOut } from '../../../lib/cron-auth';
import { runSync } from '../../../lib/sync';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  if (!cronAuthorised(request)) return new Response('Unauthorized', { status: 401 });
  const r = await runSync(url.searchParams.get('client') || undefined);
  const failed = r.results.filter((x) => !x.ok);
  if (failed.length) console.warn('[sync] failing:', failed.map((x) => `${x.client}/${x.source}: ${x.error}`).join('; '));
  return jsonOut(r);
};
