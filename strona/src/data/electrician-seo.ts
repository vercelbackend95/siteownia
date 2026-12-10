// Every word on /seo-for-electricians/ (EN) and /pl/pozycjonowanie-lokalne-dla-elektrykow/ (PL). Rendered by LocalSeo.astro,
// like /seo-for-plumbers/ and /roofing-seo/. Different intent from /website-for-electricians/ (that one sells the website;
// this one sells the monthly work on Google), and the two link to each other.
//
// EN search (Porter, Google UK, research 3-9.12.2026, research/notatki/rynek_en_i_konkurencja_uk.md and
// popyt-uslugi-2026-12-03.md): "seo for electricians" 210/mo and "electrician seo" 210/mo (one cluster, commercial intent),
// top results with ~0 referring domains on average, so the gap is wide. The Porter recheck on 10.12 failed (no credits),
// so these are the 3-9.12 figures.
// PL search: Polish electrician phrases ("pozycjonowanie dla elektryka" etc.) ~0 in the UK and in Poland; Polish speakers in
// the UK type "pozycjonowanie lokalne" (20/mo). The Polish page leads with it and works on AI answers and internal links.
//
// Prices from pricing.ts, never typed. Competitor prices only from each firm's own page, linked, with the date checked
// (MARKET_CHECKED); refresh every quarter. First person singular, no in-person meetings, no promised rankings.
import { PRICES, gbp, planPrice, START } from './pricing';
import { TM } from './tradesmen';
import { FACHOWCY } from './trades-pl';
import { BUSINESS } from './business';
import { LS } from './local-seo';
import { PSEO_EN, PSEO_PL } from './plumber-seo';

export const ESEO_CHECKED = { en: '10 December 2026', pl: '10 grudnia 2026' };

const P = {
  start: gbp(planPrice('start', false)),
  growth: gbp(planPrice('growth', false)),
  pro: gbp(planPrice('pro', false)),
  fromWith: gbp(planPrice('start', true)),
  notice: PRICES.noticeDaysWithoutWebsite,
  website: gbp(PRICES.website),
};

const MARKET = [
  { k: 'BKA Digital', v: '£250 to £1,000', vPl: '£250–£1000', vat: null, t: { en: "4 months' minimum, then rolling", pl: 'Minimum 4 miesiące, potem co miesiąc' }, url: 'https://www.bkadigital.com/seo/electricians' },
  { k: 'Outrank', v: '£300 to £750 + VAT', vPl: '£300–£750 + VAT', vat: '£360 to £900', vatPl: '£360–£900', t: { en: 'Not stated on the page', pl: 'Brak informacji na stronie' }, url: 'https://www.outrank.co.uk/seo-for-electrical-contractors/' },
  { k: 'Dandy Marketing', v: 'From £399 + VAT', vPl: 'od £399 + VAT', vat: '£478.80', vatPl: '£478,80', t: { en: 'Rolling monthly', pl: 'Co miesiąc, bez umowy' }, url: 'https://www.dandymarketing.co.uk/seo/electricians/' },
  { k: 'Neometa', v: '£495 (no VAT added)', vPl: '£495 (bez doliczanego VAT)', vat: '£495', vatPl: '£495', t: { en: "12 months' minimum where they build the site", pl: 'Minimum 12 miesięcy, jeśli robią stronę' }, url: 'https://www.neometa.uk/seo-for-electricians' },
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
    answer: `I'm Bart, a web designer in Bournemouth. I get electricians found in Google Maps and search for the jobs worth having: EICRs, consumer unit upgrades, rewires and EV chargers. ${P.start} a month for the site you already have, ${P.growth} for weekly work on Google, ${P.notice} days' notice.`,
    cta2: 'See what each plan covers',
  },
  serp: {
    label: 'Example search',
    q: 'electrician poole',
    you: { n: 'Your electrical firm', r: '4.9', c: '(61)', k: 'Electrician · Open until 6pm', tag: 'You' },
    others: [
      { n: 'Another electrician', r: '4.7', c: '(28)', k: 'Electrician · Closes 5pm' },
      { n: 'A handyman service', r: '4.3', c: '(12)', k: 'Handyman' },
    ],
    toastK: 'Call from Google Maps',
    toastV: 'EICR for a rental flat · 4 min ago',
  },
  strip: ['Google Business Profile', 'EICR searches', 'Rewire pages', 'EV charger pages', 'Reviews after each job', 'Maps positions', 'NICEIC and NAPIT details', 'ChatGPT and Gemini'],
  factors: {
    eyebrow: 'How Google ranks electricians',
    before: 'Nobody can buy an electrician a better place in Google Maps.',
    strong: 'Google ranks local firms on relevance, distance and prominence,',
    after: 'so that is what I work on for you.',
    quote: LS.factors.quote,
    items: [
      { k: 'Relevance', q: 'Does your profile match “EICR” or “EV charger installer”?', p: 'Electrician as the main category, extras such as Electric vehicle charging station contractor only if you fit chargers, every service listed, and a page on your site for each job you want more of: EICRs, rewires, consumer units, EV chargers.' },
      { k: 'Distance', q: 'How far are you from the house that needs the work?', p: 'Nobody can move your base closer. I set your service area to the towns you really cover, so searches there can find you, and keep your home address hidden.' },
      { k: 'Prominence', q: 'Do landlords and homeowners trust you?', p: 'Reviews after every job, with your replies, the same name and number across UK directories, and your NICEIC or NAPIT registration where customers check it.' },
    ],
  },
  market: {
    eyebrow: 'What it costs',
    h2: 'What SEO for electricians costs in the UK',
    lead: 'Four UK firms that sell SEO to electricians and publish a price, each linked to its own page.',
    cols: ['Who', 'Per month', 'With VAT', 'Terms'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.v, vat: m.vat, t: m.t.en, url: m.url })),
    me: { k: `${BUSINESS.shortName} (me)`, v: `${P.start} to ${P.pro}`, vat: 'The same: no VAT', t: `${P.notice} days' notice, no minimum` },
    note: `Prices from each firm’s own page, checked ${ESEO_CHECKED.en}. “+ VAT” adds 20%; where a page doesn't say, the VAT column is empty. Each firm includes different work, so compare the list of what you get, not only the price.`,
  },
  month: {
    ...PSEO_EN.month,
    eyebrow: 'A month of SEO for an electrician',
    lead: 'An ordinary month for an electrician in Poole. Pick a week, or let it play.',
    steps: [
      { t: 'Week 1', h: 'A post on your Google profile', p: 'A short post with photos of a recent job, such as a new consumer unit, so your profile stays active and shows the work you want more of.', k: 'post', a: 'Consumer unit upgrade in Poole', b: 'Old fuse box replaced with a new RCBO board, certificate the same day. Free quotes from the website.' },
      { t: 'Week 2', h: 'Review requests after each job', p: 'A polite message goes out after every finished job, with a reminder if needed. I draft the replies to new reviews for you to approve.', k: 'review', a: 'New 5-star review', b: 'EICR done on time, clear report for my landlord and a fair price for the remedial work.' },
      { t: 'Week 3', h: 'Maps positions on 5 searches', p: 'I check where you appear in Maps for the 5 electrical searches that bring your best jobs, and whether ChatGPT and Gemini mention you.', k: 'rank', a: 'Positions in Google Maps', b: '' },
      { t: 'Week 4', h: 'A plain monthly report', p: 'Calls and website visits from Google, new reviews and positions, compared with last month, plus what I am doing next.', k: 'report', a: 'Your month on Google', b: '' },
    ],
    ranks: [
      { q: 'electrician poole', v: '3' },
      { q: 'eicr poole', v: '2' },
      { q: 'ev charger installer dorset', v: '5' },
      { q: 'electrician bournemouth', v: '6' },
      { q: 'rewire cost poole', v: '8' },
    ],
  },
  plans: {
    ...LS.plans,
    lead: `Already have a website? Plans start at ${P.start} a month with ${P.notice} days' notice. Need a new electrician website too? The same plans with a website start at ${P.fromWith} a month ${START.en.plus}.`,
  },
  wont: {
    ...PSEO_EN.wont,
    items: PSEO_EN.wont.items.map((w, i) => i === 2 ? { h: 'Add “Electrician Poole” to your name', p: w.p } : w),
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about SEO for electricians',
    lead: 'Can\'t see yours? Send it in the form and I\'ll answer within 24 hours.',
    items: [
      { q: 'How much does SEO for electricians cost in the UK?', a: `UK firms that publish a price for electrician SEO charge from about £250 to £1,000 a month, often plus VAT (checked ${ESEO_CHECKED.en}). With me it's ${P.start} a month for the basics on the site you already have, ${P.growth} for weekly work on your Google profile, reviews and Maps positions, or ${P.pro} with UK directory clean-up and a monthly call. ${P.notice} days' notice, no minimum, no VAT.` },
      { q: 'Is SEO worth it for an electrician?', a: 'Usually, because the searches are from people who need the work done: a landlord who needs an EICR, a family whose fuse box keeps tripping, someone buying an electric car. One rewire or a few chargers can pay for a year of the plan.' },
      { q: 'What is the difference between this and your electrician websites?', a: `The electrician website is the site itself, ${P.website} one-off or monthly. SEO is the ongoing work on Google: your profile, reviews, positions and new pages. You can have one without the other, or both on one plan.` },
      { q: 'Which Google category should an electrician use?', a: 'Electrician as the main one. Add extras only for work you actually do, such as EV charging installation. Wrong categories bring the wrong calls and can count against you.' },
      { q: 'Should my NICEIC or NAPIT registration be on Google?', a: 'Yes, on your website and in your profile description, with a link people can check. Customers look for it, and it helps both Google and AI assistants describe you correctly.' },
      { q: 'How long does it take to work?', a: 'Fixing your categories, services and service area can change things within weeks. Reviews and prominence build over months. In a busy town you will usually show near your base first and further out later.' },
      { q: 'Do you work with Polish electricians?', a: 'Yes. I\'m Polish and I live in Bournemouth, so we can talk in Polish while your profile and website speak to your customers in English.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. electrician, Poole' },
  links: {
    pricing: 'Pricing', electricians: 'Websites for electricians', localSeo: 'Local SEO services', plumberSeo: 'SEO for plumbers', roofingSeo: 'Roofing SEO',
    gbp: 'Google Business Profile setup', gbpSuspended: 'Suspended Google profile', payMonthly: 'Pay monthly website', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};

export const ESEO_PL = {
  ...PSEO_PL,
  meta: {
    title: `Pozycjonowanie lokalne dla elektryków w UK | ${BUSINESS.shortName}`,
    description: `Pozycjonowanie lokalne w UK dla polskich elektryków: wizytówka Google, opinie i Mapy pod EICR, instalacje i ładowarki EV. Od ${P.start} miesięcznie, bez VAT.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Pozycjonowanie dla elektryków' },
  hero: {
    pre: 'Pozycjonowanie lokalne · elektrycy w UK',
    h1: ['Pozycjonowanie', 'lokalne', 'dla', 'elektryków'],
    mark: 3,
    answer: `Jestem Bartek, robię strony i wizytówki Google z Bournemouth. Sprawiam, że gdy Anglik wpisuje „EICR” albo „EV charger installer” ze swoim miastem, widzi Twoją firmę w Mapach Google. ${P.start} miesięcznie przy stronie, którą już masz, ${P.growth} z cotygodniową pracą w Google, ${P.notice} dni wypowiedzenia.`,
    cta2: 'Zobacz, co jest w planach',
  },
  serp: {
    ...ESEO_EN.serp,
    label: 'Przykładowe wyszukiwanie',
    you: { n: 'Twoja firma', r: '4.9', c: '(61)', k: 'Electrician · Open until 6pm', tag: 'Ty' },
    toastK: 'Telefon z Map Google',
    toastV: 'EICR do wynajmowanego mieszkania · 4 min temu',
  },
  strip: ['Wizytówka Google', 'Frazy o EICR', 'Wymiana instalacji', 'Ładowarki EV', 'Opinie po każdym zleceniu', 'Pozycje w Mapach', 'NICEIC i NAPIT', 'ChatGPT i Gemini'],
  factors: {
    ...PSEO_PL.factors,
    eyebrow: 'Jak Google układa elektryków',
    items: [
      { k: 'Trafność', q: 'Czy wizytówka pasuje do „EICR” albo „EV charger installer”?', p: 'Electrician jako główna kategoria, dodatkowe, np. Electric vehicle charging station contractor, tylko jeśli montujesz ładowarki. Każda usługa na liście i podstrona dla zleceń, których chcesz więcej: EICR, wymiana instalacji, rozdzielnice, ładowarki.' },
      { k: 'Odległość', q: 'Jak daleko jesteś od domu, w którym trzeba coś zrobić?', p: 'Bazy nikt nie przesunie. Ustawiam obszar działania na miasta, w których naprawdę pracujesz, a adres domowy zostaje ukryty.' },
      { k: 'Rozpoznawalność', q: 'Czy właściciele mieszkań Ci ufają?', p: 'Opinie po każdym zleceniu z Twoimi odpowiedziami, ta sama nazwa i numer w brytyjskich katalogach firm i rejestracja NICEIC albo NAPIT tam, gdzie klienci to sprawdzają.' },
    ],
  },
  market: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Ile kosztuje pozycjonowanie elektryka w UK',
    lead: 'Cztery brytyjskie firmy, które robią SEO dla elektryków i podają cenę, każda z linkiem do swojej strony.',
    cols: ['Kto', 'Miesięcznie', 'Z VAT', 'Warunki'],
    rows: MARKET.map((m) => ({ k: m.k, v: m.vPl, vat: m.vatPl ?? null, t: m.t.pl, url: m.url })),
    me: { k: `${BUSINESS.shortName} (ja)`, v: `${P.start}–${P.pro}`, vat: 'Tyle samo, bez VAT', t: `${P.notice} dni wypowiedzenia, bez minimum` },
    note: `Ceny ze stron tych firm, sprawdzone ${ESEO_CHECKED.pl}. „+ VAT” to dodatkowe 20%; gdy strona tego nie podaje, kolumna VAT jest pusta. Każda firma robi co innego, więc porównuj listę pracy, nie tylko cenę.`,
  },
  month: {
    ...PSEO_PL.month,
    lead: 'Zwykły miesiąc elektryka z Poole. Wybierz tydzień albo puść całość.',
    steps: [
      { t: 'Tydzień 1', h: 'Wpis na wizytówce Google', p: 'Krótki wpis po angielsku ze zdjęciami świeżego zlecenia, np. nowej rozdzielnicy, żeby wizytówka żyła i pokazywała pracę, której chcesz więcej.', k: 'post', a: 'Consumer unit upgrade in Poole', b: 'Old fuse box replaced with a new RCBO board, certificate the same day. Free quotes from the website.' },
      { t: 'Tydzień 2', h: 'Prośby o opinię po zleceniu', p: 'Po każdym zleceniu klient dostaje uprzejmą wiadomość, a w razie potrzeby przypomnienie. Odpowiedzi na nowe opinie piszę ja, Ty je zatwierdzasz.', k: 'review', a: 'New 5-star review', b: 'EICR done on time, clear report for my landlord and a fair price for the remedial work.' },
      { t: 'Tydzień 3', h: 'Pozycje w Mapach na 5 frazach', p: 'Sprawdzam, gdzie jesteś w Mapach na 5 angielskich frazach, które dają Ci najlepsze zlecenia, i czy wspominają Cię ChatGPT i Gemini.', k: 'rank', a: 'Pozycje w Mapach Google', b: '' },
      { t: 'Tydzień 4', h: 'Prosty raport po polsku', p: 'Telefony i wejścia z Google, nowe opinie i pozycje w porównaniu z poprzednim miesiącem, plus co robię dalej.', k: 'report', a: 'Twój miesiąc w Google', b: '' },
    ],
    ranks: ESEO_EN.month.ranks,
  },
  plans: {
    ...PSEO_PL.plans,
    lead: `Masz już stronę? Plany od ${P.start} miesięcznie, ${P.notice} dni wypowiedzenia. Potrzebujesz też nowej strony dla firmy elektrycznej? Te same plany ze stroną od ${P.fromWith} miesięcznie ${START.pl.plus}.`,
  },
  wont: {
    ...PSEO_PL.wont,
    items: PSEO_PL.wont.items.map((w, i) => i === 2 ? { h: 'Nie dopisuję „Electrician Poole” do nazwy', p: w.p } : w),
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o pozycjonowanie dla elektryków',
    lead: 'Nie ma Twojego pytania? Napisz w formularzu, odpowiem w ciągu 24 godzin.',
    items: [
      { q: 'Ile kosztuje pozycjonowanie lokalne elektryka w UK?', a: `Brytyjskie firmy, które podają cenę za SEO dla elektryków, biorą od ok. £250 do £1000 miesięcznie, często plus VAT (sprawdzone ${ESEO_CHECKED.pl}). U mnie ${P.start} miesięcznie za podstawy przy stronie, którą masz, ${P.growth} z cotygodniową pracą na wizytówce, opiniach i pozycjach w Mapach albo ${P.pro} z porządkami w katalogach i rozmową co miesiąc. ${P.notice} dni wypowiedzenia, bez minimum, bez VAT.` },
      { q: 'Czy pozycjonowanie opłaca się elektrykowi?', a: 'Zwykle tak, bo szukają ludzie, którzy potrzebują pracy od zaraz: właściciel mieszkania na wynajem po EICR, rodzina, której wybijają korki, ktoś, kto kupił auto elektryczne. Jedna wymiana instalacji albo kilka ładowarek potrafi zwrócić rok planu.' },
      { q: 'Czym to się różni od strony dla elektryka?', a: `Strona to sama strona, ${P.website} jednorazowo albo w abonamencie. Pozycjonowanie to stała praca w Google: wizytówka, opinie, pozycje i nowe podstrony. Możesz mieć jedno bez drugiego albo oba w jednym planie.` },
      { q: 'Czy wpisy i strona będą po angielsku?', a: 'Tak. Twoi klienci szukają po angielsku, więc wizytówka, wpisy i strona mówią po angielsku. Rozmawiamy, piszemy i dostajesz raport po polsku.' },
      { q: 'Czy NICEIC albo NAPIT powinny być w Google?', a: 'Tak, na stronie i w opisie wizytówki, z linkiem do sprawdzenia. Klienci tego szukają, a Google i asystenci AI lepiej Cię wtedy opisują.' },
      { q: 'Ile czasu trwa, zanim widać efekty?', a: 'Poprawione kategorie, usługi i obszar potrafią coś zmienić w kilka tygodni. Opinie i rozpoznawalność rosną miesiącami. W dużym mieście zwykle najpierw pojawiasz się blisko bazy, a dalej później.' },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. elektryk, Poole' },
  cta: FACHOWCY.cta,
  links: {
    pricing: 'Cennik', tradesmenPl: 'Strony dla fachowców', plumberSeo: 'Pozycjonowanie dla hydraulików', roofingSeo: 'Pozycjonowanie dla dekarzy', gbp: 'Wizytówka Google',
    gbpSuspended: 'Zawieszona wizytówka Google', getOnGoogle: 'Jak dodać firmę do Google', payMonthly: 'Strona w abonamencie', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: FACHOWCY.footerDesc,
};
