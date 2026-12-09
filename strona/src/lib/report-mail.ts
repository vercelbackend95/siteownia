// The report emails (monthly for everyone on a plan, weekly for those who asked): the AI note on top, the main numbers
// against the period before, and links to the panel and to the full web report (which prints to PDF). Pure: built
// from the same model and note as the panel, so a number never differs between the email, the page and the panel.
import { change, type Model, type TileId } from './dashboard.ts';
import type { Insight } from './insights.ts';
import { DASH_TEXT } from '../data/dashboard-text.ts';
import { BUSINESS } from '../data/business.ts';

export type MailClient = { name: string; person?: string; site?: string; lang: 'pl' | 'en'; full: boolean };
export type MailLinks = { panel?: string; report?: string };

const MONTHS = {
  pl: ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
export const monthName = (ym: string, lang: 'pl' | 'en') => { const [y, m] = ym.split('-').map(Number); return `${MONTHS[lang][m - 1]} ${y}`; };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const fmtDay = (d: string, lang: 'pl' | 'en') => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/** The rows of the email: the tiles that have data, in panel order. */
export function mailRows(m: Model, full: boolean): { id: TileId; value: number; prev: number | null }[] {
  const ids: TileId[] = ['enquiries', 'calls', 'forms', 'visits', ...(full ? (['google', 'maps', 'ai'] as TileId[]) : [])];
  return ids.map((id) => m.tiles[id]).filter((t) => !t.missing && !t.locked && t.value !== null && (t.value || t.prev || t.id === 'enquiries'))
    .map((t) => ({ id: t.id, value: t.value as number, prev: t.prev }));
}

export function buildReportMail(kind: 'week' | 'month', c: MailClient, m: Model, note: Insight, links: MailLinks) {
  const lang = c.lang;
  const T = DASH_TEXT[lang];
  const pl = lang === 'pl';
  const host = (c.site || '').replace(/^https?:\/\//, '').replace(/\/$/, '') || c.name;
  const label = kind === 'month' ? monthName(m.from.slice(0, 7), lang) : `${fmtDay(m.from, lang)} – ${fmtDay(m.to, lang)}`;
  const rows = mailRows(m, c.full);
  const enq = m.tiles.enquiries.value || 0;
  const nf = new Intl.NumberFormat(pl ? 'pl-PL' : 'en-GB');
  const uptime = m.tiles.uptime.value;

  const subject = kind === 'month'
    ? (pl ? `${host}: raport za ${label} (${enq} ${enq === 1 ? 'zapytanie' : enq % 10 >= 2 && enq % 10 <= 4 && (enq % 100 < 12 || enq % 100 > 14) ? 'zapytania' : 'zapytań'})` : `${host} in ${label}: ${enq} ${enq === 1 ? 'enquiry' : 'enquiries'}`)
    : (pl ? `${host}: Twój tydzień (${label})` : `${host}: your week (${label})`);
  const hello = pl ? `Cześć${c.person ? ` ${c.person}` : ''},` : `Hi${c.person ? ` ${c.person}` : ''},`;
  const intro = kind === 'month'
    ? (pl ? `tak radziła sobie Twoja strona w miesiącu ${label}.` : `here's how your website did in ${label}.`)
    : (pl ? `krótko o ostatnim tygodniu na Twojej stronie.` : `a quick look at last week on your website.`);
  const vs = kind === 'month' ? (pl ? 'miesiąc wcześniej' : 'month before') : (pl ? 'tydzień wcześniej' : 'week before');
  const diff = (v: number, p: number | null) => {
    if (p === null) return '';
    const pct = change(v, p);
    return pct === null ? (v ? (pl ? 'nowe' : 'new') : '') : pct === 0 ? '=' : `${pct > 0 ? '+' : ''}${pct}%`;
  };
  const outro = pl ? 'Jeśli chcesz coś zmienić na stronie, po prostu odpowiedz na tego maila.' : "If you'd like anything changed on the site, just reply to this email.";
  const first = pl ? BUSINESS.firstName : BUSINESS.firstNameEn;
  const cta = { panel: pl ? 'Otwórz swój panel' : 'Open your panel', report: pl ? 'Pełny raport (PDF)' : 'Full report (PDF)' };
  const upText = uptime === null ? '' : `${T.tiles.uptime.name}: ${nf.format(uptime)}%`;

  const text = [
    hello, '', intro, '',
    `„${note.quote}”`, '',
    ...rows.map((r) => `${T.tiles[r.id].name}: ${nf.format(r.value)}${r.prev !== null ? ` (${vs}: ${nf.format(r.prev)})` : ''}`),
    ...(upText ? [upText] : []),
    ...(note.points.length ? ['', `${T.points}:`, ...note.points.map((p) => `- ${p}`)] : []),
    ...(note.tips.length ? ['', `${T.tips}:`, ...note.tips.map((p) => `- ${p}`)] : []),
    ...(links.panel ? ['', `${cta.panel}: ${links.panel}`] : []),
    ...(links.report ? [`${cta.report}: ${links.report}`] : []),
    '', outro, '', first, BUSINESS.name,
  ].join('\n');

  const td = 'padding:10px 0;border-bottom:1px solid #DADADA';
  const list = (title: string, items: string[], dot: string) => items.length
    ? `<tr><td style="padding:14px 28px 0"><p style="margin:0 0 6px;font-weight:bold;font-size:15px">${esc(title)}</p>${items.map((p) => `<p style="margin:0 0 6px;font-size:14px;line-height:1.45;color:#1A1A1A"><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${dot};margin-right:8px;vertical-align:middle"></span>${esc(p)}</p>`).join('')}</td></tr>`
    : '';
  const button = (href: string, label: string, dark: boolean) => `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 18px;border-radius:10px;font-weight:bold;font-size:14px;text-decoration:none;${dark ? 'background:#000000;color:#FFFFFF' : 'background:#E8E8E8;color:#000000'}">${esc(label)}</a>`;

  const html = `<!doctype html><html lang="${pl ? 'pl' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;background:#E8E8E8;font-family:Arial,Helvetica,sans-serif;color:#000000">
<div style="display:none;max-height:0;overflow:hidden">${esc(note.quote)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border-radius:16px;overflow:hidden">
<tr><td style="padding:28px 28px 22px;background:#000000;color:#FFFFFF">
<div style="display:inline-block;background:#DFFE02;color:#000000;border-radius:6px;padding:4px 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase">${esc(label)}</div>
<p style="margin:14px 0 0;font-size:13px;color:#B3B3B3">${esc(host)}</p>
<p style="font-size:22px;line-height:1.3;font-weight:bold;margin:8px 0 0;color:#FFFFFF">${esc(note.quote)}</p></td></tr>
<tr><td style="padding:22px 28px 4px"><p style="margin:0;color:#4D4D4D;font-size:15px">${esc(hello)} ${esc(intro)}</p></td></tr>
<tr><td style="padding:8px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">
${rows.map((r) => `<tr><td style="${td}">${esc(T.tiles[r.id].name)}</td><td align="right" style="${td};font-size:20px;font-weight:bold">${nf.format(r.value)}</td><td align="right" width="74" style="${td};color:#4D4D4D;font-size:13px">${esc(diff(r.value, r.prev))}</td></tr>`).join('')}
${upText ? `<tr><td style="${td}">${esc(T.tiles.uptime.name)}</td><td colspan="2" align="right" style="${td};font-weight:bold">${nf.format(uptime as number)}%</td></tr>` : ''}
</table><p style="margin:6px 0 0;font-size:12px;color:#808080">${esc(pl ? `Zmiana wobec: ${vs}.` : `Change against the ${vs}.`)}</p></td></tr>
${list(T.points, note.points, '#000000')}
${list(T.tips, note.tips, '#DFFE02')}
${links.panel || links.report ? `<tr><td style="padding:18px 28px 0">${links.panel ? button(links.panel, cta.panel, true) : ''}${links.report ? button(links.report, cta.report, false) : ''}</td></tr>` : ''}
<tr><td style="padding:18px 28px 28px;font-size:15px"><p style="margin:0 0 14px">${esc(outro)}</p><p style="margin:0">${esc(first)}<br><span style="color:#4D4D4D">${esc(BUSINESS.name)}</span></p></td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html, label };
}
