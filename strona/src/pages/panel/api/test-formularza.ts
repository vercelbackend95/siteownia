// POST /panel/api/test-formularza: sends one test enquiry through the real form endpoint (/api/lead), the same
// way a visitor would, and records the result in the monitoring tab. The sheet files it as "Test" (hidden in the
// panel). A phone number from Ofcom's drama range, so no confirmation email or SMS goes to anyone.
import type { APIRoute } from 'astro';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { formTest, saveMonitor } from '../../../lib/monitor';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const r = await formTest(new URL(request.url).origin);
  await saveMonitor([r]);
  return json(200, { ok: r.ok, status: r.status, ms: r.ms, error: r.ok ? undefined : r.note, at: new Date().toISOString() });
};
