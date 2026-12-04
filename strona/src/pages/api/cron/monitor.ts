// GET /api/cron/monitor: run by Vercel Cron every hour (strona/vercel.json). Vercel sends
// "Authorization: Bearer <CRON_SECRET>"; without CRON_SECRET set the endpoint refuses everyone.
// Mondays at 7:00 (UTC) it also sends one real test enquiry through the form (?test=1 forces it).
import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';
import { runMonitor, saveMonitor } from '../../../lib/monitor';

export const prerender = false;

function authorised(request: Request): boolean {
  const want = getSecret('CRON_SECRET') || '';
  if (want.length < 16) return false;
  const a = Buffer.from(request.headers.get('authorization') || '');
  const b = Buffer.from(`Bearer ${want}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const GET: APIRoute = async ({ request }) => {
  if (!authorised(request)) return new Response('Unauthorized', { status: 401 });
  const url = new URL(request.url);
  const now = new Date();
  const weekly = url.searchParams.get('test') === '1' || (now.getUTCDay() === 1 && now.getUTCHours() === 7);
  const results = await runMonitor(url.origin, weekly);
  const saved = await saveMonitor(results);
  const failed = results.filter((r) => !r.ok);
  if (failed.length) console.warn('[monitor] failing:', failed.map((r) => `${r.label} (${r.note})`).join('; '));
  return new Response(JSON.stringify({ ok: true, checked: results.length, failed: failed.length, saved }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
};
