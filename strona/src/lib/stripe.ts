// Stripe without the SDK: form-encoded calls to the REST API and the webhook signature check.
// STRIPE_SECRET_KEY (sk_test_… while testing, sk_live_… later) and STRIPE_WEBHOOK_SECRET (whsec_…) live only on Vercel.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';

export const stripeReady = () => /^(sk|rk)_(test|live)_/.test(getSecret('STRIPE_SECRET_KEY') || '');
export const stripeTest = () => (getSecret('STRIPE_SECRET_KEY') || '').includes('_test_');

/** { a: { b: [1, 2] } } → a[b][0]=1&a[b][1]=2, the way Stripe reads nested parameters. */
function encode(value: unknown, prefix: string, out: URLSearchParams) {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) value.forEach((v, i) => encode(v, `${prefix}[${i}]`, out));
  else if (typeof value === 'object') for (const [k, v] of Object.entries(value as Record<string, unknown>)) encode(v, prefix ? `${prefix}[${k}]` : k, out);
  else out.append(prefix, String(value));
}

export type StripeObject = Record<string, any>;

export async function stripe(method: 'GET' | 'POST' | 'DELETE', path: string, params: Record<string, unknown> = {}): Promise<StripeObject> {
  const key = getSecret('STRIPE_SECRET_KEY') || '';
  if (!stripeReady()) throw new Error('brak STRIPE_SECRET_KEY');
  const body = new URLSearchParams();
  encode(params, '', body);
  const url = `https://api.stripe.com/v1/${path}${method === 'GET' && body.size ? `?${body}` : ''}`;
  const res = await fetch(url, {
    method,
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/x-www-form-urlencoded' },
    body: method === 'GET' ? undefined : body,
    signal: AbortSignal.timeout(20000),
  });
  const data = (await res.json().catch(() => ({}))) as StripeObject;
  if (!res.ok) throw new Error(data?.error?.message || `Stripe ${res.status}`);
  return data;
}

/** Checks the Stripe-Signature header (t=…,v1=…) against the raw body; events older than 5 minutes are refused. */
export function verifyWebhook(raw: string, header: string | null): boolean {
  const secret = getSecret('STRIPE_WEBHOOK_SECRET') || '';
  if (!secret || !header) return false;
  const parts = header.split(',').map((p) => p.split('='));
  const t = parts.find(([k]) => k === 't')?.[1] || '';
  const sigs = parts.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!/^\d+$/.test(t) || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const want = Buffer.from(createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex'));
  return sigs.some((s) => { const b = Buffer.from(s); return b.length === want.length && timingSafeEqual(b, want); });
}
