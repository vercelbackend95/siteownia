// Every word on /en/web-design-for-tradesmen/ (English only, no Polish pair; the Polish trade pages in trades-pl.ts
// are written for a different reader). Search: "web design for tradesmen"
// (320/month, avg 1.9 linking domains in the top 10; strategia/03). Not "website for tradesmen" or "tradesman website":
// those are directory searches (Checkatrade). Prices come from pricing.ts, never typed. First person singular.
// No in-person meetings. Market numbers only with their source (strategia/03, service page template, point 6).
import { PRICES, planPrice, gbp } from './pricing';
import type { BUSINESS } from './business';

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
    title: `Web Design for Tradesmen, from ${P.from}/month | Siteownia`,
    description: `Websites for UK tradesmen with a Google Business Profile and a form that catches every enquiry. ${P.website} one-off or from ${P.from} a month, live 7 days after your content. No 12-month contract.`,
    ogLocale: 'en_GB',
  },
  cta: 'Get a free check-up',
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'Web design for tradesmen' },

  hero: {
    pre: 'Web design · for UK trades',
    h1: ['Web', 'design', 'for', 'tradesmen'],
    mark: 3,
    answer: `I'm Bartek, a web designer in Bournemouth. I build websites for plumbers, builders, electricians and roofers across the UK, set up their Google Business Profile and make sure no enquiry gets lost. ${P.website} one-off or from ${P.from} a month, live 7 days after I get your content.`,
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
    h2: 'Built around how each trade gets work',
    lead: 'Every trade gets found differently. The site and Google profile are set up for the jobs you want more of.',
    items: [
      { k: 'plumber', ic: 'tapDrop', h: 'Plumbers', p: 'Emergency and boiler work on the first screen, the areas you cover, and a quick way to send a photo of the problem.' },
      { k: 'builder', ic: 'bricks', h: 'Builders', p: 'Past projects with photos, the kinds of work you take on and a quote form, with a follow-up after every quote.' },
      { k: 'electrician', ic: 'bolt', h: 'Electricians', p: 'Your services and certifications clearly listed, and a Google profile set up for “electrician near me” searches.' },
      { k: 'roofer', ic: 'roof', h: 'Roofers', p: 'Repairs and new roofs on separate pages, and a form that still catches enquiries when everyone rings after a storm.' },
    ],
  },

  plans: {
    eyebrow: 'Prices',
    h2: 'One monthly price, or pay once',
    lead: `Plans with a website start at ${P.from} a month plus ${P.setup} to start. Prefer to pay once? A website with your Google profile is ${P.website}.`,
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
      { q: 'How much does a website for a tradesman cost?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month plus ${P.setup} to start on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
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

  // Footer links by page key, in order; the other trade pages go in before 'about'. Pages missing in a language are skipped.
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', webDesignBournemouth: 'Web design in Bournemouth',
    about: 'About me', contact: 'Contact', terms: 'Terms of business',
  } as TradeLinks,
  tradeLinks: {
    tradesmen: 'Web design for tradesmen',
    plumbers: 'Websites for plumbers',
    construction: 'Construction website design',
  } as TradeLinks,
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK trades and small businesses.',
};

export type TradeCopy = typeof TM;
