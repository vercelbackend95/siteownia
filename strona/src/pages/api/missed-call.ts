// POST /api/missed-call: someone rang Bartek's number and nobody answered. Sends the caller one SMS with a link to
// the form (AWS End User Messaging) and puts the call on the lead list. Called by whatever sees the missed call:
// an Amazon Connect flow (through a small Lambda) or an Android automation (MacroDroid) on Bartek's phone.
// Guarded by LEAD_INTERNAL_KEY. Body: JSON or form with `from` (the caller's number). See system-zapytan/README.md.
import type { APIRoute } from 'astro';
import { sendSms } from '../../lib/aws';
import { json, keyOk, toSheet, ukMobile } from '../../lib/enquiries';
import { SMS } from '../../data/zapytania';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!keyOk(request)) return json(401, { ok: false, error: 'unauthorized' });
  let from = new URL(request.url).searchParams.get('from') || '';
  const type = request.headers.get('content-type') || '';
  try {
    if (type.includes('application/json')) from = String(((await request.json()) as { from?: unknown }).from ?? from);
    else if (type.includes('form')) from = String((await request.formData()).get('from') ?? from);
  } catch { /* keeps the query value */ }

  const number = ukMobile(from);
  const record = {
    id: crypto.randomUUID(),
    step: 'missed-call',
    receivedAt: new Date().toISOString(),
    lang: 'en',
    source: 'missed-call',
    name: '',
    contact: number || String(from).replace(/[^\d+]/g, '').slice(0, 20),
    contactKind: 'phone',
  };

  // The sheet answers whether this number already got an SMS in the last 12 hours (no repeat texts).
  const sheet = await toSheet(record);
  const allowSms = !!number && sheet?.answer.sendSms !== false;
  const sms = allowSms ? await sendSms(number, SMS.missedCall) : false;
  if (!sheet?.ok) console.log('[missed-call] not on the sheet, only logged:', JSON.stringify({ ...record, sms }));
  return json(200, { ok: true, sms, reason: !number ? 'not_uk_mobile' : !allowSms ? 'recently_texted' : sms ? 'sent' : 'sms_not_configured_or_failed' });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
