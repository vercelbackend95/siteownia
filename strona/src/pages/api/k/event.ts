// POST /api/k/event: one hit from the tracker (public/k/t.js) on a client's website or on tradesbury.co.uk itself:
// a page view, a tap on a phone / WhatsApp / email link, a click on a main button, a form started or sent.
// Counted per client and day in DynamoDB (lib/metrics-store.ts): where the visit came from (Google, Maps, AI,
// social…), which page, phone or computer. No cookies; the IP is only mixed into a one-day hash for "unique
// visitors" and never stored. Body is text/plain JSON (sendBeacon), so browsers send it without a preflight.
// Without the metrics table (no AWS keys yet) client page views and taps still go to the sheet, for the old monthly
// email (lib/report.ts); once the table is connected the sheet gets nothing and the new reports (lib/reports.ts) run.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { clientConfig, originAllowed, CLIENT_ACTIVE } from '../../../lib/client-config';
import { classify, cleanLabel, cleanPath, countersFor, device, isBot, isEvent, ukDay } from '../../../lib/metrics';
import { recordHit, visitorHash, metricsReady } from '../../../lib/metrics-store';
import { OWN_CLIENT } from '../../../data/panel';
import { BUSINESS } from '../../../data/business';

export const prerender = false;

const SHEET_TYPES = ['view', 'tel', 'whatsapp', 'email'];
const done = (status = 204) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });
const ownHost = new URL(BUSINESS.siteUrl).hostname;

/** Tradesbury's own site counts only on its production domain (and on localhost while developing). */
function ownOrigin(origin: string): boolean {
  try {
    const h = new URL(origin).hostname.replace(/^www\./, '');
    return h === ownHost || (import.meta.env.DEV && h === 'localhost');
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const origin = request.headers.get('origin');
  const ua = request.headers.get('user-agent') || '';
  if (!origin || isBot(ua)) return done();
  let body: Record<string, unknown>;
  try { body = JSON.parse((await request.text()).slice(0, 2000)); } catch { return done(400); }
  // New tracker: {c, t, p, r, u, l}; the first form.js: {client, type}.
  const id = String(body.c ?? body.client ?? '');
  const type = String(body.t ?? body.type ?? '');
  if (!isEvent(type)) return done(400);

  const own = id === OWN_CLIENT;
  let sheetHook = '';
  if (own) {
    if (!ownOrigin(origin)) return done(403);
  } else {
    const client = await clientConfig(id);
    if (!client || !CLIENT_ACTIVE.includes(client.status) || !originAllowed(origin, client)) return done(403);
    sheetHook = metricsReady() ? '' : getSecret('LEAD_WEBHOOK_URL') || '';
  }

  let siteHost = '';
  try { siteHost = new URL(origin).hostname; } catch { /* checked above */ }
  const path = cleanPath(String(body.p || '/'));
  const day = ukDay();
  const entry = type === 'view' ? classify(String(body.r || '').slice(0, 500), String(body.u || '').slice(0, 60), siteHost) : null;
  const counters = countersFor({ type, path, entry, device: device(ua), label: type === 'cta' ? cleanLabel(String(body.l || '')) : undefined });
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || (() => { try { return clientAddress; } catch { return ''; } })();
  const visitor = type === 'view' && ip ? visitorHash(id, day, ip, ua) : undefined;

  await Promise.all([
    recordHit(id, day, counters, visitor),
    sheetHook && SHEET_TYPES.includes(type)
      ? fetch(sheetHook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'event', client: id, type }), signal: AbortSignal.timeout(8000) })
        .catch((err) => console.error('[k/event]', err instanceof Error ? err.message : err))
      : null,
  ]);
  return done();
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
