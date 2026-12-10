// Every word on /seo-for-electricians/ (EN) and /pl/pozycjonowanie-lokalne-dla-elektrykow/ (PL). Rendered by
// LocalSeo.astro, like /seo-for-plumbers/ and /roofing-seo/. Different intent from /website-for-electricians/ (that one
// sells the website; this one sells the monthly work on Google), and the two link to each other.
//
// EN search (Porter, Google UK, 2.12 and 9.12.2026): "seo for electricians" 210/mo and "electrician seo" 210 (commercial),
// the next in the "SEO for [trade]" cluster after plumbers and roofers. The top 10 averages 0 referring domains, the
// weakest competition of the whole cluster (research/notatki/rynek_en_i_konkurencja_uk.md). On 10.12.2026 the Porter
// credits ran out, so there is no fresh SERP or AI check; the SERP read by web search on 10.12 shows the same mix as for
// plumbers: US guides (WebFX, Searchbloom, Hook Agency) and a few UK firms, of which only some publish a price.
//
// PL search (Porter, 9.12.2026, for the plumber and roofer pages): "pozycjonowanie dla [zawód]" and "seo dla [zawód]" ~0 in
// the UK and in Poland; Polish speakers in the UK type "pozycjonowanie lokalne" (20/mo in the UK). The same pattern holds
// for electricians (not measured separately on 10.12: no Porter credits). The Polish title leads with "Pozycjonowanie
// lokalne" and the page works on AI answers and internal links (/pl/strony-dla-fachowcow/).
//
// Prices from pricing.ts, never typed. Competitor prices only from each firm's own page, linked, with the date checked
// (ESEO_CHECKED); refresh every quarter. First person singular, no in-person meetings, no promised rankings.
import { PRICES, gbp, planPrice } from './pricing';
import { TM } from './tradesmen';
import { FACHOWCY } from './trades-pl';
import { BUSINESS } from './business';
import { LS } from './local-seo';
import { PSEO_EN, PSEO_PL } from './plumber-seo';

const P = {
  start: gbp(planPrice('start', false)),
  growth: gbp(planPrice('growth', false)),
  pro: gbp(planPrice('pro', false)),
  fromWith: gbp(planPrice('start', true)),
  setup: gbp(PRICES.setup),
  notice: PRICES.noticeDaysWithoutWebsite,
  website: gbp(PRICES.website),
  listing: gbp(PRICES.googleListing),
  // Reads right at £0 and above (PR #28 sets the start fee to £0 and adds START in pricing.ts; switch to it once merged).
  plusEn: PRICES.setup > 0 ? `plus ${gbp(PRICES.setup)} to start` : 'with £0 to start',
  plusPl: PRICES.setup > 0 ? `plus ${gbp(PRICES.setup)} na start` : 'bez opłaty na start',
};

/** When the competitor prices below were read from each firm's own page. */
export const ESEO_CHECKED = { en: '10 December 2026', pl: '10 grudnia 2026' };

const MARKET = [
  { k: 'Mako Digital (Local SEO)', v: '£249 + VAT', vPl: '£249 + VAT', vat: '£298.80', vatPl: '£298,80', t: { en: "Rolling, 30 days' notice", pl: '30 dni wypowiedzenia' }, url: 'https://makodigital.co.uk/' },
  { k: 'Outrank', v: '£300 to £750 + VAT', vPl: '£300–£750 + VAT', vat: '£360 to £900', vatPl: '£360–£900', t: { en: 'Not stated', pl: 'Nie podano' }, url: 'https://www.outrank.co.uk/seo-for-electrical-contractors/' },
  { k: 'Dandy Marketing', v: 'From £399 + VAT', vPl: 'od £399 + VAT', vat: '£478.80', vatPl: '£478,80', t: { en: 'Rolling monthly', pl: 'Co miesiąc, bez umowy' }, url: 'https://www.dandymarketing.co.uk/sectors/electricians/' },
];

export const ESEO_EN = {
  ...PSEO_EN,
  meta: {
    title: `SEO for Electricians UK, from ${P.start}/month | ${BUSINESS.shortName}`,
    description: `SEO for UK electricians: your Google profile, reviews and Maps positions for EICRs, rewires and EV chargers, reported monthly. From ${P.start} a month, no VAT.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'SEO for electricians' },
  hero: {
    pre: 'SEO for electricians · UK electrical contractors',
    h1: ['SEO', 'for', 'electricians'],
    mark: 2,
    answer: `I'm Bart, a web designer in Bournemouth. I get electricians found in Google Maps and search for the jobs worth having: EICRs for landlords, fuse board upgrades, rewires and EV chargers. ${P.start} a month for the site you already have, ${P.growth} for weekly work on Google, ${P.notice} days' notice.`,
    cta2: 'See what each plan covers',
  },
  serp: {
    label: 'Example search',
    q: 'electrician southampton',
    you: { n: 'Your electrical firm', r: '4.9', c: '(47)', k: 'Electrician · Open until 6pm', tag: 'You' },
    others: [
      { n: 'Another electrician', r: '4.6', c: '(21)', k: 'Electrician · Closes 5pm' },
      { n: 'An EV charger installer', r: '4.4', c: '(8)', k: 'Electrical installation service' },
    ],
    toastK: 'Call from Google Maps',
    toastV: 'EICR for a rental flat · 4 min ago',
  },
  strip: ['Google Business Profile', 'EICR searches', 'Fuse board pages', 'EV charger pages', 'Reviews after each job', 'Maps positions', 'NICEIC and NAPIT details', 'ChatGPT and Gemini'],
  factors: {
    eyebrow: 'How Google ranks electricians',
    before: 'Nobody can buy an electrician a better place in Google Maps.',
    strong: 'Google ranks local firms on relevance, distance and prominence,',
    after: 'so that is what I work on for you.',
    quote: LS.factors.quote,
    items: [
      { k: 'Relevance', q: 'Does your profile match “EICR” or “fuse board replacement”?', p: 'Electrician as the main category, extras such as Electrical installation service only if you do that work, every service listed, and a page on your site for each job you want more of: EICRs, consumer units, rewires, EV chargers.' },
      { k: 'Distance', q: 'How far are you from the house where the lights went out?', p: 'Nobody can move your van closer. I set your service area to the towns you really cover, so searches there can find you, and keep your home address hidden.' },
      { k: 'Prominence', q: 'Do people trust you with the wiring in their home?', p: 'Reviews after every job and your replies, photos of real work, the same name and number across UK directories, and your NICEIC, NAPIT or ELECSA details where customers check them.' },
    ],
  },
  market: {
    eyebrow: 'What it costs',
    h2: 'What SEO for electricians costs in the UK',
    lead: 'Most UK firms that sell SEO to electricians don’t publish a price. These three do, each linked to its own page.',
    cols: ['Who', 'Per month', 'With VAT', 'Terms'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.v, vat: m.vat, t: m.t.en, url: m.url })),
    me: { k: `${BUSINESS.shortName} (me)`, v: `${P.start} to ${P.pro}`, vat: 'The same: no VAT', t: `${P.notice} days' notice, no minimum` },
    note: `Prices from each firm’s own page, checked ${ESEO_CHECKED.en}. “+ VAT” adds 20%. Each firm includes different work, so compare the list of what you get, not only the price.`,
  },
  month: {
    ...PSEO_EN.month,
    eyebrow: 'A month of SEO for an electrician',
    lead: 'An ordinary month for an electrician in Southampton. Pick a week, or let it play.',
    steps: [
      { t: 'Week 1', h: 'A post on your Google profile', p: 'A short post with a photo of a recent job, so your profile stays active and shows the work you want more of.', k: 'post', a: 'EICRs for landlords this month', b: 'Rental safety checks with the report the same day, across Southampton and Eastleigh. Book from the website.' },
      { t: 'Week 2', h: 'Review requests after each job', p: 'A polite message goes out after every finished job, with a reminder if needed. I draft the replies to new reviews for you to approve.', k: 'review', a: 'New 5-star review', b: 'New fuse board fitted in a day, explained every step and left the house spotless.' },
      { t: 'Week 3', h: 'Maps positions on 5 searches', p: 'I check where you appear in Maps for the 5 electrical searches that bring your best jobs, and whether ChatGPT and Gemini mention you.', k: 'rank', a: 'Positions in Google Maps', b: '' },
      { t: 'Week 4', h: 'A plain monthly report', p: 'Calls and website visits from Google, new reviews and positions, compared with last month, plus what I am doing next.', k: 'report', a: 'Your month on Google', b: '' },
    ],
    ranks: [
      { q: 'electrician southampton', v: '3' },
      { q: 'eicr southampton', v: '2' },
      { q: 'fuse board replacement southampton', v: '4' },
      { q: 'ev charger installer southampton', v: '5' },
      { q: 'electrician eastleigh', v: '7' },
    ],
  },
  plans: {
    ...LS.plans,
    lead: `Already have a website? Plans start at ${P.start} a month with ${P.notice} days' notice. Need a new electrician website too? The same plans with a website start at ${P.fromWith} a month ${P.plusEn}.`,
  },
  wont: {
    eyebrow: 'What I won\'t do',
    h2: 'No tricks that put your profile at risk',
    items: [
      { h: 'Promise you first place', p: 'Google decides. You see the work and your positions for every search in the report each month.' },
      { h: 'Buy or fake reviews', p: 'It breaks Google\'s rules and can get your profile suspended. I help you ask real customers after each job.' },
      { h: 'Add “Electrician Southampton 24/7” to your name', p: 'Keywords in the business name are against Google\'s guidelines. Your profile shows your real trading name.' },
      { h: 'List registrations you don\'t hold', p: 'Only the schemes you are really on go on your profile and site, so a customer who checks the NICEIC or NAPIT register finds you.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about SEO for electricians',
    lead: 'Can\'t see yours? Send it in the form and I\'ll answer within 24 hours.',
    items: [
      { q: 'How much does SEO for electricians cost in the UK?', a: `UK firms that publish a price for electrician SEO charge from about £249 + VAT to £750 + VAT a month (checked ${ESEO_CHECKED.en}). With me it's ${P.start} a month for the basics on the site you already have, ${P.growth} for weekly work on your Google profile, reviews and Maps positions, or ${P.pro} with UK directory clean-up and a monthly call. ${P.notice} days' notice, no minimum, no VAT.` },
      { q: 'Is SEO worth it for an electrician?', a: `If your work comes from people typing “electrician near me”, “EICR” or “EV charger installer” with your town, yes: landlords need a certificate by a date and homeowners call one of the first few they see. If word of mouth already fills your diary, start with a one-off Google profile tidy for ${P.listing} and see what it brings.` },
      { q: 'What is the difference between this and your websites for electricians?', a: `Websites for electricians is the site itself, ${P.website} one-off or monthly. SEO for electricians is the ongoing work on Google: your profile, reviews, positions and new pages. You can have one without the other, or both on one plan.` },
      { q: 'Can you get me to the top for “electrician near me”?', a: 'Nobody can promise that honestly. Google says there is no way to request or pay for a better local ranking. I work on what Google says it uses, relevance, distance and prominence, and show you the positions every month.' },
      { q: 'How long does SEO take to work for an electrician?', a: 'Fixing your categories, services and service area can change things within weeks. Reviews and prominence build over months. In a busy town you will usually show near your base first and further out later.' },
      { q: 'Which category should an electrician use on Google?', a: 'Electrician as the main one for most firms. Add extras only for work you actually do, such as Electrical installation service. Wrong categories bring the wrong calls and can count against you.' },
      { q: 'Should EICRs and EV chargers have their own pages?', a: 'Yes, if you want more of that work. People search for the job, not only for “electrician”, and a page for each service gives Google something to match. On Growth I add one new service or town page a month on the site I host.' },
      { q: 'Do you work with Polish electricians?', a: 'Yes. I\'m Polish and I live in Bournemouth, so we can talk in Polish while your profile and website speak to your customers in English.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. electrician, Southampton' },
  links: {
    pricing: 'Pricing', electricians: 'Websites for electricians', localSeo: 'Local SEO services', plumberSeo: 'SEO for plumbers', roofingSeo: 'Roofing SEO',
    gbp: 'Google Business Profile setup', gbpSuspended: 'Suspended Google profile', payMonthly: 'Pay monthly website', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};

export const ESEO_PL = {
  ...PSEO_PL,
  meta: {
    title: `Pozycjonowanie lokalne dla elektryków w UK | ${BUSINESS.shortName}`,
    description: `Pozycjonowanie lokalne w UK dla polskich elektryków: wizytówka Google, opinie i Mapy pod EICR, rozdzielnice i ładowarki EV. Od ${P.start} miesięcznie, bez VAT.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Pozycjonowanie dla elektryków' },
  hero: {
    pre: 'Pozycjonowanie lokalne · elektrycy w UK',
    h1: ['Pozycjonowanie', 'lokalne', 'dla', 'elektryków'],
    mark: 3,
    answer: `Jestem Bartek, robię strony i wizytówki Google z Bournemouth. Sprawiam, że gdy Anglik wpisuje „electrician near me”, „EICR” albo „EV charger installer” ze swoim miastem, widzi Twoją firmę w Mapach Google. ${P.start} miesięcznie przy stronie, którą już masz, ${P.growth} z cotygodniową pracą w Google, ${P.notice} dni wypowiedzenia.`,
    cta2: 'Zobacz, co jest w planach',
  },
  serp: {
    ...ESEO_EN.serp,
    label: 'Przykładowe wyszukiwanie',
    you: { n: 'Twoja firma', r: '4.9', c: '(47)', k: 'Electrician · Open until 6pm', tag: 'Ty' },
    toastK: 'Telefon z Map Google',
    toastV: 'EICR dla wynajmu · 4 min temu',
  },
  strip: ['Wizytówka Google', 'EICR dla landlordów', 'Rozdzielnice', 'Ładowarki EV', 'Opinie po każdym zleceniu', 'Pozycje w Mapach', 'NICEIC i NAPIT', 'ChatGPT i Gemini'],
  factors: {
    ...PSEO_PL.factors,
    eyebrow: 'Jak Google układa elektryków',
    items: [
      { k: 'Trafność', q: 'Czy wizytówka pasuje do „EICR” albo „fuse board replacement”?', p: 'Electrician jako główna kategoria, dodatkowe, np. Electrical installation service, tylko jeśli to robisz. Każda usługa na liście i podstrona dla zleceń, których chcesz więcej: EICR, rozdzielnice, wymiana instalacji, ładowarki EV.' },
      { k: 'Odległość', q: 'Jak daleko jesteś od domu, w którym zgasło światło?', p: 'Busa nikt nie przesunie. Ustawiam obszar działania na miasta, w których naprawdę pracujesz, a adres domowy zostaje ukryty.' },
      { k: 'Rozpoznawalność', q: 'Czy ktoś powierzy Ci instalację w swoim domu?', p: 'Opinie po każdym zleceniu i Twoje odpowiedzi, zdjęcia prawdziwej roboty, ta sama nazwa i numer w brytyjskich katalogach firm, NICEIC, NAPIT lub ELECSA tam, gdzie klienci to sprawdzają.' },
    ],
  },
  market: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Ile kosztuje pozycjonowanie elektryka w UK',
    lead: 'Większość brytyjskich firm, które robią SEO dla elektryków, nie podaje ceny. Te trzy podają, każda z linkiem do swojej strony.',
    cols: ['Kto', 'Miesięcznie', 'Z VAT', 'Warunki'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.vPl, vat: m.vatPl, t: m.t.pl, url: m.url })),
    me: { k: `${BUSINESS.shortName} (ja)`, v: `${P.start}–${P.pro}`, vat: 'Tyle samo, bez VAT', t: `${P.notice} dni wypowiedzenia, bez minimum` },
    note: `Ceny ze stron tych firm, sprawdzone ${ESEO_CHECKED.pl}. „+ VAT” to dodatkowe 20%. Każda firma robi co innego, więc porównuj listę pracy, nie tylko cenę.`,
  },
  month: {
    ...PSEO_PL.month,
    lead: 'Zwykły miesiąc elektryka z Southampton. Wybierz tydzień albo puść całość.',
    steps: [
      { t: 'Tydzień 1', h: 'Wpis na wizytówce Google', p: 'Krótki wpis po angielsku ze zdjęciem z ostatniego zlecenia, żeby wizytówka żyła i pokazywała pracę, której chcesz więcej.', k: 'post', a: 'EICRs for landlords this month', b: 'Rental safety checks with the report the same day, across Southampton and Eastleigh. Book from the website.' },
      { t: 'Tydzień 2', h: 'Prośby o opinię po zleceniu', p: 'Po każdym zleceniu klient dostaje uprzejmą wiadomość, a w razie potrzeby przypomnienie. Odpowiedzi na nowe opinie piszę ja, Ty je zatwierdzasz.', k: 'review', a: 'New 5-star review', b: 'New fuse board fitted in a day, explained every step and left the house spotless.' },
      { t: 'Tydzień 3', h: 'Pozycje w Mapach na 5 frazach', p: 'Sprawdzam, gdzie jesteś w Mapach na 5 angielskich frazach, które dają Ci najlepsze zlecenia, i czy wspominają Cię ChatGPT i Gemini.', k: 'rank', a: 'Pozycje w Mapach Google', b: '' },
      { t: 'Tydzień 4', h: 'Prosty raport po polsku', p: 'Telefony i wejścia z Google, nowe opinie i pozycje w porównaniu z poprzednim miesiącem, plus co robię dalej.', k: 'report', a: 'Twój miesiąc w Google', b: '' },
    ],
    ranks: ESEO_EN.month.ranks,
  },
  plans: {
    ...PSEO_PL.plans,
    lead: `Masz już stronę? Plany od ${P.start} miesięcznie, ${P.notice} dni wypowiedzenia. Potrzebujesz też nowej strony dla firmy elektrycznej? Te same plany ze stroną od ${P.fromWith} miesięcznie ${P.plusPl}.`,
  },
  wont: {
    ...PSEO_PL.wont,
    items: [
      PSEO_PL.wont.items[0],
      PSEO_PL.wont.items[1],
      { h: 'Nie dopisuję „Electrician 24/7” do nazwy', p: PSEO_PL.wont.items[2].p },
      { h: 'Nie wpisuję uprawnień, których nie masz', p: 'Na wizytówce i stronie są tylko schematy, w których naprawdę jesteś, żeby klient, który sprawdzi rejestr NICEIC czy NAPIT, Cię tam znalazł.' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o pozycjonowanie dla elektryków',
    lead: 'Nie ma Twojego pytania? Napisz w formularzu, odpowiem w ciągu 24 godzin.',
    items: [
      { q: 'Ile kosztuje pozycjonowanie lokalne elektryka w UK?', a: `Brytyjskie firmy, które podają cenę za SEO dla elektryków, biorą od ok. £249 + VAT do £750 + VAT miesięcznie (sprawdzone ${ESEO_CHECKED.pl}). U mnie ${P.start} miesięcznie za podstawy przy stronie, którą masz, ${P.growth} z cotygodniową pracą na wizytówce, opiniach i pozycjach w Mapach albo ${P.pro} z porządkami w katalogach i rozmową co miesiąc. ${P.notice} dni wypowiedzenia, bez minimum, bez VAT.` },
      { q: 'Czy pozycjonowanie opłaca się elektrykowi?', a: `Jeśli zlecenia przychodzą od ludzi, którzy wpisują „electrician near me”, „EICR” albo „EV charger installer” ze swoim miastem, to tak: landlord potrzebuje certyfikatu na konkretny termin, a właściciel domu dzwoni do jednego z pierwszych. Jeśli polecenia wypełniają Ci kalendarz, zacznij od jednorazowego uporządkowania wizytówki za ${P.listing}.` },
      { q: 'Czy wpisy i strona będą po angielsku?', a: 'Tak. Twoi klienci szukają po angielsku, więc wizytówka, wpisy i strona mówią po angielsku. Rozmawiamy, piszemy i dostajesz raport po polsku.' },
      { q: 'Czy zagwarantujesz pierwsze miejsce na „electrician near me”?', a: 'Nikt uczciwy tego nie obieca. Google pisze, że wyższej pozycji w lokalnych wynikach nie da się kupić ani o nią poprosić. Pracuję nad tym, co Google wymienia: trafnością, odległością i rozpoznawalnością, i co miesiąc pokazuję Ci pozycje.' },
      { q: 'Ile czasu trwa, zanim widać efekty?', a: 'Poprawione kategorie, usługi i obszar potrafią coś zmienić w kilka tygodni. Opinie i rozpoznawalność rosną miesiącami. W dużym mieście zwykle najpierw pojawiasz się blisko bazy, a dalej później.' },
      { q: 'Czy EICR i ładowarki EV powinny mieć osobne podstrony?', a: 'Tak, jeśli chcesz więcej takich zleceń. Ludzie szukają konkretnej usługi, nie tylko „electrician”, a osobna podstrona daje Google coś do dopasowania. W planie Wzrost dodaję jedną nową podstronę o usłudze lub mieście co miesiąc, na stronie, którą hostuję.' },
      { q: 'Czy potrzebuję nowej strony?', a: `Nie. Plany bez strony działają przy stronie, którą masz. Jeśli jest wolna albo nie ma na niej Twoich usług, powiem o tym w diagnozie. Mogę też zrobić stronę dla elektryka od ${P.fromWith} miesięcznie albo raz za ${P.website}.` },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. elektryk, Reading' },
  cta: FACHOWCY.cta,
  links: {
    pricing: 'Cennik', tradesmenPl: 'Strony dla fachowców', plumberSeo: 'Pozycjonowanie dla hydraulików', roofingSeo: 'Pozycjonowanie dla dekarzy', gbp: 'Wizytówka Google',
    gbpSuspended: 'Zawieszona wizytówka Google', getOnGoogle: 'Jak dodać firmę do Google', payMonthly: 'Strona w abonamencie', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: FACHOWCY.footerDesc,
};
