// POST /panel/api/raport: sends one client's monthly report now (the same email the cron sends on the 1st).
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { loadAll } from '../../../lib/panel-store';
import { reportData, buildReport, monthRange } from '../../../lib/report';
import { sendAny } from '../../../lib/mailer';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const b = (await request.json().catch(() => ({}))) as { client?: string; month?: string };
  const ym = String(b.month || '');
  if (!/^\d{4}-\d{2}$/.test(ym)) return json(422, { ok: false, error: 'month' });
  const c = (await loadAll()).clients.find((x) => x.id === b.client);
  if (!c) return json(404, { ok: false, error: 'client' });
  if (!c.notifyEmail) return json(422, { ok: false, error: 'Klient nie ma e-maila (pole „E-mail, na który idą zapytania”).' });
  const [d, prev] = await Promise.all([reportData(c.id, ym), reportData(c.id, monthRange(ym).prev)]);
  if (!d) return json(502, { ok: false, error: 'Arkusz nie podał danych.' });
  const r = buildReport(c, ym, d, prev);
  const sent = await sendAny({ to: c.notifyEmail, subject: r.subject, text: r.text, html: r.html, replyTo: getSecret('LEAD_NOTIFY_TO') || undefined });
  return json(sent.ok ? 200 : 502, { ok: sent.ok, via: sent.via, to: c.notifyEmail });
};
