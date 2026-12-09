// One way to send an email from the backend: Amazon SES when it is set up, otherwise the lead sheet's Apps Script
// (MailApp, from Bartek's Gmail, ~100 a day). to: 'owner' means Bartek (OWNER_EMAIL in the sheet, or LEAD_NOTIFY_TO).
import { getSecret } from 'astro:env/server';
import { awsCreds, sendMail, type Mail } from './aws';

/** How emails to clients would go out right now (shown in the panel's connections card). */
export function mailRoute(): 'ses' | 'sheet' | 'none' {
  if (awsCreds() && getSecret('LEAD_MAIL_FROM')) return 'ses';
  return getSecret('LEAD_WEBHOOK_URL') ? 'sheet' : 'none';
}

export async function sendAny(m: Mail): Promise<{ ok: boolean; via: 'ses' | 'sheet' | 'none' }> {
  const owner = m.to === 'owner';
  const sesTo = owner ? getSecret('LEAD_NOTIFY_TO') || '' : m.to;
  if (awsCreds() && getSecret('LEAD_MAIL_FROM') && sesTo) return { ok: await sendMail({ ...m, to: sesTo }), via: 'ses' };
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (!hook) return { ok: false, via: 'none' };
  try {
    const res = await fetch(hook, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(20000),
      body: JSON.stringify({ action: 'send-mail', to: m.to, subject: m.subject, text: m.text, html: m.html, replyTo: m.replyTo, fromName: m.fromName }),
    });
    const a = (await res.json().catch(() => ({}))) as { ok?: boolean };
    return { ok: !!a.ok, via: 'sheet' };
  } catch {
    return { ok: false, via: 'sheet' };
  }
}
