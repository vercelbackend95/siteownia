// POST /api/review: asks a finished client for a Google review by email (Amazon SES). Called by the lead sheet's
// script when a row's status becomes "Zakończone", or by hand. Every finished client gets the same request:
// no filtering by how happy they are and no reward (DMCC). Guarded by LEAD_INTERNAL_KEY.
// Body (JSON): { email, name?, lang?: 'pl' | 'en' }.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { sendMail } from '../../lib/aws';
import { json, keyOk, safeName } from '../../lib/enquiries';
import { ENQUIRY, MAIL } from '../../data/zapytania';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!keyOk(request)) return json(401, { ok: false, error: 'unauthorized' });
  if (!ENQUIRY.reviewUrl) return json(409, { ok: false, error: 'no_review_url' });
  const body = (await request.json().catch(() => null)) as { email?: unknown; name?: unknown; lang?: unknown } | null;
  const email = String(body?.email ?? '').trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(422, { ok: false, error: 'invalid_email' });
  const t = MAIL[body?.lang === 'pl' ? 'pl' : 'en'];
  const sent = await sendMail({
    to: email,
    subject: t.reviewSubject,
    text: t.review(safeName(String(body?.name ?? '')), ENQUIRY.reviewUrl),
    replyTo: getSecret('LEAD_NOTIFY_TO') || undefined,
  });
  return json(sent ? 200 : 502, { ok: sent, error: sent ? undefined : 'not_sent' });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
