// POST /panel/api/logowanie (form): password → session cookie → back to /panel/.
import type { APIRoute } from 'astro';
import { passwordOk, startSession, sameOrigin, noStore } from '../../../lib/panel-auth';

export const prerender = false;

const back = (to: string) => new Response(null, { status: 303, headers: { location: to, ...noStore } });

export const POST: APIRoute = async ({ cookies, request }) => {
  if (!sameOrigin(request)) return back('/panel/?blad=1');
  const form = await request.formData().catch(() => null);
  const typed = String(form?.get('haslo') || '').slice(0, 200);
  if (!passwordOk(typed)) {
    // A slow wrong answer makes guessing expensive (there is no account to lock).
    await new Promise((r) => setTimeout(r, 1200));
    return back('/panel/?blad=1');
  }
  startSession(cookies, new URL(request.url).protocol === 'https:');
  return back('/panel/');
};
