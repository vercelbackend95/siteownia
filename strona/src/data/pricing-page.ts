// Every word on the pricing page (/pl/cennik/ and /pricing/), written separately in British English and Polish.
// Prices come from pricing.ts only; plan names, plan features, the comparison table and add-on names come from
// content.ts, so the homepage and this page can never disagree. First person singular throughout.

import { PRICES, fromMonthly, gbp } from './pricing';
import type { Lang } from './business';
import { START, hasSetup } from './pricing';

const P = {
  from: gbp(fromMonthly),
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  gbp: gbp(PRICES.googleListing),
  start: gbp(PRICES.plans.start),
  extra: gbp(PRICES.withWebsiteExtra),
  minMonths: PRICES.minMonthsWithWebsite,
  notice: PRICES.noticeDaysWithoutWebsite,
  code: PRICES.codeAfterPayments,
};

// Rows of content.ts prices.table, grouped by pillar (indexes into that table).
export const TABLE_GROUPS = [
  { id: 'site', rows: [0, 1, 2, 3] },
  { id: 'google', rows: [4, 5, 6, 7, 8, 9] },
  { id: 'enquiries', rows: [10, 11, 12, 13, 14, 15, 16, 17] },
  { id: 'report', rows: [18, 19] },
] as const;
export type GroupId = (typeof TABLE_GROUPS)[number]['id'];

const en = {
  meta: {
    title: `Web Design Prices UK: from ${P.from}/mo or ${P.website} | Tradesbury`,
    description: `Clear UK web design prices: a website from ${P.from} a month or ${P.website} one-off, a Google Business Profile for ${P.gbp}. No VAT, no 12-month contract.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Pricing' },
  getInTouch: 'Get in touch',
  hero: {
    pre: 'Pricing · intro prices',
    h1: ['Website', 'prices', 'for', 'UK', 'trades,', 'from', `${P.from}`, 'a', 'month'],
    mark: 6,
    answer: `Every price I charge is on this page. A plan with a new website costs from ${P.from} a month ${START.en.plus}; a plan for the site you already have, from ${P.start}. Prefer to pay once? A website is ${P.website} with your Google Business Profile included.`,
    cta: 'See what each plan includes',
    note: "No VAT: I'm not VAT registered, so these are final prices.",
  },
  calc: {
    label: 'Your price', live: 'Live estimate',
    modeLabel: 'Your situation',
    modes: { with: 'I need a website', without: 'I have a website', once: 'Pay once' },
    planLabel: 'Plan',
    onceLabel: 'What you buy',
    onceOpts: { website: 'Website', gbp: 'Google profile only' },
    per: '/month', perOnce: 'one-off',
    rows: {
      today: 'You pay to start',
      year: 'First 12 months',
      after: `From payment ${P.code + 1}`,
      addons: 'Add-ons, one-off',
      then: 'Afterwards',
    },
    thenOnce: `any plan without a website, from ${P.start}/month`,
    noAddons: 'none yet',
    addAddons: 'Add some',
    chartLabel: 'What you pay each month over two years',
    chartA: 'Month 1', chartB: 'Month 12', chartC: 'Month 24',
    send: 'Send me this estimate',
    sr: 'Estimate updated:',
  },
  plans: {
    eyebrow: 'Monthly plans', h2: 'Three plans, each with SEO and your Google profile',
    lead: "The price with a new website is the big number. Keep the site you have and the same plan costs less, because I don't build or host a new one.",
    withLabel: 'with a new website', withoutLabel: 'for the site you have',
    pick: 'Pick', picked: 'In your estimate',
  },
  table: {
    eyebrow: 'Side by side', h2: 'What each plan includes, line by line',
    lead: 'Filter by what matters to you. Every plan includes the website basics, SEO and your Google profile.',
    filterLabel: 'Show', all: 'Everything',
    groups: { site: 'Website', google: 'Google', enquiries: 'Enquiries', report: 'Reports and calls' },
  },
  time: {
    eyebrow: 'Over time', h2: 'How your price changes over the first year',
    steps: [
      hasSetup
        ? { h: 'Day one: setup and the first month', p: `On a plan with a website you pay ${START.en.short} plus your first month. Your domain and Google profile are registered in your name.` }
        : { h: 'Day one: nothing up front', p: 'On a plan with a website there is no setup fee: your first payment is due when your site goes live. Your domain and Google profile are registered in your name.' },
      { h: `Month ${P.minMonths}: the minimum ends`, p: `Plans with a website run for ${P.minMonths} months at least. Without a website there is no minimum, just ${P.notice} days' notice.` },
      { h: `Payment ${P.code}: the site is yours`, p: `After ${P.code} payments the website's code belongs to you, and your monthly price drops by ${P.extra}.` },
    ],
    v1: { title: 'First payment', setup: 'Setup', month: 'Growth, month 1', total: 'Total today' },
    v2: { title: 'Minimum term', months: 'months', done: 'minimum done', after: 'then month by month' },
    v3: { title: 'Growth plan', before: 'payments 1–12', after: 'from payment 13', yours: 'Website code: yours' },
  },
  once: {
    eyebrow: 'One-off and add-ons', h2: 'Pay once, then add only what you need',
    lead: 'Add-ons work with any plan or one-off website. Add them to your estimate here and they travel with your enquiry.',
    items: [
      { k: 'website', b: P.website, s: 'Website, one-off', x: 'Up to 5 pages, your Google Business Profile included. The code is yours from day one.' },
      { k: 'gbp', b: P.gbp, s: 'Google Business Profile only', x: 'Set up, verified and filled in, with a review link and QR code. No website.' },
      { k: 'move', b: 'As a new site', s: 'Moving your current site', x: 'From Wix, WordPress, Squarespace or Yell, with redirects so you keep your positions.' },
    ],
    choose: 'Use this in my estimate',
    addonsH: 'Add-ons',
    add: 'Add', added: 'Added', addSr: 'to your estimate',
  },
  promise: {
    eyebrow: 'No catches',
    h2: ['The', 'price', 'you', 'see', 'is', 'the', 'price', 'you', 'pay:', 'no', 'VAT,', 'no', '12-month', 'contract,', 'no', 'hidden', 'fees.'],
    strong: [0, 9] as [number, number],
    items: [
      'Your domain, Google profile and analytics are in your name from day one.',
      `${P.minMonths} months minimum with a website, ${P.notice} days' notice without one.`,
      `After ${P.code} payments the site is yours and your plan drops by ${P.extra} a month.`,
      'Intro prices stay yours for as long as you stay a client.',
    ],
  },
  faq: {
    eyebrow: 'Price questions', h2: 'Questions about money',
    lead: 'Anything else, ask in the form below and I reply within 24 hours.',
    items: [
      { q: 'Why are these called intro prices?', a: "I'm starting out in Bournemouth, so the first clients pay less while I collect reviews. Prices for new clients go up later; if you join now, you keep your price for as long as you're a client." },
      hasSetup
        ? { q: `What is the ${P.setup} setup fee for?`, a: 'Building your site, registering your domain in your name, and setting up your Google profile, forms and tracking. It applies only to plans with a website.' }
        : { q: 'Why is there no setup fee?', a: `Because the ${P.minMonths}-month minimum on plans with a website covers building it. You pay nothing until your site goes live, and your domain and Google profile are in your name from day one.` },
      { q: `What happens after ${P.code} payments?`, a: `The website's code becomes yours and the plan drops by ${P.extra} a month, because the site is paid for. You keep the same plan and the same work on Google and enquiries.` },
      { q: 'Monthly plan or pay once: which is cheaper?', a: `Over the first year a one-off website at ${P.website} costs less than a plan. A plan also covers hosting, changes every month, your Google profile and the enquiry system, so compare it with what you would pay for those separately.` },
      { q: 'Do I pay VAT on top?', a: "No. I'm not VAT registered, so the price you see is the price you pay." },
    ],
  },
  close: {
    eyebrow: 'Next step', h2: 'Send me your estimate',
    lead: 'Your name and a phone number or email are enough. I reply within 24 hours with a firm price and a free check-up of your Google profile.',
    summary: 'Your estimate', empty: 'No plan picked: I will suggest one',
    name: 'Your name', contact: 'Phone or email', send: 'Send my estimate',
    consent: 'I use these details only to reply to you.', privacy: 'Privacy policy',
    reply: 'I reply within 24 hours',
  },
};

type PricingCopy = typeof en;

const pl: PricingCopy = {
  meta: {
    title: `Cennik stron internetowych w UK: od ${P.from}/mies. | Tradesbury`,
    description: `Ile kosztuje strona internetowa w UK: od ${P.from} miesięcznie, ${P.website} jednorazowo albo ${P.gbp} za wizytówkę Google. Bez VAT i bez umowy na 12 miesięcy.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Cennik' },
  getInTouch: 'Wyślij zapytanie',
  hero: {
    pre: 'Cennik · ceny startowe',
    h1: ['Cennik', 'stron', 'dla', 'firm', 'w', 'UK,', 'od', `${P.from}`, 'miesięcznie'],
    mark: 7,
    answer: `Wszystkie moje ceny są na tej stronie. Plan z nową stroną kosztuje od ${P.from} miesięcznie ${START.pl.plus}, a plan do strony, którą już masz, od ${P.start}. Wolisz zapłacić raz? Strona kosztuje ${P.website}, z wizytówką Google w cenie.`,
    cta: 'Zobacz, co zawiera każdy plan',
    note: 'Bez VAT: nie jestem płatnikiem VAT, więc to ceny końcowe.',
  },
  calc: {
    label: 'Twoja cena', live: 'Wycena na żywo',
    modeLabel: 'Twoja sytuacja',
    modes: { with: 'Potrzebuję strony', without: 'Mam stronę', once: 'Płacę raz' },
    planLabel: 'Plan',
    onceLabel: 'Co kupujesz',
    onceOpts: { website: 'Strona', gbp: 'Sama wizytówka' },
    per: '/mies.', perOnce: 'jednorazowo',
    rows: {
      today: 'Płacisz na start',
      year: 'Pierwsze 12 miesięcy',
      after: `Od ${P.code + 1}. opłaty`,
      addons: 'Dodatki, jednorazowo',
      then: 'Potem',
    },
    thenOnce: `dowolny plan bez strony, od ${P.start}/mies.`,
    noAddons: 'brak',
    addAddons: 'Dodaj',
    chartLabel: 'Ile płacisz co miesiąc przez dwa lata',
    chartA: '1. miesiąc', chartB: '12. miesiąc', chartC: '24. miesiąc',
    send: 'Wyślij mi tę wycenę',
    sr: 'Wycena zaktualizowana:',
  },
  plans: {
    eyebrow: 'Plany miesięczne', h2: 'Trzy plany, każdy z SEO i wizytówką Google',
    lead: 'Duża liczba to cena z nową stroną. Jeśli zostajesz przy swojej stronie, ten sam plan kosztuje mniej, bo nie buduję ani nie utrzymuję nowej.',
    withLabel: 'z nową stroną', withoutLabel: 'do Twojej obecnej strony',
    pick: 'Wybieram', picked: 'W Twojej wycenie',
  },
  table: {
    eyebrow: 'Porównanie', h2: 'Co zawiera każdy plan, punkt po punkcie',
    lead: 'Zostaw tylko to, co Cię interesuje. Każdy plan ma podstawy strony, SEO i wizytówkę Google.',
    filterLabel: 'Pokaż', all: 'Wszystko',
    groups: { site: 'Strona', google: 'Google', enquiries: 'Zapytania', report: 'Raporty i rozmowy' },
  },
  time: {
    eyebrow: 'Z czasem', h2: 'Jak zmienia się Twoja cena w pierwszym roku',
    steps: [
      hasSetup
        ? { h: 'Dzień pierwszy: start i pierwszy miesiąc', p: `W planie ze stroną płacisz ${START.pl.short} i pierwszy miesiąc. Domena i wizytówka Google są rejestrowane na Ciebie.` }
        : { h: 'Dzień pierwszy: nic z góry', p: 'W planie ze stroną nie ma opłaty na start: pierwsza opłata przychodzi w dniu publikacji strony. Domena i wizytówka Google są rejestrowane na Ciebie.' },
      { h: `${P.minMonths}. miesiąc: koniec minimum`, p: `Plany ze stroną trwają co najmniej ${P.minMonths} miesięcy. Bez strony nie ma minimum, tylko ${P.notice} dni wypowiedzenia.` },
      { h: `${P.code}. opłata: strona jest Twoja`, p: `Po ${P.code} opłatach kod strony należy do Ciebie, a miesięczna cena spada o ${P.extra}.` },
    ],
    v1: { title: 'Pierwsza płatność', setup: 'Start', month: 'Wzrost, 1. miesiąc', total: 'Razem dziś' },
    v2: { title: 'Okres minimalny', months: 'miesięcy', done: 'minimum za Tobą', after: 'potem z miesiąca na miesiąc' },
    v3: { title: 'Plan Wzrost', before: 'opłaty 1–12', after: 'od 13. opłaty', yours: 'Kod strony: Twój' },
  },
  once: {
    eyebrow: 'Jednorazowo i dodatki', h2: 'Zapłać raz i dobierz tylko to, czego potrzebujesz',
    lead: 'Dodatki pasują do każdego planu i do strony jednorazowej. Dodaj je tutaj do wyceny, a trafią razem z zapytaniem.',
    items: [
      { k: 'website', b: P.website, s: 'Strona jednorazowo', x: 'Do 5 podstron, z wizytówką Google w cenie. Kod jest Twój od pierwszego dnia.' },
      { k: 'gbp', b: P.gbp, s: 'Sama wizytówka Google', x: 'Założona, zweryfikowana i uzupełniona, z linkiem i kodem QR do opinii. Bez strony.' },
      { k: 'move', b: 'Jak nowa strona', s: 'Przeprowadzka strony', x: 'Z Wix, WordPressa, Squarespace albo od Yell, z przekierowaniami, żeby nie stracić pozycji.' },
    ],
    choose: 'Użyj w mojej wycenie',
    addonsH: 'Dodatki',
    add: 'Dodaj', added: 'Dodane', addSr: 'do wyceny',
  },
  promise: {
    eyebrow: 'Bez haczyków',
    h2: ['Cena,', 'którą', 'widzisz,', 'jest', 'ceną', 'końcową:', 'bez', 'VAT,', 'bez', 'umowy', 'na', '12', 'miesięcy', 'i', 'bez', 'ukrytych', 'opłat.'],
    strong: [0, 6] as [number, number],
    items: [
      'Domena, wizytówka Google i analityka są na Ciebie od pierwszego dnia.',
      `Minimum ${P.minMonths} miesięcy ze stroną, ${P.notice} dni wypowiedzenia bez strony.`,
      `Po ${P.code} opłatach strona jest Twoja, a abonament spada o ${P.extra} miesięcznie.`,
      'Cena startowa zostaje z Tobą, dopóki jesteś klientem.',
    ],
  },
  faq: {
    eyebrow: 'Pytania o pieniądze', h2: 'Pytania o ceny',
    lead: 'O resztę zapytaj w formularzu poniżej. Odpowiadam w ciągu 24 godzin.',
    items: [
      { q: 'Dlaczego to ceny startowe?', a: 'Zaczynam w Bournemouth, więc pierwsi klienci płacą mniej, a ja zbieram opinie. Ceny dla nowych klientów później wzrosną; kto dołączy teraz, zachowuje swoją cenę, dopóki jest klientem.' },
      hasSetup
        ? { q: `Za co jest ${START.pl.short}?`, a: 'Za zbudowanie strony, rejestrację domeny na Ciebie oraz ustawienie wizytówki Google, formularzy i pomiaru. Dotyczy tylko planów ze stroną.' }
        : { q: 'Dlaczego nie ma opłaty na start?', a: `Bo budowę strony pokrywa minimum ${P.minMonths} miesięcy w planie ze stroną. Nic nie płacisz, dopóki strona nie ruszy, a domena i wizytówka Google są na Ciebie od pierwszego dnia.` },
      { q: `Co się dzieje po ${P.code} opłatach?`, a: `Kod strony staje się Twój, a plan tanieje o ${P.extra} miesięcznie, bo strona jest spłacona. Plan i praca nad Google i zapytaniami zostają takie same.` },
      { q: 'Abonament czy jednorazowo: co wychodzi taniej?', a: `W pierwszym roku strona jednorazowa za ${P.website} kosztuje mniej niż plan. Plan obejmuje jednak hosting, zmiany co miesiąc, wizytówkę Google i obsługę zapytań, więc porównaj go z tym, ile zapłaciłbyś za to osobno.` },
      { q: 'Czy podstrona po polsku kosztuje dodatkowo?', a: 'Nie. Jeśli obsługujesz też Polaków, podstronę po polsku z usługami, obszarem i formularzem dodaję w cenie, w każdym planie ze stroną i przy stronie jednorazowej.' },
      { q: 'Czy doliczasz VAT?', a: 'Nie. Nie jestem płatnikiem VAT, więc cena, którą widzisz, jest ceną końcową.' },
    ],
  },
  close: {
    eyebrow: 'Następny krok', h2: 'Wyślij mi swoją wycenę',
    lead: 'Wystarczy imię i telefon albo e-mail. Odpowiem w ciągu 24 godzin z ostateczną ceną i bezpłatną diagnozą Twojej wizytówki Google.',
    summary: 'Twoja wycena', empty: 'Bez wybranego planu: zaproponuję właściwy',
    name: 'Imię', contact: 'Telefon albo e-mail', send: 'Wyślij wycenę',
    consent: 'Używam tych danych tylko po to, żeby Ci odpowiedzieć.', privacy: 'Polityka prywatności',
    reply: 'Odpowiadam w ciągu 24 godzin',
  },
};

export const PRICING_COPY: Record<Lang, PricingCopy> = { en, pl };
export type { PricingCopy };
