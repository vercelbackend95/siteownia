// POST /panel/api/raport (logged-in owner): the monthly reports.
// {client, month, action: 'send'}: sends now. 'hold': the draft will not go out. 'release': back to a draft that
// goes out in 1 h. {client, action: 'weekly', on}: the weekly email on or off.
// Without the metrics table: 'send' sends the old email built from the sheet (lib/report.ts), as before.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { loadAll } from '../../../lib/panel-store';
import { reportData, buildReport, monthRange } from '../../../lib/report';
import { sendAny } from '../../../lib/mailer';
import { metricsReady } from '../../../lib/metrics-store';
import { loadDraft, saveDraft, savePrefs, loadPrefs, type Draft } from '../../../lib/report-store';
import { sendMonthly } from '../../../lib/reports';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const b = (await request.json().catch(() => ({}))) as { client?: string; month?: string; action?: string; on?: boolean };
  const client = String(b.client || '');
  const action = b.action || 'send';
  if (!client) return json(422, { ok: false, error: 'client' });

  if (action === 'weekly') {
    if (!metricsReady()) return json(503, { ok: false, error: 'Najpierw baza metryk (raporty/README.md, krok 1).' });
    const prefs = await loadPrefs();
    await savePrefs(client, { ...(prefs.get(client) || { weekly: false }), weekly: !!b.on });
    return json(200, { ok: true, weekly: !!b.on });
  }

  const ym = String(b.month || '');
  if (!/^\d{4}-\d{2}$/.test(ym)) return json(422, { ok: false, error: 'month' });

  if (!metricsReady()) {
    if (action !== 'send') return json(503, { ok: false, error: 'Szkice działają po podłączeniu bazy metryk.' });
    const c = (await loadAll()).clients.find((x) => x.id === client);
    if (!c) return json(404, { ok: false, error: 'client' });
    if (!c.notifyEmail) return json(422, { ok: false, error: 'Klient nie ma e-maila (pole „E-mail, na który idą zapytania”).' });
    const [d, prev] = await Promise.all([reportData(c.id, ym), reportData(c.id, monthRange(ym).prev)]);
    if (!d) return json(502, { ok: false, error: 'Arkusz nie podał danych.' });
    const r = buildReport(c, ym, d, prev);
    const sent = await sendAny({ to: c.notifyEmail, subject: r.subject, text: r.text, html: r.html, replyTo: getSecret('LEAD_NOTIFY_TO') || undefined });
    return json(sent.ok ? 200 : 502, { ok: sent.ok, via: sent.via, to: c.notifyEmail });
  }

  const now = new Date();
  const draft: Draft = (await loadDraft(ym, client)) || { ym, client, status: 'draft', created: now.toISOString(), sendAfter: now.toISOString() };
  if (action === 'hold') { await saveDraft({ ...draft, status: 'held' }); return json(200, { ok: true, status: 'held' }); }
  if (action === 'release') { await saveDraft({ ...draft, status: 'draft', sendAfter: new Date(now.getTime() + 3600e3).toISOString() }); return json(200, { ok: true, status: 'draft' }); }
  if (action === 'send') {
    const r = await sendMonthly(draft);
    if (!r) return json(409, { ok: false, error: 'Ten raport właśnie się wysyła. Odśwież za chwilę.' });
    return json(r.status === 'sent' ? 200 : 502, { ok: r.status === 'sent', status: r.status, via: r.via, to: r.to, error: r.error });
  }
  return json(422, { ok: false, error: 'action' });
};
