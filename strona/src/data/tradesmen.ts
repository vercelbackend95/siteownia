// Every word on /web-design-for-tradesmen/ (English only, no Polish pair; the Polish trade pages in trades-pl.ts
// are written for a different reader). Search: "web design for tradesmen"
// (320/month, avg 1.9 linking domains in the top 10; strategia/03). Not "website for tradesmen" or "tradesman website":
// those are directory searches (Checkatrade). Prices come from pricing.ts, never typed. First person singular.
// No in-person meetings. Market numbers only with their source (strategia/03, service page template, point 6).
import { PRICES, planPrice, gbp } from './pricing';
import { START, hasSetup } from './pricing';
import type { BUSINESS } from './business';

/** A Trades section item. `how` (how customers find this trade) and `job` (an example enquiry) feed the illustrated
 * layout in TradeScenes.astro; sections without them keep the page preview. */
export interface TradeItem { k: string; ic: string; h: string; p: string; how?: string; job?: string }
export interface TradeSection { eyebrow: string; h2: string; lead: string; items: TradeItem[]; howK?: string; setK?: string }

type TradeLinks = Partial<Record<keyof typeof BUSINESS.pages, string>>;

const P = {
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  from: gbp(planPrice('start', true)),
  min: PRICES.minMonthsWithWebsite,
  code: PRICES.codeAfterPayments,
  drop: gbp(PRICES.withWebsiteExtra),
};

export const TM = {
  meta: {
    title: `Web Design for Tradesmen, from ${P.from}/month | Tradesbury`,
    description: `Websites for UK tradesmen from ${P.from} a month or ${P.website} one-off: fast on phones, Google Business Profile set up, every enquiry caught.`,
    ogLocale: 'en_GB',
  },
  cta: 'Get a free check-up',
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'Web design for tradesmen' },

  hero: {
    pre: 'Web design · for UK trades',
    h1: ['Web', 'design', 'for', 'tradesmen'],
    mark: 3,
    answer: `I'm Bart, a web designer in Bournemouth. I build websites for plumbers, builders, electricians and roofers across the UK, set up their Google Business Profile and make sure no enquiry gets lost. ${P.website} one-off or from ${P.from} a month, live 7 days after I get your content.`,
    cta2: 'See the plans',
    stat: {
      n: '35%',
      t: 'of tradespeople on Google Maps have no working website',
      rows: [{ k: 'Plumbers', v: '41%' }, { k: 'Electricians', v: '38%' }],
      src: 'Digital Royalty census of 6,266 claimed Google Business Profiles in 12 UK towns and cities, reported by TechRadar Pro, November 2026',
      url: 'https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date',
    },
  },

  leads: {
    eyebrow: 'Own your enquiries',
    before: 'Bought leads go to several firms at once.',
    strong: 'Your own website and Google profile send enquiries to you alone,',
    after: 'and the reviews you collect stay yours.',
    items: [
      'Your domain, Google profile and analytics are in your name from day one.',
      `No 12-month contract: ${P.min} months minimum with a website.`,
      `After ${P.code} payments the site is yours and the plan drops by ${P.drop}.`,
      "Final prices: I'm not VAT registered.",
    ],
  },

  get: {
    eyebrow: 'What you get',
    h2: 'Website, Google and enquiries, set up together',
    lead: "A website on its own rarely brings work in. I set up all three, so people nearby find you and every enquiry reaches you, even when you're on a job.",
    items: [
      { k: 'site', h: 'A website built for phones', p: 'Your services, prices, area and photos, with a clear button on the first screen. Fast on a phone, where most people search for a trade.' },
      { k: 'google', h: 'Found on Google Maps', p: 'Your Google Business Profile set up and verified, with the right category, services and area, plus a review link and QR code.' },
      { k: 'enq', h: 'Every enquiry caught', p: "A form that replies for you and tells you straight away. On the Growth plan, missed callers get a text and you get a reminder to call back." },
    ],
  },

  trades: {
    eyebrow: 'Trades',
    h2: 'How each trade gets work',
    lead: 'Every trade gets found differently. The site and Google profile are set up for the jobs you want more of.',
    items: [
      { k: 'plumber', ic: 'tapDrop', h: 'Plumbers', how: 'Most jobs start with an urgent search on a phone: a leak, no hot water, a boiler that won’t fire.', job: 'Leak under the kitchen sink · Poole', p: 'Emergency and boiler work on the first screen, the areas you cover, and a quick way to send a photo of the problem.' },
      { k: 'builder', ic: 'bricks', h: 'Builders', how: 'Bigger jobs and longer decisions: people look through past work and ask two or three firms to quote.', job: 'Single-storey extension, quote · Christchurch', p: 'Past projects with photos, the kinds of work you take on and a quote form, with a follow-up after every quote.' },
      { k: 'electrician', ic: 'bolt', h: 'Electricians', how: 'Searches for “electrician near me”, landlords who need an EICR, and people checking you’re qualified.', job: 'EICR for a rental flat · Bournemouth', p: 'Your services and certifications clearly listed, and a Google profile set up for “electrician near me” searches.' },
      { k: 'roofer', ic: 'roof', h: 'Roofers', how: 'Work comes in waves: after a storm everyone calls at once, the rest of the year it’s repairs and quotes.', job: 'Slipped tiles after the storm · Wimborne', p: 'Repairs and new roofs on separate pages, and a form that still catches enquiries when everyone rings after a storm.' },
    ] as TradeItem[],
    howK: 'How they get work',
    setK: 'What I set up',
  } as TradeSection,

  plans: {
    eyebrow: 'Prices',
    h2: 'One monthly price, or pay once',
    lead: `Plans with a website start at ${P.from} a month ${START.en.plus}. Prefer to pay once? A website with your Google profile is ${P.website}.`,
    per: '/month',
    rec: 'Recommended',
    once: { h: 'Website, one-off', p: 'Google Business Profile included, yours straight away.' },
    more: 'See every plan and add-on',
  },

  steps: {
    eyebrow: 'How it works',
    h2: 'From first message to live site',
    items: [
      { h: 'Send the form', p: 'Tell me your trade and area. I reply within 24 hours.' },
      { h: 'A short brief', p: 'About 15 minutes online, plus a few photos from your phone.' },
      { h: 'Live in 7 days', p: 'Your site goes live 7 days after I get your content, with 2 rounds of changes.' },
      { h: 'Every month', p: 'A plain report and small changes whenever you message me.' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions tradesmen ask me',
    lead: "Can't see yours? Send it in the form and I'll answer within 24 hours.",
    items: [
      { q: 'How much does a website for a tradesman cost?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'How is this different from Checkatrade or Bark?', a: "There, you pay for a place in someone else's marketplace, often next to other firms, or for leads that several firms receive. Here, enquiries come straight to you through your own site and Google profile, and the reviews stay yours." },
      { q: 'I already have a Yell or Wix website. Can you help?', a: 'Yes. I can move it to a new site for the price of a new site, or keep it and work on your Google profile and enquiries around it on a plan without a website.' },
      { q: 'How much of my time does it take?', a: 'About 15 minutes for a short online brief, then some photos from your phone and a yes on the draft. I write the words for you.' },
      { q: 'Will I be number one on Google?', a: "I won't promise that, and nobody honest can. I set up everything Google looks at for local trades, and you'll see the work and the enquiries in your monthly report." },
    ],
  },

  contact: {
    eyebrow: 'Free check-up',
    h2: 'Start with a free check-up',
    lead: 'I record a 10-minute video and prepare one page: your Google profile, where you sit in Maps, 3 competitors and the 3 things to fix first. Free, for UK trades.',
    ticks: ['A reply within 24 hours', 'No obligation', 'In English or Polish'],
    title: 'Your free check-up',
    reply: 'Reply within 24 hours',
    legend: 'What do you need?',
    needs: [
      { v: 'checkup', t: 'Free check-up' },
      { v: 'website', t: 'New website' },
      { v: 'gbp', t: 'Google Business Profile' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Your trade and town',
    tradePh: 'e.g. electrician, Southampton',
    send: 'Send my enquiry',
  },

  // Hero proof row under the buttons, and the example site on the phone beside the copy (labelled as an example).
  facts: [
    { n: P.website, k: 'one-off, Google profile included' },
    { n: `${P.from}/mo`, k: `on a plan, ${START.en.tag}` },
    { n: '7 days', k: 'from your content to live' },
  ],
  mock: {
    label: 'Example site',
    brand: 'Your business',
    ic: 'bolt',
    h: 'Electrician in Poole, booked this week',
    p: 'Fault finding, rewires and EV chargers. Free quotes within a day.',
    s: [{ ic: 'bolt', t: 'Fault finding' }, { ic: 'wrench', t: 'Rewires' }, { ic: 'clock', t: 'Same week' }],
    area: 'Covering Poole & Bournemouth',
    btn: 'Get a quote',
    rating: '5.0 on Google',
    toastK: 'New enquiry',
    toastV: 'Consumer unit swap · Poole',
  },
  strip: ['Plumbers', 'Electricians', 'Builders', 'Roofers', 'Decorators', 'Handymen', 'Landscapers', 'Plasterers'],
  compare: {
    h3: 'Lead sites or your own site?',
    cols: ['Lead sites and portals', 'Your own site and Google profile'],
    rows: [
      ['Who gets the enquiry', 'Often several firms at once', 'Only you'],
      ['What you pay for', 'A listing, or each lead', 'One monthly price, however many enquiries'],
      ['Your reviews', 'On their platform', 'On your Google profile'],
      ['If you stop paying', 'Your profile goes quiet', 'Domain and Google profile stay yours'],
    ],
  },
  flow: {
    eyebrow: 'Missed calls, caught',
    h2: "What happens when you can't pick up",
    lead: 'A normal working day on the Growth plan. Pick a moment, or let it play.',
    label: 'Example scenario',
    steps: [
      { t: '10:14', h: "A call you can't take", p: "You're up a ladder. The customer rings once and would usually try the next firm.", k: 'call', a: 'Missed call', b: '07700 900123' },
      { t: '10:15', h: 'They get a text straight away', p: 'A text with a link goes out on its own, so the customer waits for you instead of ringing round.', k: 'sms', a: "Sorry I missed your call. Tell me what you need here and I'll get back to you today.", b: 'Describe the job' },
      { t: '10:21', h: 'The enquiry lands with a photo', p: 'The job, the address and a photo arrive in one inbox and on your phone.', k: 'enq', a: 'New enquiry', b: 'Sockets tripping in the kitchen. Photo attached.' },
      { t: 'Friday', h: 'A review, asked for you', p: 'After the job a polite review request goes out by itself, so your Google rating keeps growing.', k: 'review', a: 'Leave a review', b: 'Came the same week and sorted it fast.' },
    ],
  },
  // Break-even sum under the plans: the first year (setup + 12 monthly payments, from pricing.ts) divided by the profit
  // the visitor types in. Plain arithmetic, labelled as such, never a promise of results.
  calc: {
    h3: 'How many jobs pay for the first year?',
    label: 'Your average profit per job',
    plan: 'Plan',
    year: 'First year on',
    yearNote: hasSetup ? 'setup fee + 12 monthly payments' : '12 monthly payments',
    jobs: ['job a year', 'jobs a year'] as string[],
    every: 'about one every',
    months: ['month', 'months'] as string[],
    note: 'Simple arithmetic with your own number, not a promise of work.',
    value: 150,
  },
  pagesUi: { browser: 'yourbusiness.co.uk', label: 'Page preview' },

  // Footer links by page key, in order; the other trade pages go in before 'about'. Pages missing in a language are skipped.
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', smallBusiness: 'Small business websites', gbp: 'Google Business Profile setup', webDesignBournemouth: 'Web design in Bournemouth',
    about: 'About me', contact: 'Contact', terms: 'Terms of business',
  } as TradeLinks,
  tradeLinks: {
    tradesmen: 'Web design for tradesmen',
    plumbers: 'Websites for plumbers',
    electricians: 'Websites for electricians',
    construction: 'Construction website design',
    roofers: 'Roofing website design',
  } as TradeLinks,
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK trades and small businesses.',
};

/** Optional section of short, sourced answers (for Google's AI Overview and AI assistants), shown after the prices. */
export interface TradeGuide {
  eyebrow: string; h2: string; lead: string;
  chart: { label: string; max: number; rows: readonly { k: string; lo: number; hi: number }[]; me: { k: string; v: number }; src: string; url: string };
  answers: { q: string; v: string; u: string; a: string; link?: keyof typeof BUSINESS.pages }[];
  check: { h3: string; items: string[] };
  more: Partial<Record<keyof typeof BUSINESS.pages, string>>;
}

/** A link to a working example site (/examples/), shown under the hero's facts. */
export interface TradeExample { text: string; href: string }
export type TradeCopy = typeof TM & { guide?: TradeGuide; example?: TradeExample };
