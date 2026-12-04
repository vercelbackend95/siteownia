// POST /panel/api/wyloguj: ends the session on this device.
import type { APIRoute } from 'astro';
import { endSession, noStore } from '../../../lib/panel-auth';

export const prerender = false;

export const POST: APIRoute = ({ cookies }) => {
  endSession(cookies);
  return new Response(null, { status: 303, headers: { location: '/panel/', ...noStore } });
};
