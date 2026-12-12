// Every word on /checkatrade-cost/. Rendered by CheckatradeCost.astro; the Polish pair is checkatrade-cost-pl.ts.
// Search (Porter, Google UK, en, research 3.12.2026 in research/notatki/popyt-uslugi-2026-12-03.md): "checkatrade cost"
// 590 a month, "is checkatrade worth it" 210 (+~50 in AI assistants), "checkatrade alternative(s)" 210, "how much is
// checkatrade" 170, "checkatrade reviews" 2,900 (mixed: mostly homeowners). Porter had no credits on 10.12.2026, so no
// fresh SERP or ChatGPT pull: the SERP (WebSearch 10.12) is all small UK studios and lead tools with "2026 breakdown"
// posts, none citing the contract clauses. Bartek 10.12: informational pages are in, because Google and AI need
// material to quote. So: answer first, the published prices, the contract in Checkatrade's own words with clause
// numbers, a cost-per-job calculator, an honest "worth it / not", alternatives with public prices, and my offer last.
// Facts about Checkatrade only from Checkatrade's own pages; every other platform only from its own help pages.
import { PRICES, gbp, planPrice } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';

export const CHECKED = '10 December 2026';
export const CHECKED_PL = '10 grudnia 2026';

const SRC = {
  pricing: { name: 'Checkatrade: Membership pricing (join.checkatrade.com/pricing)', short: 'Checkatrade pricing', url: 'https://join.checkatrade.com/pricing' },
  sponsored: { name: 'Checkatrade: Sponsored Listings', short: 'Checkatrade', url: 'https://join.checkatrade.com/sponsored-listings' },
  terms: { name: 'Checkatrade Master Service Terms (last updated 13 October 2026)', short: 'Checkatrade terms', url: 'https://www.checkatrade.com/master-service-terms' },
  rated: { name: 'Rated People, 17 September 2026: Rated People joins Checkatrade Group', short: 'Rated People', url: 'https://www.ratedpeople.com/blog/rated-people-joins-checkatrade-group' },
  bark: { name: 'Bark Help: What is a credit and how much does it cost?', short: 'Bark Help', url: 'https://help.bark.com/hc/en-gb/articles/13346288068892-What-is-a-credit-and-how-much-does-it-cost' },
  mybuilder: { name: 'MyBuilder Trade support: finding work (archived copy, October 2023)', short: 'MyBuilder (archived)', url: 'https://web.archive.org/web/20231004000209/https://www.mybuilder.com/help/faq-finding-work' },
  google: { name: 'Google Business Profile Help: Add or claim your Business Profile', short: 'Google Help', url: 'https://support.google.com/business/answer/2911778?hl=en-GB' },
} as const;
export type SrcId = keyof typeof SRC;

/** Checkatrade's published numbers, checked on CHECKED. Read by the hero, the table, the calculator and the schema. */
export const CK = {
  approved: 30,
  growthFrom: 59,
  sponsoredFrom: 100,
  appFee: 250,
  months: 12,
  coolingDays: 2,
  renewWindow: 35,
  priceNotice: 30,
} as const;

/** My numbers for the comparison, all from pricing.ts. */
export const MINE = {
  website: PRICES.website,
  setup: PRICES.setup,
  monthly: planPrice('start', true),
  listing: PRICES.googleListing,
  min: PRICES.minMonthsWithWebsite,
};
const P = {
  website: gbp(MINE.website), setup: gbp(MINE.setup), monthly: gbp(MINE.monthly), listing: gbp(MINE.listing),
  start: gbp(PRICES.plans.start),
  // Reads right at £0 and at a real setup fee (same wording as START in pricing.ts once PR #28 is in).
  startEn: PRICES.setup > 0 ? `plus ${gbp(PRICES.setup)} to start` : 'with £0 to start',
  startPl: PRICES.setup > 0 ? `plus ${gbp(PRICES.setup)} na start` : 'bez opłaty na start',
};
export const P_CK = P;
const yr = (m: number) => gbp(m * 12);

const CT = {
  meta: {
    title: 'Checkatrade Cost 2026: Prices, Contract and Alternatives',
    description: 'Checkatrade costs £0, £30 a month or from £59 a month, on a 12-month contract that renews itself. Prices, small print and alternatives.',
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Checkatrade cost' },
  updated: `Checked on Checkatrade’s own pages, ${CHECKED}`,
  hero: {
    pre: 'Price guide for UK trades',
    h1: ['How', 'much', 'does', 'Checkatrade', 'cost?'],
    mark: 3,
    answer: `Checkatrade has three plans. Free is £0 and gives you a profile to collect reviews. Approved is £${CK.approved} a month and adds the Checkatrade tick and a directory listing. Growth starts at £${CK.growthFrom} a month, priced by your trade, area and how many leads you want, and adds direct booking and £100–£200 of credit to show higher in search. Paid plans run for ${CK.months} months and renew automatically unless you phone to stop them. Sponsored listings cost extra, from £${CK.sponsoredFrom} a month. Checkatrade’s pricing page doesn’t say whether these prices include VAT. So a paid year costs from ${yr(CK.approved)} before any advertising.`,
    cta1: 'Work out your cost per job',
    cta2: 'Read the small print',
  },
  facts: [
    { n: '£0', k: 'Free: a profile and reviews' },
    { n: `£${CK.approved}`, k: 'a month, Approved' },
    { n: `£${CK.growthFrom}+`, k: 'a month, Growth' },
  ],
  // Hero card: a year of Checkatrade as a bill, every line from Checkatrade's own pages.
  bill: {
    label: 'A year on Checkatrade, in its own numbers',
    rows: [
      { k: 'Approved', d: `£${CK.approved} × 12 months`, v: yr(CK.approved) },
      { k: 'Growth, entry price', d: `from £${CK.growthFrom} × 12 months`, v: `${yr(CK.growthFrom)}+` },
      { k: 'Sponsored listings', d: `from £${CK.sponsoredFrom} a month, on top`, v: `${yr(CK.sponsoredFrom)}+` },
      { k: 'If you fail vetting', d: 'application fee, non-refundable', v: `£${CK.appFee} + VAT` },
    ],
    total: { k: 'Contract', v: `${CK.months} months, renews itself` },
    note: 'Checkatrade’s published prices on its pricing, sponsored listings and terms pages. Your Growth price is quoted by Checkatrade.',
  },
  strip: ['Free £0', `Approved £${CK.approved}/mo`, `Growth from £${CK.growthFrom}/mo`, `Sponsored from £${CK.sponsoredFrom}/mo`, '12-month contract', 'Auto-renewal', 'Cancel by phone', `£${CK.appFee} application fee`],
  plans: {
    eyebrow: 'The plans',
    h2: 'Checkatrade prices for tradespeople in 2026',
    lead: 'Everything Checkatrade publishes about its prices, in one table. Growth has no fixed price: Checkatrade quotes it for your trade, postcodes and the number of leads you want a year.',
    cols: ['Plan', 'Price', 'What you get', 'Term'],
    rows: [
      { k: 'Free', b: '£0', m: 'A profile page to share with customers, collecting and showing reviews.', w: 'No paid term', s: 'pricing' as SrcId },
      { k: 'Approved', b: `£${CK.approved} a month`, m: 'The Checkatrade tick, one-click review requests, job management and quote-to-booking tools, a directory listing.', w: `${CK.months} months, renews automatically`, s: 'pricing' as SrcId },
      { k: 'Growth', b: `From £${CK.growthFrom} a month`, m: 'Everything in Approved, plus direct booking from search or your profile, £100–£200 credit to show higher in search, Checkatrade Pay (card fees 1.29%–1.79%) and profile insights.', w: `${CK.months} months, renews automatically`, s: 'pricing' as SrcId },
      { k: 'Sponsored listings', b: `From £${CK.sponsoredFrom} a month`, m: 'Pay per click to show at the top of search. You set the monthly budget; the campaign pauses when it runs out. You must join and be vetted first.', w: 'No long-term contract', s: 'sponsored' as SrcId },
    ],
    note: `Checkatrade’s pages don’t say whether membership prices include VAT; the only VAT wording is on the £${CK.appFee} application fee, “excluding VAT”. Sign-up offers (a free first month, half price for some months) change often and are left out.`,
  },
  calc: {
    eyebrow: 'Cost per job',
    h2: 'What would Checkatrade cost you per job won?',
    lead: 'The monthly fee only tells half the story. Put in your plan, any advertising and the jobs you expect to win from it, and see the cost per job and what you’re committed to.',
    h3: 'Your Checkatrade year',
    planLabel: 'Plan',
    plans: { free: 'Free', approved: `Approved · £${CK.approved}`, growth: 'Growth' },
    growthLabel: 'Your Growth quote',
    growthNote: `from £${CK.growthFrom}`,
    adsLabel: 'Sponsored listings a month',
    adsNote: 'optional',
    adsOff: 'Sponsored listings need a vetted paid membership.',
    jobsLabel: 'Jobs won from it a month',
    perMonth: 'a month',
    out: {
      k: 'A year on Checkatrade',
      perJob: 'Cost per job won',
      locked: 'Committed for 12 months',
      ads: 'Of which advertising',
      mine: 'My website + Google profile, year one',
      none: 'n/a',
      free: 'Free plan: £0. You collect reviews, but the paid features stay off.',
    },
    note: 'Advertising has no long-term contract, so it is not counted in the 12-month commitment. Your own figures stay on this page.',
    mineNote: `My Start plan with a website: ${P.monthly} a month ${P.startEn}, minimum ${MINE.min} months, no VAT. Or ${P.website} one-off.`,
    send: 'Ask me what yours would cost',
  },
  terms: {
    eyebrow: 'The small print',
    before: 'Checkatrade is a',
    strong: '12-month contract',
    after: 'that renews itself unless you phone.',
    quote: 'the Agreement will automatically renew for a further period equivalent to the Agreement Term',
    items: [
      { h: `${CK.coolingDays} business days to change your mind`, p: 'You can cancel without charge within two business days of the start date in your confirmation email. After that, you’re in for the term.', c: 'Clause 8' },
      { h: 'Stop the renewal by phone only', p: `Only the business owner can stop it, by phoning 0333 014 6190, no earlier than ${CK.renewWindow} days before the renewal date. Checkatrade says it can’t be done by email.`, c: 'Clause 10(a)' },
      { h: 'The price can go up at renewal', p: `Checkatrade can raise the fees on the renewal date, with at least ${CK.priceNotice} days’ notice.`, c: 'Clause 10(c)' },
      { h: 'Cancelling the Direct Debit doesn’t end it', p: 'Stopping the payments is not a valid way to end the agreement: you stay liable for the full fees for the rest of the term.', c: 'Clause 32' },
      { h: 'Fees are non-refundable', p: 'Paid fees are not refunded unless the agreement says so, for example a pro-rated refund if it ends for certain reasons on Checkatrade’s side.', c: 'Clauses 41, 68' },
      { h: `A £${CK.appFee} + VAT fee if you fail vetting`, p: 'The application fee is non-refundable. Checkatrade won’t refund fees you have paid if you don’t pass its checks.', c: 'Clause 17' },
    ],
    note: 'Quoted from Checkatrade’s Master Service Terms. This is a plain summary, not legal advice: read your own confirmation email for your term and dates.',
  },
  worth: {
    eyebrow: 'Is it worth it?',
    h2: 'Is Checkatrade worth it? It depends on three things',
    lead: 'Checkatrade works for some trades and costs others more than it brings. Be honest about these before you sign for a year.',
    yes: {
      h: 'It can be worth it if',
      items: [
        'Your customers search Checkatrade before Google, as many homeowners do for bigger jobs.',
        'You have no reviews yet, and the tick helps you win your first jobs.',
        'One extra job a month pays the fee several times over.',
        'You answer fast: leads go to the trades that reply first.',
      ],
    },
    no: {
      h: 'It’s often not worth it if',
      items: [
        'You already get enough work from word of mouth and Google.',
        'Your jobs are small, so the cost per job eats the margin.',
        'You can’t answer calls during the day, so leads go cold.',
        'You want reviews and customers that stay yours if you leave.',
      ],
    },
    test: 'The simple test: divide the year’s cost by the jobs you really won from it. If that number is more than you’d happily pay for a customer, stop the renewal in time.',
  },
  alt: {
    eyebrow: 'Alternatives',
    h2: 'Checkatrade alternatives and what they cost',
    lead: 'The other ways UK trades find work online, with the price each one publishes. Directories rent you customers; your own website and Google profile are yours to keep.',
    cols: ['Option', 'How you pay', 'Price', 'What stays yours'],
    rows: [
      { k: 'Checkatrade', b: 'Monthly membership', p: `£0, £${CK.approved}, or from £${CK.growthFrom} a month`, o: 'Reviews stay on Checkatrade', s: 'pricing' as SrcId },
      { k: 'Rated People', b: 'Now part of Checkatrade Group', p: `Leads need a Checkatrade membership, from £${CK.approved} a month`, o: 'Old memberships ended in September 2026', s: 'rated' as SrcId },
      { k: 'MyBuilder', b: 'A fee when a customer shortlists you', p: 'Priced per lead by job size, shown before you express interest', o: 'Reviews stay on MyBuilder', s: 'mybuilder' as SrcId },
      { k: 'Bark', b: 'Credits to contact a lead', p: '£1.80 a credit + VAT; credits per lead vary by job', o: 'Reviews stay on Bark', s: 'bark' as SrcId },
      { k: 'Google Business Profile', b: 'Free', p: '£0', o: 'Your reviews, your phone number, your listing in Maps', s: 'google' as SrcId },
    ],
    me: { k: 'Your own website', b: 'One-off or monthly', p: `${P.website} one-off, or ${P.monthly} a month with me`, o: 'Your domain, your customers, no shared leads' },
    note: `Prices from each company’s own pages, checked ${CHECKED}. MyBuilder no longer publishes its fees on an open help page, so the row uses the last public copy.`,
  },
  own: {
    eyebrow: 'Keep both',
    h2: 'You don’t have to choose: own your base, rent the extras',
    lead: 'Many trades keep Checkatrade for a year while they build something of their own. When the renewal comes, they decide with real numbers.',
    items: [
      { ic: 'pin', h: 'A Google profile first', p: 'It’s free, it shows in Maps when people search your trade and town, and the reviews you collect there stay yours.', link: 'getOnGoogle' },
      { ic: 'globe', h: 'A website on your own domain', p: `The page Google and AI assistants quote when someone asks who to call. With me ${P.website} one-off, or ${P.monthly} a month with hosting and changes.`, link: 'pricing' },
      { ic: 'star', h: 'Reviews where you own them', p: 'Send every customer your Google review link. If you ever leave a directory, these don’t leave with it.', link: 'reviewLink' },
      { ic: 'bars', h: 'Count where jobs come from', p: 'Ask every new customer how they found you for three months. Then the renewal call is easy.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Checkatrade cost questions',
    lead: 'Anything else, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'How much does Checkatrade cost a month?', a: `Checkatrade’s Free plan is £0, Approved is £${CK.approved} a month and Growth starts at £${CK.growthFrom} a month, priced by your trade, area and how many leads you want. Sponsored listings cost extra, from £${CK.sponsoredFrom} a month. Checkatrade’s pricing page doesn’t say whether these include VAT.` },
      { q: 'How much does Checkatrade cost a year?', a: `Approved comes to ${yr(CK.approved)} a year and Growth to at least ${yr(CK.growthFrom)} a year, before any sponsored listings. Paid plans are 12-month contracts, so that is the least you commit to when you sign.` },
      { q: 'Is there a joining fee for Checkatrade?', a: `Checkatrade’s terms set a £${CK.appFee} application fee excluding VAT, which is non-refundable, and say fees won’t be refunded if you fail its vetting checks. Check your own sign-up terms for whether it applies to you.` },
      { q: 'Is Checkatrade worth it?', a: 'It can be if your customers look there first, you have no reviews yet and one extra job a month covers the fee. It often isn’t if you already get enough work, your jobs are small or you can’t answer leads quickly. Divide the year’s cost by the jobs you really won from it.' },
      { q: 'How do I cancel Checkatrade?', a: 'Within two business days of the start you can cancel without charge. After that, paid plans run for the term and renew automatically. To stop the renewal, the business owner phones 0333 014 6190 no earlier than 35 days before the renewal date; Checkatrade says email doesn’t count.' },
      { q: 'What happens if I cancel my Checkatrade Direct Debit?', a: 'Checkatrade’s terms say cancelling the Direct Debit is not a valid way to end the agreement, and you stay liable for the full fees for the rest of the term.' },
      { q: 'Is Rated People part of Checkatrade now?', a: `Yes. Checkatrade Group took over the Rated People brand and website in September 2026. Rated People says earlier memberships ended, and trades who want its leads now join Checkatrade, from £${CK.approved} a month.` },
      { q: 'What are the alternatives to Checkatrade?', a: `Other lead sites (MyBuilder charges per shortlist, Bark by credits at £1.80 + VAT each), a free Google Business Profile, and your own website. A directory rents you customers; your own site and Google reviews stay yours. With me a website is ${P.website} one-off or ${P.monthly} a month.` },
      { q: 'Can I use Checkatrade and my own website together?', a: 'Yes, and many trades do. Put your website on your Checkatrade profile, ask every customer for a Google review, and track where each job came from. At renewal time you’ll know if the membership still pays.' },
    ],
  },
  contact: {
    ...TM.contact,
    eyebrow: 'Free check',
    h2: 'Thinking about Checkatrade? Get your numbers first.',
    lead: `Tell me your trade, your town and what Checkatrade quoted you. Within 24 hours I send you an honest comparison: what that year buys on Checkatrade, and what your own site and Google profile would cost. Free, no obligation, and if Checkatrade is the better deal for you, I’ll say so.`,
    ticks: ['A reply within 24 hours', 'Free and honest', 'In English or Polish'],
    title: 'Your comparison',
    legend: 'Where are you now?',
    needs: [
      { v: 'website', t: 'Thinking of joining' },
      { v: 'website', t: 'On Checkatrade now' },
      { v: 'gbp', t: 'Want Google first' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Your trade and town',
    tradePh: 'e.g. electrician, Southampton',
    msg: 'Your Checkatrade quote or bill',
    msgPh: 'e.g. Growth, £89 a month, renews in March',
    send: 'Send for a free comparison',
  },
  cta: 'Free comparison',
  links: {
    payMonthly: 'Pay monthly website', websiteCost: 'Website cost in the UK', gbp: 'Google Business Profile setup', getOnGoogle: 'Get your business on Google',
    reviewLink: 'Free review link and QR code', tradesmen: 'Web design for tradesmen', pricing: 'Pricing', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

const UI = {
  source: 'Source', sources: 'Sources', dateLocale: 'en-GB', termsWords: 'Checkatrade’s terms',
  ck: { head: 'Calculator', plan: 'Plan', fee: 'monthly fee', ads: 'sponsored', jobs: 'jobs a month', year: 'year', perJob: 'per job' },
  trading: (name: string, full: string) => `${name} is a trading name of ${full}.`,
};

export const EN = { ...CT, src: SRC, ui: UI, owner: BUSINESS.firstNameEn };
