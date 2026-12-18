// Business facts in one place. An empty field hides its element on the site: never put a made-up or
// placeholder number, address or surname here. `npm run build` prints every empty field (see emptyFields()).

export const BUSINESS = {
  name: 'Tradesbury Web Design',
  shortName: 'Tradesbury',
  firstName: 'Bartek',                    // Polish pages
  firstNameEn: 'Bart',                     // English pages (Bartek's decision 8.12.2026)
  fullName: 'Bartosz Jasiński',            // [Imię Nazwisko] for "a trading name of …", the Person schema and the privacy policy
  email: '',               // e.g. on the domain, once it exists
  phone: '',               // shown in the footer as plain text only, never as a button
  whatsapp: '',            // full wa.me link, e.g. https://wa.me/447000000000
  messenger: '',           // full m.me link (shown on the Polish page)
  calcom: '',              // Cal.com booking link for the 15-minute call
  ico: '',                 // ICO registration number
  photo: '',               // path in /public, e.g. /img/bartek.jpg: the about section shows it when set
  domain: 'tradesbury.co.uk',
  siteUrl: 'https://tradesbury.co.uk',
  // 5.12.2026 Bartek: indexed from now on, on tradesbury.co.uk (false puts noindex on every page).
  indexable: true,
  locality: 'Bournemouth',
  region: 'Dorset',
  country: 'GB',
  areaServed: ['Bournemouth', 'Christchurch', 'Poole', 'Dorset', 'Southampton', 'New Forest', 'United Kingdom'],
  profiles: {
    google: '',            // Google Business Profile link
    facebook: '',
    linkedin: '',
    instagram: '',
  },
  // The comparison table (brief 5.12, CAP code): a link to each provider's own page and the date it was checked.
  // Until both are set, the table describes each model in words only, with no numbers and no source line.
  compareSources: {
    checkatrade: { url: '', checked: '' },
    bark: { url: '', checked: '' },
    yell: { url: '', checked: '' },
  },
  // Pages that exist. English at the root, Polish under /pl/ (Bartek's decision 8.12.2026; old addresses 301 in vercel.json).
  // Add a page here when it is built, and the links follow.
  pages: {
    home: { pl: '/pl/', en: '/' },
    pricing: { pl: '/pl/cennik/', en: '/pricing/' },
    privacy: { pl: '/pl/polityka-prywatnosci/', en: '/privacy/' },
    payMonthly: { pl: '/pl/strona-w-abonamencie/', en: '/pay-monthly-website/' },
    // English only: a local page for the Bournemouth search, no Polish pair.
    webDesignBournemouth: { en: '/web-design-bournemouth/' },
    gbp: { pl: '/pl/wizytowka-google/', en: '/google-business-profile-setup/' },
    // English only: the "local seo services" search, no Polish pair.
    localSeo: { en: '/local-seo-services/' },
    // The "seo for plumbers" searches, with a Polish pair led by "pozycjonowanie lokalne" (9.12.2026).
    plumberSeo: { pl: '/pl/pozycjonowanie-lokalne-dla-hydraulikow/', en: '/seo-for-plumbers/' },
    // The "roofing seo" / "seo for roofers" searches; the website itself stays on /roofing-website-design/ (9.12.2026).
    roofingSeo: { pl: '/pl/pozycjonowanie-lokalne-dla-dekarzy/', en: '/roofing-seo/' },
    // The "seo for electricians" / "electrician seo" searches; the website itself stays on /website-for-electricians/ (10.12.2026).
    electricianSeo: { pl: '/pl/pozycjonowanie-lokalne-dla-elektrykow/', en: '/seo-for-electricians/' },
    // The "trade leads" searches (roofing / electrical / plumbing leads): platform lead prices compared, with a Polish pair
    // led by "zlecenia dla fachowców" (10.12.2026).
    tradeLeads: { pl: '/pl/zlecenia-dla-fachowcow/', en: '/trade-leads/' },
    // English only: a price guide for the "website cost uk" searches, no Polish pair.
    websiteCost: { en: '/website-cost-uk/' },
    // English only: a free tool for the "google review link / qr code" searches, no Polish pair.
    reviewLink: { en: '/free-google-review-link-qr-code/' },
    // A guide and service for the "google business profile suspended" searches, with a Polish pair (8.12.2026).
    gbpSuspended: { pl: '/pl/zawieszona-wizytowka-google/', en: '/google-business-profile-suspended/' },
    getOnGoogle: { pl: '/pl/jak-dodac-firme-do-google/', en: '/how-to-get-your-business-on-google/' },
    removeReview: { pl: '/pl/jak-usunac-opinie-google/', en: '/how-to-remove-a-google-review/' },
    // A price guide for the "checkatrade cost" searches, with a Polish pair for Polish trades in the UK (10.12.2026).
    checkatradeCost: { pl: '/pl/ile-kosztuje-checkatrade/', en: '/checkatrade-cost/' },
    // Polish only: the "tworzenie stron internetowych" search, no English pair.
    webDesign: { pl: '/pl/tworzenie-stron-internetowych/' },
    // The "small business website design" / "web design for small business" searches, with a Polish pair led by
    // "strona internetowa dla małej firmy" (10.12.2026).
    smallBusiness: { pl: '/pl/strona-internetowa-dla-malej-firmy/', en: '/small-business-website-design/' },
    // The Wish List (18.12.2026): one bespoke feature at a fixed price, for the "bespoke / custom software development"
    // searches, with a Polish pair led by "oprogramowanie na zamówienie".
    wishList: { pl: '/pl/oprogramowanie-na-zamowienie/', en: '/bespoke-software-development/' },
    about: { pl: '/pl/o-mnie/', en: '/about/' },
    contact: { pl: '/pl/kontakt/', en: '/contact/' },
    terms: { pl: '/pl/warunki/', en: '/terms/' },
    // English only, one search each, no Polish pair.
    tradesmen: { en: '/web-design-for-tradesmen/' },
    plumbers: { en: '/website-for-plumbers/' },
    electricians: { en: '/website-for-electricians/' },
    roofers: { en: '/roofing-website-design/' },
    construction: { en: '/construction-website-design/' },
    // Polish only, written for Polish firms in the UK, not translations of the English trade pages (no hreflang).
    tradesmenPl: { pl: '/pl/strony-dla-fachowcow/' },
    plumbersPl: { pl: '/pl/strony-dla-hydraulikow/' },
    constructionPl: { pl: '/pl/strony-dla-firm-budowlanych/' },
    roofersPl: { pl: '/pl/strony-dla-dekarzy/' },
  },
} as const;

export type Lang = 'pl' | 'en';

export const profileLinks = () =>
  Object.entries(BUSINESS.profiles).filter(([, url]) => !!url).map(([key, url]) => ({ key, url: url as string }));

/** Empty fields that hide something on the site. Fill these before D0. */
export function emptyFields(): string[] {
  const out: string[] = [];
  const check = (key: string, value: unknown) => { if (value === '' || value === undefined || value === null) out.push(key); };
  for (const key of ['fullName', 'email', 'phone', 'whatsapp', 'messenger', 'calcom', 'ico', 'photo'] as const) check(key, BUSINESS[key]);
  for (const [key, value] of Object.entries(BUSINESS.profiles)) check('profiles.' + key, value);
  for (const [key, src] of Object.entries(BUSINESS.compareSources)) { check(`compareSources.${key}.url`, src.url); check(`compareSources.${key}.checked`, src.checked); }
  return out;
}

let warned = false;
/** Prints the empty fields once per build. Called from the layout, which runs at build time. */
export function warnEmptyFields() {
  if (warned) return;
  warned = true;
  const empty = emptyFields();
  if (!empty.length) return;
  console.warn('\n[business.ts] Empty fields, hidden on the site until filled in before D0:\n  - ' + empty.join('\n  - ') + '\n');
  if (!BUSINESS.indexable) console.warn('[business.ts] indexable is false: every page carries noindex (Vercel preview only).\n');
}
