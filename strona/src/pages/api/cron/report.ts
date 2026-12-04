// GET /api/cron/report: Vercel Cron on the 1st of each month (strona/vercel.json), guarded by CRON_SECRET.
// Sends last month's report to every active client on a monthly plan (lib/report.ts), then a summary to Bartek.
import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';
import { loadAll } from '../../../lib/panel-store';
import { reportData, buildReport, lastMonth, monthRange, reportable } from '../../../lib/report';
import { sendAny } from '../../../lib/mailer';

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
  const ym = new URL(request.url).searchParams.get('miesiac') || lastMonth();
  if (!/^\d{4}-\d{2}$/.test(ym)) return new Response('Bad month', { status: 400 });
  const data = await loadAll();
  const lines: string[] = [];
  for (const c of data.clients.filter(reportable)) {
    const [d, prev] = await Promise.all([reportData(c.id, ym), reportData(c.id, monthRange(ym).prev)]);
    if (!d) { lines.push(`${c.name}: brak danych z arkusza, nie wysłany`); continue; }
    const r = buildReport(c, ym, d, prev);
    const sent = await sendAny({ to: c.notifyEmail, subject: r.subject, text: r.text, html: r.html, replyTo: getSecret('LEAD_NOTIFY_TO') || undefined });
    lines.push(`${c.name}: ${sent.ok ? `wysłany (${sent.via})` : 'NIE wysłany'}, zapytań ${d.enquiries.length}, wyświetleń ${d.events.view}`);
  }
  if (lines.length) await sendAny({ to: 'owner', subject: `Raporty za ${ym}: ${lines.length}`, text: lines.join('\n') + '\n\nPodgląd każdego raportu: panel → Klienci → Raport.' });
  return new Response(JSON.stringify({ ok: true, month: ym, reports: lines }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
};
