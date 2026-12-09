// GET /api/cron/raporty: Vercel Cron every hour at :40 sends monthly drafts whose 24 h have passed;
// with ?weekly=1 (Monday 08:00 UTC) it sends the weekly email to the clients who switched it on.
import type { APIRoute } from 'astro';
import { cronAuthorised, jsonOut } from '../../../lib/cron-auth';
import { sendDueDrafts, sendWeekly } from '../../../lib/reports';
import { metricsReady } from '../../../lib/metrics-store';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  if (!cronAuthorised(request)) return new Response('Unauthorized', { status: 401 });
  if (!metricsReady()) return jsonOut({ ok: true, skipped: 'no metrics table' });
  try {
    const r = url.searchParams.get('weekly') ? await sendWeekly() : await sendDueDrafts();
    if (r.failed.length) console.warn('[raporty] failed:', r.failed.join('; '));
    return jsonOut({ ok: !r.failed.length, ...r });
  } catch (err) {
    console.error('[raporty]', err);
    return jsonOut({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
};
