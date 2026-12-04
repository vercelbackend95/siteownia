// POST /api/k/lead: the shared enquiry backend for clients' websites. Every client site sends its form here with
// its client id (public/k/form.js does it; a plain HTML form works too). The enquiry goes to the one lead sheet
// with that client id, the client gets an email, the visitor a confirmation in the client's name (Amazon SES).
// Guards: known and active client, the request comes from the client's own site, honeypot and fill time.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { sendMail } from '../../../lib/aws';
import { toSheet, safeName } from '../../../lib/enquiries';
import { clientConfig, originAllowed, CLIENT_ACTIVE } from '../../../lib/client-config';
import { CLIENT_MAIL, type ClientLead } from '../../../data/klienci';

export const prerender = false;

const MIN_FILL_MS = 2500;
const KNOWN = new Set(['client', 'name', 'contact', 'email', 'phone', 'service', 'town', 'postcode', 'message', 'website_url', 'ts', 'page']);

const clean = (v: unknown, max: number, multiline = false) =>
  String(v ?? '').replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const kindOf = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'email' : /^[\d\s+().-]+$/.test(v) && v.replace(/\D/g, '').length >= 10 ? 'phone' : '';

function cors(origin: string | null): Record<string, string> {
  return origin ? { 'access-control-allow-origin': origin, vary: 'origin' } : {};
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const type = request.headers.get('content-type') || '';
  try {
    if (type.includes('application/json') || type.includes('text/plain')) return JSON.parse(await request.text());
    if (type.includes('form')) return Object.fromEntries((await request.formData()).entries());
  } catch { /* null below */ }
  return null;
}

const thanks = (back: string, ok: boolean) =>
  `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${ok ? 'Thank you' : 'Sorry'}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.55 system-ui,sans-serif;padding:24px;color:#000;background:#fff}main{max-width:480px}a{color:#000;font-weight:600}</style></head><body><main><h1>${ok ? 'Thank you, your enquiry has arrived.' : 'Sorry, the form did not send.'}</h1><p>${ok ? 'You will get a reply as soon as possible.' : 'Please try again in a minute.'}</p>${back ? `<p><a href="${back.replace(/[&<>"']/g, '')}">Back to the website</a></p>` : ''}</main></body></html>`;

export const OPTIONS: APIRoute = ({ request }) =>
  new Response(null, { status: 204, headers: { ...cors(request.headers.get('origin')), 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const back = request.headers.get('referer') || '';
  const reply = (status: number, data: Record<string, unknown>) =>
    wantsJson
      ? new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors(origin) } })
      : new Response(thanks(back, !!data.ok), { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

  const raw = await readBody(request);
  if (!raw) return reply(400, { ok: false, error: 'bad_request' });
  const ts = Number(raw.ts);
  if (clean(raw.website_url, 200) || (ts > 0 && Date.now() - ts < MIN_FILL_MS)) return reply(200, { ok: true });

  const client = await clientConfig(clean(raw.client, 64));
  if (!client || !CLIENT_ACTIVE.includes(client.status)) return reply(404, { ok: false, error: 'unknown_client' });
  if (!originAllowed(origin, client)) return reply(403, { ok: false, error: 'origin' });

  const contact = clean(raw.contact || raw.email || raw.phone, 120);
  const contactKind = kindOf(contact);
  const name = clean(raw.name, 80);
  if (!contactKind) return reply(422, { ok: false, error: 'contact' });

  // Any other field the client's form has (up to 8): kept as "label: value" lines.
  const extra = Object.entries(raw)
    .filter(([k, v]) => !KNOWN.has(k) && /^[\w -]{1,40}$/.test(k) && typeof v === 'string' && v.trim())
    .slice(0, 8)
    .map(([k, v]) => [k.replace(/[_-]+/g, ' '), clean(v, 300)] as [string, string]);

  const lead: ClientLead = {
    name, contact, contactKind,
    service: clean(raw.service, 120),
    town: clean(raw.town || raw.postcode, 80),
    message: clean(raw.message, 2000, true),
    extra,
    page: clean(raw.page, 200),
  };

  const id = crypto.randomUUID();
  const [sheet, notified] = await Promise.all([
    toSheet({
      id, step: 'full', client: client.id, receivedAt: new Date().toISOString(), lang: 'en', source: lead.page ? `web ${lead.page}`.slice(0, 60) : 'web',
      name, contact, contactKind, need: lead.service, town: lead.town,
      message: [lead.message, ...extra.map(([k, v]) => `${k}: ${v}`)].filter(Boolean).join('\n'),
    }),
    client.notifyEmail
      ? (() => { const m = CLIENT_MAIL.owner(client, lead); return sendMail({ to: client.notifyEmail, subject: m.subject, text: m.text, fromName: client.name, replyTo: contactKind === 'email' ? contact : undefined }); })()
      : Promise.resolve(false),
  ]);
  if (!sheet?.ok && !notified) {
    console.error('[k/lead] not delivered anywhere:', client.id, JSON.stringify(lead));
    return reply(502, { ok: false, error: 'not_delivered' });
  }

  let confirm = false;
  if (contactKind === 'email' && getSecret('LEAD_SENDS_CONFIRMATION') !== '0') {
    const m = CLIENT_MAIL.confirm(client, safeName(name));
    confirm = await sendMail({ to: contact, subject: m.subject, text: m.text, fromName: client.name, replyTo: client.notifyEmail || undefined });
  }
  return reply(200, { ok: true, confirm });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST, OPTIONS' } });
