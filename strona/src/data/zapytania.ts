// Every word the enquiry system sends: the visitor's confirmation, Bartek's notification, the review request and the
// missed-call SMS. First person singular (sole trader), no meetings in person, PL and EN written separately.
import { BUSINESS } from './business';

export const ENQUIRY = {
  // Where every new enquiry is emailed, unless LEAD_NOTIFY_TO on Vercel says otherwise. Temporary (9.12.2026):
  // Bartek's other project's inbox, until a tradesbury.co.uk mailbox exists.
  notifyTo: 'hello@kersivo.co.uk',
  // Google review link ("Ask for reviews" in the Business Profile, g.page/r/…/review). Empty: /api/review refuses.
  reviewUrl: '',
  // Where the missed-call SMS sends people: the contact page with the form.
  formPath: { pl: '/pl/kontakt/', en: '/contact/' },
} as const;

const site = BUSINESS.siteUrl.replace(/^https?:\/\//, '');
const sign = {
  pl: `Bartek\n${BUSINESS.name} · z Bournemouth, online w całym UK\n${site}`,
  en: `Bart\n${BUSINESS.name} · Bournemouth, online across the UK\n${site}`,
};

export const MAIL = {
  pl: {
    confirmSubject: 'Mam Twoje zapytanie',
    confirm: (name: string) =>
      `Cześć${name ? ` ${name}` : ''},\n\ndziękuję za wiadomość. Twoje zapytanie jest zapisane i odpiszę w ciągu 24 godzin, po polsku albo po angielsku.\n\nJeśli chcesz coś dodać, na przykład adres obecnej strony albo zdjęcia, po prostu odpowiedz na tego maila.\n\n${sign.pl}\n\n—\nTę wiadomość wysłał automat, bo ten adres podano w formularzu na ${site}. Jeśli to nie Ty, zignoruj ją: nic więcej nie wyślę. Polityka prywatności: ${BUSINESS.siteUrl}${BUSINESS.pages.privacy.pl}`,
    reviewSubject: 'Krótka opinia w Google?',
    review: (name: string, url: string) =>
      `Cześć${name ? ` ${name}` : ''},\n\ndziękuję za wspólną pracę. Mam jedną prośbę: czy możesz napisać kilka szczerych słów o tym, jak nam poszło? Opinie w Google czytają inni właściciele firm, zanim do mnie napiszą, więc każda bardzo mi pomaga.\n\n${url}\n\nWystarczą dwa, trzy zdania, po polsku albo po angielsku. Jeśli coś jeszcze wymaga poprawki, odpowiedz na tego maila.\n\n${sign.pl}`,
  },
  en: {
    confirmSubject: 'I have your enquiry',
    confirm: (name: string) =>
      `Hi${name ? ` ${name}` : ''},\n\nthanks for getting in touch. Your enquiry is saved and I'll reply within 24 hours.\n\nIf you'd like to add anything, such as your current website or a few photos, just reply to this email.\n\n${sign.en}\n\n—\nThis is an automatic message, sent because this address was entered in the form on ${site}. If that wasn't you, please ignore it: I won't send anything else. Privacy policy: ${BUSINESS.siteUrl}${BUSINESS.pages.privacy.en}`,
    reviewSubject: 'A short Google review?',
    review: (name: string, url: string) =>
      `Hi${name ? ` ${name}` : ''},\n\nthanks for working with me. One small favour: could you write a few honest words about how it went? Other business owners read Google reviews before they get in touch, so each one helps a lot.\n\n${url}\n\nTwo or three sentences are plenty. If anything still needs fixing, just reply to this email.\n\n${sign.en}`,
  },
} as const;

// One SMS segment (160 GSM characters, no Polish letters): longer texts cost double.
export const SMS = {
  missedCall: `Sorry I missed your call, I'm on a job. Tell me what you need and I'll reply within 24h: ${site}${ENQUIRY.formPath.en} - Bart, Tradesbury`,
};

const NEED_PL: Record<string, string> = { website: 'strona', gbp: 'wizytówka Google', enquiries: 'system zapytań', checkup: 'bezpłatna diagnoza', other: 'inne' };

/** Bartek's notification, always in Polish. */
export function ownerMail(lead: Record<string, unknown>) {
  const s = (k: string) => String(lead[k] ?? '').trim();
  const arr = (k: string) => (Array.isArray(lead[k]) ? (lead[k] as string[]).join(', ') : '');
  const head = s('step') === '2' ? 'Uzupełnienie zapytania' : s('source') === 'missed-call' ? 'Nieodebrany telefon' : 'Nowe zapytanie';
  const rows: [string, string][] = [
    ['Imię', s('name')],
    ['Kontakt', s('contact')],
    ['Potrzeba', NEED_PL[s('need')] || s('need')],
    ['Firma', s('business')],
    ['Miejscowość', s('town')],
    ['Obecna strona', s('site')],
    ['Skąd wie', s('heard')],
    ['Plany', arr('plans')],
    ['Dodatki', arr('addons')],
    ['Wiadomość', s('message')],
    ['Formularz', `${s('source') || '-'} (${s('lang')})`],
    ['Krok', s('step')],
    ['Id', s('id')],
    ['Czas', s('receivedAt')],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  return {
    subject: `${head}: ${s('name') || s('contact')}${s('business') ? ` (${s('business')})` : ''}`,
    text: `${text}\n\nOdpowiedz w ciągu 24 godzin. Lista zapytań jest w arkuszu Google.`,
  };
}
