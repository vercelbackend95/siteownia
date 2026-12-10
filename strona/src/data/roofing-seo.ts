// Every word on /roofing-seo/ (EN) and /pl/pozycjonowanie-lokalne-dla-dekarzy/ (PL). Rendered by LocalSeo.astro, like
// /seo-for-plumbers/. Different intent from /roofing-website-design/ (that one sells the website; this one sells the
// monthly work on Google), and the two link to each other.
//
// EN search (Porter, Google UK, 9.12.2026): "roofing seo" / "seo for roofers" / "roofer seo" are one cluster, 880/mo
// averaged over 12 months (KD 2, CPC £23), "seo for roofing companies" 110. Monthly series: ~100-150 a month from 2020 to
// 2024, a spike from Feb 2025 to Apr 2026 (720-1,600), back to 260 in Oct 2026, hence "-84% y/y". The steady level is
// about 150-260 a month. In the US the same cluster is 1,900/mo, so the UK figure during the spike was oddly high
// (likely agencies and tools, not roofers; a hypothesis, not measured). AI demand: "roofing seo" 1-19 a month.
// Top 10 in the UK: WebFX (US), lucentdigital, roofingseoservices.co.uk, rcimag (2021), heylead; AI Overview on.
// ChatGPT (9.12.2026) answers the cost question with published prices: Dandy, ProntX, BrisTechTonic, We Are SMC.
//
// PL search (Porter, 9.12.2026): "pozycjonowanie dla dekarzy", "seo dla dekarzy", "marketing dla dekarzy" ~0 in the UK
// and in Poland; Polish speakers in the UK type "pozycjonowanie lokalne" (20/mo). The Polish page leads with it and works
// on AI answers and internal links (/pl/strony-dla-dekarzy/).
//
// Prices from pricing.ts, never typed. Competitor prices only from each firm's own page, linked, with the date checked
// (MARKET_CHECKED); refresh every quarter. First person singular, no in-person meetings, no promised rankings.
import { PRICES, gbp, planPrice } from './pricing';
import { TM } from './tradesmen';
import { DEKARZE } from './trades-pl';
import { BUSINESS } from './business';
import { LS } from './local-seo';
import { PSEO_EN, PSEO_PL, MARKET_CHECKED } from './plumber-seo';
import { START } from './pricing';

const P = {
  start: gbp(planPrice('start', false)),
  growth: gbp(planPrice('growth', false)),
  pro: gbp(planPrice('pro', false)),
  fromWith: gbp(planPrice('start', true)),
  setup: gbp(PRICES.setup),
  notice: PRICES.noticeDaysWithoutWebsite,
  website: gbp(PRICES.website),
  listing: gbp(PRICES.googleListing),
};

const MARKET = [
  { k: 'BrisTechTonic', v: '£299 to £849 + VAT', vPl: '£299–£849 + VAT', vat: '£358.80 to £1,018.80', vatPl: '£358,80–£1018,80', t: { en: "3 months' minimum, then 30 days' notice", pl: 'Minimum 3 miesiące, potem 30 dni' }, url: 'https://www.bristechtonic.co.uk/services/seo/for-roofers' },
  { k: 'Dandy Marketing', v: 'From £399 + VAT', vPl: 'od £399 + VAT', vat: '£478.80', vatPl: '£478,80', t: { en: 'Rolling monthly', pl: 'Co miesiąc, bez umowy' }, url: 'https://www.dandymarketing.co.uk/seo/roofers/' },
  { k: 'ProntX', v: 'From £595 + VAT', vPl: 'od £595 + VAT', vat: '£714', vatPl: '£714', t: { en: 'Rolling monthly', pl: 'Co miesiąc, bez umowy' }, url: 'https://prontx.com/seo/roofers/' },
  { k: 'We Are SMC', v: 'From £600 + VAT', vPl: 'od £600 + VAT', vat: '£720', vatPl: '£720', t: { en: "3 months' minimum, then rolling", pl: 'Minimum 3 miesiące' }, url: 'https://www.wearesmc.co.uk/trades/roofing-contractors/seo/' },
];

export const RSEO_EN = {
  ...PSEO_EN,
  meta: {
    title: `Roofing SEO UK: SEO for Roofers, from ${P.start}/mo | ${BUSINESS.shortName}`,
    description: `Roofing SEO for UK roofers: your Google profile, reviews and Maps positions for leaks, flat roofs and re-roofs, reported monthly. From ${P.start} a month, no VAT.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Roofing SEO' },
  hero: {
    pre: 'Roofing SEO · SEO for UK roofers',
    h1: ['Roofing', 'SEO'],
    mark: 0,
    answer: `I'm Bart, a web designer in Bournemouth. I get roofers found in Google Maps and search for the jobs worth having: leaks after a storm, flat roofs, re-roofs. ${P.start} a month for the site you already have, ${P.growth} for weekly work on Google, ${P.notice} days' notice.`,
    cta2: 'See what each plan covers',
  },
  serp: {
    label: 'Example search',
    q: 'roof leak repair bournemouth',
    you: { n: 'Your roofing firm', r: '4.9', c: '(52)', k: 'Roofing contractor · Open until 6pm', tag: 'You' },
    others: [
      { n: 'Another roofer', r: '4.6', c: '(23)', k: 'Roofing contractor · Closes 5pm' },
      { n: 'A building firm', r: '4.2', c: '(9)', k: 'Builder' },
    ],
    toastK: 'Call from Google Maps',
    toastV: 'Leak after the storm · 3 min ago',
  },
  strip: ['Google Business Profile', 'Storm and leak searches', 'Flat roof pages', 'Re-roof pages', 'Reviews after each job', 'Maps positions', 'NFRC and TrustMark details', 'ChatGPT and Gemini'],
  factors: {
    eyebrow: 'How Google ranks roofers',
    before: 'Nobody can buy a roofer a better place in Google Maps.',
    strong: 'Google ranks local firms on relevance, distance and prominence,',
    after: 'so that is what I work on for you.',
    quote: LS.factors.quote,
    items: [
      { k: 'Relevance', q: 'Does your profile match “flat roof repair” or “roof leak”?', p: 'Roofing contractor as the main category, extras such as Gutter cleaning service only if you do that work, every service listed, and a page on your site for each job you want more of: repairs, flat roofs, re-roofs, fascias.' },
      { k: 'Distance', q: 'How far are you from the house with the leak?', p: 'Nobody can move your yard closer. I set your service area to the towns you really cover, so searches there can find you, and keep your home address hidden.' },
      { k: 'Prominence', q: 'Do people trust you with a £10,000 roof?', p: 'Reviews after every job, with photos and your replies, the same name and number across UK directories, and your NFRC, CORC or TrustMark details where homeowners check them.' },
    ],
  },
  market: {
    eyebrow: 'What it costs',
    h2: 'What roofing SEO costs in the UK',
    lead: 'Four UK firms that sell SEO to roofers and publish a price, each linked to its own page.',
    cols: ['Who', 'Per month', 'With VAT', 'Terms'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.v, vat: m.vat, t: m.t.en, url: m.url })),
    me: { k: `${BUSINESS.shortName} (me)`, v: `${P.start} to ${P.pro}`, vat: 'The same: no VAT', t: `${P.notice} days' notice, no minimum` },
    note: `Prices from each firm’s own page, checked ${MARKET_CHECKED.en}. “+ VAT” adds 20%. Each firm includes different work, so compare the list of what you get, not only the price.`,
  },
  month: {
    ...PSEO_EN.month,
    eyebrow: 'A month of roofing SEO',
    lead: 'An ordinary month for a roofer in Bournemouth. Pick a week, or let it play.',
    steps: [
      { t: 'Week 1', h: 'A post on your Google profile', p: 'A short post with before and after photos of a recent roof, so your profile stays active and shows the work you want more of.', k: 'post', a: 'Flat roof replaced in Poole', b: 'Old felt stripped and a new rubber roof fitted in two days. Free photo quotes from the website.' },
      { t: 'Week 2', h: 'Review requests after each job', p: 'A polite message goes out after every finished job, with a reminder if needed. I draft the replies to new reviews for you to approve.', k: 'review', a: 'New 5-star review', b: 'Found the leak the others missed and sent photos of every step. Fair price.' },
      { t: 'Week 3', h: 'Maps positions on 5 searches', p: 'I check where you appear in Maps for the 5 roofing searches that bring your best jobs, and whether ChatGPT and Gemini mention you.', k: 'rank', a: 'Positions in Google Maps', b: '' },
      { t: 'Week 4', h: 'A plain monthly report', p: 'Calls and website visits from Google, new reviews and positions, compared with last month, plus what I am doing next.', k: 'report', a: 'Your month on Google', b: '' },
    ],
    ranks: [
      { q: 'roofer bournemouth', v: '3' },
      { q: 'roof leak repair bournemouth', v: '2' },
      { q: 'flat roof bournemouth', v: '4' },
      { q: 'roofer poole', v: '6' },
      { q: 'new roof cost bournemouth', v: '8' },
    ],
  },
  plans: {
    ...LS.plans,
    lead: `Already have a website? Plans start at ${P.start} a month with ${P.notice} days' notice. Need a new roofing website too? The same plans with a website start at ${P.fromWith} a month ${START.en.plus}.`,
  },
  wont: {
    eyebrow: 'What I won\'t do',
    h2: 'No tricks that put your profile at risk',
    items: [
      { h: 'Promise you first place', p: 'Google decides. You see the work and your positions for every search in the report each month.' },
      { h: 'Buy or fake reviews', p: 'It breaks Google\'s rules and can get your profile suspended. I help you ask real customers after each job.' },
      { h: 'Add “Roofing Repairs Bournemouth” to your name', p: 'Keywords in the business name are against Google\'s guidelines. Your profile shows your real trading name.' },
      { h: 'Make copy-paste town pages', p: 'A town page goes up only with real roofs and content for the people there, never the same text with a new name.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about roofing SEO',
    lead: 'Can\'t see yours? Send it in the form and I\'ll answer within 24 hours.',
    items: [
      { q: 'How much does roofing SEO cost in the UK?', a: `UK firms that publish a price for roofing SEO charge from about £299 + VAT to £849 + VAT a month (checked ${MARKET_CHECKED.en}). With me it's ${P.start} a month for the basics on the site you already have, ${P.growth} for weekly work on your Google profile, reviews and Maps positions, or ${P.pro} with UK directory clean-up and a monthly call. ${P.notice} days' notice, no minimum, no VAT.` },
      { q: 'Is SEO worth it for a roofer?', a: 'Usually, because one roofing job is worth a lot: a single re-roof or flat roof can pay for a year of the plan. The people searching “roofer near me” or “roof leak repair” with your town need someone soon and ring one of the first few they see.' },
      { q: 'What is the difference between this and your roofing website design?', a: `Roofing website design is the site itself, ${P.website} one-off or monthly. Roofing SEO is the ongoing work on Google: your profile, reviews, positions and new pages. You can have one without the other, or both on one plan.` },
      { q: 'Can you get me to the top after a storm?', a: 'Nobody can promise that honestly. Google says there is no way to request or pay for a better local ranking. What I can do is make sure your profile, reviews and pages are ready before the storm, when the searches come all at once.' },
      { q: 'How long does roofing SEO take to work?', a: 'Fixing your categories, services and service area can change things within weeks. Reviews and prominence build over months. In a busy town you will usually show near your base first and further out later.' },
      { q: 'Which category should a roofer use on Google?', a: 'Roofing contractor as the main one for most roofers. Add extras only for work you actually do, such as gutter cleaning. Wrong categories bring the wrong calls and can count against you.' },
      { q: 'Do you work with Polish roofers?', a: 'Yes. I\'m Polish and I live in Bournemouth, so we can talk in Polish while your profile and website speak to your customers in English.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. roofer, Bournemouth' },
  links: {
    pricing: 'Pricing', roofers: 'Roofing website design', localSeo: 'Local SEO services', plumberSeo: 'SEO for plumbers', electricianSeo: 'SEO for electricians', gbp: 'Google Business Profile setup',
    gbpSuspended: 'Suspended Google profile', payMonthly: 'Pay monthly website', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};

export const RSEO_PL = {
  ...PSEO_PL,
  meta: {
    title: `Pozycjonowanie lokalne dla dekarzy w UK | ${BUSINESS.shortName}`,
    description: `Pozycjonowanie lokalne w UK dla polskich dekarzy: wizytówka Google, opinie i Mapy pod naprawy, płaskie dachy i nowe dachy. Od ${P.start} miesięcznie, bez VAT.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Pozycjonowanie dla dekarzy' },
  hero: {
    pre: 'Pozycjonowanie lokalne · dekarze w UK',
    h1: ['Pozycjonowanie', 'lokalne', 'dla', 'dekarzy'],
    mark: 3,
    answer: `Jestem Bartek, robię strony i wizytówki Google z Bournemouth. Sprawiam, że gdy Anglik wpisuje „roof leak repair” albo „flat roof” ze swoim miastem, widzi Twoją firmę w Mapach Google. ${P.start} miesięcznie przy stronie, którą już masz, ${P.growth} z cotygodniową pracą w Google, ${P.notice} dni wypowiedzenia.`,
    cta2: 'Zobacz, co jest w planach',
  },
  serp: {
    ...RSEO_EN.serp,
    label: 'Przykładowe wyszukiwanie',
    you: { n: 'Twoja firma', r: '4.9', c: '(52)', k: 'Roofing contractor · Open until 6pm', tag: 'Ty' },
    toastK: 'Telefon z Map Google',
    toastV: 'Przeciek po burzy · 3 min temu',
  },
  strip: ['Wizytówka Google', 'Burze i przecieki', 'Płaskie dachy', 'Nowe dachy', 'Opinie po każdym zleceniu', 'Pozycje w Mapach', 'NFRC i TrustMark', 'ChatGPT i Gemini'],
  factors: {
    ...PSEO_PL.factors,
    eyebrow: 'Jak Google układa dekarzy',
    items: [
      { k: 'Trafność', q: 'Czy wizytówka pasuje do „flat roof repair” albo „roof leak”?', p: 'Roofing contractor jako główna kategoria, dodatkowe, np. Gutter cleaning service, tylko jeśli to robisz. Każda usługa na liście i podstrona dla zleceń, których chcesz więcej: naprawy, płaskie dachy, nowe dachy, podbitki.' },
      { k: 'Odległość', q: 'Jak daleko jesteś od domu, w którym cieknie dach?', p: 'Bazy nikt nie przesunie. Ustawiam obszar działania na miasta, w których naprawdę pracujesz, a adres domowy zostaje ukryty.' },
      { k: 'Rozpoznawalność', q: 'Czy ktoś powierzy Ci dach za £10 000?', p: 'Opinie po każdym zleceniu, ze zdjęciami i Twoimi odpowiedziami, ta sama nazwa i numer w brytyjskich katalogach firm, NFRC, CORC lub TrustMark tam, gdzie klienci to sprawdzają.' },
    ],
  },
  market: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Ile kosztuje pozycjonowanie dekarza w UK',
    lead: 'Cztery brytyjskie firmy, które robią SEO dla dekarzy i podają cenę, każda z linkiem do swojej strony.',
    cols: ['Kto', 'Miesięcznie', 'Z VAT', 'Warunki'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.vPl, vat: m.vatPl, t: m.t.pl, url: m.url })),
    me: { k: `${BUSINESS.shortName} (ja)`, v: `${P.start}–${P.pro}`, vat: 'Tyle samo, bez VAT', t: `${P.notice} dni wypowiedzenia, bez minimum` },
    note: `Ceny ze stron tych firm, sprawdzone ${MARKET_CHECKED.pl}. „+ VAT” to dodatkowe 20%. Każda firma robi co innego, więc porównuj listę pracy, nie tylko cenę.`,
  },
  month: {
    ...PSEO_PL.month,
    lead: 'Zwykły miesiąc dekarza z Bournemouth. Wybierz tydzień albo puść całość.',
    steps: [
      { t: 'Tydzień 1', h: 'Wpis na wizytówce Google', p: 'Krótki wpis po angielsku ze zdjęciami przed i po, żeby wizytówka żyła i pokazywała pracę, której chcesz więcej.', k: 'post', a: 'Flat roof replaced in Poole', b: 'Old felt stripped and a new rubber roof fitted in two days. Free photo quotes from the website.' },
      { t: 'Tydzień 2', h: 'Prośby o opinię po zleceniu', p: 'Po każdym zleceniu klient dostaje uprzejmą wiadomość, a w razie potrzeby przypomnienie. Odpowiedzi na nowe opinie piszę ja, Ty je zatwierdzasz.', k: 'review', a: 'New 5-star review', b: 'Found the leak the others missed and sent photos of every step. Fair price.' },
      { t: 'Tydzień 3', h: 'Pozycje w Mapach na 5 frazach', p: 'Sprawdzam, gdzie jesteś w Mapach na 5 angielskich frazach, które dają Ci najlepsze zlecenia, i czy wspominają Cię ChatGPT i Gemini.', k: 'rank', a: 'Pozycje w Mapach Google', b: '' },
      { t: 'Tydzień 4', h: 'Prosty raport po polsku', p: 'Telefony i wejścia z Google, nowe opinie i pozycje w porównaniu z poprzednim miesiącem, plus co robię dalej.', k: 'report', a: 'Twój miesiąc w Google', b: '' },
    ],
    ranks: RSEO_EN.month.ranks,
  },
  plans: {
    ...PSEO_PL.plans,
    lead: `Masz już stronę? Plany od ${P.start} miesięcznie, ${P.notice} dni wypowiedzenia. Potrzebujesz też nowej strony dla firmy dekarskiej? Te same plany ze stroną od ${P.fromWith} miesięcznie ${START.pl.plus}.`,
  },
  wont: {
    ...PSEO_PL.wont,
    items: PSEO_PL.wont.items.map((w, i) => i === 2 ? { h: 'Nie dopisuję „Roofing Repairs” do nazwy', p: w.p } : w),
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o pozycjonowanie dla dekarzy',
    lead: 'Nie ma Twojego pytania? Napisz w formularzu, odpowiem w ciągu 24 godzin.',
    items: [
      { q: 'Ile kosztuje pozycjonowanie lokalne dekarza w UK?', a: `Brytyjskie firmy, które podają cenę za SEO dla dekarzy, biorą od ok. £299 + VAT do £849 + VAT miesięcznie (sprawdzone ${MARKET_CHECKED.pl}). U mnie ${P.start} miesięcznie za podstawy przy stronie, którą masz, ${P.growth} z cotygodniową pracą na wizytówce, opiniach i pozycjach w Mapach albo ${P.pro} z porządkami w katalogach i rozmową co miesiąc. ${P.notice} dni wypowiedzenia, bez minimum, bez VAT.` },
      { q: 'Czy pozycjonowanie opłaca się dekarzowi?', a: 'Zwykle tak, bo jedno zlecenie dekarskie jest dużo warte: jeden nowy dach albo płaski dach potrafi zwrócić rok planu. Kto wpisuje „roofer near me” albo „roof leak repair” ze swoim miastem, potrzebuje kogoś szybko i dzwoni do jednego z pierwszych.' },
      { q: 'Czym to się różni od strony dla dekarza?', a: `Strona dla dekarza to sama strona, ${P.website} jednorazowo albo w abonamencie. Pozycjonowanie to stała praca w Google: wizytówka, opinie, pozycje i nowe podstrony. Możesz mieć jedno bez drugiego albo oba w jednym planie.` },
      { q: 'Czy wpisy i strona będą po angielsku?', a: 'Tak. Twoi klienci szukają po angielsku, więc wizytówka, wpisy i strona mówią po angielsku. Rozmawiamy, piszemy i dostajesz raport po polsku.' },
      { q: 'Czy zagwarantujesz pierwsze miejsce po burzy?', a: 'Nikt uczciwy tego nie obieca. Google pisze, że wyższej pozycji w lokalnych wynikach nie da się kupić ani o nią poprosić. Mogę za to przygotować wizytówkę, opinie i podstrony przed burzą, kiedy wszyscy szukają naraz.' },
      { q: 'Ile czasu trwa, zanim widać efekty?', a: 'Poprawione kategorie, usługi i obszar potrafią coś zmienić w kilka tygodni. Opinie i rozpoznawalność rosną miesiącami. W dużym mieście zwykle najpierw pojawiasz się blisko bazy, a dalej później.' },
    ],
  },
  contact: DEKARZE.contact,
  cta: DEKARZE.cta,
  links: {
    pricing: 'Cennik', roofersPl: 'Strony dla dekarzy', plumberSeo: 'Pozycjonowanie dla hydraulików', electricianSeo: 'Pozycjonowanie dla elektryków', gbp: 'Wizytówka Google', gbpSuspended: 'Zawieszona wizytówka Google',
    getOnGoogle: 'Jak dodać firmę do Google', payMonthly: 'Strona w abonamencie', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: DEKARZE.footerDesc,
};
