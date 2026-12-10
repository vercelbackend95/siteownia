// /pl/warunki/ and /terms/: the terms of business, in Polish and in British English, written separately.
// Every price and period comes from pricing.ts, the trader's name from business.ts. First person singular only.
// The structured data for the page lives here too (termsSchema), so the page needs no change to schema.ts.

import { PRICES, gbp } from './pricing';
import { BUSINESS, type Lang } from './business';
import { hasSetup } from './pricing';

/** The date these terms were last changed. Change it whenever a clause changes, never on every build. */
export const TERMS_UPDATED = '2026-12-04';

const B = BUSINESS;
const P = {
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  extra: gbp(PRICES.withWebsiteExtra),
  minMonths: PRICES.minMonthsWithWebsite,
  notice: PRICES.noticeDaysWithoutWebsite,
  code: PRICES.codeAfterPayments,
};
const trader = B.fullName || B.firstName;

export type Clause = { id: string; h: string; p: string[]; list?: string[] };

const pl = {
  meta: {
    title: `Warunki współpracy | ${B.shortName}`,
    description: `Warunki współpracy z ${B.shortName}: zakres, płatności, minimum ${P.minMonths} miesięcy ze stroną albo ${P.notice} dni wypowiedzenia bez strony, strona Twoja po ${P.code} opłatach.`,
    ogLocale: 'pl_PL',
  },
  crumbLabel: 'Ścieżka',
  crumbs: { home: 'Strona główna', here: 'Warunki współpracy' },
  hero: {
    pre: 'Warunki współpracy',
    h1: ['Warunki', 'współpracy', 'dla', 'firm', 'w', 'UK'],
    mark: 1,
    answer: `Na to umawiamy się, zanim zacznę pracę: zakres, płatności, minimum ${P.minMonths} miesięcy w planie ze stroną albo ${P.notice} dni wypowiedzenia bez strony, i to, co od początku jest Twoje. Te same warunki dostajesz razem z ofertą do akceptacji.`,
    updated: 'Obowiązują od',
    cta: 'Zadaj pytanie',
    cta2: 'Przeczytaj całość',
  },
  sheet: {
    label: 'W skrócie',
    rows: [
      { n: String(P.minMonths), u: 'mies.', t: 'minimum w planie ze stroną, liczone od publikacji' },
      { n: String(P.notice), u: 'dni', t: 'wypowiedzenia w planie bez strony, bez minimum' },
      { n: String(P.code), u: 'opłat', t: `i kod strony jest Twój, a abonament spada o ${P.extra}` },
      { n: '2', u: 'rundy', t: 'poprawek projektu przed publikacją' },
      { n: '0', u: 'VAT', t: 'doliczanego do ceny, bo nie jestem płatnikiem VAT' },
    ],
  },
  promise: {
    eyebrow: 'Najważniejsze',
    before: 'Nie trzymam nikogo umową.',
    strong: 'Domena, wizytówka Google i analityka są Twoje od pierwszego dnia,',
    after: 'więc odejście nie zabiera Ci niczego, co jest na Ciebie.',
  },
  doc: {
    eyebrow: 'Pełne warunki',
    h2: 'Szesnaście punktów, bez drobnego druku',
    tocLabel: 'Spis punktów',
    clauses: [
      { id: 'kto', h: 'Kto z kim się umawia', p: [
        `Usługi świadczy ${trader}, jednoosobowa działalność (sole trader) prowadzona pod nazwą ${B.name}, z ${B.locality} w hrabstwie ${B.region}. Pracuję sam, więc wszystko, co tu opisuję, robię osobiście albo z pomocą dostawców wymienionych w punkcie 9.`,
        'Klientem jest firma albo osoba, która zamawia usługę w ramach swojej działalności. Jeśli zamawiasz prywatnie, jako konsument, dotyczy Cię także punkt 15.',
      ] },
      { id: 'umowa', h: 'Jak zawieramy umowę', p: [
        'Po rozmowie albo wiadomości dostajesz ofertę na piśmie: zakres, cenę, termin i te warunki. Umowa zaczyna się, gdy akceptujesz ofertę i opłacasz pierwszą płatność albo ustawiasz polecenie zapłaty (Direct Debit).',
        'Jeśli oferta mówi coś innego niż te warunki, obowiązuje oferta.',
      ] },
      { id: 'zakres', h: 'Co dokładnie robię', p: [
        'Zakres każdego planu, usługi jednorazowej i dodatku opisuje cennik oraz Twoja oferta. Pracę spoza zakresu wyceniam osobno i zaczynam dopiero po Twojej zgodzie, więc nic nie pojawia się na rachunku bez uprzedzenia.',
        'Zmiany na prośbę w planie mają miesięczny limit: 30, 60 albo 90 minut, zależnie od planu. Zgłaszasz je wiadomością na WhatsAppie, Messengerze albo e-mailem.',
      ] },
      { id: 'terminy', h: 'Treści, terminy i poprawki', p: [
        'Treści zbieram przez krótki brief online (około 15 minut) i zdjęcia z Twojego telefonu. Strona jest gotowa 7 dni od dnia, w którym mam komplet treści. Jeśli treści przychodzą później, termin przesuwa się o tyle samo.',
        'Przed publikacją masz 2 rundy poprawek projektu. Przy stronie jednorazowej kolejne rundy wyceniam osobno, a w planie robię je w ramach minut na zmiany.',
      ] },
      { id: 'platnosci', h: 'Ceny i płatności', p: [
        'Ceny w cenniku są końcowe. Nie jestem płatnikiem VAT, więc niczego do nich nie doliczam.',
      ], list: [
        `Strona jednorazowa (${P.website}): połowa przed startem, druga połowa przed publikacją. Pierwsza połowa jest bezzwrotna, bo za nią zaczynam pracę nad stroną. Zwracam ją tylko wtedy, gdy nie dostarczę strony z mojej winy.`,
        hasSetup
          ? `Plan ze stroną: opłata na start (${P.setup}) przy zamówieniu, a opłaty miesięczne poleceniem zapłaty od dnia publikacji strony.`
          : 'Plan ze stroną: bez opłaty na start; przy zamówieniu ustanawiasz polecenie zapłaty, a opłaty miesięczne pobieram od dnia publikacji strony.',
        'Plan bez strony: opłaty miesięczne poleceniem zapłaty od początku współpracy.',
        `Przywrócenie zawieszonej wizytówki Google (${gbp(PRICES.addons.gbpRecovery)}): płacisz dopiero wtedy, gdy Google przywróci wizytówkę. Jeśli zostaje zawieszona, nic nie płacisz.`,
        'Jeśli płatność nie przejdzie, piszę do Ciebie. Gdy zaległość trwa dłużej niż 14 dni, mogę wstrzymać zmiany i prace w planie do czasu zapłaty. Strony nie wyłączam bez wcześniejszego uprzedzenia.',
      ] },
      { id: 'ceny', h: 'Ceny startowe i zmiany cen', p: [
        'Jeśli dołączasz w cenach startowych, zachowujesz swoją cenę, dopóki jesteś klientem, także wtedy, gdy nowi klienci płacą już ceny docelowe.',
        'Jedyna możliwa zmiana to korekta o inflację: najwyżej raz w roku, najwyżej o wskaźnik CPI z ostatnich 12 miesięcy i z uprzedzeniem 30 dni. Jeśli się na nią nie zgadzasz, możesz odejść na dotychczasowych zasadach.',
      ] },
      { id: 'wypowiedzenie', h: 'Minimum i wypowiedzenie', p: [
        `Plan ze stroną ma minimum ${P.minMonths} miesięcy, liczone od publikacji strony. Potem możesz odejść z ${P.notice}-dniowym wypowiedzeniem. Plan bez strony nie ma minimum: obowiązuje ${P.notice} dni wypowiedzenia.`,
        'Wystarczy wiadomość e-mail albo na WhatsAppie. Nie ma opłat za odejście ani za wydanie plików.',
        `Jeśli odchodzisz z planu ze stroną przed ${P.code}. opłatą, domena, wizytówka i analityka zostają Twoje, a stronę możesz wykupić: kosztuje cenę strony jednorazowej (${P.website}) pomniejszoną o opłacone już dopłaty za stronę, czyli o ${P.extra} za każdy miesiąc. Bez wykupu zdejmuję stronę z hostingu na koniec okresu wypowiedzenia.`,
        `Ja też mogę zakończyć współpracę z ${P.notice}-dniowym wypowiedzeniem. Wtedy przekazuję Ci stronę bez żadnej dopłaty.`,
      ] },
      { id: 'wlasnosc', h: 'Co jest Twoje', p: [
        'Domenę rejestruję na Ciebie. Wizytówka Google i konto analityki są na Twoim koncie, a ja mam w nich dostęp menedżera, który możesz odebrać w każdej chwili.',
        'Teksty, zdjęcia i logo, które mi przekazujesz, zostają Twoje. Pozwalasz mi używać ich na Twojej stronie i w Twoich profilach.',
        `Kod strony jest Twój po zapłacie całości przy stronie jednorazowej, a w planie po ${P.code} opłatach. Wtedy abonament spada o ${P.extra} miesięcznie. Fonty i biblioteki, z których zbudowana jest strona, działają na swoich własnych, otwartych licencjach.`,
      ] },
      { id: 'hosting', h: 'Hosting i utrzymanie', p: [
        'W planach strona stoi na Vercel Pro, z certyfikatem SSL, kopiami, monitoringiem działania i cotygodniowym testem formularza. Gdy coś przestaje działać, naprawiam to najszybciej, jak mogę.',
        'Korzystam z dostawców: hosting (Vercel), wysyłka zapytań, wiadomości SMS i płatności. Za ich awarie nie odpowiadam, ale pilnuję ich i informuję Cię, gdy dotyczą Twojej strony. Licencje, które są na Ciebie, na przykład poczty firmowej, płacisz bezpośrednio dostawcy.',
      ] },
      { id: 'google', h: 'Czego nie obiecuję', p: [
        'Nie obiecuję pierwszego miejsca w Google, terminu wejścia do pierwszej trójki w Mapach, usunięcia opinii ani określonej liczby zapytań. O weryfikacji, zawieszeniu i przywróceniu wizytówki decyduje Google, więc przywrócenie wizytówki robię bez gwarancji wyniku.',
        'Obiecuję pracę, którą widać co miesiąc w raporcie.',
      ] },
      { id: 'twoja-czesc', h: 'Twoja część', p: [
        'Potrzebuję od Ciebie kilku rzeczy, żeby strona i wizytówka działały zgodnie z prawem i z zasadami Google:',
      ], list: [
        'prawdziwych danych firmy: nazwy, obszaru działania, godzin i usług;',
        'praw do zdjęć, tekstów i logo, które mi przekazujesz;',
        'aktualnych uprawnień, o których piszesz na stronie, na przykład Gas Safe albo NICEIC;',
        'odpowiedzi na pytania o treść w rozsądnym czasie, bo od nich zależy termin.',
      ] },
      { id: 'dane', h: 'Dane Twoich klientów i opinie', p: [
        'W planach z obsługą zapytań przechowuję zapytania Twoich klientów w Twoim imieniu. W rozumieniu UK GDPR Ty jesteś administratorem tych danych, a ja podmiotem przetwarzającym. Przetwarzam je tylko po to, żeby system zapytań działał, tylko na Twoje polecenie i poufnie. Korzystam wyłącznie z dostawców potrzebnych do działania usługi, bez zbędnej zwłoki informuję Cię o naruszeniu, a po zakończeniu współpracy oddaję albo usuwam dane, jak zdecydujesz.',
        'SMS-y z systemu zapytań są wyłącznie transakcyjne, czyli odpowiadają na telefon albo zapytanie, bez treści reklamowych. Prośby o opinię wysyłam do wszystkich Twoich klientów, bez nagród i bez wybierania tylko zadowolonych, bo tak wymaga ustawa DMCC.',
        'Jak traktuję dane osób, które piszą do mnie przez tę stronę, opisuje polityka prywatności.',
      ] },
      { id: 'podpis', h: 'Podpis na Twojej stronie', p: [
        'W stopce Twojej strony może być mały podpis z linkiem do Tradesbury, oznaczony dla Google jako nofollow, albo link na podstronie „O nas”. Jeśli go nie chcesz, napisz, a usunę go.',
      ] },
      { id: 'odpowiedzialnosc', h: 'Odpowiedzialność', p: [
        'Moja odpowiedzialność wobec Ciebie jest ograniczona do sumy Twoich płatności z ostatnich 12 miesięcy. Nie odpowiadam za utracone zyski ani zlecenia. Nic w tych warunkach nie ogranicza odpowiedzialności, której prawo nie pozwala ograniczyć.',
      ] },
      { id: 'konsumenci', h: 'Jeśli zamawiasz jako konsument', p: [
        'Masz 14 dni na odstąpienie od umowy bez podania przyczyny (Consumer Contracts Regulations 2013). W tym czasie zaczynam pracę tylko na Twoją wyraźną prośbę. Jeśli potem odstąpisz, płacisz za część już wykonaną, a resztę zwracam w ciągu 14 dni.',
        'Te warunki nie ograniczają Twoich praw z Consumer Rights Act 2015.',
      ] },
      { id: 'zmiany', h: 'Zmiany warunków i prawo', p: [
        'Jeśli zmieniam te warunki, informuję Cię 30 dni wcześniej. Zmiana ceny jest możliwa tylko tak, jak opisuje punkt 6.',
        'Umowa podlega prawu Anglii i Walii. Gdyby coś poszło nie tak, najpierw porozmawiajmy. Spory, których nie uda się rozwiązać rozmową, rozstrzygają sądy Anglii i Walii.',
      ] },
    ] as Clause[],
    privacyLink: 'Polityka prywatności',
  },
  close: {
    eyebrow: 'Pytania',
    h2: 'Coś tu jest niejasne?',
    lead: 'Napisz, zanim cokolwiek zaakceptujesz. Odpowiadam w ciągu 24 godzin, po polsku albo po angielsku.',
    cta: 'Zadaj pytanie',
    cta2: 'Zobacz cennik',
  },
  links: { pricing: 'Cennik', about: 'O mnie' },
  footerDesc: 'Strony internetowe, wizytówki Google i obsługa zapytań dla fachowców i małych firm w UK.',
};

type TermsCopy = typeof pl;

const en: TermsCopy = {
  meta: {
    title: `Terms of Business | ${B.shortName}`,
    description: `${B.shortName} terms: scope, payments, a ${P.minMonths}-month minimum with a website or ${P.notice} days' notice without one, and the site is yours after ${P.code} payments.`,
    ogLocale: 'en_GB',
  },
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'Terms of business' },
  hero: {
    pre: 'Terms of business',
    h1: ['Terms', 'of', 'business', 'for', 'UK', 'firms'],
    mark: 2,
    answer: `What we agree before I start: the scope, how you pay, a ${P.minMonths}-month minimum on a plan with a website or ${P.notice} days' notice without one, and what's yours from day one. You get these same terms with your quote to accept.`,
    updated: 'In force from',
    cta: 'Ask a question',
    cta2: 'Read them in full',
  },
  sheet: {
    label: 'In short',
    rows: [
      { n: String(P.minMonths), u: 'months', t: 'minimum on a plan with a website, from the day it goes live' },
      { n: String(P.notice), u: 'days', t: 'notice on a plan without a website, no minimum' },
      { n: String(P.code), u: 'payments', t: `and the site's code is yours, and your plan drops by ${P.extra}` },
      { n: '2', u: 'rounds', t: 'of design changes before the site goes live' },
      { n: '0', u: 'VAT', t: "added to any price, as I'm not VAT registered" },
    ],
  },
  promise: {
    eyebrow: 'What matters most',
    before: "I don't keep anyone with a contract.",
    strong: 'Your domain, Google profile and analytics are yours from day one,',
    after: "so leaving never costs you anything that's in your name.",
  },
  doc: {
    eyebrow: 'The full terms',
    h2: 'Sixteen clauses, no small print',
    tocLabel: 'Clauses',
    clauses: [
      { id: 'who', h: 'Who the agreement is between', p: [
        `The services are provided by ${trader}, a sole trader trading as ${B.name}, based in ${B.locality}, ${B.region}. I work alone, so everything described here is done by me, or with the providers named in clause 9.`,
        'The client is a business, or a person ordering for their business. If you order privately, as a consumer, clause 15 applies to you as well.',
      ] },
      { id: 'agreement', h: 'How we agree', p: [
        'After a call or a message you get a written quote: the scope, the price, the timing and these terms. The agreement starts when you accept the quote and make the first payment, or set up a Direct Debit.',
        'Where the quote says something different from these terms, the quote wins.',
      ] },
      { id: 'scope', h: 'What I do', p: [
        "The scope of each plan, one-off service and add-on is set out on the pricing page and in your quote. Work outside it is quoted separately and only starts once you say yes, so nothing lands on a bill you weren't told about.",
        'Changes on request come with a monthly allowance of 30, 60 or 90 minutes, depending on your plan. Send them by WhatsApp, Messenger or email.',
      ] },
      { id: 'timing', h: 'Content, timing and changes', p: [
        'I gather your content through a short online brief (about 15 minutes) and photos from your phone. Your site is ready 7 days after I have all of it. If content arrives later, the date moves by the same amount.',
        'Before the site goes live you get 2 rounds of design changes. On a one-off site, further rounds are quoted separately; on a plan, they come out of your monthly minutes.',
      ] },
      { id: 'payments', h: 'Prices and payments', p: [
        "Prices on the pricing page are final. I'm not VAT registered, so nothing is added on top.",
      ], list: [
        `One-off website (${P.website}): half before I start, half before it goes live. The first half is non-refundable, as it pays for work on your site that starts straight away. I only refund it if I fail to deliver the site through my own fault.`,
        hasSetup
          ? `Plan with a website: the ${P.setup} setup fee when you order, then monthly payments by Direct Debit from the day the site goes live.`
          : 'Plan with a website: no setup fee; you set up a Direct Debit when you order, and monthly payments start on the day the site goes live.',
        'Plan without a website: monthly payments by Direct Debit from the start.',
        `Suspended Google Business Profile recovery (${gbp(PRICES.addons.gbpRecovery)}): you pay only once Google reinstates the profile. If it stays suspended, you pay nothing.`,
        "If a payment fails, I'll get in touch. If it's still unpaid after 14 days, I may pause changes and plan work until it's settled. I never take your site down without warning you first.",
      ] },
      { id: 'prices', h: 'Intro prices and price changes', p: [
        'If you join on intro prices, you keep your price for as long as you stay a client, even once new clients pay the regular prices.',
        "The only change I can make is for inflation: no more than once a year, no more than the CPI rate for the previous 12 months, and with 30 days' notice. If you don't accept it, you can leave on your current terms.",
      ] },
      { id: 'notice', h: 'Minimum term and notice', p: [
        `A plan with a website has a ${P.minMonths}-month minimum, counted from the day the site goes live. After that you can leave with ${P.notice} days' notice. A plan without a website has no minimum, just ${P.notice} days' notice.`,
        'A message by email or WhatsApp is enough. There are no exit fees and no fees for handing over files.',
        `If you leave a plan with a website before payment ${P.code}, your domain, Google profile and analytics stay yours, and you can buy the site: the one-off website price (${P.website}) minus the website part you've already paid, ${P.extra} for each month. Without a buy-out, I take the site off my hosting at the end of your notice period.`,
        `I can also end our agreement with ${P.notice} days' notice. If I do, I hand the site over to you at no extra cost.`,
      ] },
      { id: 'ownership', h: "What's yours", p: [
        'I register your domain in your name. Your Google Business Profile and analytics are on your own accounts, and I have manager access that you can remove at any time.',
        'The words, photos and logo you give me stay yours. You let me use them on your site and your profiles.',
        `The site's code is yours once a one-off site is paid in full, or after ${P.code} payments on a plan. Your plan then drops by ${P.extra} a month. The fonts and libraries the site is built with run on their own open licences.`,
      ] },
      { id: 'hosting', h: 'Hosting and upkeep', p: [
        'On a plan, your site runs on Vercel Pro with an SSL certificate, backups, uptime monitoring and a weekly form test. When something breaks, I fix it as fast as I can.',
        "I rely on providers for hosting (Vercel), delivering enquiries, text messages and payments. I'm not liable for their outages, but I watch them and tell you when one affects your site. Licences in your name, such as business email, you pay to the provider directly.",
      ] },
      { id: 'google', h: "What I don't promise", p: [
        "I don't promise first place on Google, a date for the top three in Maps, removing reviews or a number of enquiries. Google decides on verifying, suspending and reinstating a profile, so I work on a reinstatement without a guaranteed outcome, and you pay for it only if the profile comes back.",
        'I promise work you can see in your monthly report.',
      ] },
      { id: 'your-part', h: 'Your part', p: [
        'A few things I need from you, so your site and profile follow the law and Google’s rules:',
      ], list: [
        'true business details: name, area, hours and services;',
        'the rights to the photos, words and logo you give me;',
        'up-to-date accreditations for anything the site mentions, such as Gas Safe or NICEIC;',
        'answers to content questions in reasonable time, as the timing depends on them.',
      ] },
      { id: 'data', h: "Your customers' data and reviews", p: [
        "On plans that handle enquiries, I store your customers' enquiries on your behalf. Under UK GDPR you are the controller of that data and I am your processor. I use it only to run your enquiry system, only on your instructions and in confidence. I use only the providers the service needs, tell you without undue delay about any breach, and when we stop working together I return or delete the data, as you choose.",
        'Text messages from the enquiry system are transactional only: they answer a call or an enquiry, with no marketing. Review requests go to all your customers, with no rewards and no picking only the happy ones, as the DMCC Act requires.',
        'How I handle the details of people who contact me through this site is set out in the privacy policy.',
      ] },
      { id: 'credit', h: 'A credit on your site', p: [
        "Your site's footer may carry a small credit linking to Tradesbury, marked nofollow for Google, or a link on your About page. If you'd rather not have it, tell me and I'll take it off.",
      ] },
      { id: 'liability', h: 'Liability', p: [
        "My liability to you is limited to the total you've paid me in the previous 12 months. I'm not liable for lost profits or lost jobs. Nothing in these terms limits any liability the law doesn't allow to be limited.",
      ] },
      { id: 'consumers', h: 'If you order as a consumer', p: [
        "You have 14 days to cancel without giving a reason (Consumer Contracts Regulations 2013). I only start work in that time if you ask me to. If you then cancel, you pay for the work already done, and I refund the rest within 14 days.",
        'These terms don’t affect your rights under the Consumer Rights Act 2015.',
      ] },
      { id: 'changes', h: 'Changes and governing law', p: [
        "If I change these terms, I'll tell you 30 days before. Prices can only change as clause 6 describes.",
        "These terms are governed by the laws of England and Wales. If something goes wrong, let's talk first. Any dispute we can't settle that way goes to the courts of England and Wales.",
      ] },
    ] as Clause[],
    privacyLink: 'Privacy policy',
  },
  close: {
    eyebrow: 'Questions',
    h2: 'Something here unclear?',
    lead: 'Ask before you accept anything. I reply within 24 hours, in English or Polish.',
    cta: 'Ask a question',
    cta2: 'See prices',
  },
  links: { pricing: 'Prices', about: 'About me' },
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK trades and small businesses.',
};

export const TERMS_COPY: Record<Lang, TermsCopy> = { pl, en };

/** Paths of the pair, from business.ts. */
export const TERMS_PAGES = B.pages.terms;

export function termsSchema(lang: Lang) {
  const T = TERMS_COPY[lang];
  const site = B.siteUrl;
  const url = site + TERMS_PAGES[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: T.meta.title, description: T.meta.description,
        inLanguage: lang === 'pl' ? 'pl-GB' : 'en-GB', dateModified: TERMS_UPDATED,
        isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' },
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: T.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: T.crumbs.here, item: url },
      ] },
    ],
  };
}
