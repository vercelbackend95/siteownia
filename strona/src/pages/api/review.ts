// POST /api/review: asks a finished customer for a Google review by email (Amazon SES). Called by the lead sheet's
// script when a row's status becomes "Zakończone" (from the sheet, the panel or a client's inbox), and once more
// 5 days later as a reminder. For Tradesbury's own customers it uses my texts and review link; for a client's
// customer, the client's name and review link (Klienci tab). Every finished job gets the same request: no filtering
// by how happy they are and no reward (DMCC). Guarded by LEAD_INTERNAL_KEY.
// Body (JSON): { email, name?, lang?: 'pl' | 'en', client?: id, reminder?: boolean }.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { sendMail } from '../../lib/aws';
import { json, keyOk, safeName } from '../../lib/enquiries';
import { clientConfig } from '../../lib/client-config';
import { ENQUIRY, MAIL } from '../../data/zapytania';
import { CLIENT_MAIL } from '../../data/klienci';
import { OWN_CLIENT } from '../../data/panel';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!keyOk(request)) return json(401, { ok: false, error: 'unauthorized' });
  const body = (await request.json().catch(() => null)) as { email?: unknown; name?: unknown; lang?: unknown; client?: unknown; reminder?: unknown } | null;
  const email = String(body?.email ?? '').trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(422, { ok: false, error: 'invalid_email' });
  const name = safeName(String(body?.name ?? ''));
  const reminder = body?.reminder === true;
  const clientId = String(body?.client || OWN_CLIENT);

  if (clientId !== OWN_CLIENT) {
    const c = await clientConfig(clientId);
    if (!c) return json(404, { ok: false, error: 'unknown_client' });
    if (!c.reviewUrl) return json(409, { ok: false, error: 'no_review_url' });
    const m = CLIENT_MAIL.review(c, name, reminder);
    const sent = await sendMail({ to: email, subject: m.subject, text: m.text, fromName: c.name, replyTo: c.notifyEmail || undefined });
    return json(sent ? 200 : 502, { ok: sent, error: sent ? undefined : 'not_sent' });
  }

  if (!ENQUIRY.reviewUrl) return json(409, { ok: false, error: 'no_review_url' });
  const t = MAIL[body?.lang === 'pl' ? 'pl' : 'en'];
  const sent = await sendMail({
    to: email,
    subject: reminder ? (body?.lang === 'pl' ? 'Przypomnienie: krótka opinia w Google?' : 'Reminder: a short Google review?') : t.reviewSubject,
    text: t.review(name, ENQUIRY.reviewUrl),
    replyTo: getSecret('LEAD_NOTIFY_TO') || undefined,
  });
  return json(sent ? 200 : 502, { ok: sent, error: sent ? undefined : 'not_sent' });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
