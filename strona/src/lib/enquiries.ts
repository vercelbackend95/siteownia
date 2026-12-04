// Shared pieces of the enquiry system: the lead list (Google Sheet via Apps Script, LEAD_WEBHOOK_URL),
// the key that guards the internal endpoints, and small cleaners.
import { timingSafeEqual } from 'node:crypto';
import { getSecret } from 'astro:env/server';

export type SheetAnswer = { ok: boolean; answer: Record<string, unknown> };

/** POSTs a record to the sheet. null: no sheet configured; otherwise whether it arrived and the script's JSON answer. */
export async function toSheet(record: Record<string, unknown>): Promise<SheetAnswer | null> {
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (!hook) return null;
  try {
    // Apps Script answers a POST with a 302 to the result; fetch follows it.
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    const answer = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    // The script answers {ok:true}; anything else (a Google login page, an error) means the row was not saved.
    const ok = res.ok && answer.ok === true;
    if (!ok) console.error(`[lead] sheet answered ${res.status} for ${record.id}`);
    return { ok, answer };
  } catch (err) {
    console.error(`[lead] sheet failed for ${record.id}:`, err instanceof Error ? err.message : err);
    return { ok: false, answer: {} };
  }
}

/** Internal endpoints (missed call, review request) need LEAD_INTERNAL_KEY in the x-siteownia-key header or ?key=. */
export function keyOk(request: Request): boolean {
  const want = getSecret('LEAD_INTERNAL_KEY') || '';
  if (want.length < 24) return false;
  const got = request.headers.get('x-siteownia-key') || new URL(request.url).searchParams.get('key') || '';
  const a = Buffer.from(got);
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** A name safe to put in an email we send to a typed-in address: no links, no domains. */
export const safeName = (name: string) =>
  name.replace(/https?:\/\/\S+|www\.\S+|\S+\.(com|co|uk|pl|net|org|io|ru|xyz|info|biz)\S*/gi, '').replace(/\s+/g, ' ').trim().slice(0, 40);

/** UK mobile in E.164 (+447…), or '' for anything else. SMS only go to UK mobiles (cost and SMS pumping fraud). */
export function ukMobile(raw: string): string {
  let d = String(raw || '').replace(/[^\d+]/g, '');
  if (d.startsWith('+44')) d = d.slice(3);
  else if (d.startsWith('0044')) d = d.slice(4);
  else if (d.startsWith('44') && d.length === 12) d = d.slice(2);
  else if (d.startsWith('0')) d = d.slice(1);
  return /^7\d{9}$/.test(d) ? `+44${d}` : '';
}

export const json = (status: number, data: Record<string, unknown>) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
