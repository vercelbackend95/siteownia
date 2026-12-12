// Every word on /small-business-website-design/ (English) and /pl/strona-internetowa-dla-malej-firmy/ (Polish), a pair
// with hreflang. Same shape as TM in tradesmen.ts (TradeCopy), rendered by TradePage.astro, plus a `guide` section of
// short sourced answers for Google's AI Overview and for AI assistants (Bartek 10.12: informational content too).
// Searches, English (Porter, Google UK, en; research/notatki/popyt-uslugi-2026-12-03.md and strategia/08, checked 2–9.12.2026):
//   "web design for small business" 720 (KD 19, CPC $12.60), "small business website design" 720, "small business
//   website" 480, "cheap website design uk" 210, "small business website design uk" 140 (KD 4, CPC £55),
//   "website design packages" 140. Buying intent: people choosing who builds their site. Main phrase: "small business
//   website design", with "web design for small business" in the H2s and FAQ, "cheap" answered honestly (DIY vs built).
// Searches, Polish (Porter, Google UK, pl, checked 1.12.2026, strategia/08): "strona www dla małej firmy", "strona
//   internetowa dla firmy", "strona www dla firmy", "tanie strony internetowe dla firm", "koszt strony internetowej dla
//   firmy" ~10 each. Porter had no credits on 10.12.2026 (NO_BALANCE), so the Polish set was not re-checked: redo it
//   when credits are back. The Polish page is written for Polish small firms in the UK, not translated.
// Market numbers only from the sources linked here (the same guides as /website-cost-uk/). Prices from pricing.ts, never
// typed. First person singular. No in-person meetings.
import { PRICES, planPrice, gbp, START } from './pricing';
import { TM, type TradeCopy, type TradeGuide } from './tradesmen';
import { FACHOWCY } from './trades-pl';
import { SRC, WC, INCLUDED_PAGES } from './website-cost';

const P = {
  website: gbp(PRICES.website),
  from: gbp(planPrice('start', true)),
  page: gbp(PRICES.addons.extraPage),
  min: PRICES.minMonthsWithWebsite,
  code: PRICES.codeAfterPayments,
  drop: gbp(PRICES.withWebsiteExtra),
};

const CENSUS_URL = 'https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date';
const AS = SRC.as;

const guideEn: TradeGuide = {
  eyebrow: 'Straight answers',
  h2: 'Small business websites in the UK: what they cost and what they need',
  lead: 'Short answers to what small firms ask before they pay for a website. Every market number links to its source.',
  chart: {
    label: 'One-off build of a small site, UK 2026',
    max: WC.chart.max,
    rows: WC.chart.rows,
    me: { k: `Me, up to ${INCLUDED_PAGES} pages`, v: PRICES.website },
    src: `Source: ${AS.name}, checked ${AS.checked}`,
    url: AS.url,
  },
  answers: [
    { q: 'How much does a small business website cost in the UK?', v: '£1,000–£2,500', u: 'from a freelancer', a: `A smaller bespoke site from a UK freelancer costs about £1,000–£2,500, £3,000–£5,000 from a small studio and £200–£500 if you build it yourself on Wix (${AS.short}). With me it is ${P.website} one-off, Google Business Profile included.` },
    { q: 'Pay monthly or pay once?', v: `${P.from}/mo`, u: START.en.tag, a: `Monthly suits you if you want hosting, changes and enquiries looked after with little upfront: ${P.min} months minimum, and after ${P.code} payments the site is yours and the plan drops by ${P.drop}. Paying once (${P.website}) suits you if you would rather own it from day one.`, link: 'payMonthly' },
    { q: 'How many pages does a small business website need?', v: String(INCLUDED_PAGES), u: 'pages for most firms', a: `Home, services, past work or reviews, about and contact. A firm covering several towns or services does better with a page for each, because people search for the job and the town. Up to ${INCLUDED_PAGES} pages are included with me, each extra one is ${P.page}.` },
    { q: 'What does a website cost to keep running?', v: '£120–£300', u: 'a year for good hosting', a: `Plus £10–£20 a year to renew a .co.uk domain (${AS.short}). On my monthly plans, hosting and small changes are included.`, link: 'websiteCost' },
  ],
  check: {
    h3: 'What every small business website needs',
    items: [
      'What you do and where, in the first screen',
      'A clear button to get a quote or call back',
      'Fast and easy to use on a phone',
      'Real photos of your work, not stock',
      'Reviews, ideally from your Google profile',
      'A page for each main service and town',
      'A verified Google Business Profile',
      'A domain in your own name',
    ],
  },
  more: { websiteCost: 'Full UK website cost guide', payMonthly: 'How a pay monthly website works' },
};

export const SB_EN: TradeCopy = {
  ...TM,
  meta: {
    title: `Small Business Website Design UK, from ${P.website} | Tradesbury`,
    description: `Small business website design in the UK: ${P.website} one-off or ${P.from} a month, Google Business Profile included, live in 7 days. Final prices, no VAT.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Small business website design' },
  hero: {
    ...TM.hero,
    pre: 'Web design for small business · UK',
    h1: ['Small', 'business', 'website', 'design'],
    mark: 2,
    answer: `I'm Bart, a web designer in Bournemouth who works on his own. I design websites for small businesses across the UK, mostly local trades and home services: fast on a phone, your Google Business Profile set up and a form that catches every enquiry. ${P.website} one-off or from ${P.from} a month, live 7 days after I get your content.`,
    stat: {
      n: '1 in 3',
      t: 'businesses on Google Maps have no working website',
      rows: [{ k: 'Trades', v: '35%' }, { k: 'Plumbers', v: '41%' }],
      src: 'Digital Royalty census of 6,266 claimed Google Business Profiles in 12 UK towns and cities, reported by TechRadar Pro, November 2026',
      url: CENSUS_URL,
    },
  },
  leads: {
    ...TM.leads,
    eyebrow: 'Built for small firms',
    before: 'A small business needs work coming in, not another thing to look after.',
    strong: 'I build the site, set up Google and handle the changes,',
    after: 'so you can get on with the job.',
  },
  compare: {
    h3: 'A cheap DIY builder or a site built for you?',
    cols: ['DIY website builder', 'Built by me'],
    rows: [
      ['Who does the work', 'You: words, photos, design and SEO', 'Me: I write the words and set everything up'],
      ['Google Business Profile', 'Set up on your own', 'Set up and verified, included'],
      ['What it costs', 'Wix £9–£119+ a month, plus your time', `${P.website} once, or ${P.from} a month`],
      ['Enquiries', 'A basic contact form', 'A form that replies for you, missed-call texts on Growth'],
    ],
  },
  get: {
    ...TM.get,
    h2: 'Web design for small business, with Google and enquiries set up',
    lead: 'A website on its own rarely brings in work. I set up all three, so people nearby find you and every enquiry reaches you, even when you are busy.',
    items: [
      { k: 'site', h: 'A website built for phones', p: `Your services, prices, area and photos on up to ${INCLUDED_PAGES} pages, with a clear button on the first screen. I write the words from a 15-minute chat.` },
      { k: 'google', h: 'Found on Google Maps', p: 'Your Google Business Profile set up and verified, with the right category, services and area, plus a review link and QR code.' },
      { k: 'enq', h: 'Every enquiry caught', p: 'A form that replies for you and tells you straight away. On the Growth plan, missed callers get a text and you get a reminder to call back.' },
    ],
  },
  trades: {
    ...TM.trades,
    eyebrow: 'Who I build for',
    h2: 'Small firms that win work from local searches',
    lead: 'Most of my clients are trades and home services: people find them on a phone, nearby, when something needs doing. The site is set up for the jobs you want more of.',
    howK: 'How customers find them',
    setK: 'What I set up',
  },
  plans: {
    ...TM.plans,
    h2: 'Small business website packages',
    lead: `Plans with a website start at ${P.from} a month ${START.en.plus}, with hosting and changes included. Prefer to pay once? A website with your Google profile is ${P.website}. I'm not VAT registered, so these are final prices.`,
  },
  guide: guideEn,
  faq: {
    ...TM.faq,
    h2: 'Questions small businesses ask me',
    items: [
      { q: 'How much does a small business website cost with you?', a: `${P.website} one-off with your Google Business Profile and up to ${INCLUDED_PAGES} pages, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'Is cheap website design worth it for a small business?', a: 'Cheap is fine if it still does the job: fast on a phone, clear about what you do and where, and easy to contact. What usually costs more later is a site nobody updates, a domain in someone else’s name or a contract you cannot leave.' },
      { q: 'Do you only work with trades?', a: 'Mostly trades and home services, because that is what I know best: plumbers, builders, electricians, roofers, decorators, cleaners and gardeners. If you run another kind of local service business, send the form and I will tell you honestly if I am a good fit.' },
      { q: 'I already have a Wix or WordPress site. Can you help?', a: 'Yes. I can move it to a new site for the price of a new site, or keep it and look after your Google profile and enquiries on a plan without a website.' },
      { q: 'How much of my time does it take?', a: 'About 15 minutes for a short online brief, then some photos from your phone and a yes on the draft. I write the words for you. I work from Bournemouth with small businesses across the UK, all online.' },
      { q: 'Will I be number one on Google?', a: "I won't promise that, and nobody honest can. I set up everything Google looks at for local businesses, and you'll see the work and the enquiries in your monthly report." },
    ],
  },
  mock: {
    ...TM.mock,
    ic: 'wrench',
    brand: 'Your business',
    h: 'Handyman in Christchurch, booked this week',
    p: 'Small repairs, shelves, doors and flat-pack. Prices up front, free quotes within a day.',
    s: [{ ic: 'wrench', t: 'Repairs' }, { ic: 'tap', t: 'Fittings' }, { ic: 'clock', t: 'Same week' }],
    area: 'Covering Christchurch & Bournemouth',
    toastV: 'Hang two doors · Christchurch',
  },
  strip: ['Small businesses', 'Trades', 'Home services', 'Cleaners', 'Gardeners', 'Decorators', 'Handymen', 'Builders'],
  contact: { ...TM.contact, trade: 'Your business and town', tradePh: 'e.g. cleaning company, Poole' },
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', websiteCost: 'Website cost in the UK', gbp: 'Google Business Profile setup',
    webDesignBournemouth: 'Web design in Bournemouth', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK small businesses and trades.',
};

const guidePl: TradeGuide = {
  eyebrow: 'Konkretne odpowiedzi',
  h2: 'Strona dla małej firmy w UK: ile kosztuje i co musi mieć',
  lead: 'Krótkie odpowiedzi na pytania, które małe firmy zadają przed zamówieniem strony. Każda liczba z rynku ma link do źródła.',
  chart: {
    label: 'Mała strona jednorazowo, UK 2026',
    max: WC.chart.max,
    rows: [
      { k: 'Sam, w kreatorze', lo: WC.chart.rows[0].lo, hi: WC.chart.rows[0].hi },
      { k: 'Freelancer', lo: WC.chart.rows[1].lo, hi: WC.chart.rows[1].hi },
      { k: 'Małe studio', lo: WC.chart.rows[2].lo, hi: WC.chart.rows[2].hi },
      { k: 'Agencja, 10+ osób', lo: WC.chart.rows[3].lo, hi: WC.chart.rows[3].hi },
    ],
    me: { k: `U mnie, do ${INCLUDED_PAGES} podstron`, v: PRICES.website },
    src: `Źródło: ${AS.name}, sprawdzone 5 grudnia 2026`,
    url: AS.url,
  },
  answers: [
    { q: 'Ile kosztuje strona internetowa dla małej firmy w UK?', v: '£1,000–£2,500', u: 'u freelancera', a: `Prostą stronę robioną na zamówienie freelancer w UK wycenia na ok. £1,000–£2,500, małe studio na £3,000–£5,000, a samodzielnie w kreatorze typu Wix wychodzi £200–£500 (${AS.short}). U mnie ${P.website} jednorazowo, z wizytówką Google w cenie.` },
    { q: 'Abonament czy jednorazowo?', v: `${P.from}/mies.`, u: START.pl.tag, a: `Abonament jest dla Ciebie, jeśli chcesz mieć hosting, poprawki i zapytania z głowy przy małym wydatku na start: minimum ${P.min} miesięcy, a po ${P.code} opłatach strona jest Twoja i abonament spada o ${P.drop}. Jednorazowo (${P.website}) strona jest Twoja od pierwszego dnia.`, link: 'payMonthly' },
    { q: 'Ile podstron potrzebuje mała firma?', v: String(INCLUDED_PAGES), u: 'podstron w większości firm', a: `Strona główna, usługi, realizacje albo opinie, o firmie i kontakt. Jeśli pracujesz w kilku miastach albo masz kilka usług, lepiej dać każdej osobną podstronę, bo klienci wpisują usługę i miasto. U mnie do ${INCLUDED_PAGES} podstron w cenie, każda kolejna ${P.page}.` },
    { q: 'Ile kosztuje utrzymanie strony?', v: '£120–£300', u: 'rocznie za dobry hosting', a: `Do tego £10–£20 rocznie za odnowienie domeny .co.uk (${AS.short}). W moich planach miesięcznych hosting i drobne zmiany są w cenie.` },
  ],
  check: {
    h3: 'Co musi mieć strona małej firmy',
    items: [
      'Co robisz i gdzie, już na pierwszym ekranie',
      'Wyraźny przycisk do wyceny albo kontaktu',
      'Szybkie działanie na telefonie',
      'Prawdziwe zdjęcia Twoich realizacji',
      'Opinie, najlepiej z wizytówki Google',
      'Podstronę dla każdej usługi i miasta',
      'Zweryfikowaną wizytówkę Google',
      'Domenę zapisaną na Ciebie',
    ],
  },
  more: { payMonthly: 'Jak działa strona w abonamencie', pricing: 'Pełny cennik' },
};

export const SB_PL: TradeCopy = {
  ...FACHOWCY,
  meta: {
    title: `Strona internetowa dla małej firmy w UK od ${P.website} | Tradesbury`,
    description: `Strona www dla małej firmy w UK: po angielsku dla klientów, z wizytówką Google, gotowa w 7 dni. Obsługa po polsku, ${P.website} albo ${P.from}/mies. bez VAT.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Strona dla małej firmy' },
  hero: {
    ...FACHOWCY.hero,
    pre: 'Strony www dla małych firm · cała UK',
    h1: ['Strona', 'internetowa', 'dla', 'małej', 'firmy'],
    mark: 3,
    answer: `Jestem Bartek z Bournemouth i pracuję sam. Robię strony dla polskich małych firm w całej UK, najczęściej dla fachowców i usług domowych. Rozmawiamy po polsku, a strona jest po angielsku, dla Twoich klientów, z wizytówką Google i formularzem na każde zapytanie. ${P.website} jednorazowo albo od ${P.from} miesięcznie, gotowa 7 dni od otrzymania materiałów.`,
    stat: {
      n: '1 na 3',
      t: 'firmy w Mapach Google nie ma działającej strony',
      rows: [{ k: 'Fachowcy', v: '35%' }, { k: 'Hydraulicy', v: '41%' }],
      src: 'Spis Digital Royalty: 6266 wizytówek Google w 12 miastach UK, opisany przez TechRadar Pro, listopad 2026',
      url: CENSUS_URL,
    },
  },
  leads: {
    ...FACHOWCY.leads,
    eyebrow: 'Dla małych firm',
    before: 'Mała firma potrzebuje zleceń, a nie kolejnej rzeczy do pilnowania.',
    strong: 'Robię stronę, ustawiam Google i wprowadzam zmiany,',
    after: 'a Ty zajmujesz się robotą.',
  },
  compare: {
    h3: 'Tani kreator czy strona zrobiona za Ciebie?',
    cols: ['Kreator stron (np. Wix)', 'Strona ode mnie'],
    rows: [
      ['Kto robi robotę', 'Ty: teksty po angielsku, zdjęcia, wygląd, SEO', 'Ja: piszę teksty po angielsku i wszystko ustawiam'],
      ['Wizytówka Google', 'Zakładasz sam', 'Założona i zweryfikowana, w cenie'],
      ['Ile to kosztuje', 'Wix £9–£119+ miesięcznie plus Twój czas', `${P.website} raz albo ${P.from} miesięcznie`],
      ['Zapytania', 'Prosty formularz kontaktowy', 'Formularz, który odpisuje za Ciebie, SMS po nieodebranym w planie Wzrost'],
    ],
  },
  get: {
    ...FACHOWCY.get,
    h2: 'Strona www dla firmy razem z Google i zapytaniami',
  },
  trades: {
    ...FACHOWCY.trades,
    eyebrow: 'Dla kogo robię',
    h2: 'Małe firmy, które zdobywają zlecenia z lokalnych wyszukiwań',
    lead: 'Najczęściej robię strony dla fachowców i usług domowych: klienci szukają ich na telefonie, w okolicy, kiedy coś trzeba zrobić. Strona jest ustawiona pod zlecenia, których chcesz więcej.',
  },
  plans: {
    ...FACHOWCY.plans,
    lead: `Plany ze stroną zaczynają się od ${P.from} miesięcznie ${START.pl.plus}, z hostingiem i poprawkami w cenie. Wolisz zapłacić raz? Strona z wizytówką Google kosztuje ${P.website}. Nie jestem płatnikiem VAT, więc to ceny końcowe.`,
  },
  guide: guidePl,
  faq: {
    ...FACHOWCY.faq,
    h2: 'O to pytają mnie małe firmy',
    items: [
      { q: 'Ile kosztuje strona internetowa dla małej firmy u Ciebie?', a: `${P.website} jednorazowo, z wizytówką Google i do ${INCLUDED_PAGES} podstron, albo od ${P.from} miesięcznie ${START.pl.plus} w planie, w którym są też hosting, poprawki i obsługa zapytań. Nie jestem płatnikiem VAT, więc to ceny końcowe.` },
      { q: 'Czy tania strona internetowa dla firmy ma sens?', a: 'Tak, jeśli robi swoje: szybko działa na telefonie, jasno mówi, co robisz i gdzie, a klient łatwo się z Tobą skontaktuje. Drożej wychodzi zwykle co innego: strona, której nikt nie aktualizuje, domena zapisana na kogoś innego albo umowa, z której nie da się wyjść.' },
      { q: 'Słabo mówię po angielsku. Czy to problem?', a: FACHOWCY.faq.items[1].a },
      { q: 'Czy strona będzie też po polsku?', a: FACHOWCY.faq.items[2].a },
      { q: 'Ile mojego czasu to zajmie?', a: 'Około 15 minut na krótki brief online po polsku, potem trochę zdjęć z telefonu i akceptacja projektu. Resztę robię ja, z Bournemouth, dla firm z całej UK, wszystko online.' },
      { q: 'Czy moja firma będzie pierwsza w Google?', a: FACHOWCY.faq.items[5].a },
    ],
  },
  strip: ['Małe firmy', 'Fachowcy', 'Usługi domowe', 'Sprzątanie', 'Ogrodnicy', 'Malarze', 'Złote rączki', 'Budowlańcy'],
  contact: { ...FACHOWCY.contact, trade: 'Firma i miasto', tradePh: 'np. firma sprzątająca, Reading' },
  links: {
    pricing: 'Cennik', payMonthly: 'Strona w abonamencie', webDesign: 'Tworzenie stron internetowych', gbp: 'Wizytówka Google',
    about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: FACHOWCY.footerDesc,
};
