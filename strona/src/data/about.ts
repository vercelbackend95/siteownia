// Every word on /o-mnie/ and /en/about/ (a page pair, hreflang). PL and EN are written separately, not translated.
// First person singular: Bartek works alone. No in-person meetings anywhere on the page: Bournemouth, online across
// the UK. Prices come from pricing.ts, never typed. Facts only: nothing here about Bartek's past that he has not given.
//
// `story` is Bartek's own story, written from what he gave on 4.12 (from Poland, lives in Bournemouth, built websites
// before, started Tradesbury because he enjoys the work) (strategia: "imię, nazwisko, historia, dlaczego to studio"). While it is
// empty the "Moja historia" section does not render. Fill it with 2–4 short paragraphs, nothing invented.
import { PRICES, gbp } from './pricing';
import type { Lang } from './business';

const P = {
  min: PRICES.minMonthsWithWebsite,
  notice: PRICES.noticeDaysWithoutWebsite,
  code: PRICES.codeAfterPayments,
  drop: gbp(PRICES.withWebsiteExtra),
};

const pl = {
  meta: {
    title: 'O mnie: Bartek, web designer z Bournemouth | Tradesbury',
    description: 'Jestem Bartek i sam prowadzę Tradesburyę: robię małym firmom w UK stronę, wizytówkę Google i system zapytań. Po polsku albo po angielsku, z Bournemouth, zdalnie w całej UK.',
    ogLocale: 'pl_PL',
  },
  cta: 'Napisz do mnie',
  crumbLabel: 'Ścieżka',
  crumbs: { home: 'Strona główna', here: 'O mnie' },

  hero: {
    pre: 'O mnie · Tradesbury Web Design',
    h1: ['Jestem', 'Bartek.', 'Każdą', 'stronę', 'robię', 'sam.'],
    mark: 5,
    answer: 'Prowadzę Tradesburyę w Bournemouth jako jednoosobowa firma. Robię małym firmom w UK stronę, wizytówkę Google i system, który łapie każde zapytanie. Kiedy do mnie piszesz, odpisuje ta sama osoba, która potem wykonuje pracę.',
    cta2: 'Zobacz cennik',
    facts: ['Mieszkam i pracuję w Bournemouth', 'Po polsku i po angielsku', 'Zdalnie w całej UK'],
  },

  why: {
    eyebrow: 'Dlaczego Tradesbury',
    before: 'Chcę, żeby mała firma wiedziała, za co płaci, a wszystko, co ma w internecie,',
    strong: 'należało do niej.',
    after: '',
    items: [
      'Ceny są na stronie i są końcowe: nie jestem płatnikiem VAT.',
      'Domena, wizytówka Google i analityka są na Ciebie od pierwszego dnia.',
      `Bez umowy na 12 miesięcy: minimum ${P.min} miesięcy ze stroną, ${P.notice} dni wypowiedzenia bez strony.`,
      `Po ${P.code} opłatach strona jest Twoja, a abonament spada o ${P.drop}.`,
      'Nie obiecuję „pierwszego miejsca w Google”. Obiecuję robotę, którą widać w raporcie.',
    ],
  },

  how: {
    eyebrow: 'Jak pracuję',
    h2: 'Jedna osoba od pierwszej wiadomości do raportu',
    lead: 'Nie ma tu działu sprzedaży ani przekazywania sprawy dalej. Wiesz, kto robi Twoją stronę, i piszesz prosto do niego.',
    items: [
      { k: 'one', h: 'Ta sama osoba od początku do końca', p: 'Brief, projekt, teksty, wizytówka Google i poprawki to moja praca. Niczego nie tłumaczysz dwa razy.' },
      { k: 'write', h: 'Piszesz, a ja odpisuję w 24 godziny', p: 'Wszystko jest na piśmie, w formularzu albo w wiadomości. Nic nie ginie między telefonami, a Ty masz historię ustaleń.' },
      { k: 'lang', h: 'Po polsku albo po angielsku', p: 'Rozmawiamy w języku, który wolisz. Strona Twojej firmy jest po angielsku, bo tak szukają Cię klienci w okolicy, a jeśli obsługujesz też Polaków, dodaję w cenie podstronę po polsku.' },
      { k: 'report', h: 'Co miesiąc pokazuję, co zrobiłem', p: 'Prosty raport: skąd przyszły zapytania, co zmieniłem na stronie i w wizytówce, co robię dalej.' },
    ],
  },

  name: {
    eyebrow: 'Skąd nazwa',
    h2: 'Tradesbury, czyli miasteczko fachowców',
    lead: 'Brzmi jak angielskie miasteczko, takie jak Salisbury czy Shaftesbury. „Trades” to po angielsku fachowcy, a „-bury” to dawna końcówka nazw angielskich miejscowości. Czyli miejsce, w którym fachowcy mają swoje strony.',
    a: 'Trades', aK: 'po angielsku: fachowcy',
    b: 'bury', bK: 'jak w Salisbury czy Shaftesbury',
  },

  story: {
    eyebrow: 'Moja historia',
    h2: 'Jak to się zaczęło',
    paras: [
      'Pochodzę z Polski, a mieszkam i pracuję w Bournemouth. Strony internetowe robiłem już wcześniej, a Tradesburyę założyłem z prostego powodu: lubię tę robotę. Lubię wziąć firmę, której w internecie prawie nie widać, i poukładać jej stronę, wizytówkę Google i zapytania tak, żeby klient mógł ją znaleźć i od razu napisać.',
      'Na co dzień żyję między dwoma językami i to widać w tym, co robię. Z Tobą mogę rozmawiać po polsku, a stronę piszę po angielsku, dla Twoich klientów w okolicy. Stąd też nazwa: angielskie „site” i polska „pracownia” w jednym słowie.',
      'Pracuję sam, więc nie obiecuję więcej, niż sam zrobię. Za to każdą stronę, którą oddaję, znam od pierwszej linijki, i to do mnie piszesz, kiedy trzeba coś zmienić.',
    ] as string[],
  },

  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o to, jak pracuję',
    lead: 'Nie widzisz swojego? Napisz w formularzu, a odpowiem w ciągu 24 godzin.',
    ask: 'Zadaj pytanie',
    items: [
      { q: 'Czy naprawdę pracujesz sam?', a: 'Tak. Tradesbury to jednoosobowa firma: rozmowę, projekt, teksty, wizytówkę Google i comiesięczny raport robię ja. Dlatego w budowie mam jednocześnie najwyżej dwie strony, a odpowiedź na nowe zapytanie ma pierwszeństwo.' },
      { q: 'Gdzie jesteś i czy pracujesz z firmami spoza Bournemouth?', a: 'Mieszkam i pracuję w Bournemouth w Dorset. Pracuję zdalnie z firmami w całej UK: brief, projekt i poprawki idą online, więc odległość nie ma znaczenia.' },
      { q: 'Dlaczego wolisz wiadomości od telefonu?', a: 'Żeby żadne zapytanie nie zginęło. Wszystko jest zapisane, od razu dostajesz automatyczne potwierdzenie, a moją odpowiedź w ciągu 24 godzin.' },
      { q: 'Co będzie ze stroną, jeśli przestaniemy współpracować?', a: `Domena, wizytówka Google i analityka są na Ciebie od pierwszego dnia, więc zostają Twoje. Kod strony jest Twój po ${P.code} opłatach albo od razu przy zakupie jednorazowym.` },
      { q: 'Czy mówisz po polsku? W jakim języku będzie strona?', a: 'Tak, całą współpracę możemy prowadzić po polsku. Strona jest po angielsku, bo tak szuka Cię większość klientów w okolicy. Jeśli obsługujesz też Polaków, dodaję w cenie podstronę po polsku z usługami, obszarem i formularzem. Polacy w UK szukają fachowców także po polsku: „polski hydraulik” ma około 50 wyszukiwań miesięcznie.' },
      { q: 'Czy doliczasz VAT?', a: 'Nie. Nie jestem płatnikiem VAT, więc cena z cennika jest ceną końcową.' },
    ],
  },

  contact: {
    eyebrow: 'Napisz do mnie',
    h2: 'Napisz, czego potrzebujesz',
    lead: 'Kilka słów wystarczy. Odpiszę w ciągu 24 godzin i powiem, czy i jak mogę pomóc.',
    ticks: ['Odpowiedź w ciągu 24 godzin', 'Po polsku albo po angielsku', 'Bez zobowiązań'],
    title: 'Twoja wiadomość',
    reply: 'Odpowiedź w 24 godziny',
    legend: 'Czego potrzebujesz?',
    needs: [
      { v: 'website', t: 'Nowa strona' },
      { v: 'gbp', t: 'Wizytówka Google' },
      { v: 'checkup', t: 'Bezpłatna diagnoza' },
      { v: 'other', t: 'Mam pytanie' },
    ],
    trade: 'Firma i branża',
    tradePh: 'np. firma budowlana, Southampton',
    send: 'Wyślij wiadomość',
  },

  links: { pricing: 'Cennik', payMonthly: 'Strona w abonamencie', gbp: 'Wizytówka Google', webDesign: 'Tworzenie stron internetowych' },
  footerDesc: 'Strony internetowe, wizytówki Google i obsługa zapytań dla fachowców i małych firm w UK.',
};

type About = typeof pl;

const en: About = {
  meta: {
    title: 'About me: Bartek, web designer in Bournemouth | Tradesbury',
    description: "I'm Bartek and I run Tradesbury on my own: websites, Google Business Profiles and enquiry systems for small UK businesses. Based in Bournemouth, working online across the UK.",
    ogLocale: 'en_GB',
  },
  cta: 'Message me',
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'About' },

  hero: {
    pre: 'About · Tradesbury Web Design',
    h1: ["I'm", 'Bartek.', 'I', 'build', 'every', 'site', 'myself.'],
    mark: 6,
    answer: "I run Tradesbury from Bournemouth as a one-person business. I give small UK firms a website, a Google Business Profile and a system that catches every enquiry. When you message me, the person who replies is the person who does the work.",
    cta2: 'See the prices',
    facts: ['Based in Bournemouth', 'Help in English or Polish', 'Working online across the UK'],
  },

  why: {
    eyebrow: 'Why Tradesbury',
    before: 'A small business should know what it pays for, and everything it has online',
    strong: 'should belong to it.',
    after: '',
    items: [
      "Prices are on the site and they're final: I'm not VAT registered.",
      'Your domain, Google Business Profile and analytics are in your name from day one.',
      `No 12-month contract: ${P.min} months minimum with a website, ${P.notice} days' notice without one.`,
      `After ${P.code} payments the site is yours and your plan drops by ${P.drop}.`,
      "I don't promise “number one on Google”. I promise work you can see in your report.",
    ],
  },

  how: {
    eyebrow: 'How I work',
    h2: 'One person from first message to monthly report',
    lead: "There's no sales team and nobody to pass you on to. You know who builds your site, and you message them directly.",
    items: [
      { k: 'one', h: 'The same person from start to finish', p: 'The brief, the design, the words, your Google profile and every change are my work. You never explain anything twice.' },
      { k: 'write', h: 'You message, I reply within 24 hours', p: "Everything is in writing, in the form or a message. Nothing gets lost between calls, and you keep a record of what we agreed." },
      { k: 'lang', h: 'In English or Polish', p: 'We talk in whichever you prefer. Your website is in English, because that is how people nearby search for you.' },
      { k: 'report', h: 'Every month I show you what I did', p: 'A plain report: where your enquiries came from, what I changed on your site and profile, and what comes next.' },
    ],
  },

  name: {
    eyebrow: 'The name',
    h2: 'Tradesbury: a town for the trades',
    lead: "It sounds like an English market town, like Salisbury or Shaftesbury. “Trades” is who I build for, and “-bury” is the old English ending for a town. A place where trades get found.",
    a: 'Trades', aK: 'who I build for',
    b: 'bury', bK: 'as in Salisbury or Shaftesbury',
  },

  story: {
    eyebrow: 'My story',
    h2: 'How it started',
    paras: [
      "I'm from Poland and I live and work in Bournemouth. I built websites before, and I started Tradesbury for a simple reason: I enjoy the work. I like taking a business that barely shows up online and sorting out its website, Google profile and enquiries, so customers can find it and get in touch straight away.",
      "I live between two languages every day, and it shows in what I do. I can talk to you in English or Polish, and your website is written in English for the customers around you. That's where the name comes from too: the English “site” and the Polish “pracownia”, a workshop, in one word.",
      "I work alone, so I don't promise more than I can do myself. In return, I know every site I hand over from the first line, and I'm the one you message when something needs changing.",
    ] as string[],
  },

  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions about how I work',
    lead: "Can't see yours? Send it in the form and I'll answer within 24 hours.",
    ask: 'Ask a question',
    items: [
      { q: 'Do you really work alone?', a: "Yes. Tradesbury is a one-person business: the conversation, design, words, Google profile and monthly report are all mine. That's why I build at most two sites at a time, and a new enquiry always comes first." },
      { q: 'Where are you, and do you work with firms outside Bournemouth?', a: "I'm based in Bournemouth, Dorset. I work online with businesses across the UK: the brief, design and changes all happen online, so distance doesn't matter." },
      { q: 'Why do you prefer messages to phone calls?', a: 'So no enquiry gets lost. Everything is written down, you get an automatic confirmation straight away and my reply within 24 hours.' },
      { q: 'What happens to my site if we stop working together?', a: `Your domain, Google Business Profile and analytics are in your name from day one, so they stay yours. The site's code is yours after ${P.code} payments, or straight away if you pay once.` },
      { q: 'Do you speak Polish?', a: "Yes. If you run a Polish business in the UK, we can do everything in Polish, and your website will still be in English for your customers." },
      { q: 'Do I pay VAT?', a: "No. I'm not VAT registered, so the price on the pricing page is the price you pay." },
    ],
  },

  contact: {
    eyebrow: 'Message me',
    h2: 'Tell me what you need',
    lead: "A few words are enough. I'll reply within 24 hours and tell you whether and how I can help.",
    ticks: ['A reply within 24 hours', 'In English or Polish', 'No obligation'],
    title: 'Your message',
    reply: 'Reply within 24 hours',
    legend: 'What do you need?',
    needs: [
      { v: 'website', t: 'New website' },
      { v: 'gbp', t: 'Google Business Profile' },
      { v: 'checkup', t: 'Free check-up' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Business and trade',
    tradePh: 'e.g. plumber, Poole',
    send: 'Send my message',
  },

  links: { pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', webDesign: 'Web design in Bournemouth' },
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK trades and small businesses.',
};

export const AB_COPY: Record<Lang, About> = { pl, en };
