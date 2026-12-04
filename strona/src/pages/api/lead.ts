// POST /api/lead: the only on-demand route. Takes JSON (from the page script) or a plain form POST (no JavaScript).
// Validates, drops bots quietly (honeypot, too-fast fill), gives each enquiry an id so step 2 joins step 1, and
// forwards the lead as JSON to LEAD_WEBHOOK_URL. Without that variable the lead is only logged (preview builds).
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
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
  return `<!doctype html><html lang="${lang === 'pl' ? 'pl-GB' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(BUSINESS.name)}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F6EDE6;color:#2B0F18;font:17px/1.55 system-ui,sans-serif;padding:24px}main{max-width:520px}h1{font-size:28px;line-height:1.15;letter-spacing:-.02em;margin:0 0 10px}p{color:#6B4850;margin:0 0 22px}a{display:inline-flex;min-height:48px;align-items:center;padding:0 20px;border-radius:12px;background:#2B0F18;color:#F6EDE6;font-weight:600;text-decoration:none}</style></head><body><main><h1>${esc(title)}</h1>${body ? `<p>${esc(body)}</p>` : ''}<a href="${home}#quick">${back}</a></main></body></html>`;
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

  const hook = getSecret('LEAD_WEBHOOK_URL');
  let delivered = false;
  if (hook) {
    try {
      const res = await fetch(hook, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      delivered = res.ok;
      if (!res.ok) console.error(`[lead] webhook answered ${res.status} for ${lead.id}`);
    } catch (err) {
      console.error(`[lead] webhook failed for ${lead.id}:`, err instanceof Error ? err.message : err);
    }
    if (!delivered) return reply(502, { ok: false, error: 'not_delivered' });
  } else {
    console.log('[lead] LEAD_WEBHOOK_URL is not set, so this lead is only logged:', JSON.stringify(lead));
  }

  // "A confirmation is on its way to your email" shows only when the webhook really sends one.
  const confirm = delivered && contactKind === 'email' && getSecret('LEAD_SENDS_CONFIRMATION') === '1';
  return reply(200, { ok: true, id: lead.id, confirm }, name);
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
