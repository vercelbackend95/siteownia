// POST /k/platnosc/start (the button on /k/platnosc/): a fresh Stripe Checkout session for the client, then a redirect.
import type { APIRoute } from 'astro';
import { payOk, payLink } from '../../../lib/client-link';
import { sameOrigin } from '../../../lib/panel-auth';
import { loadClient } from '../../../lib/panel-store';
import { canStart, startCheckout } from '../../../lib/billing';
import { stripeReady } from '../../../lib/stripe';
import { BILLING } from '../../../data/panel';

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const origin = new URL(request.url).origin;
  if (!sameOrigin(request)) return new Response('Forbidden', { status: 403 });
  const fd = await request.formData().catch(() => null);
  const k = String(fd?.get('k') || '');
  const t = String(fd?.get('t') || '');
  if (!payOk(k, t)) return new Response('Not found', { status: 404 });
  const back = payLink(origin, k);
  const { client } = await loadClient(k);
  if (!client || !stripeReady() || !(canStart(client) || client.billing === BILLING.failed)) return redirect(back, 303);
  try {
    const url = await startCheckout(client, origin);
    if (url.startsWith('https://checkout.stripe.com/')) return redirect(url, 303);
    throw new Error('no url');
  } catch (err) {
    console.error('[platnosc]', k, err);
    return redirect(`${back}&blad=1`, 303);
  }
};
