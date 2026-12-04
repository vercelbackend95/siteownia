// POST /panel/api/zapytanie: changes one enquiry (status, next contact date, a note).
import type { APIRoute } from 'astro';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { updateEnquiry } from '../../../lib/panel-store';
import { STATUSES } from '../../../data/panel';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const id = String(b?.id || '').slice(0, 64);
  if (!id) return json(422, { ok: false, error: 'invalid' });
  const status = b?.status === undefined ? undefined : String(b.status);
  if (status !== undefined && !(STATUSES as readonly string[]).includes(status)) return json(422, { ok: false, error: 'status' });
  const next = b?.next === undefined ? undefined : String(b.next);
  if (next !== undefined && next !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(next)) return json(422, { ok: false, error: 'date' });
  const note = b?.note === undefined ? undefined : String(b.note).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, 1000);
  const r = await updateEnquiry({ id, status, next, note });
  return json(r.ok ? 200 : 502, r);
};
