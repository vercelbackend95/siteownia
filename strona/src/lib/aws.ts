// Two AWS calls for the enquiry system, signed with Signature Version 4 by hand (no SDK, no new dependency):
// Amazon SES v2 for email and AWS End User Messaging SMS (pinpoint-sms-voice-v2) for text messages.
// Credentials come from LEAD_AWS_* (Vercel reserves the plain AWS_* names). Unset: every send returns false.
import { createHash, createHmac } from 'node:crypto';
import { getSecret } from 'astro:env/server';

export type AwsCreds = { region: string; keyId: string; secret: string };

export function awsCreds(): AwsCreds | null {
  const region = getSecret('LEAD_AWS_REGION') || 'eu-west-2';
  const keyId = getSecret('LEAD_AWS_KEY_ID');
  const secret = getSecret('LEAD_AWS_SECRET');
  return keyId && secret ? { region, keyId, secret } : null;
}

const sha256 = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex');
const hmac = (key: string | Buffer, s: string) => createHmac('sha256', key).update(s, 'utf8').digest();

/** Signs a request in place: returns the headers to send (host is set by fetch from the URL). Exported for the test. */
export function signV4(opts: {
  method: string; url: string; service: string; region: string; keyId: string; secret: string;
  headers?: Record<string, string>; body?: string; now?: Date;
}): Record<string, string> {
  const url = new URL(opts.url);
  const body = opts.body ?? '';
  const amzDate = (opts.now ?? new Date()).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const day = amzDate.slice(0, 8);
  const headers: Record<string, string> = { ...(opts.headers ?? {}), host: url.host, 'x-amz-date': amzDate };
  const names = Object.keys(headers).map((h) => h.toLowerCase()).sort();
  const lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), String(v).trim().replace(/\s+/g, ' ')]));
  const canonicalHeaders = names.map((h) => `${h}:${lower[h]}\n`).join('');
  const signedHeaders = names.join(';');
  const path = url.pathname.split('/').map((seg) => encodeURIComponent(decodeURIComponent(seg))).join('/') || '/';
  const query = [...url.searchParams.entries()]
    .map(([k, v]) => [encodeURIComponent(k), encodeURIComponent(v)])
    .sort(([a, x], [b, y]) => (a === b ? (x < y ? -1 : 1) : a < b ? -1 : 1))
    .map(([k, v]) => `${k}=${v}`).join('&');
  const canonical = [opts.method, path, query, canonicalHeaders, signedHeaders, sha256(body)].join('\n');
  const scope = `${day}/${opts.region}/${opts.service}/aws4_request`;
  const toSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonical)].join('\n');
  const kDate = hmac('AWS4' + opts.secret, day);
  const kSigning = hmac(hmac(hmac(kDate, opts.region), opts.service), 'aws4_request');
  const signature = createHmac('sha256', kSigning).update(toSign, 'utf8').digest('hex');
  const out = { ...headers };
  delete out.host;
  out.authorization = `AWS4-HMAC-SHA256 Credential=${opts.keyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
  return out;
}

async function awsPost(c: AwsCreds, service: string, url: string, headers: Record<string, string>, payload: unknown, label: string) {
  const body = JSON.stringify(payload);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: signV4({ method: 'POST', url, service, region: c.region, keyId: c.keyId, secret: c.secret, headers, body }),
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`[aws] ${label} answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return res.ok;
  } catch (err) {
    console.error(`[aws] ${label} failed:`, err instanceof Error ? err.message : err);
    return false;
  }
}

// fromName: another display name on the same verified address (emails sent for a client: "TJ Plumbing").
export type Mail = { to: string; subject: string; text: string; html?: string; replyTo?: string; fromName?: string };

/** Whether emails can go out from my own domain: LEAD_MAIL_FROM plus Resend (RESEND_API_KEY) or SES (LEAD_AWS_*). */
export function mailReady(): boolean {
  return !!getSecret('LEAD_MAIL_FROM') && (!!getSecret('RESEND_API_KEY') || !!awsCreds());
}

const displayFrom = (from: string, fromName?: string) =>
  fromName ? `"${fromName.replace(/["\\<>\r\n]/g, '')}" <${(from.match(/<([^>]+)>/) || [, from])[1]!.trim()}>` : from;

/** Resend (resend.com): one HTTPS call, free up to 3,000 emails a month. The domain is verified in Resend. */
async function sendResend(key: string, from: string, m: Mail): Promise<boolean> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: displayFrom(from, m.fromName), to: [m.to], subject: m.subject, text: m.text,
        ...(m.html ? { html: m.html } : {}), ...(m.replyTo ? { reply_to: m.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`[mail] resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return res.ok;
  } catch (err) {
    console.error('[mail] resend failed:', err instanceof Error ? err.message : err);
    return false;
  }
}

/** Sends one email from LEAD_MAIL_FROM: through Resend when RESEND_API_KEY is set, otherwise through SES v2. */
export async function sendMail(m: Mail): Promise<boolean> {
  const from = getSecret('LEAD_MAIL_FROM');
  const resendKey = getSecret('RESEND_API_KEY');
  if (from && resendKey) return sendResend(resendKey, from, m);
  const c = awsCreds();
  if (!c || !from) return false;
  const body: Record<string, { Data: string; Charset: string }> = { Text: { Data: m.text, Charset: 'UTF-8' } };
  if (m.html) body.Html = { Data: m.html, Charset: 'UTF-8' };
  return awsPost(c, 'ses', `https://email.${c.region}.amazonaws.com/v2/email/outbound-emails`, { 'content-type': 'application/json' }, {
    FromEmailAddress: displayFrom(from, m.fromName),
    Destination: { ToAddresses: [m.to] },
    ...(m.replyTo ? { ReplyToAddresses: [m.replyTo] } : {}),
    Content: { Simple: { Subject: { Data: m.subject, Charset: 'UTF-8' }, Body: body } },
  }, 'ses');
}

/** Sends one transactional SMS through AWS End User Messaging. Needs LEAD_SMS_FROM (sender ID like "Tradesbury" or a number). */
export async function sendSms(to: string, text: string): Promise<boolean> {
  const c = awsCreds();
  const origin = getSecret('LEAD_SMS_FROM');
  if (!c || !origin) return false;
  return awsPost(c, 'sms-voice', `https://sms-voice.${c.region}.amazonaws.com/`, {
    'content-type': 'application/x-amz-json-1.0',
    'x-amz-target': 'PinpointSMSVoiceV2.SendTextMessage',
  }, { DestinationPhoneNumber: to, OriginationIdentity: origin, MessageBody: text, MessageType: 'TRANSACTIONAL' }, 'sms');
}
