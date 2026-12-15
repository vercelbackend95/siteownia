// Polish trade pages, for Polish firms in the UK (strategia/03: the Polish part is not a translation of the English one).
// Same shape as TM in tradesmen.ts (TradeCopy), rendered by TradePage.astro with lang="pl". Not paired with the English
// trade pages, so no hreflang. Client sites are always in English (strategia/09); the service is in Polish.
// Searches (Porter, Google Ads UK, language pl, checked 4.12.2026):
// - /pl/strony-dla-firm-budowlanych/: "strona internetowa dla firmy budowlanej" ~10, "strona internetowa firmy budowlanej"
//   ~10 (CPC $2.75), "polska firma budowlana uk" ~10. The only Polish trade with measurable demand (strategia/08).
//   Top 10 in the UK: 8 Pinterest pins and pictures from Polish agencies with prices in złoty; no UK service page.
// - /pl/strony-dla-hydraulikow/ and /pl/strony-dla-fachowcow/: no measurable searches for the site phrases, so these pages
//   work for AI answers and for links from the other pages. Customers do search in Polish for the trade itself:
//   "polski hydraulik" ~50, "polski hydraulik londyn" ~30 (CPC ~$10), "polski elektryk londyn" ~10 (CPC ~$25).
// - /pl/strony-dla-dekarzy/ (Porter 8.12.2026, pl, UK and Poland): "strona internetowa dla dekarza", "strona dla dekarza",
//   "polski dekarz", "dekarz uk", "dekarz londyn" all show no measurable searches. Built anyway as the Polish half of
//   /roofing-website-design/ (not paired: the audiences differ), for AI answers and links from /pl/strony-dla-fachowcow/.
// Bartek 4.12: Polish firms get a Polish subpage on their site for free (only on the Polish Tradesbury pages, never in
// English). Prices come from pricing.ts, never typed. First person singular. No in-person meetings. Numbers only with a source.
import { PRICES, planPrice, gbp } from './pricing';
import type { TradeCopy } from './tradesmen';
import type { BUSINESS } from './business';
import { START, hasSetup } from './pricing';

type TradeLinks = Partial<Record<keyof typeof BUSINESS.pages, string>>;

const P = {
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  from: gbp(planPrice('start', true)),
  min: PRICES.minMonthsWithWebsite,
  code: PRICES.codeAfterPayments,
  drop: gbp(PRICES.withWebsiteExtra),
};

const CENSUS = {
  src: 'Spis Digital Royalty: 6266 wizytówek Google w 12 miastach UK, opisany przez TechRadar Pro, listopad 2026',
  url: 'https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date',
};

const PRICE_A = `U mnie ${P.website} jednorazowo, z wizytówką Google w cenie, albo od ${P.from} miesięcznie ${START.pl.plus} w planie, w którym są też hosting, poprawki i obsługa zapytań. Nie jestem płatnikiem VAT, więc to ceny końcowe.`;

/** /pl/strony-dla-fachowcow/: the general Polish trade page; the other two spread it. */
export const FACHOWCY: TradeCopy = {
  meta: {
    title: `Strona internetowa dla fachowca w UK od ${P.website} | Tradesbury`,
    description: `Strona dla polskiego fachowca w UK od ${P.from}/mies. albo ${P.website}: po angielsku dla klientów, z wizytówką Google. Obsługa po polsku.`,
    ogLocale: 'pl_PL',
  },
  cta: 'Zamów bezpłatną diagnozę',
  crumbLabel: 'Okruszki',
  crumbs: { home: 'Strona główna', here: 'Strony dla fachowców' },

  hero: {
    pre: 'Strony dla fachowców · cała UK',
    h1: ['Strona', 'internetowa', 'dla', 'fachowca', 'w', 'UK'],
    mark: 3,
    answer: `Jestem Bartek z Bournemouth. Robię strony dla polskich fachowców w całej UK: elektryków, dekarzy, malarzy, hydraulików i złotych rączek. Rozmawiamy po polsku, a strona jest po angielsku, dla Twoich klientów. ${P.website} jednorazowo z wizytówką Google albo od ${P.from} miesięcznie, gotowa 7 dni od otrzymania materiałów.`,
    cta2: 'Zobacz ceny',
    stat: {
      n: '35%',
      t: 'fachowców z wizytówką w Mapach Google nie ma działającej strony',
      rows: [{ k: 'Hydraulicy', v: '41%' }, { k: 'Elektrycy', v: '38%' }],
      ...CENSUS,
    },
  },

  leads: {
    eyebrow: 'Własne zapytania',
    before: 'Zlecenie z portalu dostaje kilka firm naraz.',
    strong: 'Twoja strona i wizytówka Google wysyłają zapytania tylko do Ciebie,',
    after: 'a zebrane opinie zostają przy Twojej firmie.',
    items: [
      'Domena, wizytówka Google i statystyki są na Ciebie od pierwszego dnia.',
      `Bez rocznej umowy: przy planie ze stroną minimum to ${P.min} miesięcy.`,
      `Po ${P.code} opłatach strona jest Twoja, a abonament spada o ${P.drop}.`,
      'Ceny końcowe: nie jestem płatnikiem VAT.',
    ],
  },

  get: {
    eyebrow: 'Co dostajesz',
    h2: 'Strona, Google i zapytania ustawione razem',
    lead: 'Sama strona rzadko przynosi zlecenia. Ustawiam wszystkie trzy rzeczy, żeby klienci z okolicy Cię znaleźli, a każde zapytanie do Ciebie dotarło, także wtedy, gdy jesteś na robocie.',
    items: [
      { k: 'site', h: 'Strona po angielsku, pod telefon', p: 'Usługi, ceny, obszar i zdjęcia z Twoich robót, z wyraźnym przyciskiem na pierwszym ekranie. Teksty po angielsku piszę ja, z tego, co mi powiesz po polsku, a podstronę po polsku dla polskich klientów dodaję w cenie.' },
      { k: 'google', h: 'Widoczność w Mapach Google', p: 'Wizytówka Google założona i zweryfikowana, z właściwą kategorią, usługami i obszarem, do tego link i kod QR do opinii.' },
      { k: 'enq', h: 'Żadne zapytanie nie ginie', p: 'Formularz, który odpisuje klientowi za Ciebie i od razu daje Ci znać. W planie Wzrost każdy, kogo nie odbierzesz, dostaje SMS z linkiem.' },
    ],
  },

  trades: {
    eyebrow: 'Branże',
    h2: 'Jak każda branża zdobywa zlecenia',
    lead: 'Elektryka szuka się inaczej niż dekarza. Strona i wizytówka są ustawione pod zlecenia, których chcesz więcej.',
    items: [
      { k: 'electrician', ic: 'bolt', h: 'Elektrycy', how: 'Klienci wpisują „electrician near me”, landlordzi szukają kogoś do EICR, a każdy sprawdza, czy masz uprawnienia.', job: 'Fuse board keeps tripping · Reading', p: 'Usługi i uprawnienia wypisane jasno, a wizytówka ustawiona pod „electrician near me”. Wpisuję tylko uprawnienia, które naprawdę masz.' },
      { k: 'roofer', ic: 'roof', h: 'Dekarze', how: 'Zlecenia przychodzą falami: po wichurze dzwonią wszyscy naraz, a przez resztę roku są naprawy i wyceny.', job: 'Storm damage to the roof · Slough', p: 'Naprawy i nowe dachy na osobnych podstronach, a formularz łapie zapytania także po burzy, gdy dzwonią wszyscy naraz.' },
      { k: 'painter', ic: 'wrench', h: 'Malarze i wykończeniówka', how: 'Klient wybiera oczami: ogląda zdjęcia skończonych wnętrz i prosi o wycenę dwie, trzy firmy.', job: 'Repaint a 3-bed house · Luton', p: 'Zdjęcia przed i po, rodzaje prac, które bierzesz, i formularz wyceny ze zdjęciem pomieszczenia.' },
      { k: 'handyman', ic: 'tap', h: 'Złote rączki', how: 'Drobne naprawy na już: klient szuka kogoś blisko, kto szybko przyjedzie i od razu poda orientacyjną cenę.', job: 'Shelves and a dripping tap · Watford', p: 'Lista drobnych napraw z orientacyjnymi cenami i obszar, w którym pracujesz, żeby klient od razu wiedział, czy dojedziesz.' },
    ],
    howK: 'Jak zdobywają zlecenia',
    setK: 'Co ustawiam',
  },

  plans: {
    eyebrow: 'Ceny',
    h2: 'Jedna cena miesięcznie albo jednorazowo',
    lead: `Plany ze stroną zaczynają się od ${P.from} miesięcznie ${START.pl.plus}. Wolisz zapłacić raz? Strona z wizytówką Google kosztuje ${P.website}.`,
    per: '/mies.',
    rec: 'Polecany',
    once: { h: 'Strona jednorazowo', p: 'Wizytówka Google w cenie, strona od razu Twoja.' },
    more: 'Zobacz wszystkie plany i dodatki',
  },

  steps: {
    eyebrow: 'Jak to działa',
    h2: 'Od pierwszej wiadomości do gotowej strony',
    items: [
      { h: 'Wyślij formularz', p: 'Napisz, czym się zajmujesz i gdzie pracujesz. Odpowiadam w ciągu 24 godzin.' },
      { h: 'Krótki brief po polsku', p: 'Około 15 minut online i kilka zdjęć z telefonu. Teksty po angielsku piszę ja.' },
      { h: 'Gotowe w 7 dni', p: 'Strona działa 7 dni od otrzymania materiałów, z dwiema rundami poprawek.' },
      { h: 'Co miesiąc', p: 'Prosty raport po polsku i drobne zmiany, kiedy tylko napiszesz.' },
    ],
  },

  faq: {
    eyebrow: 'Pytania',
    h2: 'O to pytają mnie fachowcy',
    lead: 'Nie ma tu Twojego pytania? Wyślij je w formularzu, odpowiem w ciągu 24 godzin.',
    items: [
      { q: 'Ile kosztuje strona internetowa dla fachowca w UK?', a: PRICE_A },
      { q: 'Słabo mówię po angielsku. Czy to problem?', a: 'Nie. Cała współpraca idzie po polsku: brief, poprawki i raporty. Teksty na stronę piszę po angielsku ja, prostym językiem, jakim mówią Twoi klienci.' },
      { q: 'Czy strona będzie też po polsku?', a: 'Tak, jeśli tego chcesz, i w cenie. Główna strona jest po angielsku, bo zlecenia dają Ci wszyscy mieszkańcy okolicy, a większość szuka po angielsku. Do tego dodaję podstronę po polsku z usługami, obszarem i formularzem, dla polskich klientów.' },
      { q: 'Czym to się różni od Checkatrade albo MyBuilder?', a: 'Na portalu płacisz za miejsce obok innych firm albo za zlecenia, które dostaje kilka firm naraz. Tu zapytania przychodzą prosto do Ciebie przez Twoją stronę i wizytówkę, a opinie zostają przy Twojej firmie.' },
      { q: 'Ile mojego czasu to zajmie?', a: 'Około 15 minut na krótki brief online, potem trochę zdjęć z telefonu i akceptacja projektu. Resztę robię ja.' },
      { q: 'Czy moja firma będzie pierwsza w Google?', a: 'Tego nie obiecam i nikt uczciwy tego nie obieca. Ustawiam wszystko, na co Google patrzy przy lokalnych firmach, a efekty pracy i zapytania widzisz co miesiąc w raporcie.' },
    ],
  },

  contact: {
    eyebrow: 'Bezpłatna diagnoza',
    h2: 'Zacznij od bezpłatnej diagnozy',
    lead: 'Nagrywam 10-minutowy film i przygotowuję jedną stronę: Twoja wizytówka Google, miejsce w Mapach, 3 konkurentów i 3 rzeczy do poprawy na początek. Za darmo, po polsku.',
    ticks: ['Odpowiedź w 24 godziny', 'Bez zobowiązań', 'Po polsku'],
    title: 'Twoja bezpłatna diagnoza',
    reply: 'Odpowiedź w 24 godziny',
    legend: 'Czego potrzebujesz?',
    needs: [
      { v: 'checkup', t: 'Bezpłatna diagnoza' },
      { v: 'website', t: 'Nowa strona' },
      { v: 'gbp', t: 'Wizytówka Google' },
      { v: 'other', t: 'Pytanie' },
    ],
    trade: 'Branża i miasto',
    tradePh: 'np. elektryk, Southampton',
    send: 'Wyślij zapytanie',
  },

  facts: [
    { n: P.website, k: 'jednorazowo, wizytówka Google w cenie' },
    { n: `${P.from}/mies.`, k: `w planie, ${START.pl.tag}` },
    { n: '7 dni', k: 'od materiałów do gotowej strony' },
  ],
  mock: {
    label: 'Przykładowa strona',
    brand: 'Your business',
    ic: 'bolt',
    h: 'Electrician in Poole, booked this week',
    p: 'Fault finding, rewires and EV chargers. Free quotes within a day.',
    s: [{ ic: 'bolt', t: 'Fault finding' }, { ic: 'wrench', t: 'Rewires' }, { ic: 'clock', t: 'Same week' }],
    area: 'Covering Poole & Bournemouth',
    btn: 'Get a quote',
    rating: '5.0 on Google',
    toastK: 'Nowe zapytanie',
    toastV: 'Wymiana rozdzielnicy · Poole',
  },
  strip: ['Elektrycy', 'Hydraulicy', 'Budowlańcy', 'Dekarze', 'Malarze', 'Złote rączki', 'Glazurnicy', 'Ogrodnicy'],
  compare: {
    h3: 'Portal czy własna strona?',
    cols: ['Portale ze zleceniami', 'Twoja strona i wizytówka Google'],
    rows: [
      ['Kto dostaje zapytanie', 'Często kilka firm naraz', 'Tylko Ty'],
      ['Za co płacisz', 'Za miejsce albo za każde zlecenie', 'Jedna cena miesięcznie, bez względu na liczbę zapytań'],
      ['Twoje opinie', 'Zostają na portalu', 'Na Twojej wizytówce Google'],
      ['Gdy przestajesz płacić', 'Profil cichnie', 'Domena i wizytówka zostają Twoje'],
    ],
  },
  flow: {
    eyebrow: 'Nieodebrane telefony',
    h2: 'Co się dzieje, gdy nie możesz odebrać',
    lead: 'Zwykły dzień pracy w planie Wzrost. Wybierz moment albo obejrzyj po kolei. Wiadomości do klientów są po angielsku, tak jak strona.',
    label: 'Przykładowy scenariusz',
    steps: [
      { t: '10:14', h: 'Telefon, którego nie odbierzesz', p: 'Jesteś na drabinie. Klient dzwoni raz i zwykle próbuje u następnej firmy.', k: 'call', a: 'Missed call', b: '07700 900123' },
      { t: '10:15', h: 'Klient od razu dostaje SMS', p: 'SMS z linkiem wychodzi sam, więc klient czeka na Ciebie, zamiast dzwonić dalej.', k: 'sms', a: "Sorry I missed your call. Tell me what you need here and I'll get back to you today.", b: 'Describe the job' },
      { t: '10:21', h: 'Zapytanie przychodzi ze zdjęciem', p: 'Rodzaj pracy, adres i zdjęcie trafiają do jednej skrzynki i na Twój telefon.', k: 'enq', a: 'New enquiry', b: 'Sockets tripping in the kitchen. Photo attached.' },
      { t: 'Piątek', h: 'Prośba o opinię wychodzi sama', p: 'Po zleceniu klient dostaje uprzejmą prośbę o opinię, więc Twoja ocena w Google rośnie.', k: 'review', a: 'Leave a review', b: 'Came the same week and sorted it fast.' },
    ],
  },
  calc: {
    h3: 'Ile zleceń pokrywa pierwszy rok?',
    label: 'Twój średni zysk z jednego zlecenia',
    plan: 'Plan',
    year: 'Pierwszy rok w planie',
    yearNote: hasSetup ? 'opłata startowa + 12 opłat miesięcznych' : '12 opłat miesięcznych',
    jobs: ['zlecenie w roku', 'zlecenia w roku', 'zleceń w roku'] as string[],
    every: 'mniej więcej jedno co',
    months: ['miesiąc', 'miesiące', 'miesięcy'] as string[],
    note: 'Prosty rachunek z Twoją liczbą, nie obietnica zleceń.',
    value: 150,
  },
  pagesUi: { browser: 'twojafirma.co.uk', label: 'Podgląd podstrony' },

  links: {
    pricing: 'Cennik', payMonthly: 'Strona w abonamencie', smallBusiness: 'Strona dla małej firmy', webDesign: 'Tworzenie stron internetowych', gbp: 'Wizytówka Google',
    electricianSeo: 'Pozycjonowanie dla elektryków', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  } as TradeLinks,
  tradeLinks: {
    tradesmenPl: 'Strony dla fachowców',
    plumbersPl: 'Strony dla hydraulików',
    constructionPl: 'Strony dla firm budowlanych',
    roofersPl: 'Strony dla dekarzy',
  } as TradeLinks,
  footerDesc: 'Strony, wizytówki Google i obsługa zapytań dla polskich fachowców i małych firm w UK.',
};

/** /pl/strony-dla-hydraulikow/ */
export const HYDRAULICY: TradeCopy = {
  ...FACHOWCY,
  example: { text: 'Zobacz działający przykład: strona hydraulika z wyceną, opiniami i asystentem', href: '/pl/przyklady/strona-hydraulika/' },
  meta: {
    title: `Strona internetowa dla hydraulika w UK od ${P.website} | Tradesbury`,
    description: `Strona dla polskiego hydraulika w UK od ${P.from}/mies.: po angielsku, z wizytówką Google pod „plumber near me” i formularzem na awarie.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Strony dla hydraulików' },
  hero: {
    ...FACHOWCY.hero,
    pre: 'Strony dla hydraulików · cała UK',
    h1: ['Strona', 'internetowa', 'dla', 'hydraulika', 'w', 'UK'],
    mark: 3,
    answer: `Jestem Bartek z Bournemouth. Robię strony dla polskich hydraulików w całej UK: stronę po angielsku pod telefon, wizytówkę Google, która przynosi telefony z „plumber near me”, i formularz, który przyjmie zgłoszenie, gdy leżysz pod zlewem. Obsługa po polsku, ${P.website} jednorazowo albo od ${P.from} miesięcznie.`,
    stat: {
      n: '41%',
      t: 'hydraulików z wizytówką w Mapach Google nie ma działającej strony',
      rows: [{ k: 'Hydraulicy', v: '41%' }, { k: 'Wszystkie branże', v: '35%' }],
      ...CENSUS,
    },
  },
  leads: {
    ...FACHOWCY.leads,
    before: 'Pilne zlecenie bierze ten, kto pierwszy odpowie.',
    strong: 'Strona i wizytówka, które przyjmują zgłoszenie za Ciebie,',
    after: 'trzymają to zlecenie przy Tobie, gdy masz zajęte ręce.',
  },
  get: {
    ...FACHOWCY.get,
    h2: 'Strona hydraulika, która przynosi telefony i zgłoszenia',
    items: [
      { k: 'site', h: 'Awarie na pierwszym ekranie', p: 'Przecieki, zatkane odpływy i zepsute bojlery na samej górze, z obszarem, w którym pracujesz, i wyraźnym przyciskiem. Szybka na telefonie, bo tam ludzie szukają w nerwach.' },
      { k: 'google', h: 'Widoczność na „plumber near me”', p: 'Wizytówka Google założona i zweryfikowana, z właściwymi kategoriami, usługami i obszarem, do tego link i kod QR do opinii.' },
      { k: 'enq', h: 'Żadne zgłoszenie nie ginie pod zlewem', p: 'Formularz, który odpisuje za Ciebie i przyjmuje zdjęcie usterki. W planie Wzrost każdy, kogo nie odbierzesz, dostaje SMS z linkiem.' },
    ],
  },
  trades: {
    eyebrow: 'Podstrony',
    h2: 'Osobna podstrona na każdy rodzaj zleceń',
    lead: 'Klienci szukają konkretnej usługi, nie „hydraulika”. Każda usługa ma swoją podstronę, żeby Google mógł Cię do niej dopasować.',
    howK: 'Czego szukają klienci',
    setK: 'Co jest na podstronie',
    items: [
      { k: 'emergency', ic: 'clock', h: 'Awarie', how: 'O siódmej rano, z wodą na podłodze, wpisują „emergency plumber near me” i dzwonią do pierwszego, który odbierze.', job: 'Burst pipe in the airing cupboard · Reading', p: 'Przecieki i pęknięte rury, z informacją, jak szybko dojeżdżasz i gdzie pracujesz.' },
      { k: 'boiler', ic: 'bolt', h: 'Bojlery i ogrzewanie', how: 'Brak ciepłej wody, kod błędu na bojlerze albo zaległy serwis. Zanim zadzwonią, sprawdzają rejestrację Gas Safe.', job: 'Boiler showing F28, no heating · Slough', p: 'Serwis, naprawy i montaż. Jeśli masz rejestrację Gas Safe, Twój numer trafia na stronę.' },
      { k: 'bathroom', ic: 'tapDrop', h: 'Łazienki i kuchnie', how: 'Prace planowane z wyprzedzeniem: klient ogląda skończone łazienki i prosi o wycenę dwóch, trzech hydraulików.', job: 'New bathroom suite, quote please · Maidenhead', p: 'Skończone realizacje ze zdjęciami i formularz wyceny, który zadaje właściwe pytania.' },
      { k: 'areas', ic: 'pin', h: 'Miejscowości', how: 'Dopisują miasto: „plumber Wokingham”, „boiler repair Reading”. Na takie wyszukiwania pokazuje się podstrona dla każdego miasta.', job: 'Leaking radiator valve · Wokingham', p: 'Miasta, w których pracujesz, opisane dla ludzi stamtąd, a nie kopiowane strona po stronie.' },
    ],
  },
  faq: {
    ...FACHOWCY.faq,
    h2: 'O to pytają mnie hydraulicy',
    items: [
      { q: 'Ile kosztuje strona internetowa dla hydraulika w UK?', a: PRICE_A },
      { q: 'Nie odbieram, kiedy jestem na robocie. Co z tymi telefonami?', a: 'Strona przyjmuje zgłoszenia na piśmie i od razu odpisuje, więc klient nie dzwoni do następnego hydraulika. W planie Wzrost każdy nieodebrany telefon dostaje SMS z linkiem, w którym klient opisuje, czego potrzebuje.' },
      { q: 'Czy Polacy w UK szukają hydraulika po polsku?', a: 'Tak. W Google w UK „polski hydraulik” ma około 50 wyszukiwań miesięcznie, a „polski hydraulik londyn” około 30 (dane Google Ads, sprawdzone 4 grudnia 2026). Na pierwszej stronie wyników dla Londynu są głównie ogłoszenia i Facebook. Dlatego do strony po angielsku dodaję w cenie podstronę po polsku.' },
      { q: 'Czy możesz dodać mój numer Gas Safe?', a: 'Tak. Jeśli masz rejestrację Gas Safe, numer i link do jego sprawdzenia trafiają na stronę. Wpisuję tylko rejestracje, które naprawdę masz.' },
      { q: 'Słabo mówię po angielsku. Czy to problem?', a: FACHOWCY.faq.items[1].a },
      { q: 'Checkatrade czy własna strona: co lepsze dla hydraulika?', a: 'To dwie różne rzeczy. Na portalu płacisz za miejsce albo za zlecenia, często dzielone z innymi firmami. Własna strona i wizytówka wysyłają zapytania tylko do Ciebie, a opinie zostają Twoje. Wielu hydraulików przez jakiś czas korzysta z obu.' },
      { q: 'Jak szybko pojawię się w Mapach Google?', a: 'Weryfikacja wizytówki trwa zwykle od kilku dni do kilku tygodni i decyduje o niej Google. Wspinanie się w wynikach to tygodnie albo miesiące. Nie obiecuję miejsca w pierwszej trójce, a postępy widzisz w miesięcznym raporcie.' },
    ],
  },
  mock: {
    ...FACHOWCY.mock,
    ic: 'tapDrop',
    h: 'Emergency plumber in Poole, out within the hour',
    p: 'Leaks, boilers and blocked drains. Gas Safe registered engineers.',
    s: [{ ic: 'tapDrop', t: 'Leaks' }, { ic: 'bolt', t: 'Boilers' }, { ic: 'clock', t: '24/7' }],
    toastV: 'Bojler nie grzeje · Poole',
  },
  strip: ['Awarie', 'Bojlery', 'Przecieki', 'Udrażnianie', 'Łazienki', 'Ogrzewanie', 'Gas Safe'],
  flow: {
    ...FACHOWCY.flow,
    steps: [
      { t: '07:52', h: 'Telefon, którego nie odbierzesz', p: 'Leżysz pod zlewem u innego klienta. Ten ma wodę na podłodze i długo nie poczeka.', k: 'call', a: 'Missed call', b: '07700 900456' },
      { t: '07:53', h: 'Klient od razu dostaje SMS', p: 'SMS z linkiem wychodzi sam, więc klient wysyła Ci szczegóły, zamiast dzwonić do następnego hydraulika.', k: 'sms', a: "Sorry I missed your call. Send me a photo of the leak here and I'll call you back shortly.", b: 'Send the details' },
      { t: '07:58', h: 'Zgłoszenie przychodzi ze zdjęciem', p: 'Gdzie cieknie, adres i zdjęcie trafiają do jednej skrzynki i na Twój telefon.', k: 'enq', a: 'New enquiry', b: 'Pipe leaking under the kitchen sink. Photo attached.' },
      { t: 'Następny dzień', h: 'Prośba o opinię wychodzi sama', p: 'Po zleceniu klient dostaje uprzejmą prośbę o opinię, więc Twoja ocena w Google rośnie.', k: 'review', a: 'Leave a review', b: 'Came within the hour and fixed the leak.' },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. hydraulik, Poole' },
  links: {
    pricing: 'Cennik', payMonthly: 'Strona w abonamencie', webDesign: 'Tworzenie stron internetowych', gbp: 'Wizytówka Google',
    plumberSeo: 'Pozycjonowanie dla hydraulików', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  } as TradeLinks,
};

/** /pl/strony-dla-firm-budowlanych/: the one Polish trade with measurable searches. */
export const BUDOWLANKA: TradeCopy = {
  ...FACHOWCY,
  meta: {
    title: `Strona dla firmy budowlanej w UK od ${P.website} | Tradesbury`,
    description: `Strona dla polskiej firmy budowlanej w UK: realizacje ze zdjęciami, formularz wyceny i wizytówka Google. Obsługa po polsku. ${P.website} albo ${P.from}/mies.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Strony dla firm budowlanych' },
  hero: {
    ...FACHOWCY.hero,
    pre: 'Strony dla firm budowlanych · cała UK',
    h1: ['Strona', 'internetowa', 'dla', 'firmy', 'budowlanej', 'w', 'UK'],
    mark: 4,
    answer: `Jestem Bartek z Bournemouth. Robię strony dla polskich firm budowlanych i remontowych w całej UK: realizacje ze zdjęciami, formularz wyceny, który sam przypomina o odpowiedzi, i wizytówkę Google. Strona jest po angielsku, dla Twoich klientów, a współpraca po polsku. ${P.website} jednorazowo albo od ${P.from} miesięcznie.`,
    stat: {
      n: '846 000',
      t: 'małych i średnich firm budowlanych działało w UK na początku 2026 roku',
      rows: [{ k: 'Udział wśród wszystkich MŚP w UK', v: '15%' }],
      src: 'Department for Business and Trade, Business population estimates for the UK and regions 2026, 5 listopada 2026',
      url: 'https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release',
    },
  },
  leads: {
    ...FACHOWCY.leads,
    before: 'Duże zlecenia zaczynają się od wyceny, a wyceny cichną, gdy nikt o nie nie dopyta.',
    strong: 'Twoja strona pokazuje robotę, przyjmuje zapytanie i przypomina Ci o odpowiedzi,',
    after: 'więc mniej wycen przepada.',
  },
  get: {
    ...FACHOWCY.get,
    h2: 'Strona firmy budowlanej, która zdobywa wyceny',
    items: [
      { k: 'site', h: 'Realizacje pokazane jak należy', p: 'Skończone budowy i remonty ze zdjęciami, rodzaje prac i miejsca, w których pracujesz. Czytelne na telefonie, bo tam klient zagląda najpierw.' },
      { k: 'google', h: 'Widoczność u ludzi z okolicy', p: 'Wizytówka Google założona i zweryfikowana pod wyszukiwania typu „builder near me”, z usługami, obszarem i linkiem do opinii.' },
      { k: 'enq', h: 'Wyceny, o które ktoś dopyta', p: 'Formularz wyceny, który zadaje właściwe pytania. W planie Wzrost po każdej wycenie wychodzi przypomnienie do klienta, a Ty dostajesz przypomnienie o telefonie.' },
    ],
  },
  trades: {
    eyebrow: 'Podstrony',
    h2: 'Ustawione pod zlecenia, których chcesz więcej',
    lead: 'Rozbudowy, remonty, wykończenia czy prace ziemne: każdy rodzaj zleceń ma swoją podstronę, żeby Google mógł dopasować Cię do wyszukiwania.',
    items: [
      { k: 'projects', ic: 'bricks', h: 'Realizacje', p: 'Zdjęcia przed i po z kilkoma prostymi zdaniami o każdej robocie. Tylko prawdziwe zlecenia, za zgodą klienta.' },
      { k: 'services', ic: 'wrench', h: 'Usługi', p: 'Extensions, loft conversions, remonty czy dachy, każda usługa na osobnej podstronie z opisem, co obejmuje.' },
      { k: 'quote', ic: 'mail', h: 'Formularz wyceny', p: 'Rodzaj prac, przybliżona wielkość, zdjęcia i termin, żeby Twoja pierwsza odpowiedź mogła być konkretna.' },
      { k: 'areas', ic: 'pin', h: 'Obszar działania', p: 'Miasta, w których pracujesz, opisane dla ludzi stamtąd, a nie kopiowane strona po stronie.' },
    ],
  },
  faq: {
    ...FACHOWCY.faq,
    h2: 'O to pytają mnie firmy budowlane',
    items: [
      { q: 'Ile kosztuje strona internetowa dla firmy budowlanej w UK?', a: PRICE_A },
      { q: 'Co musi mieć strona firmy budowlanej?', a: 'Realizacje ze zdjęciami przed i po, listę usług z osobną podstroną dla każdej, obszar działania, opinie klientów i formularz wyceny, który pyta o rodzaj prac, wielkość i termin. Do tego wizytówka Google i działanie na telefonie, bo tam klient zagląda najpierw.' },
      { q: 'Mam dużo zdjęć z budów w telefonie. Wykorzystasz je?', a: 'Tak. Wyślij je takie, jakie są, a ja wybiorę najlepsze, przytnę je i zadbam, żeby szybko się ładowały. Wystarczy kilka zdań o każdej robocie, po polsku.' },
      { q: 'Słabo mówię po angielsku. Czy to problem?', a: FACHOWCY.faq.items[1].a },
      { q: 'Czy strona będzie też po polsku?', a: FACHOWCY.faq.items[2].a },
      { q: 'Mam już stronę, która nic nie przynosi. Co wtedy?', a: 'Zaczynam od bezpłatnej diagnozy, żeby zobaczyć, co zatrzymuje klientów. Jeśli problemem jest sama strona, przeniosę ją z Wixa, WordPressa albo Yell w cenie nowej strony.' },
      { q: 'Czy moja firma będzie pierwsza w Google?', a: 'Tego nie obiecam i nikt uczciwy tego nie obieca. Ustawiam wszystko, na co Google patrzy przy lokalnych firmach budowlanych, a efekty pracy i zapytania widzisz co miesiąc w raporcie.' },
    ],
  },
  mock: {
    ...FACHOWCY.mock,
    ic: 'bricks',
    h: 'Extensions and renovations in Bournemouth',
    p: 'Single and double storey extensions, lofts and full renovations, priced room by room.',
    s: [{ ic: 'bricks', t: 'Extensions' }, { ic: 'roof', t: 'Lofts' }, { ic: 'wrench', t: 'Renovations' }],
    toastV: 'Wycena rozbudowy · Christchurch',
  },
  calc: { ...FACHOWCY.calc, value: 1500 },
  strip: ['Rozbudowy', 'Poddasza', 'Remonty', 'Nowe domy', 'Prace ziemne', 'Dachy', 'Kuchnie'],
  flow: {
    ...FACHOWCY.flow,
    eyebrow: 'Wyceny, o które ktoś dopyta',
    h2: 'Co się dzieje po wysłaniu wyceny',
    lead: 'Zwykły tydzień w planie Wzrost. Wybierz moment albo obejrzyj po kolei. Wiadomości do klientów są po angielsku, tak jak strona.',
    steps: [
      { t: 'Pon 09:02', h: 'Zapytanie ze zdjęciami', p: 'Formularz wyceny pyta o rodzaj prac, przybliżoną wielkość, zdjęcia i termin, więc wiesz, co wyceniasz.', k: 'enq', a: 'New enquiry', b: 'Rear extension, about 4 x 5 m. Photos attached.' },
      { t: 'Pon 18:30', h: 'Wysyłasz wycenę', p: 'Wyceniasz wieczorem i wysyłasz tak jak zawsze.', k: 'sms', a: 'Your quote for the rear extension is ready. Any questions, just reply here.', b: 'View quote' },
      { t: 'Czw 09:00', h: 'Przypomnienie wychodzi samo', p: 'Jeśli klient milczy, dostaje uprzejme przypomnienie, a Ty przypomnienie, żeby zadzwonić.', k: 'call', a: 'Reminder: call back', b: 'Rear extension · Christchurch' },
      { t: 'Czw 11:40', h: 'Klient odpisuje', p: 'Wyceny, które by ucichły, zamieniają się w rozmowę, a potem w zlecenie.', k: 'reply', a: 'New reply', b: 'Thanks for checking in. Could you start in March?' },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. remonty, Bournemouth' },
};

/** /pl/strony-dla-dekarzy/: no measurable Polish searches (Porter 8.12); works for AI answers and internal links. */
export const DEKARZE: TradeCopy = {
  ...FACHOWCY,
  meta: {
    title: `Strona internetowa dla dekarza w UK od ${P.website} | Tradesbury`,
    description: `Strona dla polskiego dekarza w UK od ${P.from}/mies.: po angielsku, z podstronami na naprawy, płaskie dachy i rynny oraz wizytówką Google.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Strony dla dekarzy' },
  hero: {
    ...FACHOWCY.hero,
    pre: 'Strony dla dekarzy · cała UK',
    h1: ['Strona', 'internetowa', 'dla', 'dekarza', 'w', 'UK'],
    mark: 3,
    answer: `Jestem Bartek z Bournemouth. Robię strony dla polskich dekarzy w całej UK: po angielsku, z osobnymi podstronami na naprawy, nowe dachy i płaskie dachy, z formularzem, który prosi klienta o zdjęcia dachu, i z wizytówką Google pod „roofer near me”. Obsługa po polsku, ${P.website} jednorazowo albo od ${P.from} miesięcznie.`,
    stat: {
      n: '35%',
      t: 'fachowców z wizytówką w Mapach Google nie ma działającej strony',
      rows: [{ k: 'Hydraulicy', v: '41%' }, { k: 'Elektrycy', v: '38%' }, { k: 'Wszystkie branże', v: '35%' }],
      ...CENSUS,
    },
  },
  leads: {
    ...FACHOWCY.leads,
    before: 'Po wichurze wszyscy z obsuniętą dachówką dzwonią naraz.',
    strong: 'Strona, która przyjmuje zgłoszenie na piśmie i ze zdjęciami,',
    after: 'trzyma to zlecenie przy Tobie, gdy jesteś na dachu.',
  },
  get: {
    ...FACHOWCY.get,
    h2: 'Strona dekarza, która przynosi wyceny, a nie tylko odwiedziny',
    items: [
      { k: 'site', h: 'Twoje dachy, nie zdjęcia z banku', p: 'Skończone realizacje ze zdjęciami przed i po, gwarancje, które dajesz, i obszar, w którym pracujesz. Szybka na telefonie.' },
      { k: 'google', h: 'Widoczność na „roofer near me”', p: 'Wizytówka Google założona i zweryfikowana, z kategoriami dekarskimi, wszystkimi usługami i obszarem, do tego link i kod QR do opinii.' },
      { k: 'enq', h: 'Zapytania ze zdjęciami dachu', p: 'Formularz pyta o problem, rodzaj dachu i prosi o kilka zdjęć, więc odróżnisz naprawę od wymiany, zanim wejdziesz na drabinę.' },
    ],
  },
  trades: {
    eyebrow: 'Podstrony',
    h2: 'Osobna podstrona na każdy rodzaj prac dekarskich',
    lead: 'Klienci w UK wpisują konkretną robotę: „roof leak repair”, „flat roof replacement”, „new fascias”. Każda usługa ma swoją podstronę, żeby Google mógł Cię do niej dopasować.',
    howK: 'Czego szukają klienci',
    setK: 'Co jest na podstronie',
    items: [
      { k: 'repairs', ic: 'roof', h: 'Naprawy i przecieki', how: 'Rano po wichurze wszyscy wpisują „roof leak repair” naraz. Robotę dostaje dekarz, który odpowie pierwszy.', job: 'Slipped tiles over the porch · Swindon', p: 'Obsunięte dachówki, przecieki i szkody po wichurze, z informacją, jak szybko przyjeżdżasz.' },
      { k: 'flat', ic: 'bricks', h: 'Płaskie dachy', how: 'Dobudówki i garaże: klienci szukają po nazwie systemu, EPDM albo GRP, i chcą zobaczyć gwarancję.', job: 'Garage flat roof keeps leaking · Oxford', p: 'EPDM, GRP albo papa: systemy, które kładziesz, gwarancja i zdjęcia skończonych robót.' },
      { k: 'fascias', ic: 'wrench', h: 'Podbitki, deski czołowe i rynny', how: 'Małe, szybkie zlecenia zamawiane z telefonu: przelewająca się rynna albo spróchniała deska czołowa widziana z ogrodu.', job: 'Gutter overflowing at the back · Didcot', p: 'Mniejsze zlecenia, które wypełniają kalendarz, z formularzem pytającym o długość domu i zdjęcie.' },
      { k: 'areas', ic: 'pin', h: 'Miejscowości', how: 'Dopisują miasto: „roofer Abingdon”, „flat roof Oxford”. Na takie wyszukiwania pokazuje się podstrona dla każdego miasta.', job: 'Loose ridge tiles · Abingdon', p: 'Miasta, w których pracujesz, opisane dla ludzi stamtąd, a nie kopiowane strona po stronie.' },
    ],
  },
  faq: {
    ...FACHOWCY.faq,
    h2: 'O to pytają mnie dekarze',
    items: [
      { q: 'Ile kosztuje strona internetowa dla dekarza w UK?', a: PRICE_A },
      { q: 'Czy strona będzie moja?', a: `Tak. Domena, wizytówka Google i analityka są na Ciebie od pierwszego dnia. Przy zakupie jednorazowym kod strony jest Twój od razu, a w abonamencie po ${P.code} opłatach, po których abonament spada o ${P.drop} miesięcznie.` },
      { q: 'Czy możesz pokazać moje gwarancje i członkostwa?', a: 'Tak. Gwarancje ubezpieczeniowe, gwarancje producentów i organizacje branżowe, np. NFRC, trafiają na stronę z linkiem do sprawdzenia, jeśli taki istnieje. Wpisuję tylko to, co naprawdę masz.' },
      { q: 'Słabo mówię po angielsku. Czy to problem?', a: FACHOWCY.faq.items[1].a },
      { q: 'Jak szybko pojawię się w Mapach Google?', a: 'Weryfikacja wizytówki trwa zwykle od kilku dni do kilku tygodni i decyduje o niej Google. Wspinanie się w wynikach to tygodnie albo miesiące. Nie obiecuję miejsca w pierwszej trójce, a postępy widzisz w miesięcznym raporcie.' },
    ],
  },
  mock: {
    ...FACHOWCY.mock,
    ic: 'roof',
    h: 'Roofer in Bristol, repairs this week',
    p: 'Leaks, flat roofs and fascias. Free quotes from photos within a day.',
    s: [{ ic: 'roof', t: 'Repairs' }, { ic: 'bricks', t: 'Flat roofs' }, { ic: 'wrench', t: 'Fascias' }],
    toastV: 'Przeciek po wichurze · Bristol',
  },
  calc: { ...FACHOWCY.calc, value: 400 },
  strip: ['Naprawy dachów', 'Szkody po wichurze', 'Nowe dachy', 'Płaskie dachy', 'EPDM i GRP', 'Podbitki', 'Rynny', 'Kominy'],
  flow: {
    ...FACHOWCY.flow,
    steps: [
      { t: '10:15', h: 'Telefon, którego nie odbierzesz', p: 'Jesteś na dachu dwie ulice dalej. Klientowi po nocnej wichurze cieknie przez sufit w sypialni.', k: 'call', a: 'Missed call', b: '07700 900321' },
      { t: '10:16', h: 'Klient od razu dostaje SMS', p: 'SMS z linkiem wychodzi sam, więc klient wysyła zdjęcia, zamiast dzwonić do następnego dekarza.', k: 'sms', a: "Sorry I missed your call. Send me a few photos of the roof here and I'll call you back today.", b: 'Send photos' },
      { t: '10:31', h: 'Zgłoszenie przychodzi ze zdjęciami', p: 'Adres, rodzaj dachu i trzy zdjęcia trafiają do jednej skrzynki i na Twój telefon, więc wyceniasz, zanim pojedziesz.', k: 'enq', a: 'New enquiry', b: 'Leak over the bay window after the storm. 3 photos attached.' },
      { t: 'Za tydzień', h: 'Prośba o opinię wychodzi sama', p: 'Po zleceniu klient dostaje uprzejmą prośbę o opinię, więc Twoja ocena w Google rośnie.', k: 'review', a: 'Leave a review', b: 'Came out the same day and found the slipped tiles.' },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. dekarz, Bristol' },
  links: {
    pricing: 'Cennik', payMonthly: 'Strona w abonamencie', webDesign: 'Tworzenie stron internetowych', gbp: 'Wizytówka Google',
    roofingSeo: 'Pozycjonowanie dla dekarzy', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  } as TradeLinks,
};
