// POST /panel/api/test-formularza: sends one test enquiry through the real form endpoint (/api/lead), the same
// way a visitor would. The sheet files it as "Test" (hidden in the panel); the notification mail says TEST.
// A phone number from Ofcom's drama range, so no confirmation email or SMS goes to anyone.
import type { APIRoute } from 'astro';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const origin = new URL(request.url).origin;
  const t = Date.now();
  try {
    const res = await fetch(`${origin}/api/lead`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ step: 'full', lang: 'pl', source: 'panel-test', name: 'TEST z panelu', contact: '07700 900000', need: 'other', message: 'Test formularza z panelu. Nic nie rób.', ts: t - 10000 }),
      signal: AbortSignal.timeout(20000),
    });
    const answer = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    return json(200, { ok: res.ok && answer.ok === true, status: res.status, ms: Date.now() - t, error: answer.error || undefined, at: new Date().toISOString() });
  } catch (err) {
    return json(200, { ok: false, status: 0, ms: Date.now() - t, error: err instanceof Error ? err.message : String(err), at: new Date().toISOString() });
  }
};
