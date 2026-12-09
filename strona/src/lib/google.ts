// Google APIs for the reports, without any Google library: a service account signs its own JWT (RS256 with
// node:crypto), trades it for an access token, and calls the REST endpoints with fetch.
// GOOGLE_SERVICE_ACCOUNT = the service account's JSON key (as downloaded, or base64 of it). Unset: nothing is called.
// The service account sees only what it was added to: a client's Search Console property (as a user) or GA4
// property (as a viewer). Nobody signs in with OAuth and Google has nothing to verify.
import { createSign } from 'node:crypto';
import { getSecret } from 'astro:env/server';

type Key = { client_email: string; private_key: string; token_uri?: string };

export const SCOPES = {
  searchConsole: 'https://www.googleapis.com/auth/webmasters.readonly',
  analytics: 'https://www.googleapis.com/auth/analytics.readonly',
};

function key(): Key | null {
  const raw = (getSecret('GOOGLE_SERVICE_ACCOUNT') || '').trim();
  if (!raw) return null;
  try {
    const k = JSON.parse(raw.startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8')) as Key;
    return k.client_email && k.private_key ? { ...k, private_key: k.private_key.replace(/\\n/g, '\n') } : null;
  } catch {
    console.error('[google] GOOGLE_SERVICE_ACCOUNT is not valid JSON (or base64 of it)');
    return null;
  }
}

export const googleReady = () => !!key();
/** The address to add as a user in Search Console / GA4 (shown in the panel). */
export const serviceEmail = () => key()?.client_email || '';

/** Only for local tests: another host instead of the Google APIs. */
const base = (real: string) => getSecret('GOOGLE_API_ENDPOINT') || real;

const tokens = new Map<string, { token: string; exp: number }>();

export class GoogleError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function token(scope: string): Promise<string> {
  const k = key();
  if (!k) throw new GoogleError(0, 'GOOGLE_SERVICE_ACCOUNT is not set');
  const hit = tokens.get(scope);
  if (hit && hit.exp > Date.now() + 60_000) return hit.token;
  const now = Math.floor(Date.now() / 1000);
  const aud = k.token_uri || 'https://oauth2.googleapis.com/token';
  const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: k.client_email, scope, aud, iat: now, exp: now + 3600 })}`;
  const sig = createSign('RSA-SHA256').update(unsigned).sign(k.private_key, 'base64url');
  const res = await fetch(base('https://oauth2.googleapis.com') + '/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
    signal: AbortSignal.timeout(10000),
  });
  const a = (await res.json().catch(() => ({}))) as { access_token?: string; expires_in?: number; error_description?: string; error?: string };
  if (!res.ok || !a.access_token) throw new GoogleError(res.status, `token: ${a.error_description || a.error || res.status}`);
  tokens.set(scope, { token: a.access_token, exp: Date.now() + (a.expires_in || 3600) * 1000 });
  return a.access_token;
}

/** One API call with a retry on 429 / 5xx (back-off 1 s, 3 s). */
export async function googleCall<T>(scope: string, url: string, body?: unknown): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { authorization: `Bearer ${await token(scope)}`, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(25000),
    });
    if (res.ok) return (await res.json()) as T;
    const text = (await res.text()).slice(0, 300);
    if ((res.status === 429 || res.status >= 500) && attempt < 2) { await new Promise((r) => setTimeout(r, attempt ? 3000 : 1000)); continue; }
    let msg = text;
    try { msg = (JSON.parse(text) as { error?: { message?: string } }).error?.message || text; } catch { /* plain text */ }
    throw new GoogleError(res.status, msg);
  }
}

// ---------- Search Console ----------

const GSC = () => base('https://searchconsole.googleapis.com') + '/webmasters/v3';

/** Properties the service account can read ("sc-domain:x.co.uk", "https://x.co.uk/"). */
export async function gscSites(): Promise<string[]> {
  const a = await googleCall<{ siteEntry?: { siteUrl: string; permissionLevel: string }[] }>(SCOPES.searchConsole, `${GSC()}/sites`);
  return (a.siteEntry || []).filter((s) => s.permissionLevel !== 'siteUnverifiedUser').map((s) => s.siteUrl);
}

export type GscQuery = { startDate: string; endDate: string; dimensions: ('date' | 'query' | 'page' | 'device' | 'country')[]; rowLimit?: number; startRow?: number };

/** searchAnalytics.query, all pages of rows (up to 100k). dataState "all" includes the freshest (still partial) days. */
export async function gscQuery(site: string, q: GscQuery) {
  type Row = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };
  const rows: Row[] = [];
  for (let start = 0; start < 100_000; start += 25_000) {
    const a = await googleCall<{ rows?: Row[] }>(SCOPES.searchConsole, `${GSC()}/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
      ...q, rowLimit: 25_000, startRow: start, dataState: 'all', type: 'web',
    });
    rows.push(...(a.rows || []));
    if (!a.rows || a.rows.length < 25_000) break;
  }
  return rows;
}
