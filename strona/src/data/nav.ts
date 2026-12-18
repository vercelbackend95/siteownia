// The main menu, the same on every page. A group lists only the pages that exist in the visitor's language, and a
// group with no pages is not shown. A new trade page needs one line in TRADES.
import { BUSINESS, type Lang } from './business';

type PageKey = keyof typeof BUSINESS.pages;
type Label = Partial<Record<Lang, { t: string; d: string }>>;

/** Service pages, in menu order. */
const SERVICES: [PageKey, Label][] = [
  ['payMonthly', {
    pl: { t: 'Strona w abonamencie', d: 'Strona, hosting i poprawki w jednej opłacie' },
    en: { t: 'Pay monthly website', d: 'Site, hosting and changes in one monthly fee' },
  }],
  ['smallBusiness', {
    pl: { t: 'Strona dla małej firmy', d: 'Strona, Google i zapytania, ceny bez VAT' },
    en: { t: 'Small business websites', d: 'Website, Google and enquiries, final prices' },
  }],
  ['wishList', {
    pl: { t: 'Lista życzeń', d: 'Jedna funkcja na zamówienie, stała cena' },
    en: { t: 'Wish List: bespoke software', d: 'One tool your business is missing, fixed price' },
  }],
  ['webDesign', { pl: { t: 'Tworzenie stron internetowych', d: 'Strona za jednorazową opłatę' } }],
  ['webDesignBournemouth', { en: { t: 'Web design in Bournemouth', d: 'Websites for local firms, one-off or monthly' } }],
  ['gbp', {
    pl: { t: 'Wizytówka Google', d: 'Założenie i weryfikacja profilu w Mapach' },
    en: { t: 'Google Business Profile setup', d: 'Set up and verified in Google Maps' },
  }],
  ['getOnGoogle', { pl: { t: 'Jak dodać firmę do Google', d: 'Krok po kroku, albo założę ją za Ciebie' }, en: { t: 'Get your business on Google', d: 'Step by step, or I set it up for you' } }],
  ['gbpSuspended', { pl: { t: 'Zawieszona wizytówka Google', d: 'Odwołanie z Tobą, płatne po przywróceniu' }, en: { t: 'Suspended Google profile', d: `Fixed with you, paid only if it's reinstated` } }],
  ['removeReview', { pl: { t: 'Jak usunąć opinię Google', d: 'Co Google usuwa i jak to zgłosić' }, en: { t: 'Remove a Google review', d: 'What Google removes, and how to report it' } }],
  ['localSeo', { en: { t: 'Local SEO', d: 'Google profile, reviews and Maps every month' } }],
  ['plumberSeo', { pl: { t: 'Pozycjonowanie dla hydraulików', d: 'Wizytówka, opinie i Mapy, raport po polsku' }, en: { t: 'SEO for plumbers', d: 'Found in Maps for call-outs and boiler jobs' } }],
  ['roofingSeo', { pl: { t: 'Pozycjonowanie dla dekarzy', d: 'Naprawy, płaskie i nowe dachy w Mapach' }, en: { t: 'Roofing SEO', d: 'Found in Maps for leaks, flat roofs and re-roofs' } }],
  ['electricianSeo', { pl: { t: 'Pozycjonowanie dla elektryków', d: 'EICR, rozdzielnice i ładowarki EV w Mapach' }, en: { t: 'SEO for electricians', d: 'Found in Maps for EICRs, rewires and EV chargers' } }],
  ['tradeLeads', { pl: { t: 'Zlecenia dla fachowców', d: 'Ile kosztują leady z Bark i Checkatrade' }, en: { t: 'Trade leads', d: 'What Bark, Checkatrade and MyBuilder charge' } }],
  ['websiteCost', { en: { t: 'Website cost in the UK', d: 'Price guide: builders, freelancers, agencies' } }],
  ['checkatradeCost', { pl: { t: 'Ile kosztuje Checkatrade', d: 'Ceny, umowa na rok i co zamiast' }, en: { t: 'Checkatrade cost', d: 'Prices, the 12-month contract, alternatives' } }],
  ['reviewLink', { en: { t: 'Free review link and QR code', d: 'Free tool: QR code, cards and a text for customers' } }],
];

/** Trade pages, in menu order. */
const TRADES: [PageKey, Label][] = [
  ['tradesmen', { en: { t: 'Tradesmen', d: 'Web design for trades' } }],
  ['plumbers', { en: { t: 'Plumbers', d: 'Websites for plumbers' } }],
  ['electricians', { en: { t: 'Electricians', d: 'Websites for electricians' } }],
  ['construction', { en: { t: 'Construction', d: 'Builders and construction firms' } }],
  ['roofers', { en: { t: 'Roofers', d: 'Roofing website design' } }],
  ['tradesmenPl', { pl: { t: 'Fachowcy', d: 'Elektrycy, dekarze, malarze i złote rączki' } }],
  ['plumbersPl', { pl: { t: 'Hydraulicy', d: 'Awarie, bojlery i łazienki na pierwszym ekranie' } }],
  ['constructionPl', { pl: { t: 'Firmy budowlane', d: 'Strona, która zdobywa zlecenia na budowy i remonty' } }],
  ['roofersPl', { pl: { t: 'Dekarze', d: 'Naprawy, płaskie dachy i wyceny ze zdjęć' } }],
];

const NAV_TEXT = {
  pl: { services: 'Usługi', trades: 'Branże', pricing: 'Cennik', about: 'O mnie', contact: 'Kontakt' },
  en: { services: 'Services', trades: 'Trades', pricing: 'Pricing', about: 'About', contact: 'Contact' },
} as const;

export type NavLink = { key: PageKey; href: string; t: string; d?: string };
export type NavItem = NavLink | { group: string; t: string; links: NavLink[] };

const url = (key: PageKey, lang: Lang) => (BUSINESS.pages[key] as Partial<Record<Lang, string>>)[lang];

function links(list: [PageKey, Label][], lang: Lang): NavLink[] {
  return list.flatMap(([key, label]) => {
    const href = url(key, lang);
    const l = label[lang];
    return href && l ? [{ key, href, t: l.t, d: l.d }] : [];
  });
}

/** The menu for one language, plus the contact button. */
export function navFor(lang: Lang) {
  const x = NAV_TEXT[lang];
  const items: NavItem[] = [];
  const services = links(SERVICES, lang);
  if (services.length) items.push({ group: 'services', t: x.services, links: services });
  const trades = links(TRADES, lang);
  if (trades.length) items.push({ group: 'trades', t: x.trades, links: trades });
  items.push({ key: 'pricing', href: url('pricing', lang)!, t: x.pricing });
  items.push({ key: 'about', href: url('about', lang)!, t: x.about });
  return { items, contact: { key: 'contact' as PageKey, href: url('contact', lang)!, t: x.contact } };
}
