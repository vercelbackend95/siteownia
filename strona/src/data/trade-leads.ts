// Every word on /trade-leads/ (EN) and /pl/zlecenia-dla-fachowcow/ (PL). Rendered by TradeLeads.astro.
// Kind: commercial-informational guide. It answers "what do trade leads cost" with sourced platform prices, lets the
// visitor work out the cost of one won job, then shows the route to enquiries that go to them alone.
//
// EN search (Porter, Google UK, data pulled 2–9.12.2026 for the 10.12 page list): "roofing leads" 320/mo (CPC £52),
// "electrical leads" 320, "plumbing leads" 90 (CPC £62), "leads for plumbers" 90, "landscaping leads" 70,
// "cleaning leads" 70, "tradesman leads" 30. Bartek 10.12: informational pages too, they feed Google and AI answers.
// Porter 12.12.2026 (Google UK): "roofing leads" 320, KD n/a, CPC £34, transactional, 288 a month in AI assistants (the
// strongest AI term here); "trade leads" 140 (AI 36); "bark leads" 210, KD 19, transactional (AI 15); "leads for
// plumbers" 90, CPC £62; "plumbing leads" 90 (AI 23); "builder leads" 40; "tradesman leads" 30. "electrical leads" 320
// is mostly people after cables (core keyword "electric lead", CPC £0.94), so it is not a target, only a word in the
// trade list. AI: "checkatrade cost" 380 (own page /checkatrade-cost/), "mybuilder cost" 16, "rated people cost" 7.
//
// PL search (Porter 12.12.2026, Google Ads, UK, pl): Polish speakers in the UK hardly search this in Polish: "leady" 210
// (generic, marketing), "zlecenia budowlane" 10, "zlecenia budowlane uk" 10, "zlecenia remontowe" 10, "zlecenia uk" 10,
// "zlecenia dla elektryka" / "dla hydraulika" 10, "checkatrade opinie" 10; "zlecenia dla fachowców", "jak zdobyć
// zlecenia", "bark opinie", "mybuilder opinie", "kupowanie leadów" ~0. Poles in the UK search the platforms by their
// English names. So the title keeps "zlecenia" (the only Polish word with volume) plus "leady", and the page works on
// AI answers and internal links. Earlier repo research (Porter,
// Poland, 9.12.2026, research/notatki/rynek-pl-2026-12-09.md): fachowcy in Poland type "zlecenia budowlane" (1 900/mo,
// rising in AI 13 → 20), "zlecenia remontowe" (210), "fixly dla wykonawców" (590), "oferteo dla wykonawców" (390).
// So the Polish page speaks of "zlecenia", not "leady", and names the UK platforms Poles in the UK actually use.
//
// Platform prices: only as each platform publishes them, linked, with the date read (SRC). Win rates are not published
// by anyone, so the calculator lets the visitor set theirs. My prices from pricing.ts, never typed.
// First person singular, no in-person meetings, no promised results.
import { PRICES, planPrice, gbp, START } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';
import { FACHOWCY } from './trades-pl';

const P = {
  fromWith: gbp(planPrice('start', true)),
  website: gbp(PRICES.website),
  startNo: gbp(planPrice('start', false)),
  min: PRICES.minMonthsWithWebsite,
  notice: PRICES.noticeDaysWithoutWebsite,
};

/** Where each platform number comes from, and when I read it. Refresh every quarter. */
export const SRC = {
  bark: { name: 'Bark help centre: what a credit costs', short: 'Bark', url: 'https://help.bark.com/hc/en-gb/articles/13346288068892-What-is-a-credit-and-how-much-does-it-cost', checked: { en: '10 December 2026', pl: '10 grudnia 2026' } },
  checkatrade: { name: 'Checkatrade membership pricing', short: 'Checkatrade', url: 'https://join.checkatrade.com/pricing', checked: { en: '10 December 2026', pl: '10 grudnia 2026' } },
  mybuilder: { name: 'MyBuilder: register as a tradesperson', short: 'MyBuilder', url: 'https://www.mybuilder.com/register-as-tradesman', checked: { en: '10 December 2026', pl: '10 grudnia 2026' } },
  ratedpeople: { name: 'Rated People: how the service works', short: 'Rated People', url: 'https://ratedpeople.com/c/?p=2313', checked: { en: '10 December 2026', pl: '10 grudnia 2026' } },
  whito: { name: 'Whito: trade lead break-even in the UK', short: 'Whito', url: 'https://whito.co.uk/research/trade-lead-break-even-uk/', checked: { en: '10 December 2026', pl: '10 grudnia 2026' } },
} as const;
export type SrcId = keyof typeof SRC;

/** Calculator defaults: Rated People's published average lead and membership (SRC.ratedpeople), a 1 in 4 win rate
 *  (the central case Whito uses, since no platform publishes one). The visitor changes every number. */
export const CALC_DEFAULTS = { lead: 15, leads: 12, fee: 35, win: 4, vat: true };
export const WIN_OPTIONS = [2, 3, 4, 6, 10];

// Google Ads estimates (Porter, UK, December 2026): what lead sellers bid per click on these searches.
const CPC = { roofing: '£34', plumbing: '£62' }; // Porter 12.12.2026: roofing leads £34.33, leads for plumbers £62.09

export const TL_EN = {
  meta: {
    title: `Trade Leads UK: What a Lead Really Costs (2026) | ${BUSINESS.shortName}`,
    description: 'Bark, Checkatrade, MyBuilder and Rated People lead prices for UK trades, checked December 2026, with a calculator for your cost per job won.',
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Trade leads' },
  updated: 'Platform prices checked 10 December 2026',
  hero: {
    pre: 'Trade leads · UK price guide 2026',
    h1: ['Trade', 'leads:', 'what', 'they', 'really', 'cost'],
    mark: 0,
    answer: `Paid trade leads in the UK cost £2 to £35 each on MyBuilder, about £15 on Rated People plus a membership from £35 a month, and £1.80 per Bark credit, with the credits per lead set by the job (all + VAT). Checkatrade's plans with leads start from £59 a month. Most leads go to 3 to 5 firms, so you also pay for the jobs you lose. An enquiry from your own website goes to you alone. I build those from ${P.fromWith} a month.`,
    cta1: 'Work out your cost per job',
    cta2: 'Compare the platforms',
  },
  facts: [
    { n: '£2–£35', k: 'per MyBuilder shortlist, + VAT' },
    { n: 'Up to 5', k: 'firms get the same Bark lead' },
    { n: '1', k: 'firm gets an enquiry from your site' },
  ],
  // Hero visual: one job, sold to five firms, next to one enquiry that reaches only you. Example data.
  lead: {
    tag: 'Example',
    job: 'Roof leak, slipped tiles',
    town: 'Poole · posted 09:02',
    price: 'Lead price set by the job',
    sent: 'Sent to 5 firms',
    rows: [
      { n: 'Roofer A', s: 'Replied 09:03' },
      { n: 'Roofer B', s: 'Replied 09:05' },
      { n: 'Roofer C', s: 'Replied 09:11' },
      { n: 'Roofer D', s: 'Replied 09:26' },
      { n: 'You, up a ladder', s: 'Paid, 10:40', me: true },
    ],
    own: 'Your website',
    ownJob: 'Enquiry · Roof leak, Poole',
    ownS: 'Only you · no lead fee',
  },
  strip: ['Roofing leads', 'Electrical leads', 'Plumbing leads', 'Builder leads', 'Landscaping leads', 'Cleaning leads', 'Bark', 'Checkatrade', 'MyBuilder', 'Rated People'],
  platforms: {
    eyebrow: 'Side by side',
    h2: 'What lead sites charge UK trades',
    lead: 'Four platforms, as each one publishes its prices. Every number links to the page I read it on.',
    cols: ['Platform', 'How you pay', 'Published price', 'Who else gets the job', 'Source'],
    rows: [
      { k: 'Bark', how: 'Credits for each lead you answer', price: '£1.80 + VAT per credit. Credits per lead depend on the service and job size. Credits expire after 3 months.', share: 'Up to 5 firms contact the customer', s: ['bark', 'whito'] as SrcId[] },
      { k: 'Checkatrade', how: 'Monthly membership, 12 months on fixed plans', price: 'Approved £30 a month, without a lead plan. Growth, with a set number of leads a year, from £59 a month.', share: 'Sent to several trades at once, no published limit', s: ['checkatrade', 'whito'] as SrcId[] },
      { k: 'MyBuilder', how: 'A fee each time a customer shortlists you', price: 'Typically £2 to £35 + VAT, by the size, value and place of the job. No membership.', share: 'No published limit', s: ['mybuilder'] as SrcId[] },
      { k: 'Rated People', how: 'Membership plus a price per lead', price: 'Membership from £35 + VAT a month. Leads average £15 + VAT.', share: 'Up to 3 trades can buy each lead', s: ['ratedpeople'] as SrcId[] },
    ],
    me: { k: 'Your own site + Google profile (me)', how: 'One monthly price, however many enquiries', price: `${P.fromWith} a month ${START.en.plus}, or ${P.website} once`, share: 'Nobody: the enquiry is yours' },
    note: 'Prices as each platform publishes them, read on 10 December 2026; they change often, so check before you sign. "+ VAT" adds 20%, a real cost if you are not VAT registered.',
  },
  calc: {
    eyebrow: 'Calculator',
    h2: 'What does one won job cost you in leads?',
    lead: 'Put in your own numbers. No platform publishes how many leads turn into jobs, so the win rate is yours to set.',
    h3: 'Your leads',
    lead1: 'Price per lead, before VAT',
    lead1Note: 'Rated People average £15 · MyBuilder £2–£35',
    leads: 'Leads a month',
    fee: 'Membership a month, before VAT',
    win: 'You win',
    winOf: (n: number) => `1 in ${n}`,
    vat: "I'm not VAT registered (add 20%)",
    out: {
      k: 'Cost per job won',
      month: 'Spent a month',
      jobs: 'Jobs won a month',
      year: 'Spent a year',
      vs: 'My plan with a website, first year',
      same: (m: string) => `the same as ${m} of your lead spend`,
      months: ['month', 'months'],
    },
    note: 'Simple arithmetic with your numbers, not a promise of enquiries. A new site takes months to climb in Google, so keep some leads while it does.',
    send: 'Ask me what your own site would bring',
  },
  own: {
    eyebrow: 'Bought or your own',
    before: 'A bought lead is',
    strong: 'a race against four other firms.',
    after: 'An enquiry from your own site is a conversation with one.',
    items: [
      { k: 'Shared or yours', p: 'On lead sites the quickest reply often wins, so you quote from the top of a ladder. An enquiry from your site waits for you.' },
      { k: 'Rented or owned', p: 'Stop paying a platform and its leads stop. Your website, domain, Google profile and reviews stay with you.' },
      { k: 'Their price or one price', p: 'Platforms set the lead price by the job and can change it. A plan with me is one price, however many enquiries come in.' },
    ],
  },
  trades: {
    eyebrow: 'By trade',
    h2: 'Roofing, electrical and plumbing leads: where they start',
    lead: 'Homeowners search Google or ask an AI assistant before they ever fill in a lead form. These searches can land on your own site.',
    label: 'People type',
    items: [
      { k: 'Roofing leads', ic: 'roof', q: ['roof leak repair poole', 'flat roof replacement', 'roofer near me'], p: 'Big jobs, so lead prices climb with them. A page for each roofing job and photos of real roofs win these searches.', to: ['roofers', 'roofingSeo'] },
      { k: 'Electrical leads', ic: 'bolt', q: ['electrician near me', 'ev charger installation', 'consumer unit replacement'], p: 'Many are urgent. A site that loads fast on a phone, with a short quote form, catches them before the next firm.', to: ['electricians', 'electricianSeo'] },
      { k: 'Plumbing leads', ic: 'tapDrop', q: ['emergency plumber', 'boiler service', 'blocked drain'], p: 'Local and urgent, and most calls start in Google Maps. Your Google profile matters as much as your site.', to: ['plumbers', 'plumberSeo'] },
      { k: 'Builder leads', ic: 'bricks', q: ['house extension builders', 'loft conversion', 'builders near me'], p: 'Long decisions. Customers look at past projects for weeks, and a site with case studies keeps you on their list.', to: ['construction'] },
      { k: 'Landscaping leads', ic: 'globe', q: ['garden landscaping', 'patio installation', 'fencing contractors'], p: 'Planned weeks ahead and chosen by photos. A gallery of finished gardens, with the towns named, does the selling.', to: ['tradesmen'] },
      { k: 'Cleaning leads', ic: 'check', q: ['end of tenancy cleaning', 'office cleaning', 'carpet cleaning'], p: 'Repeat work, so a customer is worth a year of visits. One who found your own site never cost a lead fee.', to: ['localSeo'] },
    ],
  },
  free: {
    eyebrow: 'Without buying leads',
    h2: 'How to get trade leads without paying for each one',
    lead: 'Six steps that bring enquiries to you alone. The first three cost nothing but time.',
    items: [
      { h: 'Set up your Google Business Profile', p: 'Free, and where most local searches end: the map with three firms. The right category, your real service area and photos of your work.', to: 'getOnGoogle' },
      { h: 'Give every job its own page', p: 'One page for boiler servicing, another for bathroom fitting. Google matches pages to searches, and one page about everything matches nothing well.', to: 'plumbers' },
      { h: 'Ask every customer for a review', p: 'A short message with your review link after each job. Reviews help you in Maps, and people read them before they ring.', to: 'reviewLink' },
      { h: 'Answer within minutes', p: 'A quote form that tells you the job, the town and a photo, and a text back to every call you miss.', to: 'pricing' },
      { h: 'Be clear enough for AI answers', p: 'ChatGPT and Gemini answer "who is a good roofer in Poole" from sites that state prices, areas and reviews plainly.', to: 'localSeo' },
      { h: 'Keep lead sites as a top-up', p: 'Use them in a quiet month or a new area, and check what each lead costs against the jobs it brings.', to: '' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about trade leads',
    lead: "Can't see yours? Send it in the form and I'll answer within 24 hours.",
    items: [
      { q: 'How much do trade leads cost in the UK?', a: 'On the prices the platforms publish (checked 10 December 2026): MyBuilder charges about £2 to £35 + VAT each time a customer shortlists you, Rated People leads average £15 + VAT on a membership from £35 + VAT a month, Bark credits are £1.80 + VAT with the number per lead set by the job, and Checkatrade plans with leads start from £59 a month. Bigger jobs cost more per lead on every platform that prices by job.' },
      { q: 'How much do Bark leads cost?', a: 'Bark sells credits at £1.80 + VAT each (checked 10 December 2026) and shows how many credits a lead needs before you answer it. The number depends on the service and the size of the job, so a big roofing job costs more than a small clean. Up to 5 firms can contact the same customer, and credits bought since November 2025 expire after 3 months.' },
      { q: 'Are trade leads worth it?', a: 'Work out what one won job costs you: add up a month of lead fees and membership, add VAT if you are not registered, and divide by the jobs you actually won. If that is well below your profit on a job, the leads pay. If you win 1 in 4 at £15 a lead, every job has already cost you £60 plus your share of the membership.' },
      { q: 'Why are trade leads so expensive?', a: `Lead sites buy the same Google clicks you could get for free. Advertisers bid around ${CPC.roofing} a click on "roofing leads" and ${CPC.plumbing} on "leads for plumbers" (Google Ads estimates, December 2026), and then sell each customer to several firms. You pay for the advertising and for the jobs other firms win.` },
      { q: 'What is the difference between shared and exclusive leads?', a: 'A shared lead goes to several firms: up to 3 on Rated People and up to 5 on Bark. An exclusive lead goes only to you and costs more. An enquiry from your own website or Google profile is exclusive by nature and has no fee per enquiry.' },
      { q: 'How do I get roofing, electrical or plumbing leads for free?', a: 'Set up and fill in your Google Business Profile, give each job you want its own page on your website, ask every customer for a review and answer enquiries fast. It costs time rather than money and builds over months, so many trades keep a lead site while it does.' },
      { q: 'How long until my own site brings enquiries?', a: 'Fixing your Google profile can bring calls within weeks. A new website usually takes a few months to climb for your town and trade. I would not cancel a lead site on day one: cut it back when your own enquiries cover it.' },
      { q: 'Do I pay VAT on leads?', a: 'The platforms above quote their prices before VAT. If you are not VAT registered you cannot claim it back, so a £15 lead costs you £18. I am not VAT registered, so my prices are final.' },
      { q: 'Should I leave Checkatrade or Bark?', a: `Not overnight. Track for two or three months what each lead source costs per job won, then cut the dearest one. Check your contract first: Checkatrade's fixed plans run for 12 months. With me, a plan for the site you already have is ${PRICES.noticeDaysWithoutWebsite} days' notice, and a plan with a website has a ${P.min}-month minimum.` },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. roofer, Poole' },
  cta: TM.cta,
  links: {
    pricing: 'Pricing', checkatradeCost: 'Checkatrade cost', websiteCost: 'Website cost in the UK', payMonthly: 'Pay monthly website', localSeo: 'Local SEO services', plumberSeo: 'SEO for plumbers', roofingSeo: 'Roofing SEO',
    gbp: 'Google Business Profile setup', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  pageNames: {
    roofers: 'Roofing website design', electricianSeo: 'SEO for electricians', roofingSeo: 'Roofing SEO', electricians: 'Websites for electricians', plumbers: 'Websites for plumbers', plumberSeo: 'SEO for plumbers',
    construction: 'Construction website design', tradesmen: 'Web design for tradesmen', localSeo: 'Local SEO services', getOnGoogle: 'Get your business on Google',
    reviewLink: 'Free review link', pricing: 'See my prices',
  } as Record<string, string>,
  footerDesc: TM.footerDesc,
  ui: { dateLocale: 'en-GB', checked: 'Checked', mine: 'Pricing', sources: 'Sources' },
};

export const TL_PL = {
  meta: {
    title: `Zlecenia dla fachowców w UK: ile kosztują leady | ${BUSINESS.shortName}`,
    description: 'Ile w UK kosztuje zlecenie z Bark, Checkatrade, MyBuilder i Rated People: ceny sprawdzone w grudniu 2026 i kalkulator kosztu wygranej roboty.',
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Zlecenia dla fachowców' },
  updated: 'Ceny portali sprawdzone 10 grudnia 2026',
  hero: {
    pre: 'Zlecenia dla fachowców · ceny w UK 2026',
    h1: ['Zlecenia', 'z', 'portali:', 'ile', 'naprawdę', 'kosztują'],
    mark: 0,
    answer: `Na brytyjskich portalach płacisz za zlecenie, zanim je wygrasz: MyBuilder £2–£35 za wpisanie na krótką listę klienta, Rated People średnio £15 za lead plus abonament od £35 miesięcznie, Bark £1,80 za kredyt, a liczbę kredytów ustala robota (wszystko + VAT). Checkatrade z planem zleceń kosztuje od £59 miesięcznie. To samo zlecenie dostaje zwykle 3 do 5 firm. Zapytanie z Twojej strony trafia tylko do Ciebie. Robię takie strony od ${P.fromWith} miesięcznie.`,
    cta1: 'Policz koszt jednej roboty',
    cta2: 'Porównaj portale',
  },
  facts: [
    { n: '£2–£35', k: 'za jedno wpisanie na MyBuilder, + VAT' },
    { n: 'do 5', k: 'firm dostaje ten sam lead z Bark' },
    { n: '1', k: 'firma dostaje zapytanie z Twojej strony' },
  ],
  lead: {
    tag: 'Przykład',
    job: 'Przecieka dach, zsunięte dachówki',
    town: 'Poole · dodane 09:02',
    price: 'Cena zależy od roboty',
    sent: 'Wysłane do 5 firm',
    rows: [
      { n: 'Dekarz A', s: 'Odpisał 09:03' },
      { n: 'Dekarz B', s: 'Odpisał 09:05' },
      { n: 'Dekarz C', s: 'Odpisał 09:11' },
      { n: 'Dekarz D', s: 'Odpisał 09:26' },
      { n: 'Ty, na drabinie', s: 'Zapłacone, 10:40', me: true },
    ],
    own: 'Twoja strona',
    ownJob: 'Zapytanie · przeciek dachu, Poole',
    ownS: 'Tylko Ty · bez opłaty za lead',
  },
  strip: ['Zlecenia dla dekarzy', 'Zlecenia dla elektryków', 'Zlecenia dla hydraulików', 'Zlecenia budowlane', 'Ogrody i bruk', 'Sprzątanie', 'Bark', 'Checkatrade', 'MyBuilder', 'Rated People'],
  platforms: {
    eyebrow: 'Porównanie',
    h2: 'Ile biorą portale ze zleceniami w UK',
    lead: 'Cztery portale, z których korzystają fachowcy w UK, i ich własne cenniki. Każda liczba prowadzi do strony, na której ją przeczytałem.',
    cols: ['Portal', 'Za co płacisz', 'Cena z cennika', 'Kto jeszcze dostaje robotę', 'Źródło'],
    rows: [
      { k: 'Bark', how: 'Kredyty za każde zlecenie, na które odpowiesz', price: '£1,80 + VAT za kredyt. Liczba kredytów zależy od usługi i wielkości roboty. Kredyty wygasają po 3 miesiącach.', share: 'Do klienta odzywa się do 5 firm', s: ['bark', 'whito'] as SrcId[] },
      { k: 'Checkatrade', how: 'Abonament, na stałych planach umowa na 12 miesięcy', price: 'Approved £30 miesięcznie, bez planu zleceń. Growth z ustaloną liczbą zleceń na rok od £59 miesięcznie.', share: 'Kilka firm naraz, bez podanego limitu', s: ['checkatrade', 'whito'] as SrcId[] },
      { k: 'MyBuilder', how: 'Opłata za każde wpisanie na krótką listę klienta', price: 'Zwykle £2–£35 + VAT, zależnie od wielkości, wartości i miejsca roboty. Bez abonamentu.', share: 'Bez podanego limitu', s: ['mybuilder'] as SrcId[] },
      { k: 'Rated People', how: 'Abonament plus opłata za każdy lead', price: 'Abonament od £35 + VAT miesięcznie. Lead średnio £15 + VAT.', share: 'Ten sam lead mogą kupić maksymalnie 3 firmy', s: ['ratedpeople'] as SrcId[] },
    ],
    me: { k: 'Twoja strona + wizytówka Google (ja)', how: 'Jedna opłata miesięczna, bez względu na liczbę zapytań', price: `${P.fromWith} miesięcznie, ${START.pl.plus}, albo ${P.website} jednorazowo`, share: 'Nikt: zapytanie jest Twoje' },
    note: 'Ceny z cenników portali, sprawdzone 10 grudnia 2026; zmieniają się często, więc sprawdź przed podpisaniem. „+ VAT” to 20% więcej, prawdziwy koszt, jeśli nie jesteś zarejestrowany do VAT.',
  },
  calc: {
    eyebrow: 'Kalkulator',
    h2: 'Ile kosztuje Cię jedna wygrana robota?',
    lead: 'Wpisz własne liczby. Żaden portal nie podaje, ile leadów zamienia się w roboty, więc skuteczność ustawiasz sam.',
    h3: 'Twoje zlecenia z portali',
    lead1: 'Cena jednego leada, bez VAT',
    lead1Note: 'Rated People średnio £15 · MyBuilder £2–£35',
    leads: 'Leadów w miesiącu',
    fee: 'Abonament miesięczny, bez VAT',
    win: 'Wygrywasz',
    winOf: (n: number) => `1 na ${n}`,
    vat: 'Nie jestem zarejestrowany do VAT (dolicz 20%)',
    out: {
      k: 'Koszt jednej wygranej roboty',
      month: 'Wydatek w miesiącu',
      jobs: 'Wygranych robót w miesiącu',
      year: 'Wydatek w roku',
      vs: 'Mój plan ze stroną, pierwszy rok',
      same: (m: string) => `tyle, ile ${m} Twoich wydatków na leady`,
      months: ['miesiąc', 'miesiące', 'miesięcy'],
    },
    note: 'Zwykła arytmetyka na Twoich liczbach, nie obietnica zapytań. Nowa strona potrzebuje kilku miesięcy, żeby wspiąć się w Google, więc przez ten czas zostaw część portali.',
    send: 'Zapytaj, co dałaby Ci własna strona',
  },
  own: {
    eyebrow: 'Kupione czy własne',
    before: 'Kupiony lead to',
    strong: 'wyścig z czterema innymi firmami.',
    after: 'Zapytanie z własnej strony to rozmowa tylko z Tobą.',
    items: [
      { k: 'Wspólne czy Twoje', p: 'Na portalu często wygrywa ten, kto odpisze pierwszy, więc wyceniasz z drabiny. Zapytanie z Twojej strony czeka na Ciebie.' },
      { k: 'Wynajęte czy własne', p: 'Przestajesz płacić portalowi i zlecenia się kończą. Strona, domena, wizytówka Google i opinie zostają przy Tobie.' },
      { k: 'Ich cennik czy jedna cena', p: 'Portal ustala cenę leada od roboty i może ją zmienić. Plan u mnie to jedna cena, bez względu na liczbę zapytań.' },
    ],
  },
  trades: {
    eyebrow: 'Według branży',
    h2: 'Zlecenia dla dekarzy, elektryków i hydraulików: skąd się biorą',
    lead: 'Brytyjski klient najpierw wpisuje robotę w Google albo pyta asystenta AI, a dopiero potem wypełnia formularz na portalu. Te same wyszukiwania mogą trafić na Twoją stronę.',
    label: 'Klienci wpisują',
    items: [
      { k: 'Dekarze', ic: 'roof', q: ['roof leak repair poole', 'flat roof replacement', 'roofer near me'], p: 'Duże roboty, więc i leady drożeją. Podstrona dla każdej usługi i zdjęcia prawdziwych dachów wygrywają te wyszukiwania.', to: ['roofersPl', 'roofingSeo'] },
      { k: 'Elektrycy', ic: 'bolt', q: ['electrician near me', 'ev charger installation', 'consumer unit replacement'], p: 'Często pilne. Strona, która szybko się ładuje na telefonie, z krótkim formularzem wyceny, łapie klienta przed następną firmą.', to: ['tradesmenPl', 'electricianSeo'] },
      { k: 'Hydraulicy', ic: 'tapDrop', q: ['emergency plumber', 'boiler service', 'blocked drain'], p: 'Lokalnie i na już, a większość telefonów zaczyna się w Mapach Google. Wizytówka znaczy tyle samo co strona.', to: ['plumbersPl', 'plumberSeo'] },
      { k: 'Firmy budowlane', ic: 'bricks', q: ['house extension builders', 'loft conversion', 'builders near me'], p: 'Długie decyzje. Klient tygodniami ogląda poprzednie realizacje, a strona z opisami robót trzyma Cię na jego liście.', to: ['constructionPl'] },
      { k: 'Ogrody i bruk', ic: 'globe', q: ['garden landscaping', 'patio installation', 'fencing contractors'], p: 'Planowane z wyprzedzeniem i wybierane po zdjęciach. Galeria gotowych ogrodów z nazwami miejscowości sprzedaje za Ciebie.', to: ['tradesmenPl'] },
      { k: 'Sprzątanie', ic: 'check', q: ['end of tenancy cleaning', 'office cleaning', 'carpet cleaning'], p: 'Stali klienci, więc jeden klient to rok wizyt. Ten, który znalazł Twoją stronę, nie kosztował ani funta za lead.', to: ['tradesmenPl'] },
    ],
  },
  free: {
    eyebrow: 'Bez kupowania leadów',
    h2: 'Jak zdobywać zlecenia bez płacenia za każde',
    lead: 'Sześć kroków, po których zapytania trafiają tylko do Ciebie. Pierwsze trzy kosztują tylko czas.',
    items: [
      { h: 'Załóż wizytówkę Google', p: 'Za darmo, a większość lokalnych wyszukiwań kończy się właśnie na mapie z trzema firmami. Dobra kategoria, prawdziwy obszar pracy i zdjęcia robót.', to: 'getOnGoogle' },
      { h: 'Daj każdej usłudze osobną podstronę', p: 'Osobno serwis bojlerów, osobno łazienki. Google dopasowuje podstrony do wyszukiwań, a jedna strona o wszystkim nie pasuje dobrze do niczego.', to: 'plumbersPl' },
      { h: 'Proś każdego klienta o opinię', p: 'Krótka wiadomość z linkiem do opinii po każdej robocie. Opinie pomagają w Mapach, a klienci czytają je, zanim zadzwonią.', to: 'gbp' },
      { h: 'Odpowiadaj w kilka minut', p: 'Formularz, z którego od razu wiesz, co, gdzie i jak to wygląda na zdjęciu, i SMS do każdego, kogo nie odebrałeś.', to: 'pricing' },
      { h: 'Pisz jasno, żeby cytowało Cię AI', p: 'ChatGPT i Gemini odpowiadają na „dobry dekarz w Poole” na podstawie stron, które jasno podają ceny, obszar i opinie.', to: 'plumberSeo' },
      { h: 'Portale tylko na dokładkę', p: 'Na słabszy miesiąc albo nowy teren. I licz, ile kosztuje Cię każdy lead w porównaniu z robotami, które przyniósł.', to: '' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o zlecenia z portali',
    lead: 'Nie ma Twojego pytania? Wyślij je w formularzu, odpowiem w 24 godziny.',
    items: [
      { q: 'Ile kosztują zlecenia dla fachowców w UK?', a: 'Według cenników portali (sprawdzone 10 grudnia 2026): MyBuilder bierze ok. £2–£35 + VAT za każde wpisanie na krótką listę klienta, w Rated People lead kosztuje średnio £15 + VAT przy abonamencie od £35 + VAT miesięcznie, kredyt w Bark to £1,80 + VAT, a ich liczba zależy od roboty, Checkatrade z planem zleceń zaczyna się od £59 miesięcznie. Im większa robota, tym droższy lead.' },
      { q: 'Ile kosztują leady z Bark?', a: 'Bark sprzedaje kredyty po £1,80 + VAT (sprawdzone 10 grudnia 2026) i przed odpowiedzią pokazuje, ile kredytów kosztuje dane zlecenie. Liczba zależy od usługi i wielkości roboty, więc duży dach kosztuje więcej niż małe sprzątanie. Do tego samego klienta może odezwać się do 5 firm, a kredyty kupione od listopada 2025 wygasają po 3 miesiącach.' },
      { q: 'Czy opłaca się kupować leady?', a: 'Policz, ile kosztuje Cię jedna wygrana robota: zsumuj miesiąc opłat za leady i abonament, dolicz VAT, jeśli nie jesteś zarejestrowany, i podziel przez roboty, które naprawdę wygrałeś. Jeśli wynik jest wyraźnie niższy niż Twój zarobek na robocie, portal się opłaca. Przy 1 wygranej na 4 leady po £15 każda robota kosztuje Cię już £60 plus część abonamentu.' },
      { q: 'Dlaczego leady są takie drogie?', a: `Portale kupują te same kliknięcia w Google, które możesz mieć za darmo. Reklamodawcy płacą ok. ${CPC.roofing} za kliknięcie w „roofing leads” i ${CPC.plumbing} w „leads for plumbers” (szacunki Google Ads, grudzień 2026), a potem sprzedają jednego klienta kilku firmom. Płacisz za reklamę i za roboty, które wygrali inni.` },
      { q: 'Czym się różni lead wspólny od wyłącznego?', a: 'Wspólny dostaje kilka firm: do 3 w Rated People i do 5 w Bark. Wyłączny dostajesz tylko Ty i kosztuje więcej. Zapytanie z Twojej strony albo wizytówki Google jest wyłączne z natury i nie ma opłaty za sztukę.' },
      { q: 'Jak zdobywać zlecenia w UK bez portali?', a: 'Załóż i uzupełnij wizytówkę Google, daj każdej usłudze osobną podstronę, proś każdego klienta o opinię i odpowiadaj szybko. To kosztuje czas, nie pieniądze, i rośnie miesiącami, więc wielu fachowców zostawia sobie na ten czas jeden portal.' },
      { q: 'Po jakim czasie własna strona da zapytania?', a: 'Poprawiona wizytówka Google potrafi dać telefony w kilka tygodni. Nowa strona zwykle potrzebuje kilku miesięcy, żeby wspiąć się na Twoją branżę i miasto. Nie rezygnowałbym z portalu pierwszego dnia: ogranicz go, kiedy własne zapytania go zastąpią.' },
      { q: 'Czy za leady płacę VAT?', a: 'Portale podają ceny bez VAT. Jeśli nie jesteś zarejestrowany do VAT, nie odzyskasz go, więc lead za £15 kosztuje Cię £18. Ja nie jestem zarejestrowany do VAT, więc moje ceny są ostateczne.' },
      { q: 'Czy rozmawiamy po polsku?', a: `Tak. Jestem Polakiem z Bournemouth, rozmawiamy po polsku, a Twoja strona i wizytówka mówią do klientów po angielsku. Plan do strony, którą już masz, to ${PRICES.noticeDaysWithoutWebsite} dni wypowiedzenia, a plan ze stroną ma minimum ${P.min} miesięcy.` },
    ],
  },
  contact: { ...FACHOWCY.contact, tradePh: 'np. dekarz, Poole' },
  cta: FACHOWCY.cta,
  links: {
    pricing: 'Cennik', checkatradeCost: 'Ile kosztuje Checkatrade', payMonthly: 'Strona w abonamencie', tradesmenPl: 'Strony dla fachowców', plumberSeo: 'Pozycjonowanie dla hydraulików', roofingSeo: 'Pozycjonowanie dla dekarzy',
    gbp: 'Wizytówka Google', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  pageNames: {
    roofersPl: 'Strony dla dekarzy', electricianSeo: 'Pozycjonowanie dla elektryków', roofingSeo: 'Pozycjonowanie dla dekarzy', tradesmenPl: 'Strony dla fachowców', plumbersPl: 'Strony dla hydraulików', plumberSeo: 'Pozycjonowanie dla hydraulików',
    constructionPl: 'Strony dla firm budowlanych', getOnGoogle: 'Jak dodać firmę do Google', gbp: 'Wizytówka Google', pricing: 'Zobacz cennik',
  } as Record<string, string>,
  footerDesc: FACHOWCY.footerDesc,
  ui: { dateLocale: 'pl-PL', checked: 'Sprawdzone', mine: 'Cennik', sources: 'Źródła' },
};

export type TradeLeadsCopy = typeof TL_EN;

/** Calculator inputs from pricing.ts: plans with a website and the start fee. */
export const calcPlans = () => ({
  setup: PRICES.setup,
  plans: { start: planPrice('start', true), growth: planPrice('growth', true), pro: planPrice('pro', true) },
});
