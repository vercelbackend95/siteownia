// The visitor's confirmation email as HTML (the plain-text twin stays in data/zapytania.ts, MAIL[lang].confirm).
// Email-safe on purpose: tables, inline styles, system fonts, no images (many inboxes block them), max 600 px.
// Tradesbury palette only: #DFFE02 on black, black text on white and #E8E8E8. First person singular, no calls.
import { BUSINESS } from '../data/business';

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);

const COPY = {
  en: {
    preheader: "Your enquiry is saved. I'll reply within 24 hours.",
    kicker: 'Enquiry received',
    title: (n: string) => (n ? `Thanks, ${n}. I've got your enquiry.` : "Thanks. I've got your enquiry."),
    lead: "I read every enquiry myself and I'll reply within 24 hours, usually much sooner.",
    nextTitle: 'What happens next',
    steps: [
      ['I look at your business', 'Your message, your current website or Google profile if you have one, and what people near you search for.'],
      ['You get a clear answer', 'An honest view of what would help, with a fixed price from my price list. No vague quotes.'],
      ['You decide, at your pace', 'Everything by email, so you can read it when it suits you. No pressure and no sales calls.'],
    ],
    sentTitle: 'Your enquiry',
    labels: { need: 'You asked about' },
    replyHint: 'Want to add photos or a link? Just reply to this email.',
    cta: 'See my prices',
    sign: 'Bart',
    signLine: 'Bournemouth, online across the UK',
    footer: (site: string, privacy: string) =>
      `This is an automatic message, sent because this address was entered in the form on ${site}. If that wasn't you, please ignore it: I won't send anything else. <a href="${privacy}" style="color:#4D4D4D;text-decoration:underline">Privacy policy</a>`,
    needs: { website: 'A website', gbp: 'Google Business Profile', enquiries: 'Enquiry system', checkup: 'Free check-up', other: 'Something else' } as Record<string, string>,
  },
  pl: {
    preheader: 'Twoje zapytanie jest zapisane. Odpiszę w ciągu 24 godzin.',
    kicker: 'Zapytanie odebrane',
    title: (n: string) => (n ? `Dzięki, ${n}. Mam Twoje zapytanie.` : 'Dzięki. Mam Twoje zapytanie.'),
    lead: 'Każde zapytanie czytam sam i odpiszę w ciągu 24 godzin, zwykle dużo szybciej. Po polsku albo po angielsku, jak wolisz.',
    nextTitle: 'Co dalej',
    steps: [
      ['Przyglądam się Twojej firmie', 'Twojej wiadomości, obecnej stronie lub wizytówce Google, jeśli je masz, i temu, czego szukają ludzie w Twojej okolicy.'],
      ['Dostajesz jasną odpowiedź', 'Szczerze piszę, co Ci pomoże, i podaję stałą cenę z mojego cennika. Bez mglistych wycen.'],
      ['Decydujesz w swoim tempie', 'Wszystko mailem, więc czytasz, kiedy Ci pasuje. Bez presji i bez telefonów sprzedażowych.'],
    ],
    sentTitle: 'Twoje zapytanie',
    labels: { need: 'Pytasz o' },
    replyHint: 'Chcesz dodać zdjęcia albo link? Po prostu odpowiedz na tego maila.',
    cta: 'Zobacz cennik',
    sign: 'Bartek',
    signLine: 'z Bournemouth, online w całym UK',
    footer: (site: string, privacy: string) =>
      `Tę wiadomość wysłał automat, bo ten adres podano w formularzu na ${site}. Jeśli to nie Ty, zignoruj ją: nic więcej nie wyślę. <a href="${privacy}" style="color:#4D4D4D;text-decoration:underline">Polityka prywatności</a>`,
    needs: { website: 'Strona internetowa', gbp: 'Wizytówka Google', enquiries: 'System zapytań', checkup: 'Bezpłatna diagnoza', other: 'Coś innego' } as Record<string, string>,
  },
} as const;

// Only fixed values go in (the name with links stripped, the need from a fixed list): never free text from the form.
export type ConfirmDetails = { name: string; need?: string };

export function confirmHtml(lang: 'pl' | 'en', d: ConfirmDetails): string {
  const c = COPY[lang];
  const siteHost = BUSINESS.siteUrl.replace(/^https?:\/\//, '');
  const pricing = `${BUSINESS.siteUrl}${BUSINESS.pages.pricing[lang]}`;
  const privacy = `${BUSINESS.siteUrl}${BUSINESS.pages.privacy[lang]}`;
  const font = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const rows = ([['need', d.need ? c.needs[d.need] || '' : '']] as const).filter(([, v]) => v);

  const steps = c.steps.map(([h, p], i) => `
          <tr>
            <td valign="top" width="44" style="padding:0 0 18px 0">
              <div style="width:32px;height:32px;line-height:32px;border-radius:16px;background:#000000;color:#DFFE02;text-align:center;font-weight:700;font-size:15px;${font}">${i + 1}</div>
            </td>
            <td valign="top" style="padding:4px 0 18px 0;${font}">
              <div style="font-size:16px;line-height:1.35;font-weight:700;color:#000000">${esc(h)}</div>
              <div style="font-size:15px;line-height:1.55;color:#4D4D4D;padding-top:3px">${esc(p)}</div>
            </td>
          </tr>`).join('');

  const sent = rows.length ? `
      <tr><td style="padding:8px 32px 0 32px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E8E8E8;border-radius:14px">
          <tr><td style="padding:20px 22px 8px 22px;${font};font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#000000">${esc(c.sentTitle)}</td></tr>
          ${rows.map(([k, v]) => `<tr><td style="padding:4px 22px 10px 22px;${font}">
            <div style="font-size:13px;color:#4D4D4D">${esc(c.labels[k])}</div>
            <div style="font-size:15px;line-height:1.5;color:#000000;white-space:pre-line">${esc(v)}</div>
          </td></tr>`).join('')}
          <tr><td style="height:10px;line-height:10px;font-size:0">&nbsp;</td></tr>
        </table>
      </td></tr>` : '';

  return `<!doctype html>
<html lang="${lang === 'pl' ? 'pl' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(c.kicker)}</title></head>
<body style="margin:0;padding:0;background:#E8E8E8">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E8E8E8">
  <tr><td align="center" style="padding:28px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:20px;overflow:hidden">
      <tr><td style="background:#000000;padding:28px 32px 30px 32px;${font}">
        <div style="font-size:18px;font-weight:800;letter-spacing:-.01em;color:#FFFFFF">Tradesbury<span style="color:#DFFE02">.</span></div>
        <div style="padding-top:26px"><span style="display:inline-block;background:#DFFE02;color:#000000;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 10px;border-radius:6px">${esc(c.kicker)}</span></div>
        <div style="padding-top:14px;font-size:28px;line-height:1.18;font-weight:800;letter-spacing:-.02em;color:#FFFFFF">${esc(c.title(d.name))}</div>
        <div style="padding-top:12px;font-size:16px;line-height:1.55;color:#D4D4D4">${esc(c.lead)}</div>
      </td></tr>
      <tr><td style="padding:30px 32px 6px 32px;${font};font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#000000">${esc(c.nextTitle)}</td></tr>
      <tr><td style="padding:10px 32px 4px 32px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}
        </table>
      </td></tr>${sent}
      <tr><td style="padding:24px 32px 0 32px;${font};font-size:15px;line-height:1.55;color:#000000">${esc(c.replyHint)}</td></tr>
      <tr><td style="padding:20px 32px 0 32px">
        <a href="${pricing}" style="display:inline-block;background:#000000;color:#FFFFFF;${font};font-size:15px;font-weight:700;text-decoration:none;padding:14px 22px;border-radius:12px">${esc(c.cta)} &rarr;</a>
      </td></tr>
      <tr><td style="padding:30px 32px 30px 32px;${font}">
        <div style="font-size:16px;font-weight:700;color:#000000">${esc(c.sign)}</div>
        <div style="font-size:14px;line-height:1.5;color:#4D4D4D">${esc(BUSINESS.name)} &middot; ${esc(c.signLine)}<br><a href="${BUSINESS.siteUrl}" style="color:#000000;text-decoration:underline">${esc(siteHost)}</a></div>
      </td></tr>
    </table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px">
      <tr><td style="padding:18px 20px 0 20px;${font};font-size:12px;line-height:1.55;color:#4D4D4D;text-align:center">${c.footer(esc(siteHost), privacy)}</td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}
