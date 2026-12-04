// POST /panel/api/platnosc {id, action}: 'start' starts the monthly plan on the client's saved Direct Debit (when their
// website is published); 'cancel' ends it at the end of the period they already paid for. The webhook writes the rest.
import type { APIRoute } from 'astro';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { loadClient } from '../../../lib/panel-store';
import { cancelAtPeriodEnd, startSubscription } from '../../../lib/billing';
import { stripeReady } from '../../../lib/stripe';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const b = (await request.json().catch(() => null)) as { id?: string; action?: string } | null;
  if (!b?.id || !['cancel', 'start'].includes(String(b.action))) return json(400, { ok: false, error: 'bad_request' });
  if (!stripeReady()) return json(409, { ok: false, error: 'Stripe nie jest podłączony (STRIPE_SECRET_KEY)' });
  const { client } = await loadClient(String(b.id).slice(0, 64));
  if (!client) return json(404, { ok: false, error: 'nie ma takiego klienta' });
  try {
    if (b.action === 'start') return json(200, { ok: true, subscription: await startSubscription(client) });
    if (!client.stripeSubscription) return json(404, { ok: false, error: 'klient nie ma abonamentu w Stripe' });
    await cancelAtPeriodEnd(client.stripeSubscription);
    return json(200, { ok: true });
  } catch (err) {
    return json(502, { ok: false, error: err instanceof Error ? err.message : String(err) });
  }
};
