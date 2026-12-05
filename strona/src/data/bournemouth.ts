// Every word on /en/web-design-bournemouth/ (English only: no Polish pair). Prices come from pricing.ts, never typed.
// First person singular: Bartek works alone. No in-person meetings on the site (only on the Google profile).
import { PRICES, planPrice, gbp } from './pricing';

const P = {
  website: gbp(PRICES.website),
  gbp: gbp(PRICES.googleListing),
  setup: gbp(PRICES.setup),
  from: gbp(planPrice('start', true)),
  startNo: gbp(planPrice('start', false)),
  code: PRICES.codeAfterPayments,
};

export const WB = {
  meta: {
    title: `Web Design Bournemouth | Websites from ${P.website} | Tradesbury`,
    description: `Web designer in Bournemouth building websites, Google Business Profiles and enquiry forms for local trades and small firms. ${P.website} one-off or from ${P.from} a month. Live in 7 days.`,
    ogLocale: 'en_GB',
  },
  cta: 'Get a free check-up',
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'Web design in Bournemouth' },

  hero: {
    pre: 'Web designer · Bournemouth, Dorset',
    h1a: 'Web design in',
    h1b: 'Bournemouth',
    h1c: 'for local trades',
    lead: 'I build your website, set up your Google Business Profile and send every enquiry to your phone. Based in Bournemouth, working with firms from Poole to the New Forest.',
    facts: [
      { b: P.website, s: 'one-off, Google profile included' },
      { b: `${P.from}/mo`, s: `or pay monthly, + ${P.setup} to start` },
      { b: '7 days', s: 'from your content to a live site' },
    ],
    cta2: 'See the prices',
    // Labels on the map of the bay (towns only, never an address).
    towns: { poole: 'Poole', bournemouth: 'Bournemouth', christchurch: 'Christchurch', forest: 'New Forest', southampton: 'Southampton' },
    scroll: 'Scroll',
  },

  marquee: ['Bournemouth', 'Poole', 'Christchurch', 'New Forest', 'Southampton', 'Dorset', 'Online across the UK'],

  search: {
    eyebrow: 'Local search',
    h2: 'Your listing in a local search',
    lead: 'Pick your trade and town. This is roughly what a customer sees on their phone, before and after I set your profile up.',
    tradeLegend: 'Your trade',
    trades: ['Plumber', 'Electrician', 'Builder', 'Roofer', 'Cleaner'],
    townLegend: 'Your town',
    towns: ['Bournemouth', 'Poole', 'Christchurch'],
    segLabel: 'Profile state',
    segA: 'Profile today',
    segB: 'Profile set up',
    note: 'Nobody can promise first place. A complete profile and a fast site give you a fair chance of the call.',
    ui: {
      near: 'near',
      results: 'Places',
      you: 'Your business',
      bare: 'No website · No photos · Hours not set',
      full: 'Open now · 6 photos · Replies to messages',
      btnsBare: ['Directions'],
      btnsFull: ['Website', 'Directions', 'Message'],
      alert: 'New enquiry',
      alertP: 'From your website form',
    },
  },

  included: {
    eyebrow: 'What you get',
    h2: 'What every website includes',
    lead: 'The first three come with every website I build. The fourth comes with a monthly plan.',
    items: [
      { k: 'Website', h: 'A fast site built for phones', p: 'Your services, prices and towns in your own words and photos. Live 7 days after I get your content.' },
      { k: 'Google', h: 'A Google profile, set up and verified', p: 'So you show on Google Maps for the towns you cover. Listed on Bing and Apple Maps too.' },
      { k: 'Enquiries', h: 'A form that replies for you', p: 'Every enquiry gets an automatic reply and lands on your phone with the job, the town and photos.' },
      { k: 'Every month', h: 'Changes, care and a plain report', p: 'Hosting, backups and small changes by message, and a report of where each enquiry came from.', f: `On plans from ${P.from} a month` },
    ],
    demo: {
      site: { h: 'Leaking tap? Same-day plumber in Poole', btn: 'Request a quote' },
      gbp: { name: 'Your business', meta: 'Plumber · Poole · Open', btns: ['Directions', 'Website', 'Message'] },
      form: { in: 'Hi, the boiler pressure keeps dropping. Can you have a look this week?', out: 'Thanks, got it. I’ll call you back today.', auto: 'Sent automatically' },
      report: { k: 'Where enquiries came from', bars: ['Google Maps', 'Website form', 'Missed-call text'] },
    },
  },

  local: {
    eyebrow: 'Based in Bournemouth',
    h2: 'One web designer, based in Bournemouth',
    text: 'I live in Bournemouth and I work alone. I build the site, set up your Google profile and answer your messages myself, so the person who replies is the person doing the work. I build for trades and small local firms: plumbers, electricians, builders, roofers and cleaners, from Poole to the New Forest.',
    // Phrases in `text` that get the lime mark (matched word for word).
    marks: ['in Bournemouth', 'I work alone.', 'myself,'],
    facts: [
      { b: '24 hours', s: 'to reply to every enquiry' },
      { b: 'English or Polish', s: 'help in either language' },
      { b: 'UK-wide', s: 'online, by form, message and video' },
    ],
  },

  prices: {
    eyebrow: 'Prices',
    h2: 'Prices for a website in Bournemouth',
    lead: "Prices on the page and no VAT on top: I'm not VAT registered. Intro prices stay with you for as long as you're a client.",
    cards: [
      { k: 'Website, one-off', n: PRICES.website, per: '', p: 'Your Google Business Profile is included. Pay once and the site is yours from day one.', link: 'Compare all prices', to: 'pricing' },
      { k: 'Pay monthly', n: planPrice('start', true), per: '/mo', pre: 'from', p: `+ ${P.setup} to start. Website, hosting, Google and changes every month. The site is yours after ${P.code} payments.`, link: 'See the pay monthly plan', to: 'payMonthly' },
      { k: 'Google profile only', n: PRICES.googleListing, per: '', p: "Set up and verified, for firms that don't need a website yet." },
    ],
    sr: { per: 'a month', from: 'from' },
  },

  process: {
    eyebrow: 'From brief to launch',
    h2: 'Your site live in four steps',
    lead: 'You spend about 15 minutes on a brief. I do the rest.',
    steps: [
      { d: 'Step 1', h: 'Get in touch', p: 'Send the form below. I reply within 24 hours.' },
      { d: 'Step 2', h: 'A short brief', p: 'About 15 minutes online, plus a few photos from your phone.' },
      { d: 'Step 3', h: 'Live in 7 days', p: 'Your site goes live 7 days after I get your content, with 2 rounds of changes.' },
      { d: 'Step 4', h: 'Every month', p: 'On a plan: a plain report, and changes whenever you message me.' },
    ],
  },

  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about web design in Bournemouth',
    lead: "Can't see yours? Send it in the form and I'll answer within 24 hours.",
    ask: 'Ask a question',
    items: [
      { q: 'Do you only work with businesses in Bournemouth?', a: "No. I'm based in Bournemouth and work with firms across Dorset, Southampton and the New Forest, and online across the UK. Briefs, drafts and changes all happen by form, message and short video." },
      { q: 'How much does a website cost in Bournemouth?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month plus ${P.setup} to start on a plan that also covers hosting, changes and Google. I'm not VAT registered, so those are final prices.` },
      { q: 'How long does a website take?', a: 'Your site is live 7 days after I get your content, with 2 rounds of changes. The brief takes about 15 minutes.' },
      { q: 'Will I show up on Google Maps?', a: "Verifying your profile usually takes from a few days to a few weeks, and Google decides. Climbing the results takes weeks to months. I won't promise a top-3 spot; you'll see the work in your monthly report." },
      { q: 'Can you take over my current website?', a: `Yes. I can move it from Wix, WordPress or Yell for the price of a new site, or keep it and work on Google and enquiries around it from ${P.startNo} a month.` },
    ],
  },

  contact: {
    eyebrow: 'Free check-up',
    h2: 'Start with a free check-up',
    lead: 'I record a 10-minute video and prepare one page: your Google profile, where you sit in Maps, 3 competitors and the 3 things to fix first. Free, for UK businesses.',
    ticks: ['I reply within 24 hours', 'No 12-month contract', 'Your domain and site are yours'],
    legend: 'What do you need?',
    needs: [
      { v: 'website', t: 'A new website' },
      { v: 'enquiries', t: 'More enquiries for my current site' },
      { v: 'checkup', t: 'Just the free check-up' },
    ],
    trade: 'Your trade and town',
    tradePh: 'Plumber, Poole',
    send: 'Send my request',
    reply: 'Reply within 24 hours',
  },

  footerDesc: 'Web design in Bournemouth for trades and small firms',
  pricingLink: 'Pricing',
  payMonthlyLink: 'Pay monthly',
} as const;
