// GET /panel/api/dane: enquiries, clients and settings for the panel (logged in only).
import type { APIRoute } from 'astro';
import { loggedIn, json } from '../../../lib/panel-auth';
import { loadAll } from '../../../lib/panel-store';
import { settings, flags } from '../../../lib/panel-checks';
import { payLink } from '../../../lib/client-link';
import { stripeReady, stripeTest } from '../../../lib/stripe';

export const prerender = false;

export const GET: APIRoute = async ({ cookies, url }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  const data = await loadAll();
  // Each client's payment link (/k/platnosc/), computed here: it is an HMAC, so the sheet does not keep it.
  const clients = data.clients.map((c) => ({ ...c, payLink: payLink(url.origin, c.id) }));
  const stripe = stripeReady() ? (stripeTest() ? 'test' : 'live') : '';
  return json(200, { ok: true, ...data, clients, stripe, flags: flags(), settings: settings(), now: new Date().toISOString() });
};
