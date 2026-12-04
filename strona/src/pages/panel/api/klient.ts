// POST /panel/api/klient: adds a client ("Dodaj klienta") or changes one.
import type { APIRoute } from 'astro';
import { loggedIn, sameOrigin, json } from '../../../lib/panel-auth';
import { saveClient, type Client } from '../../../lib/panel-store';
import { CLIENT_PLANS, CLIENT_STATUSES } from '../../../data/panel';

export const prerender = false;

const txt = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const num = (v: unknown) => { const n = Math.round(Number(v) * 100) / 100; return Number.isFinite(n) && n >= 0 && n < 100000 ? n : 0; };

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies) || !sameOrigin(request)) return json(401, { ok: false, error: 'unauthorized' });
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return json(400, { ok: false, error: 'bad_request' });
  let site = txt(b.site, 200);
  if (site && !/^https?:\/\//i.test(site)) site = 'https://' + site;
  const client: Partial<Client> = {
    id: txt(b.id, 64) || undefined,
    name: txt(b.name, 120),
    person: txt(b.person, 80),
    contact: txt(b.contact, 120),
    site,
    plan: (CLIENT_PLANS as readonly string[]).includes(String(b.plan)) ? String(b.plan) : 'Inne',
    withWebsite: b.withWebsite === true || b.withWebsite === 'true',
    monthly: num(b.monthly),
    oneOff: num(b.oneOff),
    since: /^\d{4}-\d{2}-\d{2}$/.test(String(b.since)) ? String(b.since) : new Date().toISOString().slice(0, 10),
    status: (CLIENT_STATUSES as readonly string[]).includes(String(b.status)) ? String(b.status) : 'Wdrożenie',
    gbp: txt(b.gbp, 300),
    notes: txt(b.notes, 1000),
    lang: b.lang === 'pl' ? 'pl' : 'en',
    notifyEmail: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(txt(b.notifyEmail, 120)) ? txt(b.notifyEmail, 120) : '',
  };
  if (!client.name) return json(422, { ok: false, error: 'name' });
  const r = await saveClient(client);
  return json(r.ok ? 200 : 502, r);
};
