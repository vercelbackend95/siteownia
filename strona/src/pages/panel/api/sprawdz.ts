// GET /panel/api/sprawdz: opens every page of the site and every client's site, reads the last deployments.
import type { APIRoute } from 'astro';
import { loggedIn, json } from '../../../lib/panel-auth';
import { loadAll } from '../../../lib/panel-store';
import { checkSite, checkClientSites, deployments } from '../../../lib/panel-checks';

export const prerender = false;

export const GET: APIRoute = async ({ cookies, request }) => {
  if (!loggedIn(cookies)) return json(401, { ok: false, error: 'unauthorized' });
  const origin = new URL(request.url).origin;
  const data = await loadAll();
  const clientSites = data.source === 'sample' ? [] : data.clients.filter((c) => c.status !== 'Odszedł');
  const [site, clients, deploys] = await Promise.all([checkSite(origin), checkClientSites(clientSites), deployments()]);
  return json(200, { ok: true, origin, site, clients, deploys, at: new Date().toISOString() });
};
