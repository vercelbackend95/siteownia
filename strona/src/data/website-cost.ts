// Every word on /website-cost-uk/ (English only, no Polish pair). Rendered by WebsiteCost.astro.
// Search (Porter, Google UK, 5.12.2026): "how much does a website cost" 720 (KD 20), "website cost" 480 (KD 20), the
// "website cost uk / website design cost uk / web design prices uk" cluster 480 (KD 5–13), "how much does a website
// cost uk" 210 (KD 14), "how much does it cost to build a website uk" 90, "website cost per month" 90, "ecommerce
// website cost uk" 50, "website hosting cost uk" 30, "website maintenance cost uk" 30.
// The SERP has an AI Overview built from agency price guides, so the page opens with a direct answer and a sourced
// table. Market numbers come only from the two guides in SRC, each linked with the date I checked it. My own prices
// come from pricing.ts, never typed. First person singular. No in-person meetings.
import { PRICES, PLAN_IDS, planPrice, gbp, type PlanId } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';
import { START, hasSetup } from './pricing';

export const SRC = {
  as: { name: 'Authentic Style, UK website cost guide', short: 'Authentic Style', url: 'https://authenticstyle.co.uk/how-much-does-a-website-cost-uk/', checked: '5 December 2026' },
  db: { name: 'Designbox, UK website cost guide', short: 'Designbox', url: 'https://designbox.co.uk/how-much-does-a-website-cost-uk/', checked: '5 December 2026' },
} as const;
export type SrcId = keyof typeof SRC;

const P = {
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  from: gbp(planPrice('start', true)),
  start: gbp(PRICES.plans.start),
  page: gbp(PRICES.addons.extraPage),
  extra: gbp(PRICES.withWebsiteExtra),
  min: PRICES.minMonthsWithWebsite,
  code: PRICES.codeAfterPayments,
};

// One-off add-ons offered in the calculator (prices from pricing.ts).
export const CALC_ADDONS = ['businessEmail', 'quoteForm', 'booking', 'payments', 'reviewCards'] as const;
export const INCLUDED_PAGES = 5;

export const WC = {
  meta: {
    title: `How Much Does a Website Cost in the UK? (2026) | ${BUSINESS.shortName}`,
    description: `UK website costs in 2026: DIY builders, freelancers and agencies compared, with yearly running costs and a free calculator. Real price ranges with sources.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Website cost in the UK' },
  updated: 'Prices checked 5 December 2026',
  hero: {
    pre: 'UK price guide 2026',
    h1: ['How', 'much', 'does', 'a', 'website', 'cost', 'in', 'the', 'UK?'],
    mark: 5,
    answer: `A small business website in the UK costs about £200–£500 to build yourself on a builder such as Wix, £1,000–£2,500 from a freelancer, £3,000–£5,000 from a small studio and £10,000 or more from a larger agency. On top, expect £120–£300 a year for good hosting and £10–£20 a year for a .co.uk domain. Those ranges come from a UK price survey by ${SRC.as.short}. With me, a website is ${P.website} one-off, or ${P.from} a month with hosting and changes included.`,
    cta2: 'Work out your own price',
  },
  facts: [
    { n: '£3k–£10k', k: 'what most UK small firms budget for a website' },
    { n: '£120–£300', k: 'a year for good hosting' },
    { n: P.website, k: 'a website with me, one-off' },
  ],
  // Hero chart: one-off build, smaller bespoke site, by who builds it (Authentic Style).
  chart: {
    label: 'One-off build, small site, UK 2026',
    max: 12000,
    rows: [
      { k: 'DIY on a builder', lo: 200, hi: 500 },
      { k: 'Freelancer', lo: 1000, hi: 2500 },
      { k: 'Small studio', lo: 3000, hi: 5000 },
      { k: 'Agency, 10+ staff', lo: 10000, hi: 12000 },
    ],
    me: { k: 'Me, up to 5 pages', v: PRICES.website },
  },
  strip: ['DIY builders', 'Freelancers', 'Studios', 'Agencies', 'Hosting', 'Domains', 'Maintenance', 'VAT', 'Pay monthly', 'Pay once'],
  routes: {
    eyebrow: 'Side by side',
    h2: 'What each route costs, upfront and every month',
    lead: 'The same small business site can cost a few hundred pounds or ten thousand. The difference is who does the work and what is included. Every number here links to its source.',
    cols: ['Route', 'To build', 'After that', 'Who does the work', 'Source'],
    rows: [
      { k: 'DIY website builder', b: '£200–£500 for a simple DIY build', m: 'Wix £9–£119+ a month, Squarespace £12–£79+', w: 'You: words, photos, design, SEO', s: 'as' as SrcId },
      { k: 'Freelancer', b: '£1,000–£2,500 for a smaller bespoke site', m: 'Hosting and changes, quoted separately', w: 'One person, often £40–£70 an hour', s: 'as' as SrcId },
      { k: 'Small studio (2–5 staff)', b: '£3,000–£5,000 for a smaller bespoke site', m: 'Usually a support plan', w: 'A small team', s: 'as' as SrcId },
      { k: 'Agency brochure site', b: '£2,500–£10,000', m: '£100–£500 a month for an SME, with hosting, maintenance and basic SEO', w: 'An agency team', s: 'db' as SrcId },
      { k: 'Online shop', b: '£3,000–£8,000 for a starter shop', m: 'Hosting, payments and upkeep on top', w: 'An agency team', s: 'db' as SrcId },
    ],
    me: { k: `${BUSINESS.shortName} (me)`, b: `${P.website} one-off, up to 5 pages, Google profile included`, m: `or ${P.from} a month ${START.en.tag}, with hosting and changes`, w: 'Me, from Bournemouth' },
    note: `Designbox gives its prices without VAT. If a firm is VAT registered, add 20% to the quote. I'm not VAT registered, so my prices are final.`,
  },
  running: {
    eyebrow: 'Running costs',
    h2: 'What a website costs every year after it goes live',
    lead: "The build is one bill. These come back every month or year, and they're the part most quotes leave out.",
    items: [
      { ic: 'globe', k: 'Domain', v: '£10–£20', u: 'a year to renew a .co.uk', p: 'Often £1–£15 in the first year, then the normal price.', s: 'as' as SrcId },
      { ic: 'bolt', k: 'Hosting', v: '£120–£300', u: 'a year for good hosting', p: 'Cheap shared hosting is £2–£10 a month; VPS £10–£35.', s: 'as' as SrcId },
      { ic: 'wrench', k: 'Content updates', v: '£50–£150', u: 'a month', p: 'New prices, photos and pages done for you. Support retainers run from £50 to £1,500 a month.', s: 'as' as SrcId },
      { ic: 'cal', k: 'All in, kept up', v: '£500–£1,500', u: 'a year', p: 'A rough yearly figure for a maintained business site.', s: 'db' as SrcId },
    ],
  },
  drivers: {
    eyebrow: 'What moves the price',
    before: 'Most of a website quote is',
    strong: 'time',
    after: 'not technology: pages, words, photos and changes.',
    items: [
      { k: 'Pages', p: `Each service and each town you cover is a page. Five pages is a different job from twenty. With me, up to ${INCLUDED_PAGES} are included and each extra one is ${P.page}.` },
      { k: 'Words and photos', p: 'If you write the copy and send photos, the build is quicker. If the designer writes everything, you pay for that time.' },
      { k: 'Features', p: 'Online booking, payments, quote forms and a shop each add work. A brochure site with a contact form is the cheapest kind.' },
      { k: 'Bespoke design', p: 'A design drawn from scratch takes longer than a proven layout. For a trade site, a fast, clear layout usually matters more than a unique one.' },
      { k: 'Changes after launch', p: 'Who updates prices and photos next year, and what they charge, often costs more over three years than the build.' },
      { k: 'VAT', p: 'A VAT-registered business adds 20% to the quote. Check if the price you compare includes it.' },
    ],
  },
  calc: {
    eyebrow: 'Calculator',
    h2: 'Work out what your website would cost with me',
    lead: 'Pick how you want to pay, how many pages you need and any extras. The numbers are my real prices.',
    h3: 'Your website',
    modeLabel: 'How you pay',
    modes: { once: 'Pay once', monthly: 'Pay monthly' },
    pagesLabel: 'Pages',
    pagesNote: `${INCLUDED_PAGES} included, then ${P.page} each`,
    planLabel: 'Plan',
    addonsLabel: 'Extras, one-off',
    out: {
      start: 'To start',
      year1: 'First 12 months',
      year2: 'Each year after',
      three: 'Three years',
      onceLater: 'Hosting and domain, quoted with your site',
      perMonth: 'a month',
    },
    notes: {
      once: `Paid half before I start and half before the site goes live. The code is yours once it's paid.`,
      monthly: `${hasSetup ? `${START.en.short} plus the first month.` : 'Nothing up front: the first payment is due when the site goes live.'} ${P.min} months minimum. After ${P.code} payments the site is yours and the plan drops by ${P.extra} a month.`,
    },
    send: 'Ask me for a firm price',
  },
  check: {
    eyebrow: 'Before you sign',
    h2: 'Six questions to ask about any website quote',
    items: [
      { h: 'Is the domain in my name?', p: 'If the designer owns it, leaving them gets hard. Yours should be registered to you.' },
      { h: 'Who owns the site?', p: 'Ask when the code becomes yours: on payment, after a term, or never.' },
      { h: 'What does year two cost?', p: 'Hosting, renewals and support often cost more than the first year suggests.' },
      { h: 'How long is the contract?', p: 'Ask for the minimum term and the notice period before you sign, not when you want to leave.' },
      { h: 'What does a change cost?', p: 'A new price list or photo can be free, by the hour or by the job. Ask now.' },
      { h: 'Is VAT included?', p: 'A £2,000 quote plus VAT is £2,400. Compare like with like.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Website cost questions',
    lead: 'Anything else about price, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'How much should a small business website cost in the UK?', a: `Most UK small businesses budget £3,000–£10,000 for a website, according to ${SRC.as.short}. A freelancer usually charges £1,000–£2,500 for a smaller site, and building it yourself costs £200–£500 plus a monthly plan. With me it's ${P.website} one-off for up to 5 pages, with your Google Business Profile included.` },
      { q: 'How much does a website cost per month in the UK?', a: `Website builders cost about £9–£119+ a month for Wix and £12–£79+ for Squarespace (${SRC.as.short}). Designbox puts the monthly cost for a small firm at £100–£500 with hosting, maintenance and basic SEO. My plans with a website start at ${P.from} a month ${START.en.plus}, and at ${P.start} a month if you already have a site.` },
      { q: 'How much does website hosting cost in the UK?', a: `Good hosting costs about £120–£300 a year; cheap shared hosting £2–£10 a month (${SRC.as.short}). On my plans, hosting, SSL, backups and monitoring are included.` },
      { q: 'How much does a .co.uk domain cost?', a: `Often £1–£15 in the first year and £10–£20 a year to renew (${SRC.as.short}). I register your domain in your name, so it stays yours whatever you decide.` },
      { q: 'How much does an ecommerce website cost in the UK?', a: `Designbox puts a starter online shop at £3,000–£8,000 and a growing one at £8,000–£20,000. I don't build big shops: for a trade that wants to take deposits or payments online, I add Stripe payments to a normal site for ${gbp(PRICES.addons.payments)}.` },
      { q: 'Is a website builder cheaper than a web designer?', a: "Upfront, yes. Over three years it depends on your time: you write the pages, take the photos, set up Google and keep it all up to date. If you enjoy that, a builder is fine. If you'd rather be on jobs, pay someone and ask what year two costs." },
      { q: `Why is your website only ${P.website}?`, a: `I work on my own from Bournemouth, build trade sites on one setup I know well, and these are intro prices while I collect my first reviews. If you join now, you keep your price for as long as you're a client.` },
      { q: 'Do UK website prices include VAT?', a: "Not always. Many agencies quote without VAT, and Designbox says its prices exclude it. A VAT-registered firm adds 20%. I'm not VAT registered, so my prices are what you pay." },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. plumber, Poole' },
  cta: TM.cta,
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', tradesmen: 'Web design for tradesmen', localSeo: 'Local SEO services',
    webDesignBournemouth: 'Web design in Bournemouth', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

/** Prices the calculator needs, from pricing.ts only. */
export const calcData = () => ({
  website: PRICES.website,
  setup: PRICES.setup,
  page: PRICES.addons.extraPage,
  included: INCLUDED_PAGES,
  drop: PRICES.withWebsiteExtra,
  plans: Object.fromEntries(PLAN_IDS.map((id) => [id, planPrice(id, true)])) as Record<PlanId, number>,
  addons: Object.fromEntries(CALC_ADDONS.map((id) => [id, PRICES.addons[id]])) as Record<(typeof CALC_ADDONS)[number], number>,
});
