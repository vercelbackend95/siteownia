// Vercel Cron sends "Authorization: Bearer <CRON_SECRET>"; without CRON_SECRET (16+ characters) every cron is refused.
import { timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';

export function cronAuthorised(request: Request): boolean {
  const want = getSecret('CRON_SECRET') || '';
  if (want.length < 16) return false;
  const a = Buffer.from(request.headers.get('authorization') || '');
  const b = Buffer.from(`Bearer ${want}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const jsonOut = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
