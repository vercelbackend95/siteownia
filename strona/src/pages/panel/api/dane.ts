// GET /panel/api/dane: enquiries, clients and settings for the panel (logged in only).
import type { APIRoute } from 'astro';
import { loggedIn, json } from '../../../lib/panel-auth';
import { loadAll } from '../../../lib/panel-store';
import { settings } from '../../../lib/panel-checks';

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  const data = await loadAll();
  return json(200, { ok: true, ...data, settings: settings(), now: new Date().toISOString() });
};
