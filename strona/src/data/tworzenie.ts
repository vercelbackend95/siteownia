// Every word on /tworzenie-stron-internetowych/ (Polish only, no English pair: the EN service pages target their own
// searches). Search: "tworzenie stron internetowych uk" (KD 4, no Polish service page from the UK in the top 10).
// Prices come from pricing.ts, never typed. First person singular: Bartek works alone. No in-person meetings.
// The client websites shown in the mocks are in English, because every client site is (strategia/09, rule 1).
import { PRICES, planPrice, gbp } from './pricing';

const P = {
  website: gbp(PRICES.website),
  websiteN: PRICES.website,
  from: gbp(planPrice('start', true)),
  fromN: planPrice('start', true),
  start: gbp(PRICES.plans.start),
  setup: gbp(PRICES.setup),
  min: PRICES.minMonthsWithWebsite,
  code: PRICES.codeAfterPayments,
  drop: gbp(PRICES.withWebsiteExtra),
  page: gbp(PRICES.addons.extraPage),
};

/** The trades the live preview can show: the four with real search demand (strategia/09, rozdział 7). */
export type TradeKey = 'plumber' | 'builder' | 'electrician' | 'roofer';
export const TRADE_KEYS: TradeKey[] = ['plumber', 'builder', 'electrician', 'roofer'];

export const WD = {
  meta: {
    title: `Tworzenie stron internetowych w UK od ${P.website} | Tradesbury`,
    description: `Tworzę strony internetowe dla polskich firm i fachowców w UK: po angielsku, pod telefon, z wizytówką Google w cenie. ${P.website} jednorazowo albo od ${P.from}/mies. Gotowe 7 dni od otrzymania treści.`,
    ogLocale: 'pl_PL',
  },
  cta: 'Zamów wycenę strony',
  crumbLabel: 'Okruszki',
  crumbs: { home: 'Strona główna', here: 'Tworzenie stron internetowych' },

  hero: {
    pre: 'Strony dla firm w UK · obsługa po polsku',
    h1a: 'Tworzenie',
    h1b: 'stron internetowych',
    h1c: 'dla firm w UK',
    lead: `Jestem Bartek z Bournemouth. Robię strony dla polskich firm i fachowców w całej UK: rozmawiamy po polsku, a strona jest po angielsku, dla Twoich klientów. ${P.website} jednorazowo, z wizytówką Google w cenie.`,
    cta2: 'Zobacz, jak powstaje',
    facts: [
      { b: P.website, s: 'jednorazowo, bez VAT' },
      { b: '7 dni', s: 'od otrzymania tekstów i zdjęć' },
      { b: 'Twoja', s: 'domena, strona i wizytówka' },
    ],
    // Tags on the five layers of the hero scene, bottom to top.
    layers: ['Układ', 'Projekt', 'Teksty', 'Google', 'Zapytania'],
  },

  build: {
    eyebrow: 'Jak powstaje',
    h2: 'Pięć etapów Twojej strony',
    lead: 'Od briefu do publikacji w jednej kolejności. Przewiń, a przykładowa strona złoży się etap po etapie.',
    stepLabel: 'Etap',
    steps: [
      { k: 'Układ', h: 'Brief i układ podstron', p: 'Krótki brief online, około 15 minut. Układam podstrony pod Twoje usługi i miasta, najpierw na telefonie.' },
      { k: 'Projekt', h: 'Projekt pod Twoją firmę', p: 'Kolory i kroje z Twojego logo albo dobrane od zera. Przycisk zapytania jest tam, gdzie klient go szuka.' },
      { k: 'Teksty', h: 'Teksty po angielsku', p: 'Piszę je z naszej rozmowy po polsku: usługi, ceny i obszar. Ty czytasz i akceptujesz.' },
      { k: 'Google', h: 'Ustawienia pod Google', p: 'Tytuły, opisy, dane strukturalne, mapa strony, Search Console i wizytówka Google z adresem tej strony.' },
      { k: 'Publikacja', h: 'Publikacja na Twojej domenie', p: 'Formularz sam odpisuje klientowi, a zapytanie trafia do Ciebie. Gotowe 7 dni od otrzymania treści.' },
    ],
    // Words inside the mock client site (English, like every client site).
    ui: {
      url: 'Twoja domena',
      brand: 'Electrical',
      nav: ['Services', 'Areas', 'Reviews', 'Contact'],
      h: 'Electrician in Christchurch',
      p: 'Rewires, fault finding and home EV chargers across Christchurch and Bournemouth. Free quote within a day.',
      btn: 'Get a free quote',
      btn2: 'WhatsApp',
      cards: ['Rewires', 'EV chargers', 'Fault finding'],
      serpTitle: 'Electrician in Christchurch | Rewires and EV chargers',
      serpDesc: 'Rewires, fault finding and home EV chargers across Christchurch and Bournemouth. Free quote within a day.',
      schema: ['title', 'description', 'schema.org', 'sitemap.xml'],
      toastH: 'New enquiry',
      toastP: 'EV charger · Christchurch',
      auto: 'Auto-reply sent',
      speed: 'Cel: wczytanie poniżej 2 s',
    },
  },

  preview: {
    eyebrow: 'Podgląd',
    h2: 'Strona ułożona pod Twoją branżę',
    lead: 'Wybierz branżę i ekran. Tak wygląda pierwszy ekran strony, którą robię: usługa, miasto, cena wyceny i przycisk.',
    tradeLegend: 'Branża',
    deviceLabel: 'Ekran',
    devices: { phone: 'Telefon', desk: 'Komputer' },
    ticks: ['Formularz i WhatsApp na każdym ekranie', 'Usługi, ceny i obszar działania', 'Szybka na telefonie, cel: poniżej 2 s'],
    trades: {
      plumber: { t: 'Hydraulik', brand: 'Plumbing & Heating', h: 'Emergency plumber in Poole', p: 'Boilers, leaks and bathrooms. Free quote within a day.', s: ['Boiler repair', 'Leaks', 'Bathrooms'] },
      builder: { t: 'Budowlaniec', brand: 'Building Services', h: 'Extensions and renovations in Bournemouth', p: 'Extensions, lofts and full renovations, priced room by room.', s: ['Extensions', 'Loft conversions', 'Renovations'] },
      electrician: { t: 'Elektryk', brand: 'Electrical', h: 'Electrician in Ringwood', p: 'Rewires, fault finding and home EV chargers by a qualified electrician.', s: ['Rewires', 'EV chargers', 'Fault finding'] },
      roofer: { t: 'Dekarz', brand: 'Roofing', h: 'Roof repairs in Southampton', p: 'Slipped tiles, flat roofs and gutters. Photos of every job.', s: ['Repairs', 'Flat roofs', 'Gutters'] },
    } as Record<TradeKey, { t: string; brand: string; h: string; p: string; s: string[] }>,
    ui: { btn: 'Get a free quote', wa: 'WhatsApp', rating: 'Google reviews', area: 'Covering Dorset and Hampshire' },
  },

  lang: {
    eyebrow: 'Język',
    h2: 'Rozmawiamy po polsku. Strona mówi po angielsku.',
    lead: 'Mówisz mi, czym się zajmujesz, po polsku. Ja piszę z tego tekst dla Twoich klientów. Masz też polskich klientów? Podstronę po polsku dodaję w cenie. Wybierz przykład.',
    inK: 'Mówisz po polsku',
    outK: 'Na Twojej stronie',
    pickLabel: 'Przykłady',
    examples: [
      { t: 'Łazienki', pl: 'Robię łazienki i kafelki, głównie Poole i okolice. Wycena za darmo.', h: 'Bathroom fitting and tiling in Poole', p: 'Full bathroom refits, tiling and repairs across Poole and nearby towns. Free, no-obligation quotes.' },
      { t: 'Elektryk', pl: 'Jestem elektrykiem z uprawnieniami, montuję też ładowarki do aut.', h: 'Electrician for homes and EV chargers', p: 'Rewires, fault finding and home EV charger installs, by a qualified electrician.' },
      { t: 'Sprzątanie', pl: 'Sprzątam biura i mieszkania po wynajmie w Bournemouth.', h: 'Office and end-of-tenancy cleaning in Bournemouth', p: 'Regular office cleaning and end-of-tenancy cleans, booked online in a few minutes.' },
    ],
    note: 'Teksty piszę sam, bez wklejania z tłumacza. Zanim strona wyjdzie, czytasz każdy i akceptujesz.',
  },

  included: {
    eyebrow: 'W cenie',
    h2: `Co dostajesz za ${P.website}`,
    lead: 'Jedna cena za stronę, z którą możesz od razu pracować. Wizytówka Google jest w niej, a nie obok.',
    items: [
      { k: 'pages', h: 'Do 5 podstron', p: 'Strona główna, usługi, obszar działania, opinie i kontakt.' },
      { k: 'phone', h: 'Projekt pod telefon', p: 'Najpierw ekran telefonu, bo z niego szuka większość Twoich klientów.' },
      { k: 'copy', h: 'Teksty po angielsku', p: 'Napisane z rozmowy po polsku, z Twoimi usługami i cenami.' },
      { k: 'gbp', h: 'Wizytówka Google w cenie', p: 'Założenie albo uporządkowanie, weryfikacja, kategorie i zdjęcia.', key: true },
      { k: 'seo', h: 'Podstawy SEO', p: 'Tytuły, opisy, dane strukturalne, mapa strony, Search Console i Bing.' },
      { k: 'form', h: 'Formularz, który odpisuje', p: 'Klient dostaje potwierdzenie od razu, Ty powiadomienie.' },
      { k: 'rounds', h: '2 rundy poprawek', p: 'Zmieniasz, co chcesz, zanim strona wyjdzie.' },
      { k: 'own', h: 'Domena i kod na Ciebie', p: 'Od pierwszego dnia, bez umowy na 12 miesięcy.' },
    ],
    move: { h: 'Masz już stronę na Wix, WordPressie albo od Yell?', p: 'Przenoszę ją w cenie nowej strony, z przekierowaniami ze starych adresów, żeby nie stracić pozycji w Google.' },
  },

  prices: {
    eyebrow: 'Ceny',
    h2: 'Ile kosztuje strona internetowa',
    lead: 'Ceny końcowe, bez VAT, bo nie jestem płatnikiem VAT. Płacisz raz albo co miesiąc.',
    sr: { from: 'od', per: 'miesięcznie' },
    cards: [
      { k: 'Jednorazowo', n: P.websiteN, p: `Strona do 5 podstron z wizytówką Google. Hosting i zmiany potem w planie bez strony, od ${P.start}/mies.`, link: 'Zobacz cennik', to: 'pricing' as const, rec: true },
      { k: 'W abonamencie', pre: 'od', n: P.fromN, per: '/mies.', p: `Strona, hosting, zmiany i wizytówka w jednej opłacie, + ${P.setup} na start, minimum ${P.min} miesięcy. Po ${P.code} opłatach strona jest Twoja, a abonament spada o ${P.drop}.`, link: 'Zobacz abonament', to: 'payMonthly' as const },
    ],
    extra: `Dodatkowa podstrona usługi albo miasta: ${P.page}.`,
  },

  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o stronę',
    lead: 'Nie ma tu Twojego pytania? Napisz w formularzu, odpowiadam w ciągu 24 godzin.',
    ask: 'Zadaj pytanie',
    items: [
      { q: 'Ile kosztuje strona internetowa w UK?', a: `U mnie ${P.website} jednorazowo, z wizytówką Google w cenie, albo od ${P.from} miesięcznie plus ${P.setup} na start, w planie z hostingiem i zmianami. Nie jestem płatnikiem VAT, więc to ceny końcowe.` },
      { q: 'Ile trwa zrobienie strony?', a: 'Strona jest gotowa 7 dni od otrzymania tekstów i zdjęć. Wcześniej jest brief na około 15 minut, a potem 2 rundy poprawek.' },
      { q: 'Czy strona może być po polsku?', a: 'Główna strona jest po angielsku, bo tak szuka Cię większość klientów w okolicy. Jeśli obsługujesz też Polaków, dodaję w cenie podstronę po polsku z usługami, obszarem i formularzem. Polacy w UK szukają fachowców także po polsku: „polski hydraulik” ma około 50 wyszukiwań miesięcznie. Rozmowa, brief i poprawki są po polsku.' },
      { q: 'Mam już stronę. Czy można ją przenieść?', a: 'Tak. Przenoszę strony z Wix, WordPressa, Squarespace i od Yell w cenie nowej strony, z przekierowaniami ze starych adresów.' },
      { q: 'Do kogo należy domena i strona?', a: `Do Ciebie. Domena i wizytówka są na Ciebie od pierwszego dnia. Kod strony jest Twój od razu przy zakupie jednorazowym albo po ${P.code} opłatach w abonamencie.` },
      { q: 'Czy gwarantujesz pierwsze miejsce w Google?', a: 'Nie, nikt uczciwy tego nie obieca. Ustawiam wszystko, na co masz wpływ: treść, szybkość, dane strukturalne i wizytówkę.' },
    ],
  },

  contact: {
    eyebrow: 'Wycena',
    h2: 'Zamów wycenę strony',
    lead: 'Napisz, czym się zajmujesz i gdzie pracujesz. Odpowiem w ciągu 24 godzin z wyceną i terminem.',
    ticks: [`${P.website} jednorazowo albo od ${P.from}/mies.`, 'Gotowa 7 dni od otrzymania treści', 'Obsługa po polsku'],
    title: 'Twoja wycena', reply: 'Odpowiedź w 24 godziny',
    legend: 'Czego potrzebujesz?',
    needs: [{ v: 'website', t: 'Nowa strona' }, { v: 'other', t: 'Przeniesienie strony' }, { v: 'checkup', t: 'Bezpłatna diagnoza' }],
    trade: 'Branża i miasto', tradePh: 'np. elektryk, Southampton',
    fromPreview: 'Dołączam branżę z podglądu',
    send: 'Wyślij zapytanie',
    msg: 'Podgląd na stronie, branża:',
    moveMsg: 'Przeniesienie istniejącej strony.',
  },

  footerDesc: 'Strony internetowe, wizytówki Google i obsługa zapytań dla fachowców i małych firm w UK.',
  links: { pricing: 'Cennik', payMonthly: 'Strona w abonamencie', gbp: 'Wizytówka Google' },
};
