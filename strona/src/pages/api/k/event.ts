// POST /api/k/event: "+1" from a client's website (public/k/form.js): a page view or a tap on a phone, WhatsApp or
// email link. Counted per client and day in the sheet's "Zdarzenia" tab for the monthly report. No cookies, no IP,
// nothing about the visitor is kept. Body is text/plain JSON (sendBeacon), so browsers send it without a preflight.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { clientConfig, originAllowed, CLIENT_ACTIVE } from '../../../lib/client-config';

export const prerender = false;

const TYPES = ['view', 'tel', 'whatsapp', 'email'];
const done = (status = 204) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (!origin || /bot|crawl|spider/i.test(request.headers.get('user-agent') || '')) return done();
  let body: { client?: unknown; type?: unknown };
  try { body = JSON.parse((await request.text()).slice(0, 500)); } catch { return done(400); }
  const type = String(body.type || '');
  if (!TYPES.includes(type)) return done(400);
  const client = await clientConfig(String(body.client || ''));
  if (!client || !CLIENT_ACTIVE.includes(client.status) || !originAllowed(origin, client)) return done(403);
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (hook) {
    await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'event', client: client.id, type }), signal: AbortSignal.timeout(8000) })
      .catch((err) => console.error('[k/event]', err instanceof Error ? err.message : err));
  }
  return done();
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
