// POST /api/lead. Takes JSON (from the page script) or a plain form POST (no JavaScript).
// Validates, drops bots quietly (honeypot, too-fast fill), gives each enquiry an id so step 2 joins step 1, then
// (system zapytań, see system-zapytan/README.md): saves the lead to the sheet (LEAD_WEBHOOK_URL), emails Bartek
// (LEAD_NOTIFY_TO, else ENQUIRY.notifyTo) and emails the visitor a confirmation through Amazon SES.
// Without SES, Bartek's email goes out with the sheet row: the Apps Script sends it from his Gmail (lead.notify).
// Nothing configured: the lead is only logged.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { mailReady, sendMail } from '../../lib/aws';
import { toSheet, safeName } from '../../lib/enquiries';
import { confirmHtml } from '../../lib/mail-html';
import { ENQUIRY, MAIL, ownerMail } from '../../data/zapytania';
import { CONTENT, NEED_KEYS } from '../../data/content';
import { BUSINESS } from '../../data/business';
import { PLAN_IDS, ADDON_IDS } from '../../data/pricing';

export const prerender = false;

const MIN_FILL_MS = 2500;
const LIMITS: Record<string, number> = { name: 80, contact: 120, business: 120, town: 80, site: 200, heard: 80, message: 2000, source: 20, mode: 10 };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const clean = (v: unknown, max: number, multiline = false) =>
  String(v ?? '').replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

const kindOf = (v: string) => {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'email';
  if (/^[\d\s+().-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) return 'phone';
  return '';
};

const list = (v: unknown, allowed: readonly string[]) =>
  (Array.isArray(v) ? v : v ? [v] : []).map(String).filter((x) => allowed.includes(x)).slice(0, allowed.length);

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const type = request.headers.get('content-type') || '';
  try {
    if (type.includes('application/json')) return (await request.json()) as Record<string, unknown>;
    if (type.includes('application/x-www-form-urlencoded') || type.includes('multipart/form-data')) {
      const fd = await request.formData();
      const out: Record<string, unknown> = {};
      for (const key of new Set(fd.keys())) {
        const all = fd.getAll(key).map(String);
        out[key] = key === 'plans' || key === 'addons' ? all : all[0];
      }
      return out;
    }
  } catch { /* falls through to null */ }
  return null;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);

// The page a visitor sees after a form POST without JavaScript.
function page(lang: 'pl' | 'en', ok: boolean, name = '') {
  const c = CONTENT[lang];
  const home = BUSINESS.pages.home[lang];
  const title = ok ? c.form.okTitle.replace('{name}', name || '').replace(/,\s*\./, '.') : c.form.errNetwork + '.';
  const body = ok ? c.form.okReply : (BUSINESS.email ? `${c.form.errNetworkOr} ${BUSINESS.email}` : '');
  const back = lang === 'pl' ? 'Wróć na stronę' : 'Back to the site';
  return `<!doctype html><html lang="${lang === 'pl' ? 'pl-GB' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(BUSINESS.name)}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FFFFFF;color:#000000;font:17px/1.55 system-ui,sans-serif;padding:24px}main{max-width:520px}h1{font-size:28px;line-height:1.15;letter-spacing:-.02em;margin:0 0 10px}p{color:#4D4D4D;margin:0 0 22px}a{display:inline-flex;min-height:48px;align-items:center;padding:0 20px;border-radius:12px;background:#000000;color:#FFFFFF;font-weight:600;text-decoration:none}</style></head><body><main><h1>${esc(title)}</h1>${body ? `<p>${esc(body)}</p>` : ''}<a href="${home}#quick">${back}</a></main></body></html>`;
}

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const raw = await readBody(request);
  const lang: 'pl' | 'en' = raw?.lang === 'pl' ? 'pl' : 'en';
  const reply = (status: number, data: Record<string, unknown>, name = '') =>
    wantsJson
      ? new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })
      : new Response(page(lang, !!data.ok, name), { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

  if (!raw) return reply(400, { ok: false, error: 'bad_request' });

  // Bots: answer as if it worked, keep nothing.
  const ts = Number(raw.ts);
  if (clean(raw.website_url, 200) || (ts > 0 && Date.now() - ts < MIN_FILL_MS)) {
    return reply(200, { ok: true, id: crypto.randomUUID(), confirm: false });
  }

  const step = raw.step === '1' || raw.step === '2' ? raw.step : 'full';
  const name = clean(raw.name, LIMITS.name);
  const contact = clean(raw.contact, LIMITS.contact);
  const contactKind = kindOf(contact);
  if (step === '2' ? !UUID.test(String(raw.id || '')) : !name || !contactKind) {
    return reply(422, { ok: false, error: 'invalid' });
  }

  const lead = {
    id: step === '2' ? String(raw.id) : crypto.randomUUID(),
    step,
    receivedAt: new Date().toISOString(),
    lang,
    source: clean(raw.source, LIMITS.source),
    need: NEED_KEYS.includes(raw.need as never) ? String(raw.need) : '',
    name,
    contact,
    contactKind,
    business: clean(raw.business, LIMITS.business),
    town: clean(raw.town, LIMITS.town),
    site: clean(raw.site, LIMITS.site),
    heard: clean(raw.heard, LIMITS.heard),
    plans: list(raw.plans, PLAN_IDS),
    addons: list(raw.addons, ADDON_IDS),
    planMode: raw.mode === 'without' ? 'without-website' : 'with-website',
    message: clean(raw.message, LIMITS.message, true),
  };

  // The sheet and Bartek's email: the lead counts as delivered if either one has it.
  // With Resend or SES the email goes straight out from my domain, side by side with the sheet; without them the
  // sheet's script sends it from Gmail (lands in spam more often).
  // The weekly form test (source panel-test) emails nobody.
  const notifyTo = lead.source === 'panel-test' ? '' : getSecret('LEAD_NOTIFY_TO') || ENQUIRY.notifyTo;
  const owner = ownerMail(lead);
  const ownerNote = { to: notifyTo, subject: owner.subject, text: owner.text, replyTo: contactKind === 'email' ? contact : undefined };
  const viaSes = !!(notifyTo && mailReady()); // Resend or SES
  const [sheet, sesSent] = await Promise.all([
    toSheet(viaSes || !notifyTo ? lead : { ...lead, notify: ownerNote }),
    viaSes ? sendMail(ownerNote) : Promise.resolve(null),
  ]);
  const notified = viaSes ? sesSent : sheet?.ok ? sheet.answer.mailed === true : null;
  if (sheet?.ok && !viaSes && notifyTo && !notified) {
    console.error(`[lead] saved to the sheet, but no email to ${notifyTo} (sheet script out of date?) for ${lead.id}`);
  }
  if (sheet === null && !viaSes) {
    console.log('[lead] no sheet and no notification set, so this lead is only logged:', JSON.stringify(lead));
  } else if (!sheet?.ok && !notified) {
    console.error('[lead] not delivered anywhere:', JSON.stringify(lead));
    return reply(502, { ok: false, error: 'not_delivered' });
  }

  // The visitor's confirmation (HTML + text): once per enquiry (step 1 or the full form, never the step-2 top-up),
  // email only. Replies go to LEAD_MAIL_FROM (hello@tradesbury.co.uk, forwarded by Cloudflare Email Routing).
  // "A confirmation is on its way" shows on the page only when SES really accepted it.
  let confirm = false;
  if (contactKind === 'email' && step !== '2' && getSecret('LEAD_SENDS_CONFIRMATION') !== '0') {
    const t = MAIL[lang];
    // Only the name (links stripped) and the chosen need go back: free text from the form never does, so the form
    // cannot be used to send someone else a message through my address.
    const html = confirmHtml(lang, { name: safeName(name), need: lead.need });
    confirm = await sendMail({ to: contact, subject: t.confirmSubject, text: t.confirm(safeName(name)), html });
  }
  return reply(200, { ok: true, id: lead.id, confirm }, name);
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
