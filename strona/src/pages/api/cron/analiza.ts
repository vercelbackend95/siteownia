// GET /api/cron/analiza?kind=week|month: Vercel Cron (strona/vercel.json), Monday 06:00 UTC for the week and the
// 1st at 06:30 UTC for the month, after the nightly sync. Sends one Message Batch with every client's note;
// /api/cron/analiza-odbior saves the answers when the batch is done.
import type { APIRoute } from 'astro';
import { cronAuthorised, jsonOut } from '../../../lib/cron-auth';
import { submitBatch } from '../../../lib/analyst';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  if (!cronAuthorised(request)) return new Response('Unauthorized', { status: 401 });
  const kind = url.searchParams.get('kind') === 'month' ? 'month' : 'week';
  try {
    const r = await submitBatch(kind);
    if (!r.ok) console.warn('[analiza]', r.error);
    return jsonOut(r);
  } catch (err) {
    console.error('[analiza] batch failed:', err);
    return jsonOut({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
};
