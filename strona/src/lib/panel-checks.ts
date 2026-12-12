// What the panel checks live: every page of the site, every client's site, the last Vercel deployments and which
// parts of the enquiry system are switched on. Reads only; never sends a lead, a mail or an SMS.
import { getSecret } from 'astro:env/server';
import { mailReady } from './aws';
import { BUSINESS, emptyFields } from '../data/business';
import { ENQUIRY } from '../data/zapytania';
import { pagesToCheck, VERCEL } from '../data/panel';

export type Probe = { label: string; url: string; status: number; ms: number; ok: boolean; noindex?: boolean; error?: string };

async function probe(label: string, url: string, expect = 200): Promise<Probe> {
  const t = Date.now();
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'TradesburyPanel/1.0' } });
    const type = res.headers.get('content-type') || '';
    const body = type.includes('text/html') ? await res.text() : (await res.arrayBuffer(), '');
    const noindex = type.includes('text/html') ? /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(body) : undefined;
    return { label, url, status: res.status, ms: Date.now() - t, ok: res.status === expect, noindex };
  } catch (err) {
    return { label, url, status: 0, ms: Date.now() - t, ok: false, error: err instanceof Error ? err.name === 'TimeoutError' ? 'brak odpowiedzi w 10 s' : err.message : String(err) };
  }
}

export function checkSite(origin: string): Promise<Probe[]> {
  return Promise.all(pagesToCheck().map((p) => probe(p.label, origin + p.path, p.expect)));
}

export function checkClientSites(sites: { id: string; site: string }[]): Promise<(Probe & { id: string })[]> {
  return Promise.all(
    sites.filter((s) => /^https?:\/\//.test(s.site)).map(async (s) => ({ id: s.id, ...(await probe(s.site, s.site)) })),
  );
}

export type Deploy = { id: string; state: string; created: number; message: string; branch: string; url: string; target: string };

/** Last production deployments (needs PANEL_VERCEL_TOKEN). Without the token: only the deployment serving this request. */
export async function deployments(): Promise<{ source: 'api' | 'env' | 'error'; error?: string; list: Deploy[] }> {
  const token = getSecret('PANEL_VERCEL_TOKEN');
  if (!token) {
    const sha = process.env.VERCEL_GIT_COMMIT_SHA || '';
    return {
      source: 'env',
      list: sha ? [{ id: process.env.VERCEL_DEPLOYMENT_ID || sha, state: 'READY', created: 0, message: process.env.VERCEL_GIT_COMMIT_MESSAGE || '', branch: process.env.VERCEL_GIT_COMMIT_REF || '', url: process.env.VERCEL_URL || '', target: process.env.VERCEL_ENV || '' }] : [],
    };
  }
  try {
    const q = new URLSearchParams({ projectId: VERCEL.project, teamId: VERCEL.team, limit: '6' });
    const res = await fetch(`https://api.vercel.com/v6/deployments?${q}`, { headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) return { source: 'error', error: `Vercel odpowiedział ${res.status}`, list: [] };
    const data = (await res.json()) as { deployments?: Record<string, any>[] };
    return {
      source: 'api',
      list: (data.deployments || []).map((d) => ({
        id: d.uid, state: d.readyState || d.state || '', created: d.created || d.createdAt || 0,
        message: d.meta?.githubCommitMessage || '', branch: d.meta?.githubCommitRef || '', url: d.url ? `https://${d.url}` : '', target: d.target || 'preview',
      })),
    };
  } catch (err) {
    return { source: 'error', error: err instanceof Error ? err.message : String(err), list: [] };
  }
}

export type Setting = { group: string; label: string; on: boolean; todo: string };

/** Which parts are switched on. Booleans only: the panel never shows a secret. */
/** What is switched on, as plain flags for the panel's service table (never the values). */
export function flags() {
  const has = (k: Parameters<typeof getSecret>[0]) => !!getSecret(k);
  const aws = has('LEAD_AWS_REGION') && has('LEAD_AWS_KEY_ID') && has('LEAD_AWS_SECRET');
  const key = (getSecret('LEAD_INTERNAL_KEY') || '').length >= 24;
  const stripeKey = getSecret('STRIPE_SECRET_KEY') || '';
  return {
    sheet: has('LEAD_WEBHOOK_URL'),
    ses: mailReady(),
    notify: mailReady() && has('LEAD_NOTIFY_TO'),
    sms: aws && has('LEAD_SMS_FROM') && key,
    ownReview: aws && !!ENQUIRY.reviewUrl && key,
    cron: (getSecret('CRON_SECRET') || '').length >= 16,
    stripe: /^(sk|rk)_(test|live)_/.test(stripeKey) ? (stripeKey.includes('_live_') ? 'live' : 'test') : '',
    stripeWebhook: has('STRIPE_WEBHOOK_SECRET'),
    whatsapp: false,
    indexable: BUSINESS.indexable,
  };
}
export type Flags = ReturnType<typeof flags>;

export function settings(): Setting[] {
  const has = (k: Parameters<typeof getSecret>[0]) => !!getSecret(k);
  const aws = has('LEAD_AWS_REGION') && has('LEAD_AWS_KEY_ID') && has('LEAD_AWS_SECRET');
  const empty = emptyFields();
  return [
    { group: 'Panel', label: 'Hasło do panelu', on: (getSecret('PANEL_PASSWORD') || '').length >= 12, todo: 'Vercel → Environment Variables: PANEL_PASSWORD (min. 12 znaków, najlepiej 20+).' },
    { group: 'Panel', label: 'Wdrożenia z Vercela', on: has('PANEL_VERCEL_TOKEN'), todo: 'Vercel → Account Settings → Tokens: token tylko do odczytu → PANEL_VERCEL_TOKEN.' },
    { group: 'Zapytania', label: 'Arkusz zapytań', on: has('LEAD_WEBHOOK_URL'), todo: 'system-zapytan/README.md, krok 1 (można już teraz).' },
    { group: 'Zapytania', label: 'Maile z domeny (Resend)', on: mailReady(), todo: 'system-zapytan/README.md, krok 2: RESEND_API_KEY + LEAD_MAIL_FROM.' },
    { group: 'Zapytania', label: 'Powiadomienia do mnie', on: mailReady() && has('LEAD_NOTIFY_TO'), todo: 'LEAD_NOTIFY_TO na Vercelu (README, krok 2.5).' },
    { group: 'Zapytania', label: 'Potwierdzenie dla klienta', on: mailReady() && getSecret('LEAD_SENDS_CONFIRMATION') !== '0', todo: 'Działa razem z Resend; LEAD_SENDS_CONFIRMATION=0 je wyłącza.' },
    { group: 'Zapytania', label: 'SMS po nieodebranym', on: aws && has('LEAD_SMS_FROM') && (getSecret('LEAD_INTERNAL_KEY') || '').length >= 24, todo: 'README, krok 3 (po zakupie numeru UK).' },
    { group: 'Zapytania', label: 'Prośby o opinię', on: aws && !!ENQUIRY.reviewUrl && (getSecret('LEAD_INTERNAL_KEY') || '').length >= 24, todo: 'Link do opinii w data/zapytania.ts (reviewUrl) + LEAD_INTERNAL_KEY.' },
    { group: 'Strona', label: 'Monitoring co godzinę + alert', on: (getSecret('CRON_SECRET') || '').length >= 16 && has('LEAD_WEBHOOK_URL'), todo: 'Vercel: CRON_SECRET (min. 16 znaków) + arkusz. Alerty idą mailem z arkusza (Twój Gmail).' },
    { group: 'Klienci', label: 'Formularze na stronach klientów', on: has('LEAD_WEBHOOK_URL'), todo: 'Działają po podłączeniu arkusza; maile do klientów po włączeniu SES.' },
    { group: 'Klienci', label: (getSecret('STRIPE_SECRET_KEY') || '').includes('_live_') ? 'Płatności Stripe (na żywo)' : 'Płatności Stripe (test)', on: /^(sk|rk)_(test|live)_/.test(getSecret('STRIPE_SECRET_KEY') || '') && has('STRIPE_WEBHOOK_SECRET'), todo: 'klienci/README.md, „Płatności (Stripe)”: STRIPE_SECRET_KEY + STRIPE_WEBHOOK_SECRET na Vercelu.' },
    { group: 'Strona', label: 'Strona widoczna w Google', on: BUSINESS.indexable, todo: 'Po D0: indexable: true w data/business.ts.' },
    { group: 'Strona', label: empty.length ? `Dane firmy (puste: ${empty.length})` : 'Dane firmy', on: !empty.length, todo: empty.length ? 'Uzupełnij w data/business.ts: ' + empty.join(', ') : '' },
  ];
}
