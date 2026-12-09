// GET /api/cron/report: Vercel Cron on the 1st at 08:00 UTC (strona/vercel.json), guarded by CRON_SECRET.
// With the metrics table: makes last month's report drafts (lib/reports.ts); they go out 24 h later by themselves
// (/api/cron/raporty) unless Bartek holds one in /panel/raporty/. Without it (AWS not set up yet): the old email
// built from the sheet (lib/report.ts), sent right away, as before. ?miesiac=yyyy-mm picks another month.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { cronAuthorised, jsonOut } from '../../../lib/cron-auth';
import { loadAll } from '../../../lib/panel-store';
import { reportData, buildReport, lastMonth, monthRange, reportable } from '../../../lib/report';
import { createMonthlyDrafts } from '../../../lib/reports';
import { metricsReady } from '../../../lib/metrics-store';
import { sendAny } from '../../../lib/mailer';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!cronAuthorised(request)) return new Response('Unauthorized', { status: 401 });
  const ym = new URL(request.url).searchParams.get('miesiac') || lastMonth();
  if (!/^\d{4}-\d{2}$/.test(ym)) return new Response('Bad month', { status: 400 });
  if (metricsReady()) {
    try { return jsonOut({ ...(await createMonthlyDrafts(ym)), month: ym, mode: 'drafts' }); }
    catch (err) { console.error('[report] drafts failed:', err); return jsonOut({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500); }
  }
  // Old path, until the metrics table is connected.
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
  return jsonOut({ ok: true, month: ym, mode: 'legacy', reports: lines });
};
