// POST /k/skrzynka/api: a change from a client's inbox (status, next contact date, a note). The link's token
// proves which client it is; the sheet then refuses any enquiry that is not that client's.
import type { APIRoute } from 'astro';
import { sameOrigin, json } from '../../../lib/panel-auth';
import { inboxOk } from '../../../lib/client-link';
import { updateEnquiry } from '../../../lib/panel-store';
import { STATUSES } from '../../../data/panel';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json(403, { ok: false, error: 'origin' });
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const k = String(b?.k || '').slice(0, 64);
  if (!b || !inboxOk(k, String(b.t || ''))) return json(401, { ok: false, error: 'link' });
  const id = String(b.id || '').slice(0, 64);
  const status = b.status === undefined ? undefined : String(b.status);
  if (!id || (status !== undefined && !(STATUSES as readonly string[]).includes(status))) return json(422, { ok: false, error: 'invalid' });
  const next = b.next === undefined ? undefined : String(b.next);
  if (next !== undefined && next !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(next)) return json(422, { ok: false, error: 'date' });
  const note = b.note === undefined ? undefined : String(b.note).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, 1000);
  const r = await updateEnquiry({ id, status, next, note, client: k });
  return json(r.ok ? 200 : 502, r);
};
