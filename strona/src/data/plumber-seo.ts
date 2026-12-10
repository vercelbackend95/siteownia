// Every word on /seo-for-plumbers/ (EN) and /pl/pozycjonowanie-lokalne-dla-hydraulikow/ (PL). Rendered by
// LocalSeo.astro, the same layout as /local-seo-services/, with a market price table added for AI answers.
//
// EN search (Porter, Google UK, 9.12.2026): "seo for plumbers" 260/mo (commercial, CPC £10.43), "local seo for plumbers"
// 140 (+57% y/y), "seo for plumbing companies" 90, "plumber seo" / "plumbing seo" 70: about 560 a month together.
// Top 10 in the UK: mostly US guides (helium-seo, plumberselite, servgrow), only two UK firms with a price. AI Overview on.
// ChatGPT (9.12.2026, "How much does SEO for a plumber cost in the UK") answers with a price table and cites the pages
// that publish prices (Dandy Marketing, Mako Digital, seoplumbers.co.uk), so this page publishes mine next to theirs.
// Not chosen: "roofing seo" 880 (but -84% y/y and next to /roofing-website-design/), "seo for tradesmen" 110 (already on
// /local-seo-services/, SERP full of UK agencies).
//
// PL search (Porter, 9.12.2026): Polish speakers in the UK type "pozycjonowanie lokalne" (20/mo in the UK, 720 in Poland),
// "pozycjonowanie w anglii" and "pozycjonowanie strony w uk" (10 each); "pozycjonowanie dla hydraulika", "seo dla
// hydraulika" ~0. So the Polish title leads with "Pozycjonowanie lokalne" and the page works on AI and internal links.
//
// Prices from pricing.ts, never typed. Competitor prices only from each firm's own page, linked, with the date checked
// (MARKET_CHECKED); refresh every quarter. First person singular, no in-person meetings, no promised rankings.
import { PRICES, gbp, planPrice } from './pricing';
import { TM } from './tradesmen';
import { HYDRAULICY } from './trades-pl';
import { BUSINESS } from './business';
import { LS, GOOGLE_RANKING } from './local-seo';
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
  citations: gbp(PRICES.addons.citations),
  recovery: gbp(PRICES.addons.gbpRecovery),
  cards: gbp(PRICES.addons.reviewCards),
};

/** When the competitor prices below were read from each firm's own page. */
export const MARKET_CHECKED = { en: '9 December 2026', pl: '9 grudnia 2026' };

const MARKET = [
  { k: 'Dandy Marketing', v: 'From £399 + VAT', vPl: 'od £399 + VAT', vat: '£478.80', t: { en: 'Rolling monthly', pl: 'Co miesiąc, bez umowy' }, url: 'https://www.dandymarketing.co.uk/seo/plumbers/' },
  { k: 'Mako Digital (Local SEO)', v: '£249 + VAT', vat: '£298.80', t: { en: "Rolling, 30 days' notice", pl: '30 dni wypowiedzenia' }, url: 'https://makodigital.co.uk/' },
  { k: 'seoplumbers.co.uk', v: '£449', vat: null, t: { en: 'Monthly, rolling', pl: 'Co miesiąc, bez umowy' }, url: 'https://seoplumbers.co.uk/' },
];

export const PSEO_EN = {
  meta: {
    title: `SEO for Plumbers UK, from ${P.start}/month | ${BUSINESS.shortName}`,
    description: `SEO for UK plumbers: your Google profile, reviews and Maps positions for the jobs you want, with a monthly report. From ${P.start} a month, no VAT.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'SEO for plumbers' },
  hero: {
    pre: 'SEO for plumbers · UK plumbing and heating',
    h1: ['SEO', 'for', 'plumbers'],
    mark: 2,
    answer: `I'm Bart, a web designer in Bournemouth. I get plumbers found in Google Maps and search for the jobs they want: call-outs, boiler services, bathrooms. ${P.start} a month for the site you already have, ${P.growth} for weekly work on Google, ${P.notice} days' notice.`,
    cta2: 'See what each plan covers',
  },
  facts: [
    { n: P.start + '/mo', k: 'for the site you already have' },
    { n: `${P.notice} days`, k: 'notice, no minimum term' },
    { n: '£0', k: "VAT: I'm not VAT registered" },
  ],
  serp: {
    label: 'Example search',
    q: 'emergency plumber poole',
    you: { n: 'Your plumbing firm', r: '4.9', c: '(41)', k: 'Plumber · Open 24 hours', tag: 'You' },
    others: [
      { n: 'Another plumber', r: '4.5', c: '(19)', k: 'Plumber · Closes 6pm' },
      { n: 'A heating firm', r: '4.3', c: '(7)', k: 'Heating contractor' },
    ],
    toastK: 'Call from Google Maps',
    toastV: 'Emergency call-out · 2 min ago',
  },
  stat: LS.stat,
  strip: ['Google Business Profile', 'Emergency searches', 'Boiler service pages', 'Reviews after each job', 'Maps positions', 'Bing Places', 'Apple Business Connect', 'ChatGPT and Gemini'],
  factors: {
    eyebrow: 'How Google ranks plumbers',
    before: 'Nobody can buy a plumber a better place in Google Maps.',
    strong: 'Google ranks local firms on relevance, distance and prominence,',
    after: 'so that is what I work on for you.',
    quote: LS.factors.quote,
    items: [
      { k: 'Relevance', q: 'Does your profile match “boiler repair” or “blocked drain”?', p: 'Plumber as the main category, Heating contractor or Gas engineer as extras only if you do that work, every service listed, and a page on your site for each job you want more of.' },
      { k: 'Distance', q: 'How far are you from the person with the leak?', p: 'Nobody can move your van closer. I set your service area to the towns you really cover, so searches there can find you, and keep your home address hidden.' },
      { k: 'Prominence', q: 'Do people know and trust you?', p: 'Reviews after every job and your replies, photos of real work, the same name and number across UK directories, and your Gas Safe or WaterSafe details where customers look for them.' },
    ],
  },
  market: {
    eyebrow: 'What it costs',
    h2: 'What SEO for plumbers costs in the UK',
    lead: 'Most UK firms that sell SEO to plumbers don’t publish a price. These three do, each linked to its own page.',
    cols: ['Who', 'Per month', 'With VAT', 'Terms'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.v, vat: m.vat ?? 'Not stated', t: m.t.en, url: m.url })),
    me: { k: `${BUSINESS.shortName} (me)`, v: `${P.start} to ${P.pro}`, vat: 'The same: no VAT', t: `${P.notice} days' notice` },
    note: `Prices from each firm’s own page, checked ${MARKET_CHECKED.en}. “+ VAT” adds 20%. Each firm includes different work, so compare the list of what you get, not only the price.`,
  },
  month: {
    eyebrow: 'A month of SEO for a plumber',
    h2: 'What I do each month on Growth',
    lead: 'An ordinary month for a plumber in Poole. Pick a week, or let it play.',
    label: 'Example month',
    steps: [
      { t: 'Week 1', h: 'A post on your Google profile', p: 'A short post with a photo of a recent job, so your profile stays active and shows the work you want more of.', k: 'post', a: 'Boiler services before winter', b: 'Annual boiler service slots open in Poole and Bournemouth this month. Book from the website.' },
      { t: 'Week 2', h: 'Review requests after each job', p: 'A polite message goes out after every finished job, with a reminder if needed. I draft the replies to new reviews for you to approve.', k: 'review', a: 'New 5-star review', b: 'Came out the same evening for a burst pipe. Clear price, tidy work.' },
      { t: 'Week 3', h: 'Maps positions on 5 searches', p: 'I check where you appear in Maps for the 5 plumbing searches that pay best for you, and whether ChatGPT and Gemini mention you.', k: 'rank', a: 'Positions in Google Maps', b: '' },
      { t: 'Week 4', h: 'A plain monthly report', p: 'Calls and website visits from Google, new reviews and positions, compared with last month, plus what I am doing next.', k: 'report', a: 'Your month on Google', b: '' },
    ],
    ranks: [
      { q: 'emergency plumber poole', v: '2' },
      { q: 'plumber poole', v: '3' },
      { q: 'boiler service poole', v: '4' },
      { q: 'blocked drain poole', v: '6' },
      { q: 'plumber bournemouth', v: '9' },
    ],
    report: ['Calls from your profile', 'Website clicks', 'Direction requests', 'New reviews'],
    reportNote: 'Real numbers come from your own Google profile and site.',
  },
  plans: {
    ...LS.plans,
    lead: `Already have a website? Plans start at ${P.start} a month with ${P.notice} days' notice. Need a new plumbing website too? The same plans with a website start at ${P.fromWith} a month ${START.en.plus}.`,
  },
  addons: LS.addons,
  wont: {
    eyebrow: 'What I won\'t do',
    h2: 'No tricks that put your profile at risk',
    items: [
      { h: 'Promise you first place', p: 'Google decides. You see the work and your positions for every search in the report each month.' },
      { h: 'Buy or fake reviews', p: 'It breaks Google\'s rules and can get your profile suspended. I help you ask real customers after each job.' },
      { h: 'Add “Emergency 24/7” to your name', p: 'Keywords in the business name are against Google\'s guidelines. Your profile shows your real trading name.' },
      { h: 'Make copy-paste town pages', p: 'A town page goes up only with real jobs and content for the people there, never the same text with a new name.' },
    ],
  },
  steps: LS.steps,
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about SEO for plumbers',
    lead: 'Can\'t see yours? Send it in the form and I\'ll answer within 24 hours.',
    items: [
      { q: 'How much does SEO for plumbers cost in the UK?', a: `UK firms that publish a price for plumber SEO charge from ${MARKET[1].v} to ${MARKET[2].v} a month or more (checked ${MARKET_CHECKED.en}). With me it's ${P.start} a month for the basics on the site you already have, ${P.growth} for weekly work on your Google profile, reviews and Maps positions, or ${P.pro} with UK directory clean-up and a monthly call. ${P.notice} days' notice, no VAT.` },
      { q: 'Is SEO worth it for a plumber?', a: `If your work comes from people typing “plumber near me”, “emergency plumber” or “boiler service” with your town, yes: they need a plumber now and call one of the first few they see. If word of mouth already fills your diary, start with a one-off Google profile tidy for ${P.listing} and see what it brings.` },
      { q: 'Can you get me to the top for “emergency plumber”?', a: 'Nobody can promise that honestly. Google says there is no way to request or pay for a better local ranking. I work on what Google says it uses, relevance, distance and prominence, and show you the positions every month.' },
      { q: 'How long does SEO take to work for a plumber?', a: 'Fixing your categories, services and service area can change things within weeks. Reviews and prominence build over months. In a busy town you will usually show near your base first and further out later.' },
      { q: 'Should my profile say Plumber or Heating contractor?', a: 'Pick the main category for the work you want most, usually Plumber, and add Heating contractor or Gas engineer as extra categories only if you do that work. Wrong categories bring the wrong calls and can count against you.' },
      { q: 'Do I need a new website for SEO?', a: `No. The plans without a website work around the site you have. If it's slow or missing your services, I'll say so in the check-up, and I can build a plumbing website from ${P.fromWith} a month or once for ${P.website}.` },
      { q: 'I work from home. Will my address show on Google?', a: 'No. Most plumbers are service-area businesses: the address stays hidden and the profile shows the towns you cover instead. I set it up that way.' },
      { q: 'Do you work with Polish plumbers?', a: 'Yes. I\'m Polish and I live in Bournemouth, so we can talk in Polish while your profile and website speak to your customers in English.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. plumber, Poole' },
  cta: TM.cta,
  links: {
    pricing: 'Pricing', plumbers: 'Websites for plumbers', localSeo: 'Local SEO services', roofingSeo: 'Roofing SEO', electricianSeo: 'SEO for electricians', gbp: 'Google Business Profile setup',
    gbpSuspended: 'Suspended Google profile', payMonthly: 'Pay monthly website', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
  ui: {
    bookOnline: 'Book online', replyDrafted: 'Reply drafted · waiting for you', notIncluded: 'Not included',
    pause: 'Pause', play: 'Play', dateLocale: 'en-GB', checked: 'Checked', mine: 'Pricing',
  },
};

export const PSEO_PL = {
  meta: {
    title: `Pozycjonowanie lokalne dla hydraulików w UK | ${BUSINESS.shortName}`,
    description: `Pozycjonowanie lokalne w UK dla polskich hydraulików: wizytówka Google, opinie i Mapy, raport po polsku. Od ${P.start} miesięcznie, ${P.notice} dni wypowiedzenia.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Pozycjonowanie dla hydraulików' },
  hero: {
    pre: 'Pozycjonowanie lokalne · hydraulicy w UK',
    h1: ['Pozycjonowanie', 'lokalne', 'dla', 'hydraulików'],
    mark: 3,
    answer: `Jestem Bartek, robię strony i wizytówki Google z Bournemouth. Sprawiam, że gdy Anglik wpisuje „emergency plumber” albo „boiler service” ze swoim miastem, widzi Twoją firmę w Mapach Google. ${P.start} miesięcznie przy stronie, którą już masz, ${P.growth} z cotygodniową pracą w Google, ${P.notice} dni wypowiedzenia.`,
    cta2: 'Zobacz, co jest w planach',
  },
  facts: [
    { n: P.start + '/mies.', k: 'przy stronie, którą już masz' },
    { n: `${P.notice} dni`, k: 'wypowiedzenia, bez minimum' },
    { n: 'PL', k: 'rozmowy i raport po polsku' },
  ],
  serp: {
    label: 'Przykładowe wyszukiwanie',
    q: 'emergency plumber poole',
    you: { n: 'Twoja firma', r: '4.9', c: '(41)', k: 'Plumber · Open 24 hours', tag: 'Ty' },
    others: [
      { n: 'Another plumber', r: '4.5', c: '(19)', k: 'Plumber · Closes 6pm' },
      { n: 'A heating firm', r: '4.3', c: '(7)', k: 'Heating contractor' },
    ],
    toastK: 'Telefon z Map Google',
    toastV: 'Awaria · 2 min temu',
  },
  stat: {
    n: '3',
    t: 'rzeczy, po których według Google układa się wyniki lokalne: trafność, odległość i rozpoznawalność',
    rows: ['Trafność', 'Odległość', 'Rozpoznawalność'],
    src: 'Pomoc Profilu Firmy w Google, „Wskazówki, jak poprawić pozycję w lokalnych wynikach”',
    url: 'https://support.google.com/business/answer/7091?hl=pl',
  },
  strip: ['Wizytówka Google', 'Wyszukiwania awaryjne', 'Podstrony o bojlerach', 'Opinie po każdym zleceniu', 'Pozycje w Mapach', 'Bing Places', 'Apple Business Connect', 'ChatGPT i Gemini'],
  factors: {
    eyebrow: 'Jak Google układa hydraulików',
    before: 'Lepszego miejsca w Mapach Google nie da się kupić.',
    strong: 'Google ocenia firmy lokalne po trafności, odległości i rozpoznawalności,',
    after: 'więc na tym pracuję.',
    quote: '„Nie można poprosić o wyższą pozycję w lokalnych wynikach Google ani za nią zapłacić.”',
    items: [
      { k: 'Trafność', q: 'Czy wizytówka pasuje do „boiler repair” albo „blocked drain”?', p: 'Plumber jako główna kategoria, Heating contractor albo Gas engineer jako dodatkowe, tylko jeśli to robisz. Każda usługa na liście i podstrona na stronie dla zleceń, których chcesz więcej.' },
      { k: 'Odległość', q: 'Jak daleko jesteś od kogoś, komu cieknie rura?', p: 'Busa nikt nie przesunie. Ustawiam obszar działania na miasta, w których naprawdę pracujesz, a adres domowy zostaje ukryty.' },
      { k: 'Rozpoznawalność', q: 'Czy ludzie Cię znają i Ci ufają?', p: 'Opinie po każdym zleceniu i Twoje odpowiedzi, zdjęcia prawdziwej roboty, ta sama nazwa i numer w brytyjskich katalogach firm, numer Gas Safe lub WaterSafe tam, gdzie klienci go szukają.' },
    ],
  },
  market: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Ile kosztuje pozycjonowanie hydraulika w UK',
    lead: 'Większość brytyjskich firm, które robią SEO dla hydraulików, nie podaje ceny. Te trzy podają, każda z linkiem do swojej strony.',
    cols: ['Kto', 'Miesięcznie', 'Z VAT', 'Warunki'],
    rows: MARKET.map((m) => ({ k: m.k, v: (m as { vPl?: string }).vPl ?? m.v, vat: m.vat ?? 'Nie podano', t: m.t.pl, url: m.url })),
    me: { k: `${BUSINESS.shortName} (ja)`, v: `${P.start}–${P.pro}`, vat: 'Tyle samo, bez VAT', t: `${P.notice} dni wypowiedzenia` },
    note: `Ceny ze stron tych firm, sprawdzone ${MARKET_CHECKED.pl}. „+ VAT” to dodatkowe 20%. Każda firma robi co innego, więc porównuj listę pracy, nie tylko cenę.`,
  },
  month: {
    eyebrow: 'Miesiąc pozycjonowania',
    h2: 'Co robię co miesiąc w planie Wzrost',
    lead: 'Zwykły miesiąc hydraulika z Poole. Wybierz tydzień albo puść całość.',
    label: 'Przykładowy miesiąc',
    steps: [
      { t: 'Tydzień 1', h: 'Wpis na wizytówce Google', p: 'Krótki wpis po angielsku ze zdjęciem z ostatniego zlecenia, żeby wizytówka żyła i pokazywała pracę, której chcesz więcej.', k: 'post', a: 'Boiler services before winter', b: 'Annual boiler service slots open in Poole and Bournemouth this month. Book from the website.' },
      { t: 'Tydzień 2', h: 'Prośby o opinię po zleceniu', p: 'Po każdym zleceniu klient dostaje uprzejmą wiadomość, a w razie potrzeby przypomnienie. Odpowiedzi na nowe opinie piszę ja, Ty je zatwierdzasz.', k: 'review', a: 'New 5-star review', b: 'Came out the same evening for a burst pipe. Clear price, tidy work.' },
      { t: 'Tydzień 3', h: 'Pozycje w Mapach na 5 frazach', p: 'Sprawdzam, gdzie jesteś w Mapach na 5 angielskich frazach, które przynoszą Ci najlepsze zlecenia, i czy wspominają Cię ChatGPT i Gemini.', k: 'rank', a: 'Pozycje w Mapach Google', b: '' },
      { t: 'Tydzień 4', h: 'Prosty raport po polsku', p: 'Telefony i wejścia z Google, nowe opinie i pozycje w porównaniu z poprzednim miesiącem, plus co robię dalej.', k: 'report', a: 'Twój miesiąc w Google', b: '' },
    ],
    ranks: PSEO_EN.month.ranks,
    report: ['Telefony z wizytówki', 'Kliknięcia w stronę', 'Prośby o trasę', 'Nowe opinie'],
    reportNote: 'Prawdziwe liczby pochodzą z Twojej wizytówki i strony.',
  },
  plans: {
    eyebrow: 'Plany',
    h2: 'Co obejmuje każdy plan w Google',
    lead: `Masz już stronę? Plany od ${P.start} miesięcznie, ${P.notice} dni wypowiedzenia. Potrzebujesz też nowej strony? Te same plany ze stroną od ${P.fromWith} miesięcznie ${START.pl.plus}.`,
    seg: { label: 'Twoja sytuacja', no: 'Mam stronę', yes: 'Potrzebuję też strony' },
    per: '/mies.',
    rec: 'Najczęściej wybierany',
    rows: [
      { k: 'Podstawy strony: tytuły, opisy, dane strukturalne, szybkość, mapa strony, Search Console i Bing', v: [true, true, true] },
      { k: 'Wizytówka Google założona lub uporządkowana, zweryfikowana, kategorie, usługi, zdjęcia i obszar', v: [true, true, true] },
      { k: 'Bing Places i Apple Business Connect', v: [true, true, true] },
      { k: 'Link i kod QR do opinii oraz gotowa wiadomość dla klienta', v: [true, true, true] },
      { k: 'Wpis w Google co tydzień, zdjęcia, godziny świąteczne, pytania i odpowiedzi', v: [false, true, true] },
      { k: 'Automatyczne prośby o opinię po każdym zleceniu, z przypomnieniem', v: [false, true, true] },
      { k: 'Pozycje w Mapach na 5 frazach i wzmianki w ChatGPT, Gemini i Perplexity', v: [false, true, true] },
      { k: 'Porządki w 10–15 brytyjskich katalogach firm', v: [`dodatek ${P.citations}`, `dodatek ${P.citations}`, true] },
      { k: 'Nowa podstrona o usłudze lub mieście co miesiąc (na stronie, którą hostuję)', v: [false, '1 na miesiąc', '2 na miesiąc'] },
      { k: 'Raport miesięczny po polsku', v: ['podstawowy', 'pełny', 'pełny'] },
      { k: '15 minut rozmowy', v: [false, 'co kwartał', 'co miesiąc'] },
    ] as { k: string; v: [boolean | string, boolean | string, boolean | string] }[],
    fine: `Bez VAT: nie jestem płatnikiem VAT · bez strony: ${P.notice} dni wypowiedzenia, bez minimum · ze stroną: ${START.pl.tag}, minimum ${PRICES.minMonthsWithWebsite} miesięcy`,
    more: 'Zobacz wszystkie plany i dodatki',
  },
  addons: {
    eyebrow: 'Jednorazowo',
    h2: 'Rzeczy, które możesz zamówić osobno',
    items: [
      { ic: 'pin', h: 'Sama wizytówka Google', p: 'Założona lub uporządkowana, zweryfikowana, kategorie, usługi, zdjęcia, Bing i Apple, plus link i kod QR do opinii.', price: P.listing },
      { ic: 'globe', h: 'Porządki w katalogach', p: 'Ta sama nazwa, adres i telefon w 10–15 brytyjskich katalogach, m.in. Yell, Thomson Local i Yelp.', price: P.citations },
      { ic: 'alert', h: 'Przywrócenie zawieszonej wizytówki', p: 'Przygotowuję odwołanie i dowody, o które prosi Google. Decyduje Google, więc płacisz tylko, gdy wizytówka wróci.', price: P.recovery },
      { ic: 'star', h: 'Kartki i stojak z kodem QR', p: 'Projekty kartek, naklejek i stojaka, które prowadzą klienta prosto do formularza opinii. Druk płacisz sam.', price: P.cards },
    ],
  },
  wont: {
    eyebrow: 'Czego nie robię',
    h2: 'Żadnych sztuczek, przez które stracisz wizytówkę',
    items: [
      { h: 'Nie obiecuję pierwszego miejsca', p: 'Decyduje Google. Co miesiąc widzisz w raporcie pracę i pozycje na każdej frazie.' },
      { h: 'Nie kupuję opinii', p: 'To łamie zasady Google i kończy się zawieszeniem wizytówki. Pomagam prosić o opinie prawdziwych klientów.' },
      { h: 'Nie dopisuję „Emergency 24/7” do nazwy', p: 'Słowa kluczowe w nazwie firmy są wbrew wytycznym Google. Wizytówka pokazuje Twoją prawdziwą nazwę.' },
      { h: 'Nie robię podstron kopiuj-wklej', p: 'Podstrona o mieście powstaje tylko z prawdziwą treścią dla ludzi stamtąd, nigdy ten sam tekst z nową nazwą.' },
    ],
  },
  steps: {
    eyebrow: 'Jak zaczynamy',
    h2: 'Od bezpłatnej diagnozy do pierwszego raportu',
    items: [
      { h: 'Bezpłatna diagnoza', p: '10-minutowe nagranie po polsku: Twoja wizytówka, miejsce w Mapach, 3 konkurentów i 3 rzeczy do poprawy na start.' },
      { h: 'Pierwszy tydzień', p: 'Wizytówka uporządkowana, kategorie i usługi ustawione, Bing i Apple, link i kod QR do opinii.' },
      { h: 'Co tydzień', p: 'W planie Wzrost: wpis, prośby o opinie i odpowiedzi, pozycje na Twoich 5 frazach.' },
      { h: 'Co miesiąc', p: 'Prosty raport po polsku i drobne zmiany, kiedy tylko napiszesz.' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o pozycjonowanie dla hydraulików',
    lead: 'Nie ma Twojego pytania? Napisz w formularzu, odpowiem w ciągu 24 godzin.',
    items: [
      { q: 'Ile kosztuje pozycjonowanie lokalne hydraulika w UK?', a: `Brytyjskie firmy, które podają cenę za SEO dla hydraulików, biorą od ${MARKET[1].v} do ${MARKET[2].v} miesięcznie lub więcej (sprawdzone ${MARKET_CHECKED.pl}). U mnie ${P.start} miesięcznie za podstawy przy stronie, którą masz, ${P.growth} z cotygodniową pracą na wizytówce, opiniami i pozycjami w Mapach albo ${P.pro} z porządkami w katalogach i rozmową co miesiąc. ${P.notice} dni wypowiedzenia, bez VAT.` },
      { q: 'Czy pozycjonowanie opłaca się hydraulikowi?', a: `Jeśli zlecenia przychodzą od ludzi, którzy wpisują „plumber near me”, „emergency plumber” albo „boiler service” ze swoim miastem, to tak: oni potrzebują hydraulika teraz i dzwonią do jednego z pierwszych. Jeśli polecenia wypełniają Ci kalendarz, zacznij od jednorazowego uporządkowania wizytówki za ${P.listing}.` },
      { q: 'Czy wpisy i strona będą po angielsku?', a: 'Tak. Twoi klienci szukają po angielsku, więc wizytówka, wpisy i strona mówią po angielsku. Rozmawiamy, piszemy i dostajesz raport po polsku.' },
      { q: 'Czy zagwarantujesz pierwsze miejsce na „emergency plumber”?', a: 'Nikt uczciwy tego nie obieca. Google pisze, że wyższej pozycji w lokalnych wynikach nie da się kupić ani o nią poprosić. Pracuję nad tym, co Google wymienia: trafnością, odległością i rozpoznawalnością, i co miesiąc pokazuję Ci pozycje.' },
      { q: 'Ile czasu trwa, zanim widać efekty?', a: 'Poprawione kategorie, usługi i obszar potrafią coś zmienić w kilka tygodni. Opinie i rozpoznawalność rosną miesiącami. W dużym mieście zwykle najpierw pojawiasz się blisko bazy, a dalej później.' },
      { q: 'Pracuję z domu. Czy mój adres będzie widać w Google?', a: 'Nie. Większość hydraulików to firmy z obszarem działania: adres jest ukryty, a wizytówka pokazuje miasta, w których pracujesz. Tak to ustawiam.' },
      { q: 'Czy potrzebuję nowej strony?', a: `Nie. Plany bez strony działają przy stronie, którą masz. Jeśli jest wolna albo nie ma na niej Twoich usług, powiem o tym w diagnozie. Mogę też zrobić stronę dla hydraulika od ${P.fromWith} miesięcznie albo raz za ${P.website}.` },
    ],
  },
  contact: HYDRAULICY.contact,
  cta: HYDRAULICY.cta,
  links: {
    pricing: 'Cennik', plumbersPl: 'Strony dla hydraulików', roofingSeo: 'Pozycjonowanie dla dekarzy', electricianSeo: 'Pozycjonowanie dla elektryków', gbp: 'Wizytówka Google', gbpSuspended: 'Zawieszona wizytówka Google',
    getOnGoogle: 'Jak dodać firmę do Google', payMonthly: 'Strona w abonamencie', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: HYDRAULICY.footerDesc,
  ui: {
    bookOnline: 'Book online', replyDrafted: 'Szkic odpowiedzi · czeka na Ciebie', notIncluded: 'Nie zawiera',
    pause: 'Pauza', play: 'Odtwórz', dateLocale: 'pl-PL', checked: 'Sprawdzono', mine: 'Cennik',
  },
};
