// The client's monthly report: numbers from the sheet (enquiries, page views and taps counted by form.js,
// site incidents, review requests), this month against the one before, as a plain email (text + simple HTML)
// in the client's language. Sent on the 1st by /api/cron/report; previewed and sent by hand from /panel/raport/.
import { getSecret } from 'astro:env/server';
import type { Client } from './panel-store';
import { BUSINESS } from '../data/business';

export type ReportData = {
  events: { view: number; tel: number; whatsapp: number; email: number };
  enquiries: { date: string; source: string; status: string; kind: string }[];
  incidents: number;
  reviews: number;
};

/** "2026-11" → first day of that month and of the next (sheet dates are yyyy-mm-dd, compared as text). */
export function monthRange(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');
  const next = m === 12 ? `${y + 1}-01` : `${y}-${pad(m + 1)}`;
  const prev = m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`;
  return { from: `${ym}-01`, to: `${next}-01`, prev };
}

/** The month before today's, as yyyy-mm (what the report on the 1st covers). */
export function lastMonth(now = new Date()) {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

export async function reportData(clientId: string, ym: string): Promise<ReportData | null> {
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (!hook) return null;
  const { from, to } = monthRange(ym);
  try {
    const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'report-data', client: clientId, from, to }), signal: AbortSignal.timeout(20000) });
    const a = (await res.json().catch(() => ({}))) as ReportData & { ok?: boolean };
    return a.ok ? { events: a.events, enquiries: a.enquiries || [], incidents: a.incidents || 0, reviews: a.reviews || 0 } : null;
  } catch {
    return null;
  }
}

const MONTHS = {
  pl: ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Builds the email. `prev` is the month before, for the change column; null hides it. */
export function buildReport(c: Client, ym: string, d: ReportData, prev: ReportData | null) {
  const lang = c.lang === 'pl' ? 'pl' : 'en';
  const [y, m] = ym.split('-').map(Number);
  const month = `${MONTHS[lang][m - 1]} ${y}`;
  const host = c.site.replace(/^https?:\/\//, '').replace(/\/$/, '') || c.name;
  const full = c.plan === 'Wzrost' || c.plan === 'Pro';
  const t = lang === 'pl'
    ? { enq: 'Zapytania', views: 'Wyświetlenia strony', tel: 'Kliknięcia w telefon', wa: 'Kliknięcia w WhatsApp', mail: 'Kliknięcia w e-mail', reviews: 'Wysłane prośby o opinię', up: 'Działanie strony', ok: 'bez przerw', inc: (n: number) => `${n} ${n === 1 ? 'przerwa' : 'przerwy'} (naprawione)`, src: 'Skąd przyszły zapytania', was: 'miesiąc wcześniej' }
    : { enq: 'Enquiries', views: 'Website page views', tel: 'Taps on your phone number', wa: 'Taps on WhatsApp', mail: 'Taps on email', reviews: 'Review requests sent', up: 'Website uptime', ok: 'online all month', inc: (n: number) => `${n} short ${n === 1 ? 'outage' : 'outages'} (fixed)`, src: 'Where enquiries came from', was: 'month before' };

  const rows: [string, number, number | null][] = [
    [t.enq, d.enquiries.length, prev ? prev.enquiries.length : null],
    [t.views, d.events.view, prev ? prev.events.view : null],
    [t.tel, d.events.tel, prev ? prev.events.tel : null],
  ];
  if (d.events.whatsapp || prev?.events.whatsapp) rows.push([t.wa, d.events.whatsapp, prev ? prev.events.whatsapp : null]);
  if (d.events.email || prev?.events.email) rows.push([t.mail, d.events.email, prev ? prev.events.email : null]);
  if (full) rows.push([t.reviews, d.reviews, prev ? prev.reviews : null]);

  const bySource = new Map<string, number>();
  for (const e of d.enquiries) {
    const path = e.source.replace(/^web\s*/, '') || '/';
    const s = e.source === 'missed-call' ? (lang === 'pl' ? 'nieodebrany telefon' : 'missed call')
      : path === '/' ? (lang === 'pl' ? 'formularz na stronie głównej' : 'form on the home page')
      : (lang === 'pl' ? `formularz na ${path}` : `form on ${path}`);
    bySource.set(s, (bySource.get(s) || 0) + 1);
  }
  const sources = [...bySource].sort((a, b) => b[1] - a[1]);
  const uptime = d.incidents ? t.inc(d.incidents) : t.ok;

  const subject = lang === 'pl'
    ? `${host}: raport za ${month} (${d.enquiries.length} ${d.enquiries.length === 1 ? 'zapytanie' : 'zapytań'})`
    : `${host} in ${month}: ${d.enquiries.length} ${d.enquiries.length === 1 ? 'enquiry' : 'enquiries'}`;
  const hello = lang === 'pl' ? `Cześć${c.person ? ` ${c.person}` : ''},` : `Hi${c.person ? ` ${c.person}` : ''},`;
  const intro = lang === 'pl' ? `tak radziła sobie Twoja strona ${host} w miesiącu ${month}.` : `here's how ${host} did in ${month}.`;
  const outro = lang === 'pl'
    ? 'Jeśli chcesz coś zmienić na stronie, po prostu odpowiedz na tego maila.'
    : "If you'd like anything changed on the site, just reply to this email.";
  const sign = `${lang === 'pl' ? BUSINESS.firstName : BUSINESS.firstNameEn}\n${BUSINESS.name}`;
  const diff = (a: number, b: number | null) => (b === null ? '' : a === b ? '=' : a > b ? `+${a - b}` : `${a - b}`);

  const text = [
    hello, '', intro, '',
    ...rows.map(([k, v, p]) => `${k}: ${v}${p !== null ? ` (${t.was}: ${p})` : ''}`),
    `${t.up}: ${uptime}`,
    ...(sources.length ? ['', `${t.src}:`, ...sources.map(([s, n]) => `- ${s}: ${n}`)] : []),
    '', outro, '', sign,
  ].join('\n');

  const td = 'padding:10px 0;border-bottom:1px solid #DADADA';
  const html = `<!doctype html><html><body style="margin:0;background:#E8E8E8;font-family:Arial,Helvetica,sans-serif;color:#000">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border-radius:16px">
<tr><td style="padding:28px 28px 8px"><div style="display:inline-block;background:#DFFE02;border-radius:6px;padding:4px 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase">${esc(month)}</div>
<h1 style="font-size:24px;line-height:1.2;margin:14px 0 6px">${esc(host)}</h1><p style="margin:0;color:#4D4D4D;font-size:15px">${esc(hello)} ${esc(intro)}</p></td></tr>
<tr><td style="padding:8px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">
${rows.map(([k, v, p]) => `<tr><td style="${td}">${esc(k)}</td><td align="right" style="${td};font-size:20px;font-weight:bold">${v}</td><td align="right" width="70" style="${td};color:#4D4D4D;font-size:13px">${diff(v, p)}</td></tr>`).join('')}
<tr><td style="${td}">${esc(t.up)}</td><td colspan="2" align="right" style="${td};font-weight:bold">${esc(uptime)}</td></tr>
</table></td></tr>
${sources.length ? `<tr><td style="padding:16px 28px 0"><p style="margin:0 0 6px;font-weight:bold;font-size:15px">${esc(t.src)}</p>${sources.map(([s, n]) => `<p style="margin:0;color:#4D4D4D;font-size:14px">${esc(s)}: ${n}</p>`).join('')}</td></tr>` : ''}
<tr><td style="padding:20px 28px 28px;font-size:15px"><p style="margin:0 0 14px">${esc(outro)}</p><p style="margin:0">${esc(lang === 'pl' ? BUSINESS.firstName : BUSINESS.firstNameEn)}<br><span style="color:#4D4D4D">${esc(BUSINESS.name)}</span></p></td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html, lang, month };
}

/** Clients who get a report: active, on a monthly plan, with an email for it. */
export const reportable = (c: Client) => c.status === 'Aktywny' && ['Start', 'Wzrost', 'Pro'].includes(c.plan) && !!c.notifyEmail;
