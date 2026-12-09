// GET /api/cron/analiza-odbior: Vercel Cron every hour at :20. Saves the notes of finished analysis batches (almost
// always within an hour of sending). With nothing waiting it ends after one database read.
import type { APIRoute } from 'astro';
import { cronAuthorised, jsonOut } from '../../../lib/cron-auth';
import { collectBatches } from '../../../lib/analyst';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!cronAuthorised(request)) return new Response('Unauthorized', { status: 401 });
  try {
    const r = await collectBatches();
    const failed = r.collected.filter((c) => !c.ok);
    if (failed.length) console.warn('[analiza] notes not saved:', failed.map((f) => `${f.client}: ${f.error}`).join('; '));
    return jsonOut(r);
  } catch (err) {
    console.error('[analiza] collect failed:', err);
    return jsonOut({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
};
