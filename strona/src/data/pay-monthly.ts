// Every word on the pay monthly page: /pay-monthly-website/ and /pl/strona-w-abonamencie/. Prices come from
// pricing.ts only, so the page, its JSON-LD and llms.txt can never disagree with the pricing page. First person
// singular throughout. Mock-ups of a client's site (demo, chat bubbles) stay in English: client sites are English.

import { PRICES, planPrice, gbp } from './pricing';
import { START, hasSetup } from './pricing';
import { BUSINESS } from './business';

const W = PRICES.withWebsiteExtra;
const P = {
  start: gbp(planPrice('start', true)),
  startNo: gbp(planPrice('start', false)),
  setup: gbp(PRICES.setup),
  website: gbp(PRICES.website),
  extra: gbp(W),
  min: PRICES.minMonthsWithWebsite,
  notice: PRICES.noticeDaysWithoutWebsite,
  code: PRICES.codeAfterPayments,
  ai: PRICES.proAiMinutes,
  // What Start with a website costs over 24 months: setup, the payments until the site is yours, then the lower plan.
  total24: gbp(PRICES.setup + PRICES.codeAfterPayments * planPrice('start', true) + (24 - PRICES.codeAfterPayments) * planPrice('start', false)),
};
const NAME = BUSINESS.shortName;

/** The day the market table below was checked. Change it whenever a row is checked again. */
export const PM_CHECKED = { en: '6 December 2026', pl: '6 grudnia 2026' };
/** The same day for the page's JSON-LD dateModified. */
export const PM_MODIFIED = '2026-12-06';

/** Entry plans of UK providers that sell pay monthly websites to trades, as each one publishes them on its own page
 *  (fetched 6.12.2026). "—" in a cell means the page does not say. Names are those providers' own; keep every cell
 *  to what their page says, and check again before changing a word. These five are the firms ChatGPT listed for
 *  "best pay monthly website company for tradesmen" on 5.12.2026 (strategia/04-geo.md), less one whose page we
 *  could not read. */
export const PM_MARKET = [
  { name: 'We Grow Trades', url: 'https://wegrowtrades.co.uk/pay-monthly-websites/', month: { en: '£85, VAT not stated', pl: '£85, VAT nie podany' }, start: '£0', term: { en: 'None, cancel any month', pl: 'Brak, rezygnacja w każdym miesiącu' }, leave: { en: 'Domain and Google profile stay yours; the site itself not stated', pl: 'Domena i wizytówka zostają Twoje; o samej stronie nie piszą' } },
  { name: 'Busywebs', url: 'https://www.busywebs.co.uk/tradesmen-websites/', month: { en: '£25 "all in"', pl: '£25 „all in”' }, start: '£299', term: { en: 'Not stated', pl: 'Nie podają' }, leave: { en: 'Not stated', pl: 'Nie podają' } },
  { name: 'Show Up London', url: 'https://showuplondon.co.uk/websites-for-trades', month: { en: '£49, no VAT', pl: '£49, bez VAT' }, start: '£99', term: { en: 'None', pl: 'Brak' }, leave: { en: 'Not stated', pl: 'Nie podają' } },
  { name: 'Exist Digital', url: 'https://existdigital.co.uk/pay-monthly-websites/', month: { en: 'From £30, VAT not stated', pl: 'Od £30, VAT nie podany' }, start: '£0', term: { en: "None, 30 days' notice", pl: 'Brak, 30 dni wypowiedzenia' }, leave: { en: 'Hosted only by them for 12 months, then you can ask for your files', pl: 'Przez 12 miesięcy tylko u nich, potem możesz poprosić o pliki' } },
  { name: 'Bluewing Digital', url: 'https://www.bluewing.digital/web-design-for-tradesmen/', month: { en: '£50 + VAT', pl: '£50 + VAT' }, start: '£0', term: { en: "None, 30 days' notice", pl: 'Brak, 30 dni wypowiedzenia' }, leave: { en: 'The site is removed; the domain stays yours', pl: 'Strona jest usuwana; domena zostaje Twoja' } },
] as const;


/** Month-by-month story for the "first year" scrubber: [from month, title, text]. The last row runs to month 18. */
const monthsEn: [number, string, string][] = [
  [1, 'Live in 7 days', `${hasSetup ? `Pay ${START.en.short} and your first ${P.start}.` : `No setup fee: your first ${P.start} is due when the site goes live.`} Fill in a 15-minute brief, send some photos, and your site goes live 7 days after I get your content.`],
  [2, 'Your first monthly report', 'A plain report: calls, forms and where each enquiry came from.'],
  [3, 'Looked after, every month', `Hosting, SSL, backups and a weekly form test, without you asking. Need a change? Send a message: 30 minutes a month on Start.`],
  [P.min, 'The minimum term is done', `${P.min} months in. Your domain, Google profile and analytics have been in your name since day one.`],
  [P.min + 1, 'Same price, every month', `Still ${P.start}. Intro prices stay the same for as long as you're a client.`],
  [P.code, `Payment ${P.code}: the site is yours`, `With your ${P.code}th payment, the site's code is yours to keep.`],
  [P.code + 1, `Your plan drops to ${P.startNo}`, `The site is paid off, so your plan drops by ${P.extra} a month. Google, changes and your monthly report carry on.`],
];

const en = {
  meta: {
    title: `Pay Monthly Websites UK, from ${P.start}/month | ${NAME}`,
    description: `Pay monthly websites for UK trades: from ${P.start} a month, ${START.en.short}, no VAT. Hosting and changes included, and the site is yours after ${P.code} payments.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Pay monthly website' },
  cta: 'Free check-up',
  hero: {
    pre: 'Pay monthly websites · for UK tradespeople',
    h1a: 'Pay monthly websites for trades, from',
    h1b: `${P.start} a month.`,
    lead: `A website you pay for monthly and own after ${P.code} payments. Hosting, your Google Business Profile and monthly changes are in the price, and it's live 7 days after I get your content.`,
    cta: 'Get a free check-up',
    cta2: 'See your first year',
    ticks: [`${START.en.short}`, 'No VAT on top', 'Domain in your name'],
    alt: 'An electrician at work on a job',
    chipA: 'New enquiry · Leaking tap', chipAp: 'Poole · via your website form',
    chipB: 'Live 7 days after your content',
    chipC: `Payment ${P.code} · the site is yours`,
    tileK: 'Start plan · with a website',
    tileSub: `${START.en.tag} · ${P.min}-month minimum`,
    per: '/month',
  },
  answer: {
    eyebrow: 'In short',
    h2: 'What is a pay monthly website?',
    p: `A pay monthly website is a website you pay for in monthly instalments instead of one upfront bill. The monthly price usually covers the design, hosting, security and small changes. The question that matters is who owns the site when you stop paying. With me, it's ${P.start} a month ${START.en.plus}, no VAT, a ${P.min}-month minimum, and the site's code is yours after ${P.code} payments. Over 24 months on Start that's ${P.total24} in total.`,
    updated: `Prices checked ${'{date}'}`,
    facts: [
      { n: P.start, k: 'a month on Start, with a website' },
      { n: P.setup, k: 'to start, once' },
      { n: `${P.min} mo`, k: 'minimum term' },
      { n: String(P.code), k: 'payments, then the site is yours' },
      { n: '7 days', k: 'from your content to live' },
      { n: '£0', k: "VAT: I'm not VAT registered" },
    ],
  },
  marquee: ['Website', 'Hosting and SSL', 'Backups', 'Google Business Profile', 'Review QR code', 'A form that replies for you', 'Monthly report'],
  year: {
    eyebrow: 'Your first year',
    h2: 'See every payment, and the month the site becomes yours.',
    lead: `Drag the slider or tap a month. ${P.code} payments of ${P.start}, then the site's code is yours and your plan drops to ${P.startNo}.`,
    month: 'Month', paid: 'Paid so far', now: 'This month', owner: 'Site code', yours: 'Yours', inMonths: 'In {n} mo',
    legendA: `${P.start} payment`, legendB: `${P.startNo} once the site is yours`,
    play: 'Play the year', flag: 'Yours', slider: 'Drag through 18 months',
    cell: 'Show month {n}',
    once: 'Prefer to pay once?', onceLink: `${P.website} for the site`, onceRest: ', with your Google Business Profile included.',
    months: monthsEn,
  },
  covers: {
    eyebrow: `What ${P.start} a month covers`,
    h2: 'Everything a trade website needs, looked after every month.',
    lead: 'A website on its own rarely brings work in. Hosting, Google and enquiries are in the price, so nothing is extra unless you ask for it.',
    site: { k: '01 · Website', h: 'Your site, live in 7 days', p: 'Up to 5 pages, built for phones, with your words and photos. Live 7 days after I get your content.', f: 'Your domain, in your name', demoH: 'Emergency plumber in Poole', demoBtn: 'Get a quote' },
    host: { k: '02 · Hosting', h: 'Hosting, SSL and backups', p: 'Monitored, backed up and kept fast, without you asking.', f: 'Weekly form test' },
    google: { k: '03 · Google', h: 'Google Business Profile', p: 'Set up and verified, plus Bing and Apple Maps. A review link and QR code too.', name: 'Your business', meta: 'Plumber · Poole · Open', btns: ['Directions', 'Website', 'Message'] },
    changes: { k: '04 · Changes', n: '30', unit: 'min', h: 'of changes every month', p: 'Send a message on WhatsApp or Messenger and I make the change. 60 minutes on Growth, 90 on Pro.' },
    form: { k: '05 · Enquiries', h: 'A form that replies for you', a: 'Hi, my kitchen tap is leaking. Can you come this week?', b: "Thanks, got it. I'll call you back today.", auto: 'Sent automatically' },
    report: { k: '06 · Report', h: 'A plain report, every month', p: 'Calls, forms and where each enquiry came from. No dashboards to learn.', ex: 'Example · where enquiries came from', bars: ['Google Maps', 'Website form', 'Phone calls'] },
  },
  plans: {
    eyebrow: 'Plans',
    h2: 'Three plans. One price a month, no VAT on top.',
    lead: "Intro prices: join now and you keep this price for as long as you're a client.",
    segLabel: 'Choose your situation', segA: 'I need a website', segB: 'I already have one',
    rec: 'Recommended', choose: 'Choose',
    subWith: `${START.en.tag} · ${P.min}-month minimum`,
    subWithout: `${P.notice} days' notice · for the site you already have`,
    firstWith: 'Website up to 5 pages, built for phones',
    firstWithout: 'Works around the site you already have',
    f: {
      start: ['Google Business Profile set up and verified', 'Review link, QR code and a form that replies for you', '30 minutes of changes a month'],
      growth: ['A text to every caller you miss', 'One inbox for enquiries, with call-back reminders', 'Automatic review requests after each job'],
      pro: [`An AI assistant answers calls you can't take, up to ${P.ai} minutes a month`, 'A link to your job and invoicing software', 'A 15-minute call every month'],
    },
    head: { growth: 'Everything in Start, with 60 minutes of changes', pro: 'Everything in Growth, with 90 minutes of changes' },
    fine: `After ${P.code} payments the site is yours and your plan drops by ${P.extra} · Prefer to pay once? ${P.website} for the site, Google Business Profile included · Prices without VAT: I'm not VAT registered`,
    more: 'Full pricing: estimate, plan comparison and add-ons',
  },
  market: {
    eyebrow: 'UK prices',
    h2: 'What pay monthly websites cost in the UK',
    lead: 'Entry plans from five UK firms that sell pay monthly websites to trades, as each one publishes them on its own page. Where a cell says "not stated", their page doesn\'t say: ask before you sign.',
    cols: ['Provider', 'A month', 'To start', 'Minimum term', 'If you leave'],
    me: { name: `${NAME} (me)`, month: `${P.start}, no VAT`, start: P.setup, term: `${P.min} months`, leave: `Domain and Google profile yours from day one; the site's code is yours after ${P.code} payments` },
    sum: [
      { n: '£25–£85', k: 'a month for an entry plan' },
      { n: '£0–£299', k: 'to start' },
      { n: '2 of 5', k: 'say what happens to the site if you leave' },
    ],
    note: `Most firms here have no minimum term; I ask for ${P.min} months, because I build the site for you and it becomes yours. Checked ${'{date}'}. Prices change, so open each link before you decide.`,
  },
  fit: {
    eyebrow: 'Is it for you?',
    h2: 'Who a pay monthly website suits, and who should pay once',
    yesH: 'It suits you if',
    yes: [
      "You'd rather spread the cost than pay a few hundred pounds upfront.",
      'You want hosting, Google and small changes handled without chasing anyone.',
      "You're a sole trader or a small team in a trade, covering a few towns.",
      "You want to own the site in the end, not rent it for ever.",
    ],
    noH: 'Pay once, or choose something else, if',
    no: [
      `You'd rather pay one bill: the site is ${P.website}, with your Google Business Profile included.`,
      `You already have a site you're happy with: plans without a website start at ${P.startNo} a month.`,
      'You need an online shop with many products: I don\'t build big shops.',
      "You want guaranteed Google rankings: nobody honest can promise those.",
    ],
  },
  trades: {
    eyebrow: 'By trade',
    h2: 'Pay monthly websites for your trade',
    lead: 'The same plans, with pages written for the work you do and the searches your customers make.',
    items: [
      { key: 'tradesmen', t: 'Tradesmen', p: 'Any trade, one clear site' },
      { key: 'plumbers', t: 'Plumbers', p: 'Emergency calls and boiler work' },
      { key: 'electricians', t: 'Electricians', p: 'EICRs, rewires and EV chargers' },
      { key: 'construction', t: 'Builders', p: 'Extensions, lofts and projects' },
      { key: 'localSeo', t: 'Local SEO', p: 'Already have a site? Get found' },
      { key: 'websiteCost', t: 'Website cost', p: 'UK prices, side by side' },
    ],
  },
  terms: {
    eyebrow: 'The small print, in big print',
    h2: 'Six questions to ask any pay-monthly web designer.',
    lead: 'Ask them before you sign anything. These are my answers.',
    rows: [
      ['Who owns the domain?', 'You do, from day one. Your domain, Google profile and analytics are all in your name.'],
      ['When is the website mine?', `After ${P.code} payments the site's code is yours, or straight away if you pay ${P.website} once.`],
      ['How long am I tied in?', `${P.min} months on a plan with a website. ${P.notice} days' notice on a plan without one.`],
      ['What does it cost to start?', hasSetup ? `${P.setup} on plans with a website. Nothing else up front.` : 'Nothing. Your first monthly payment is due when your site goes live.'],
      ['Is VAT added on top?', "No. I'm not VAT registered, so the price you see is the price you pay."],
      [`What happens after payment ${P.code}?`, `Your plan drops by ${P.extra} a month. On Start, that's ${P.start} down to ${P.startNo}.`],
    ] as [string, string][],
  },
  live: {
    eyebrow: 'From brief to live',
    h2: 'Live 7 days after I get your content.',
    lead: "About 15 minutes for the brief, some photos from your phone and a yes on the draft. That's your part.",
    steps: [
      { d: 'Day 0', h: 'A 15-minute brief', p: 'A short online form about your services, prices and the area you cover.' },
      { d: 'Days 1–5', h: 'I build it', p: 'Pages, copy, speed and SEO basics, and your Google Business Profile set up.' },
      { d: 'Day 6', h: 'You check the draft', p: 'Two rounds of changes, sent by message.' },
      { d: 'Day 7', h: 'Live', p: 'Your site goes live, and your first month of looking after it begins.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Pay monthly, answered.',
    lead: "Can't see yours? Send it in the form and I'll answer within 24 hours.",
    ask: 'Ask a question',
    items: [
      { q: 'What is a pay monthly website?', a: `A website you pay for in monthly instalments instead of one upfront bill, usually with hosting, security and small changes included. With me it's ${P.start} a month ${START.en.plus}, and the site is yours after ${P.code} payments.` },
      { q: 'Are pay monthly websites worth it?', a: `They are if you'd rather spread the cost and want hosting, Google and changes looked after. They're poor value if you never own the site: some firms remove it when you leave. Ask who owns the site and the domain before you sign.` },
      { q: "What's the catch with pay monthly websites?", a: `Usually ownership. On many plans you rent the site, so it goes when you stop paying. Check the minimum term, the setup fee, whether VAT is added and what you keep if you leave. My answers are in the table above: ${P.min} months minimum, ${START.en.short}, no VAT, and the site's code is yours after ${P.code} payments.` },
      { q: 'Can I take my website with me if I leave?', a: `Your domain, Google Business Profile and analytics are in your name from day one, so they always go with you. The site's code is yours after ${P.code} payments; if you leave before that, you can buy the site for the one-off price (${P.website}) minus ${P.extra} for each month you've paid.` },
      { q: 'Will a pay monthly website get me on Google?', a: 'It gives you what Google needs: a fast site built for phones, a page for each main service, and your Google Business Profile set up and verified. Nobody honest can guarantee rankings; reviews and time do the rest.' },
      { q: 'Is paying monthly cheaper than paying once?', a: `Over a year, monthly costs more: ${hasSetup ? `${START.en.short} plus ` : ''}${P.code} payments of ${P.start}. Paying once is ${P.website} for the site, with your Google Business Profile included. The plan spreads the cost and keeps hosting, changes, Google and a monthly report in one price.` },
      { q: 'Are the website and domain mine?', a: `Yes. The domain, your Google Business Profile and your analytics are in your name from day one. The site's code is yours after ${P.code} payments, or straight away if you pay once.` },
      { q: 'What happens if I cancel?', a: `On a plan with a website the minimum is ${P.min} months; without a website it's ${P.notice} days' notice. Your domain, Google profile and analytics stay yours whatever you decide.` },
      { q: 'I already have a website. What then?', a: `Take a plan without a website, from ${P.startNo} a month, and I work on Google and enquiries around your current site. If the site itself is holding you back, I can move it from Wix, WordPress or Yell for the price of a new site.` },
      { q: 'How much work is this for me?', a: 'About 15 minutes for a short online brief, then some photos from your phone and a yes on the draft. Your site is live 7 days after I get your content, with 2 rounds of changes.' },
      { q: 'Do I pay VAT?', a: "No. I'm not VAT registered, so the price you see is the price you pay." },
    ],
  },
  contact: {
    eyebrow: 'Free check-up',
    h2: 'Not sure yet? Start with a free check-up.',
    lead: 'I record a 10-minute video and prepare one page: your Google profile, where you sit in Maps, 3 competitors and the 3 things to fix first. Free, for UK businesses.',
    ticks: ['I reply within 24 hours', 'No 12-month contract', 'Your domain and site are yours'],
    legend: 'What do you need?',
    needs: [
      { v: 'website', t: 'A new website' },
      { v: 'enquiries', t: 'More enquiries for my current site' },
      { v: 'checkup', t: 'Just the free check-up' },
    ],
    trade: 'Your trade and town', tradePh: 'Plumber, Poole',
    send: 'Send my request',
    reply: 'Reply within 24 hours',
  },
  footerDesc: 'Pay monthly websites for UK tradespeople',
  perMonthSr: '£{n} a month',
  crumbLabel: 'Breadcrumb',
  pricingLink: 'Pricing',
};

export type PmCopy = typeof en;

const monthsPl: [number, string, string][] = [
  [1, 'Strona gotowa w 7 dni', `${hasSetup ? `Płacisz ${START.pl.short} i pierwszą ratę ${P.start}.` : `Bez opłaty na start: pierwsza rata ${P.start} dopiero w dniu publikacji strony.`} Wypełniasz 15-minutowy brief, wysyłasz kilka zdjęć, a strona rusza 7 dni od otrzymania treści.`],
  [2, 'Pierwszy raport miesięczny', 'Prosty raport: telefony, formularze i skąd przyszło każde zapytanie.'],
  [3, 'Opieka co miesiąc', 'Hosting, SSL, kopie zapasowe i cotygodniowy test formularza, bez proszenia. Potrzebujesz zmiany? Napisz: w planie Start masz 30 minut w miesiącu.'],
  [P.min, 'Minimalny okres za Tobą', `Mija ${P.min} miesięcy. Domena, wizytówka Google i statystyki są na Ciebie od pierwszego dnia.`],
  [P.min + 1, 'Ta sama cena co miesiąc', `Dalej ${P.start}. Ceny startowe zostają z Tobą tak długo, jak jesteś klientem.`],
  [P.code, `Rata ${P.code}: strona jest Twoja`, `Z ${P.code}. ratą kod strony przechodzi na Ciebie.`],
  [P.code + 1, `Abonament spada do ${P.startNo}`, `Strona jest spłacona, więc abonament spada o ${P.extra} miesięcznie. Google, zmiany i raport zostają.`],
];

const pl: PmCopy = {
  meta: {
    title: `Strona internetowa w abonamencie od ${P.start}/mies. | ${NAME}`,
    description: `Strona internetowa w abonamencie dla firm w UK: od ${P.start}/mies. ${START.pl.tag}, z hostingiem, wizytówką Google i zmianami. Po ${P.code} ratach jest Twoja.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Strona w abonamencie' },
  cta: 'Bezpłatna diagnoza',
  hero: {
    pre: 'Strona w abonamencie · dla fachowców w UK',
    h1a: 'Strona dla Twojej firmy od',
    h1b: `${P.start} miesięcznie.`,
    lead: `Strona, hosting, wizytówka Google i zmiany co miesiąc w jednym planie. Gotowa 7 dni od otrzymania treści, a po ${P.code} ratach strona jest Twoja. Obsługa po polsku.`,
    cta: 'Zamów bezpłatną diagnozę',
    cta2: 'Zobacz pierwszy rok',
    ticks: [`${START.pl.short}`, 'Bez VAT', 'Domena na Ciebie'],
    alt: 'Elektryk przy pracy na zleceniu',
    chipA: 'Nowe zapytanie · Cieknący kran', chipAp: 'Poole · z formularza na stronie',
    chipB: 'Gotowa 7 dni od treści',
    chipC: `Rata ${P.code} · strona jest Twoja`,
    tileK: 'Plan Start · ze stroną',
    tileSub: `${START.pl.tag} · minimum ${P.min} mies.`,
    per: '/mies.',
  },
  answer: {
    eyebrow: 'W skrócie',
    h2: 'Czym jest strona internetowa w abonamencie?',
    p: `To strona, za którą płacisz w miesięcznych ratach zamiast jednej faktury z góry. W cenie zwykle jest projekt, hosting, bezpieczeństwo i drobne zmiany. Najważniejsze pytanie: do kogo należy strona, gdy przestajesz płacić. U mnie to ${P.start} miesięcznie i ${START.pl.short}, bez VAT, minimum ${P.min} miesięcy, a kod strony jest Twój po ${P.code} ratach. Przez 24 miesiące w planie Start płacisz łącznie ${P.total24}.`,
    updated: `Ceny sprawdzone ${'{date}'}`,
    facts: [
      { n: P.start, k: 'miesięcznie w planie Start ze stroną' },
      { n: P.setup, k: 'na start, jednorazowo' },
      { n: `${P.min} mies.`, k: 'minimalny okres' },
      { n: String(P.code), k: 'rat, potem strona jest Twoja' },
      { n: '7 dni', k: 'od treści do startu' },
      { n: '£0', k: 'VAT: nie jestem płatnikiem VAT' },
    ],
  },
  marquee: ['Strona', 'Hosting i SSL', 'Kopie zapasowe', 'Wizytówka Google', 'Kod QR do opinii', 'Formularz, który odpowiada', 'Raport co miesiąc'],
  year: {
    eyebrow: 'Twój pierwszy rok',
    h2: 'Każda rata na widoku, i miesiąc, w którym strona staje się Twoja.',
    lead: `Przesuń suwak albo kliknij miesiąc. ${P.code} rat po ${P.start}, potem kod strony jest Twój, a abonament spada do ${P.startNo}.`,
    month: 'Miesiąc', paid: 'Zapłacone', now: 'Ten miesiąc', owner: 'Kod strony', yours: 'Twój', inMonths: 'Za {n} mies.',
    legendA: `Rata ${P.start}`, legendB: `${P.startNo}, gdy strona jest Twoja`,
    play: 'Odtwórz rok', flag: 'Twoja', slider: 'Przesuń przez 18 miesięcy',
    cell: 'Pokaż miesiąc {n}',
    once: 'Wolisz zapłacić raz?', onceLink: `${P.website} za stronę`, onceRest: ', z wizytówką Google w cenie.',
    months: monthsPl,
  },
  covers: {
    eyebrow: `Co obejmuje ${P.start} miesięcznie`,
    h2: 'Wszystko, czego potrzebuje strona fachowca, z opieką co miesiąc.',
    lead: 'Sama strona rzadko przynosi zlecenia. Hosting, Google i zapytania są w cenie, więc nic nie kosztuje ekstra, dopóki o to nie poprosisz.',
    site: { k: '01 · Strona', h: 'Strona gotowa w 7 dni', p: 'Do 5 podstron, zbudowana pod telefon, z Twoimi tekstami i zdjęciami. Gotowa 7 dni od otrzymania treści.', f: 'Domena na Ciebie', demoH: en.covers.site.demoH, demoBtn: en.covers.site.demoBtn },
    host: { k: '02 · Hosting', h: 'Hosting, SSL i kopie zapasowe', p: 'Monitorowana, z kopiami i szybka, bez proszenia.', f: 'Test formularza co tydzień' },
    google: { k: '03 · Google', h: 'Wizytówka Google', p: 'Założona i zweryfikowana, do tego Bing i Apple Maps. Plus link i kod QR do opinii.', name: 'Twoja firma', meta: 'Hydraulik · Poole · Otwarte', btns: ['Trasa', 'Strona', 'Wiadomość'] },
    changes: { k: '04 · Zmiany', n: '30', unit: 'min', h: 'zmian co miesiąc', p: 'Piszesz na WhatsAppie albo Messengerze, a ja wprowadzam zmianę. 60 minut we Wzroście, 90 w Pro.' },
    form: { k: '05 · Zapytania', h: 'Formularz, który odpowiada za Ciebie', a: en.covers.form.a, b: en.covers.form.b, auto: 'Wysłane automatycznie' },
    report: { k: '06 · Raport', h: 'Prosty raport co miesiąc', p: 'Telefony, formularze i skąd przyszło każde zapytanie. Bez paneli do nauki.', ex: 'Przykład · skąd przyszły zapytania', bars: ['Mapy Google', 'Formularz na stronie', 'Telefony'] },
  },
  plans: {
    eyebrow: 'Plany',
    h2: 'Trzy plany. Jedna cena miesięcznie, bez VAT.',
    lead: 'Ceny startowe: dołączasz teraz i ta cena zostaje z Tobą tak długo, jak jesteś klientem.',
    segLabel: 'Wybierz swoją sytuację', segA: 'Potrzebuję strony', segB: 'Mam już stronę',
    rec: 'Polecam', choose: 'Wybieram',
    subWith: `${START.pl.tag} · minimum ${P.min} mies.`,
    subWithout: `${P.notice} dni wypowiedzenia · do strony, którą już masz`,
    firstWith: 'Strona do 5 podstron, zbudowana pod telefon',
    firstWithout: 'Działam wokół strony, którą już masz',
    f: {
      start: ['Wizytówka Google założona i zweryfikowana', 'Link i kod QR do opinii oraz formularz, który odpowiada za Ciebie', '30 minut zmian w miesiącu'],
      growth: ['SMS do każdego, kogo nie odebrałeś', 'Skrzynka zapytań z przypomnieniem o oddzwonieniu', 'Automatyczne prośby o opinię po zleceniu'],
      pro: [`Asystent AI odbiera telefon, gdy nie możesz, do ${P.ai} minut w miesiącu`, 'Połączenie z programem do zleceń i faktur', '15 minut rozmowy co miesiąc'],
    },
    head: { growth: 'Wszystko ze Startu i 60 minut zmian', pro: 'Wszystko ze Wzrostu i 90 minut zmian' },
    fine: `Po ${P.code} ratach strona jest Twoja, a abonament spada o ${P.extra} · Wolisz zapłacić raz? ${P.website} za stronę, wizytówka Google w cenie · Ceny bez VAT: nie jestem płatnikiem VAT`,
    more: 'Pełny cennik: kalkulator, porównanie planów i dodatki',
  },
  market: {
    eyebrow: 'Ceny w UK',
    h2: 'Ile kosztuje strona w abonamencie w UK',
    lead: 'Najtańsze plany pięciu brytyjskich firm, które sprzedają fachowcom strony w abonamencie, tak jak każda z nich podaje je na swojej stronie. „Nie podają” znaczy, że ich strona o tym milczy: zapytaj, zanim podpiszesz.',
    cols: ['Firma', 'Miesięcznie', 'Na start', 'Minimalny okres', 'Gdy odchodzisz'],
    me: { name: `${NAME} (ja)`, month: `${P.start}, bez VAT`, start: P.setup, term: `${P.min} miesięcy`, leave: `Domena i wizytówka Twoje od pierwszego dnia; kod strony Twój po ${P.code} ratach` },
    sum: [
      { n: '£25–£85', k: 'miesięcznie za najtańszy plan' },
      { n: '£0–£299', k: 'na start' },
      { n: '2 z 5', k: 'piszą, co się dzieje ze stroną, gdy odchodzisz' },
    ],
    note: `Większość tych firm nie ma minimalnego okresu; ja proszę o ${P.min} miesięcy, bo buduję stronę dla Ciebie i ona staje się Twoja. Sprawdzone ${'{date}'}. Ceny się zmieniają, więc otwórz każdy link przed decyzją.`,
  },
  fit: {
    eyebrow: 'Czy to dla Ciebie?',
    h2: 'Komu pasuje strona w abonamencie, a kto powinien zapłacić raz',
    yesH: 'Pasuje Ci, jeśli',
    yes: [
      'Wolisz rozłożyć koszt, niż płacić kilkaset funtów z góry.',
      'Chcesz, żeby hosting, Google i drobne zmiany działy się bez pilnowania.',
      'Prowadzisz jednoosobową firmę albo mały zespół i obsługujesz kilka miejscowości.',
      'Chcesz, żeby strona w końcu była Twoja, a nie wynajmowana bez końca.',
    ],
    noH: 'Zapłać raz albo wybierz coś innego, jeśli',
    no: [
      `Wolisz jedną fakturę: strona kosztuje ${P.website}, z wizytówką Google w cenie.`,
      `Masz już stronę, z której jesteś zadowolony: plany bez strony od ${P.startNo} miesięcznie.`,
      'Potrzebujesz sklepu z wieloma produktami: dużych sklepów nie robię.',
      'Chcesz gwarancji pozycji w Google: nikt uczciwy jej nie da.',
    ],
  },
  trades: {
    eyebrow: 'Dla Twojej branży',
    h2: 'Strony w abonamencie dla Twojej branży',
    lead: 'Te same plany, z podstronami pisanymi pod Twoją pracę i to, czego szukają Twoi klienci.',
    items: [
      { key: 'tradesmenPl', t: 'Fachowcy', p: 'Każda branża, jedna czytelna strona' },
      { key: 'plumbersPl', t: 'Hydraulicy', p: 'Awarie, kotły, łazienki' },
      { key: 'constructionPl', t: 'Firmy budowlane', p: 'Remonty, rozbudowy, projekty' },
      { key: 'gbp', t: 'Wizytówka Google', p: 'Masz stronę? Bądź widoczny w Mapach' },
      { key: 'webDesign', t: 'Tworzenie stron', p: 'Strona jednorazowo, bez abonamentu' },
      { key: 'pricing', t: 'Cennik', p: 'Wszystkie plany i dodatki' },
    ],
  },
  terms: {
    eyebrow: 'Drobny druk, dużymi literami',
    h2: 'Sześć pytań do każdego, kto robi strony w abonamencie.',
    lead: 'Zadaj je, zanim cokolwiek podpiszesz. To moje odpowiedzi.',
    rows: [
      ['Do kogo należy domena?', 'Do Ciebie, od pierwszego dnia. Domena, wizytówka Google i statystyki są na Ciebie.'],
      ['Kiedy strona jest moja?', `Po ${P.code} ratach kod strony jest Twój, albo od razu, jeśli płacisz ${P.website} jednorazowo.`],
      ['Na jak długo się wiążę?', `${P.min} miesięcy w planie ze stroną. ${P.notice} dni wypowiedzenia w planie bez strony.`],
      ['Ile kosztuje start?', hasSetup ? `${P.setup} w planach ze stroną. Nic więcej z góry.` : 'Nic. Pierwsza rata przychodzi w dniu publikacji strony.'],
      ['Czy doliczasz VAT?', 'Nie. Nie jestem płatnikiem VAT, więc cena, którą widzisz, to cena, którą płacisz.'],
      [`Co się dzieje po ${P.code}. racie?`, `Abonament spada o ${P.extra} miesięcznie. W planie Start z ${P.start} do ${P.startNo}.`],
    ] as [string, string][],
  },
  live: {
    eyebrow: 'Od briefu do startu',
    h2: 'Gotowa 7 dni od otrzymania treści.',
    lead: 'Około 15 minut na brief, kilka zdjęć z telefonu i akceptacja projektu. Tyle po Twojej stronie.',
    steps: [
      { d: 'Dzień 0', h: '15-minutowy brief', p: 'Krótki formularz online o Twoich usługach, cenach i obszarze działania.' },
      { d: 'Dni 1–5', h: 'Buduję', p: 'Podstrony, teksty, szybkość i podstawy SEO, do tego wizytówka Google.' },
      { d: 'Dzień 6', h: 'Sprawdzasz projekt', p: 'Dwie rundy poprawek, przesłane wiadomością.' },
      { d: 'Dzień 7', h: 'Start', p: 'Strona rusza i zaczyna się pierwszy miesiąc opieki.' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Abonament, wyjaśniony.',
    lead: 'Nie ma Twojego pytania? Wyślij je w formularzu, odpowiem w ciągu 24 godzin.',
    ask: 'Zadaj pytanie',
    items: [
      { q: 'Czym jest strona internetowa w abonamencie?', a: `To strona, za którą płacisz w miesięcznych ratach zamiast jednej faktury z góry, zwykle z hostingiem, bezpieczeństwem i drobnymi zmianami w cenie. U mnie to ${P.start} miesięcznie i ${START.pl.short}, a po ${P.code} ratach strona jest Twoja.` },
      { q: 'Gdzie jest haczyk w stronach w abonamencie?', a: `Zwykle we własności. W wielu planach stronę tylko wynajmujesz, więc znika, gdy przestajesz płacić. Sprawdź minimalny okres, opłatę na start, czy doliczają VAT i co zostaje Ci po odejściu. Moje odpowiedzi są w tabeli wyżej: minimum ${P.min} miesięcy, ${START.pl.short}, bez VAT, a kod strony jest Twój po ${P.code} ratach.` },
      { q: 'Czy mogę zabrać stronę, jeśli zrezygnuję?', a: `Domena, wizytówka Google i statystyki są na Ciebie od pierwszego dnia, więc zawsze idą z Tobą. Kod strony jest Twój po ${P.code} ratach; jeśli odchodzisz wcześniej, możesz wykupić stronę za cenę jednorazową (${P.website}) pomniejszoną o ${P.extra} za każdy opłacony miesiąc.` },
      { q: 'Czy abonament wychodzi taniej niż płatność jednorazowa?', a: `W skali roku abonament kosztuje więcej: ${hasSetup ? `${START.pl.short} i ` : ''}${P.code} rat po ${P.start}. Jednorazowo płacisz ${P.website} za stronę, z wizytówką Google w cenie. Abonament rozkłada koszt i łączy hosting, zmiany, Google i raport w jednej cenie.` },
      { q: 'Czy strona i domena są moje?', a: `Tak. Domena, wizytówka Google i statystyki są na Ciebie od pierwszego dnia. Kod strony jest Twój po ${P.code} ratach albo od razu, jeśli płacisz jednorazowo.` },
      { q: 'Co, jeśli zrezygnuję?', a: `W planie ze stroną minimum to ${P.min} miesięcy, bez strony ${P.notice} dni wypowiedzenia. Domena, wizytówka Google i statystyki zostają Twoje, cokolwiek zdecydujesz.` },
      { q: 'Mam już stronę. Co wtedy?', a: `Wybierasz plan bez strony, od ${P.startNo} miesięcznie, a ja zajmuję się Google i zapytaniami wokół Twojej obecnej strony. Jeśli to sama strona Cię blokuje, przeniosę ją z Wix, WordPressa albo Yell w cenie nowej strony.` },
      { q: 'Ile pracy to dla mnie?', a: 'Około 15 minut na krótki brief online, potem kilka zdjęć z telefonu i akceptacja projektu. Strona rusza 7 dni od otrzymania treści, z 2 rundami poprawek.' },
      { q: 'Czy strona może mieć polską wersję?', a: 'Tak. Strona jest po angielsku, dla wszystkich klientów w okolicy, a jeśli obsługujesz też Polaków, dodaję w cenie podstronę po polsku z usługami, obszarem i formularzem.' },
      { q: 'Czy płacę VAT?', a: 'Nie. Nie jestem płatnikiem VAT, więc cena, którą widzisz, to cena, którą płacisz.' },
    ],
  },
  contact: {
    eyebrow: 'Bezpłatna diagnoza',
    h2: 'Jeszcze nie wiesz? Zacznij od bezpłatnej diagnozy.',
    lead: 'Nagrywam 10-minutowy film i przygotowuję jedną stronę: Twoja wizytówka Google, miejsce w Mapach, 3 konkurentów i 3 rzeczy do poprawy na początek. Za darmo, dla firm w UK.',
    ticks: ['Odpowiadam w ciągu 24 godzin', 'Bez umowy na 12 miesięcy', 'Domena i strona należą do Ciebie'],
    legend: 'Czego potrzebujesz?',
    needs: [
      { v: 'website', t: 'Nowa strona' },
      { v: 'enquiries', t: 'Więcej zapytań z obecnej strony' },
      { v: 'checkup', t: 'Tylko bezpłatna diagnoza' },
    ],
    trade: 'Branża i miasto', tradePh: 'Hydraulik, Poole',
    send: 'Wyślij zgłoszenie',
    reply: 'Odpowiedź w ciągu 24 godzin',
  },
  footerDesc: 'Strony w abonamencie dla fachowców w UK',
  perMonthSr: '£{n} miesięcznie',
  crumbLabel: 'Ścieżka',
  pricingLink: 'Cennik',
};

export const PM_COPY = { en, pl };
/** English copy: the JSON-LD and llms.txt default. */
export const PM = en;
