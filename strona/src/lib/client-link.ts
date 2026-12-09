// The client's inbox link (/k/skrzynka/?k=<id>&t=<token>): no account and no password, the token is an HMAC of the
// client id keyed by PANEL_PASSWORD. Changing PANEL_PASSWORD changes every client's link (send them the new one
// from the panel). The panel shows the link after saving a client; the sheet keeps it for the morning emails.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';

const secret = () => getSecret('PANEL_PASSWORD') || '';

export function inboxToken(clientId: string): string {
  if (secret().length < 12) return '';
  return createHmac('sha256', 'siteownia-inbox|' + secret()).update(clientId).digest('base64url').slice(0, 32);
}

export function inboxLink(origin: string, clientId: string): string {
  const t = inboxToken(clientId);
  return t ? `${origin}/k/skrzynka/?k=${encodeURIComponent(clientId)}&t=${t}` : '';
}

export function inboxOk(clientId: string, token: string): boolean {
  const want = inboxToken(clientId);
  if (!want || !token) return false;
  const a = Buffer.from(want);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

// The client's payment link (/k/platnosc/?k=<id>&t=<token>): opens a page with the plan and a button that starts
// Stripe Checkout (Direct Debit). Same idea as the inbox link, a different key, so one link never opens the other.
export function payToken(clientId: string): string {
  if (secret().length < 12) return '';
  return createHmac('sha256', 'siteownia-pay|' + secret()).update(clientId).digest('base64url').slice(0, 32);
}

export function payLink(origin: string, clientId: string): string {
  const t = payToken(clientId);
  return t ? `${origin}/k/platnosc/?k=${encodeURIComponent(clientId)}&t=${t}` : '';
}

export function payOk(clientId: string, token: string): boolean {
  const want = payToken(clientId);
  if (!want || !token) return false;
  const a = Buffer.from(want);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** The client's panel (/k/panel/): the same token as the inbox, so one secret opens both. */
export function panelLink(origin: string, clientId: string): string {
  const t = inboxToken(clientId);
  return t ? `${origin}/k/panel/?k=${encodeURIComponent(clientId)}&t=${t}` : '';
}

/** The client's monthly web report (/k/raport/), printable as PDF: the same token again. */
export function reportLink(origin: string, clientId: string, ym: string): string {
  const t = inboxToken(clientId);
  return t ? `${origin}/k/raport/?k=${encodeURIComponent(clientId)}&t=${t}&m=${ym}` : '';
}
