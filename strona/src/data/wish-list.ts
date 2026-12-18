// Every word on /bespoke-software-development/ (EN) and /pl/oprogramowanie-na-zamowienie/ (PL). Rendered by WishList.astro.
// The service: the Wish List. A small business tells me the one tool it is missing (a "wish") and I build it at a fixed
// price by size, from pricing.ts (PRICES.wishes). Bartek 18.12.2026: name "The Wish List / Lista życzeń", and one wish is
// free over Christmas (XMAS below; Claude's reading: one small wish per business, sent by 6 January 2027, 10 places).
//
// EN search (Ubersuggest, Google UK, en, 18.12.2026): "custom software development firm" 880/mo KD 22 CPC £73,
// "custom software development agencies" 720 KD 42, "bespoke software development company" 480 KD 23 CPC £31,
// "bespoke software development service" 480 KD 21, "custom software development companies" 480 KD 28,
// "bespoke software development" 260 KD 31 CPC £47, "web app development service" 260, "custom web app development" 170
// KD 28, "bespoke web development" 140 KD 11, "bespoke software development uk" 110, "bespoke app development" 90 KD 10,
// "bespoke crm system" 70 KD 9 CPC £117. AI (Porter, UK): "custom software development" ~226 a month in AI assistants,
// rising since July. SERP: AI Overview on top, big software houses and "top 10" lists, but a DA 14 site at #8; for
// "bespoke web development" a local pack and DA 11–15 pages in the top 15. ChatGPT (18.12, asked who builds one feature
// for a small trades business at a fixed price) recommends small UK firms with a published price per feature
// (Travinyx quote forms from £395, Cascade Digital calculators from £499): so the prices sit in a table here.
//
// PL search, separate (Ubersuggest 18.12.2026): Polish speakers in the UK hardly search this in Polish
// ("oprogramowanie na zamówienie" 10/mo in the UK, pl). In Poland: "oprogramowanie na zamówienie" 140 KD 9,
// "dedykowane oprogramowanie dla firm" 110 KD 13, "dedykowane oprogramowanie" 110 KD 9, "aplikacja dla firmy" 90,
// "program dla firmy budowlanej" 70, "aplikacje webowe na zamówienie" 20. So the Polish title leads with
// "oprogramowanie na zamówienie" and the page works on AI answers and internal links, ready for tradesbury.pl.
//
// First person singular, no in-person meetings, contact by the form. Prices never typed: read from pricing.ts.
import { PRICES, gbp } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';
import { FACHOWCY } from './trades-pl';

const W = PRICES.wishes;
const P = { s: gbp(W.small), m: gbp(W.medium), l: gbp(W.large), host: gbp(PRICES.wishHosting) };
const plMoney = (n: number) => '£' + n.toLocaleString('pl-PL');
const PP = { s: plMoney(W.small), m: plMoney(W.medium), l: plMoney(W.large), host: plMoney(PRICES.wishHosting) };

/** The Christmas offer. It hides itself after `until` (at build time, and in the browser for a page built earlier). */
export const XMAS = {
  until: '2027-01-06',
  places: 10,
  en: { date: '6 January 2027', short: '6 Jan' },
  pl: { date: '6 stycznia 2027', short: '6 stycznia' },
};
export const xmasOn = (now = new Date()) => now.getTime() < new Date(XMAS.until + 'T23:59:59Z').getTime();

export type WishSize = 'small' | 'medium' | 'large';

export const WL_EN = {
  meta: {
    title: `Bespoke Software Development for Small Firms, from ${P.s}`,
    description: `Bespoke software from ${P.s}, fixed price: tell me the one tool your business is missing and I build it. This Christmas, your first wish is free.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Wish List' },
  hero: {
    pre: 'The Wish List · bespoke software',
    h1: ['Bespoke', 'software', 'for', 'small', 'firms,', 'one', 'wish', 'at', 'a', 'time'],
    mark: 6,
    answer: `Tell me the one thing you wish your business had: a price calculator, bookings with a deposit, a spreadsheet that works like an app. I build it for a price fixed before I start: ${P.s} for a small wish, ${P.m} for a medium one, from ${P.l} for a big one. Half to start, the rest when it works.`,
    cta1: 'Make your wish',
    cta2: 'See the wish list',
  },
  xmas: {
    chip: 'Christmas',
    line: `Your first small wish is free. Send it by ${XMAS.en.date}.`,
    fact: { n: '£0', k: `your first wish, until ${XMAS.en.short}` },
  },
  facts: [
    { n: P.s, k: 'a small wish, fixed price' },
    { n: '24 h', k: 'from your wish to a price' },
  ],
  // Hero visual: a wish slip, and the tool it became. Example data.
  slip: {
    no: 'Wish No. 014',
    who: 'Plumber, Poole',
    words: ['I', 'wish', 'customers', 'saw', 'a', 'price', 'before', 'they', 'rang.'],
    app: 'Boiler service · instant quote',
    opts: ['Combi', 'System', 'Regular'],
    pc: 'Postcode',
    pcV: 'BH14',
    price: '£85–£110',
    btn: 'Book a slot',
    built: 'Built in 5 days',
  },
  strip: ['Quote calculators', 'Photo quote forms', 'Bookings with deposits', 'Renewal reminders', 'Client progress pages', 'Pre-orders', 'Spreadsheet to app', 'Custom CRM'],
  wishes: {
    eyebrow: 'The wish list',
    h2: 'Wishes I build for small firms',
    lead: 'Six kinds of wish, from trades and beyond. Pick one to start yours, or write your own in the form.',
    pick: 'Wish for this',
    items: [
      { who: 'Plumber', ic: 'tapDrop', size: 'small' as WishSize, wish: 'I wish customers saw a price before they rang.', p: 'An instant quote calculator on your site: the job, the size, the postcode, a price range and a booking button.' },
      { who: 'Roofer', ic: 'roof', size: 'small' as WishSize, wish: 'I wish people sent photos with every enquiry.', p: 'A quote form with photo upload, roof type and how urgent it is, landing on your phone as one tidy message.' },
      { who: 'Electrician', ic: 'bolt', size: 'medium' as WishSize, wish: 'I wish I knew whose EICR runs out next month.', p: 'A renewals list that emails each customer before their certificate is due, with a link to book you.' },
      { who: 'Builder', ic: 'bricks', size: 'medium' as WishSize, wish: 'I wish clients stopped asking how the job is going.', p: 'A private page for each job with photos, dates and the next stage, updated from your phone in a minute.' },
      { who: 'Café', ic: 'clock', size: 'medium' as WishSize, wish: 'I wish regulars could order ahead.', p: 'A pre-order page with collection times, paid online and shown on a tablet behind the counter.' },
      { who: 'Office', ic: 'inbox', size: 'large' as WishSize, wish: 'I wish our spreadsheet was an app.', p: 'Your Excel or Google Sheet turned into a simple app: logins, search, a phone view and no more broken formulas.' },
    ],
  },
  sizes: {
    eyebrow: 'Prices',
    h2: 'Three sizes of wish, three fixed prices',
    lead: 'The price is agreed before I start and does not move. Every wish ends up yours: the code, the data and the logins.',
    cols: ['Size', 'What fits', 'Fixed price', 'Ready in', 'This Christmas'],
    rows: [
      { size: 'small' as WishSize, k: 'Small', fits: 'One screen or form: a quote calculator, a photo quote form, a deposit button, a review request', price: P.s, time: 'About 5 working days', xmas: 'Free, your first wish', after: P.s },
      { size: 'medium' as WishSize, k: 'Medium', fits: 'A few screens that keep data: bookings with deposits, reminders, a page for each client', price: P.m, time: 'About 2 weeks', xmas: P.m, after: P.m },
      { size: 'large' as WishSize, k: 'Large', fits: 'Logins, roles and links to other tools: a custom CRM, job management, a spreadsheet turned into an app', price: `from ${P.l}`, time: '3 to 6 weeks', xmas: `from ${P.l}`, after: `from ${P.l}` },
    ],
    note: `A wish that keeps data (a database, scheduled emails) needs hosting: included in my Growth and Pro plans, or ${P.host} a month on its own. Prices are final: I'm not VAT registered.`,
    sizeName: { small: 'Small', medium: 'Medium', large: 'Large' } as Record<WishSize, string>,
    sizeTime: { small: 'about 5 days', medium: 'about 2 weeks', large: '3–6 weeks' } as Record<WishSize, string>,
    sizePrice: { small: P.s, medium: P.m, large: `from ${P.l}` } as Record<WishSize, string>,
  },
  how: {
    eyebrow: 'How it works',
    before: 'You pay half to start,',
    strong: 'and the rest only when your wish works',
    after: 'on your own site.',
    items: [
      { k: 'Tell me the wish', p: 'One or two sentences in the form is enough. I ask by email for anything else I need.' },
      { k: 'A fixed price in 24 hours', p: 'I reply with the size, the price, the date and what you will see. Or I tell you a ready-made tool does it cheaper.' },
      { k: 'Built, tested, handed over', p: 'You try it on a preview link before it goes live, on your phone and your laptop. The code is yours once it is paid.' },
    ],
  },
  before: {
    eyebrow: 'Before you wish',
    h2: 'Honest answers before you spend a penny',
    lead: 'Bespoke is for what nobody sells. Here is when I build, when I point you elsewhere, and what the Christmas wish covers.',
    items: [
      { ic: 'search', k: "When I'll say: don't build it", p: 'If Calendly, Fresha, Square or a WordPress plugin already does your wish, I tell you, and I can set it up for you as an add-on instead.' },
      { ic: 'chat', k: 'Bigger than one wish?', p: 'A product idea, a tool for your whole team, a partnership with your own customers: send it anyway. I work with UK firms on bigger builds too.' },
      { ic: 'star', k: 'The Christmas wish', p: `One small wish free per business, sent by ${XMAS.en.date}. I build them in January in the order they arrive, ${XMAS.places} places. It works on any site: one I built, WordPress, Wix or Squarespace.`, xmas: true },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about bespoke software',
    lead: "Can't see yours? Send it with your wish and I'll answer within 24 hours.",
    items: [
      { q: 'How much does bespoke software cost for a small business?', a: `With me, a small wish is ${P.s}, a medium one ${P.m} and a large one from ${P.l}, fixed before I start. UK freelancers and small studios that publish prices usually start at £300 to £500 for one feature, and full custom systems from software agencies cost far more.` },
      { q: 'What counts as a wish?', a: 'One thing your business is missing that software could do: a calculator, a form, a booking flow, a reminder, a page for clients or a small app. If you can say it in two sentences, it is a wish.' },
      { q: 'Is the Christmas wish really free?', a: `Yes. One small wish per business, worth ${P.s}, sent by ${XMAS.en.date}. I build them in January in the order they arrive, ${XMAS.places} places. If your wish turns out medium or large, I tell you the price first and you decide.` },
      { q: 'Do I need a website from you?', a: 'No. A wish can live on the site you already have (WordPress, Wix, Squarespace, Shopify or one I built) or on a link of its own.' },
      { q: 'Who owns the code?', a: 'You do, once it is paid: the code, the data and the logins. I hand everything over with a short guide to changing prices and settings yourself.' },
      { q: 'Do you build mobile apps?', a: 'I build web apps that open in the phone browser and sit on the home screen like an app. No App Store fees, and one version works on every phone.' },
      { q: 'How long does a wish take?', a: 'A small wish takes about 5 working days, a medium one about 2 weeks and a large one 3 to 6 weeks. You get the date with the price.' },
    ],
  },
  contact: {
    eyebrow: 'Your wish',
    h2: 'Make your wish',
    lead: 'Write it the way you would say it. I reply within 24 hours with a size, a fixed price and a date.',
    ticks: ['A fixed price before I start', 'In English or Polish'],
    tickXmas: `First small wish free until ${XMAS.en.short}`,
    title: 'Your wish',
    reply: 'Reply within 24 hours',
    wish: 'I wish…',
    wishPh: 'e.g. customers could see a price before they ring',
    trade: 'Your business and town',
    tradePh: 'e.g. plumber, Poole',
    send: 'Send my wish',
  },
  cta: 'Make your wish',
  links: {
    pricing: 'Pricing', smallBusiness: 'Small business websites', payMonthly: 'Pay monthly website', websiteCost: 'Website cost in the UK',
    tradesmen: 'Web design for tradesmen', localSeo: 'Local SEO services', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  } as Record<string, string>,
  footerDesc: TM.footerDesc,
  ui: { dateLocale: 'en-GB', example: 'Example' },
};

export const WL_PL: WishListCopy = {
  meta: {
    title: `Oprogramowanie na zamówienie od ${PP.s} | ${BUSINESS.shortName}`,
    description: `Oprogramowanie na zamówienie od ${PP.s}, stała cena: powiedz, jakiego narzędzia brakuje Twojej firmie, a je zbuduję. Na święta pierwsze życzenie gratis.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Lista życzeń' },
  hero: {
    pre: 'Lista życzeń · oprogramowanie na zamówienie',
    h1: ['Oprogramowanie', 'na', 'zamówienie:', 'jedno', 'życzenie,', 'stała', 'cena'],
    mark: 4,
    answer: `Powiedz, czego brakuje Twojej firmie: kalkulatora wyceny, rezerwacji z zaliczką, aplikacji zamiast arkusza w Excelu. Zbuduję to za cenę ustaloną, zanim zacznę: ${PP.s} za małe życzenie, ${PP.m} za średnie, od ${PP.l} za duże. Połowa na start, reszta, kiedy działa.`,
    cta1: 'Wyślij życzenie',
    cta2: 'Zobacz listę życzeń',
  },
  xmas: {
    chip: 'Święta',
    line: `Pierwsze małe życzenie robię za darmo. Wyślij je do ${XMAS.pl.date}.`,
    fact: { n: '£0', k: `pierwsze życzenie, do ${XMAS.pl.short}` },
  },
  facts: [
    { n: PP.s, k: 'małe życzenie, stała cena' },
    { n: '24 h', k: 'od życzenia do wyceny' },
  ],
  slip: {
    no: 'Życzenie nr 014',
    who: 'Hydraulik, Poole',
    words: ['Chciałbym,', 'żeby', 'klient', 'znał', 'cenę,', 'zanim', 'zadzwoni.'],
    app: 'Serwis bojlera · wycena od razu',
    opts: ['Combi', 'System', 'Regular'],
    pc: 'Kod pocztowy',
    pcV: 'BH14',
    price: '£85–£110',
    btn: 'Zarezerwuj termin',
    built: 'Gotowe w 5 dni',
  },
  strip: ['Kalkulatory wyceny', 'Wyceny ze zdjęć', 'Rezerwacje z zaliczką', 'Przypomnienia o przeglądach', 'Strona postępu dla klienta', 'Zamówienia z wyprzedzeniem', 'Arkusz zamieniony w aplikację', 'Własny CRM'],
  wishes: {
    eyebrow: 'Lista życzeń',
    h2: 'Życzenia, które spełniam małym firmom',
    lead: 'Sześć rodzajów życzeń, od fachowców po kawiarnie i biura. Wybierz jedno na start albo wpisz własne w formularzu.',
    pick: 'Chcę to samo',
    items: [
      { who: 'Hydraulik', ic: 'tapDrop', size: 'small', wish: 'Chciałbym, żeby klient znał cenę, zanim zadzwoni.', p: 'Kalkulator wyceny na Twojej stronie: rodzaj roboty, wielkość, kod pocztowy, widełki ceny i przycisk rezerwacji.' },
      { who: 'Dekarz', ic: 'roof', size: 'small', wish: 'Chciałbym dostawać zdjęcia z każdym zapytaniem.', p: 'Formularz wyceny ze zdjęciami, rodzajem dachu i pilnością, który trafia na Twój telefon jako jedna czytelna wiadomość.' },
      { who: 'Elektryk', ic: 'bolt', size: 'medium', wish: 'Chciałbym wiedzieć, komu w przyszłym miesiącu kończy się EICR.', p: 'Lista przeglądów, która sama wysyła klientowi maila przed końcem ważności certyfikatu, z linkiem do rezerwacji.' },
      { who: 'Firma budowlana', ic: 'bricks', size: 'medium', wish: 'Chciałbym, żeby klienci przestali pytać, jak idzie robota.', p: 'Prywatna strona każdej budowy ze zdjęciami, terminami i następnym etapem, którą uzupełniasz z telefonu w minutę.' },
      { who: 'Kawiarnia', ic: 'clock', size: 'medium', wish: 'Chciałabym, żeby stali klienci zamawiali z wyprzedzeniem.', p: 'Strona zamówień z godziną odbioru, płatna online i wyświetlana na tablecie za ladą.' },
      { who: 'Biuro', ic: 'inbox', size: 'large', wish: 'Chcielibyśmy, żeby nasz arkusz był aplikacją.', p: 'Twój Excel albo Arkusz Google zamieniony w prostą aplikację: logowanie, wyszukiwanie, widok na telefon i koniec z rozjechanymi formułami.' },
    ],
  },
  sizes: {
    eyebrow: 'Ceny',
    h2: 'Trzy rozmiary życzeń, trzy stałe ceny',
    lead: 'Cenę ustalamy, zanim zacznę, i ona się nie zmienia. Każde życzenie należy potem do Ciebie: kod, dane i loginy.',
    cols: ['Rozmiar', 'Co się mieści', 'Stała cena', 'Gotowe w', 'Na święta'],
    rows: [
      { size: 'small', k: 'Małe', fits: 'Jeden ekran albo formularz: kalkulator wyceny, wycena ze zdjęć, przycisk zaliczki, prośba o opinię', price: PP.s, time: 'Ok. 5 dni roboczych', xmas: 'Gratis, pierwsze życzenie', after: PP.s },
      { size: 'medium', k: 'Średnie', fits: 'Kilka ekranów, które zapisują dane: rezerwacje z zaliczką, przypomnienia, strona dla każdego klienta', price: PP.m, time: 'Ok. 2 tygodnie', xmas: PP.m, after: PP.m },
      { size: 'large', k: 'Duże', fits: 'Logowanie, role i połączenia z innymi narzędziami: własny CRM, zarządzanie zleceniami, arkusz zamieniony w aplikację', price: `od ${PP.l}`, time: '3 do 6 tygodni', xmas: `od ${PP.l}`, after: `od ${PP.l}` },
    ],
    note: `Życzenie, które zapisuje dane (baza danych, maile wysyłane o czasie), potrzebuje hostingu: w planach Wzrost i Pro jest w cenie, osobno kosztuje ${PP.host} miesięcznie. Ceny są końcowe: nie jestem zarejestrowany do VAT.`,
    sizeName: { small: 'Małe', medium: 'Średnie', large: 'Duże' },
    sizeTime: { small: 'ok. 5 dni', medium: 'ok. 2 tygodnie', large: '3–6 tygodni' },
    sizePrice: { small: PP.s, medium: PP.m, large: `od ${PP.l}` },
  },
  how: {
    eyebrow: 'Jak to działa',
    before: 'Płacisz połowę na start,',
    strong: 'a resztę dopiero wtedy, kiedy życzenie działa',
    after: 'na Twojej stronie.',
    items: [
      { k: 'Opisz życzenie', p: 'Wystarczą dwa zdania w formularzu. O resztę dopytam mailem, po polsku albo po angielsku.' },
      { k: 'Stała cena w 24 godziny', p: 'Odpisuję z rozmiarem, ceną, terminem i tym, co zobaczysz. Albo mówię wprost, że gotowe narzędzie zrobi to taniej.' },
      { k: 'Zbudowane, sprawdzone, oddane', p: 'Testujesz wszystko pod linkiem podglądu, na telefonie i laptopie, zanim trafi na stronę. Po zapłacie kod jest Twój.' },
    ],
  },
  before: {
    eyebrow: 'Zanim wyślesz życzenie',
    h2: 'Szczere odpowiedzi, zanim wydasz funta',
    lead: 'Oprogramowanie na zamówienie ma sens tam, gdzie nikt nie sprzedaje gotowca. Oto kiedy buduję, kiedy odsyłam gdzie indziej i co obejmuje świąteczne życzenie.',
    items: [
      { ic: 'search', k: 'Kiedy powiem: nie buduj tego', p: 'Jeśli Calendly, Fresha, Square albo wtyczka do WordPressa już robi to, czego chcesz, powiem Ci to i mogę to ustawić jako tańszy dodatek.' },
      { ic: 'chat', k: 'Większy pomysł niż jedno życzenie?', p: 'Pomysł na produkt, narzędzie dla całego zespołu, wspólny projekt z Twoimi klientami: napisz mimo to. Z firmami w UK robię też większe rzeczy.' },
      { ic: 'star', k: 'Świąteczne życzenie', p: `Jedno małe życzenie gratis na firmę, wysłane do ${XMAS.pl.date}. Buduję je w styczniu w kolejności zgłoszeń, ${XMAS.places} miejsc. Działa na każdej stronie: mojej, na WordPressie, Wixie albo Squarespace.`, xmas: true },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o oprogramowanie na zamówienie',
    lead: 'Nie ma Twojego? Dopisz je do życzenia, odpowiem w 24 godziny.',
    items: [
      { q: 'Ile kosztuje oprogramowanie na zamówienie dla małej firmy?', a: `U mnie małe życzenie kosztuje ${PP.s}, średnie ${PP.m}, a duże od ${PP.l}, z ceną ustaloną przed startem. Brytyjscy freelancerzy i małe studia, które publikują ceny, zaczynają zwykle od £300–£500 za jedną funkcję, a całe systemy od software house’ów kosztują wielokrotnie więcej.` },
      { q: 'Co się liczy jako życzenie?', a: 'Jedna rzecz, której brakuje Twojej firmie, a którą może zrobić program: kalkulator, formularz, rezerwacje, przypomnienie, strona dla klientów albo mała aplikacja. Jeśli da się to opisać w dwóch zdaniach, to jest życzenie.' },
      { q: 'Czy świąteczne życzenie jest naprawdę darmowe?', a: `Tak. Jedno małe życzenie na firmę, warte ${PP.s}, wysłane do ${XMAS.pl.date}. Buduję je w styczniu w kolejności zgłoszeń, ${XMAS.places} miejsc. Jeśli Twoje życzenie okaże się średnie albo duże, najpierw podam cenę, a Ty zdecydujesz.` },
      { q: 'Czy muszę mieć stronę u Ciebie?', a: 'Nie. Życzenie może działać na stronie, którą już masz (WordPress, Wix, Squarespace, Shopify albo moja), albo pod własnym linkiem.' },
      { q: 'Do kogo należy kod?', a: 'Do Ciebie, po zapłacie: kod, dane i loginy. Przekazuję wszystko z krótką instrukcją, jak samemu zmienić ceny i ustawienia.' },
      { q: 'Czy robisz aplikacje na telefon?', a: 'Robię aplikacje webowe, które otwierają się w przeglądarce telefonu i można je dodać do ekranu głównego jak zwykłą aplikację. Bez opłat dla App Store i jedna wersja na każdy telefon.' },
      { q: 'Ile trwa realizacja?', a: 'Małe życzenie ok. 5 dni roboczych, średnie ok. 2 tygodnie, duże od 3 do 6 tygodni. Termin dostajesz razem z ceną.' },
    ],
  },
  contact: {
    eyebrow: 'Twoje życzenie',
    h2: 'Wyślij swoje życzenie',
    lead: 'Napisz tak, jak byś to powiedział. Odpowiem w 24 godziny z rozmiarem, stałą ceną i terminem.',
    ticks: ['Stała cena przed startem', 'Po polsku albo po angielsku'],
    tickXmas: `Pierwsze małe życzenie gratis do ${XMAS.pl.short}`,
    title: 'Twoje życzenie',
    reply: 'Odpowiedź w 24 godziny',
    wish: 'Chciałbym, żeby…',
    wishPh: 'np. klient widział cenę, zanim zadzwoni',
    trade: 'Twoja firma i miasto',
    tradePh: 'np. hydraulik, Poole',
    send: 'Wyślij życzenie',
  },
  cta: 'Wyślij życzenie',
  links: {
    pricing: 'Cennik', smallBusiness: 'Strona dla małej firmy', payMonthly: 'Strona w abonamencie', tradesmenPl: 'Strony dla fachowców',
    gbp: 'Wizytówka Google', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: FACHOWCY.footerDesc,
  ui: { dateLocale: 'pl-PL', example: 'Przykład' },
};

export type WishListCopy = typeof WL_EN;
