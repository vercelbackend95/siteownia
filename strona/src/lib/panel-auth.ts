// Login for /panel/: one password (PANEL_PASSWORD), a signed cookie, no accounts and no database.
// The cookie is "<expiry>.<HMAC>" keyed by the password, so changing the password logs every device out.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getSecret } from 'astro:env/server';

export const COOKIE = 'so_panel';
const DAYS = 30;

const password = () => getSecret('PANEL_PASSWORD') || '';

/** Local `npm run dev` without PANEL_PASSWORD opens the panel without a login; production never does. */
export const devOpen = () => import.meta.env.DEV && !password();
/** Production without a password (or with a short one): the panel stays locked. */
export const passwordSet = () => password().length >= 12;

const key = () => createHash('sha256').update('siteownia-panel|' + password()).digest();
const sign = (exp: string) => createHmac('sha256', key()).update(exp).digest('base64url');

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function loggedIn(cookies: AstroCookies): boolean {
  if (devOpen()) return true;
  if (!passwordSet()) return false;
  const [exp, mac] = (cookies.get(COOKIE)?.value || '').split('.');
  if (!exp || !mac || Number(exp) < Date.now()) return false;
  return same(mac, sign(exp));
}

export function passwordOk(typed: string): boolean {
  if (!passwordSet()) return false;
  // Compare hashes, so the comparison takes the same time whatever the length typed.
  const h = (s: string) => createHash('sha256').update(s).digest('hex');
  return same(h(typed), h(password()));
}

export function startSession(cookies: AstroCookies, secure: boolean) {
  const exp = String(Date.now() + DAYS * 864e5);
  cookies.set(COOKIE, `${exp}.${sign(exp)}`, { path: '/panel', httpOnly: true, secure, sameSite: 'strict', maxAge: DAYS * 86400 });
}

export function endSession(cookies: AstroCookies) {
  cookies.delete(COOKIE, { path: '/panel' });
}

/** Writes from the panel must come from the panel's own page (on top of the SameSite=Strict cookie).
 *  Our pages set referrer policy no-referrer, so a browser sends "Origin: null" with a plain form POST (login, logout,
 *  the payment button). Then Sec-Fetch-Site, which every current browser sends, tells whether it came from this site. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin === 'null') return request.headers.get('sec-fetch-site') === 'same-origin';
  return !origin || origin === new URL(request.url).origin;
}

export const noStore = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };

export const json = (status: number, data: unknown) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...noStore } });
