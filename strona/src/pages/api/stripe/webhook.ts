// POST /api/stripe/webhook: Stripe tells me about payments. Only signed events (STRIPE_WEBHOOK_SECRET) are read;
// each one updates the client's payment status in the sheet (lib/billing.ts). Stripe retries anything that is not 2xx,
// and the sheet logs each payment once, so a retry never counts a payment twice.
import type { APIRoute } from 'astro';
import { verifyWebhook } from '../../../lib/stripe';
import { handleEvent } from '../../../lib/billing';

export const prerender = false;

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const raw = await request.text();
  if (raw.length > 512_000 || !verifyWebhook(raw, request.headers.get('stripe-signature'))) return reply(400, { ok: false, error: 'signature' });
  let ev: Record<string, any>;
  try { ev = JSON.parse(raw); } catch { return reply(400, { ok: false, error: 'bad_json' }); }
  try {
    const note = await handleEvent(ev);
    console.log(`[stripe] ${ev.type} ${ev.id}: ${note}`);
    return reply(200, { ok: true, note });
  } catch (err) {
    // 500 makes Stripe try again later (e.g. when the sheet was busy).
    console.error(`[stripe] ${ev.type} ${ev.id}:`, err);
    return reply(500, { ok: false, error: 'retry' });
  }
};
