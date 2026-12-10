// Every word on /local-seo-services/ (English only, no Polish pair). Rendered by LocalSeo.astro.
// Search (Porter, Google UK, 5.12.2026): "local seo services" 1,000 (KD 7), "local seo company" 390 (KD 5),
// "local seo agency" 590, "local seo for small business" 170, "local seo expert" 170 (KD 4), "seo for tradesmen" 110,
// "local seo packages" 70 (KD 9), "local seo pricing" 30 (KD 3); "seo bournemouth" 210 (KD 9) gets a line, not a page.
// Top 10 in the UK: listicles of "best local SEO agencies", two Facebook pages, one managed service from £129/mo.
// What I sell here is the plan work on Google, mostly without a website (the client keeps their site). Prices from
// pricing.ts, never typed. First person singular. No in-person meetings. No promised rankings: Google says nobody
// can pay for a better local ranking. Market numbers only with a source.
import { PRICES, PLAN_IDS, planPrice, gbp, type PlanId } from './pricing';
import { TM } from './tradesmen';
import { BUSINESS } from './business';
import { START } from './pricing';

const P = {
  start: gbp(planPrice('start', false)),
  growth: gbp(planPrice('growth', false)),
  pro: gbp(planPrice('pro', false)),
  fromWith: gbp(planPrice('start', true)),
  setup: gbp(PRICES.setup),
  notice: PRICES.noticeDaysWithoutWebsite,
  citations: gbp(PRICES.addons.citations),
  recovery: gbp(PRICES.addons.gbpRecovery),
  cards: gbp(PRICES.addons.reviewCards),
  page: gbp(PRICES.addons.extraPage),
  listing: gbp(PRICES.googleListing),
};

export const GOOGLE_RANKING = {
  src: 'Google Business Profile Help, “Tips to improve your local ranking on Google”',
  url: 'https://support.google.com/business/answer/7091?hl=en',
};

type Cell = boolean | string;

export const LS = {
  meta: {
    title: `Local SEO Services UK, from ${P.start}/month | ${BUSINESS.shortName}`,
    description: `Local SEO for UK trades: I manage your Google Business Profile, reviews and Maps positions, with a monthly report. From ${P.start} a month, ${P.notice} days' notice.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Local SEO services' },
  hero: {
    pre: 'Local SEO · UK trades and small firms',
    h1: ['Local', 'SEO', 'services'],
    mark: 1,
    answer: `I'm Bart, a web designer in Bournemouth. I look after the things Google uses to rank local firms: your Business Profile, reviews and website basics. From ${P.start} a month for the site you already have, ${P.growth} for weekly work on Google, ${P.notice} days' notice.`,
    cta2: 'See what each plan covers',
  },
  facts: [
    { n: P.start + '/mo', k: 'for the site you already have' },
    { n: `${P.notice} days`, k: 'notice, no minimum term' },
    { n: '5', k: 'searches tracked in Maps on Growth' },
  ],
  serp: {
    label: 'Example search',
    q: 'electrician near me',
    you: { n: 'Your business', r: '4.9', c: '(37)', k: 'Electrician · Open until 6pm', tag: 'You' },
    others: [
      { n: 'Another electrician', r: '4.6', c: '(12)', k: 'Electrician · Closes 5pm' },
      { n: 'One more firm', r: '4.2', c: '(8)', k: 'Electrical installation service' },
    ],
    toastK: 'Call from Google Maps',
    toastV: 'Your Business Profile · 2 min ago',
  },
  stat: {
    n: '3',
    t: 'things Google says decide local results: relevance, distance and prominence',
    rows: ['Relevance', 'Distance', 'Prominence'],
    ...GOOGLE_RANKING,
  },
  strip: ['Google Business Profile', 'Reviews', 'Maps positions', 'Weekly Google posts', 'Bing Places', 'Apple Business Connect', 'UK directories', 'ChatGPT and Gemini'],
  factors: {
    eyebrow: 'How Google ranks local firms',
    before: 'Nobody can buy a better place in Google Maps.',
    strong: 'Google ranks local firms on relevance, distance and prominence,',
    after: 'so that is all I work on.',
    quote: '“There\'s no way to request or pay for a better local ranking on Google.”',
    items: [
      { k: 'Relevance', q: 'Does your profile match the search?', p: 'The right main and extra categories, every service you offer, a description in your customers\' words and a website that says the same.' },
      { k: 'Distance', q: 'How far are you from the person searching?', p: 'Nobody can move your business closer. I set your service area and the towns you cover correctly, so you show up where you actually work.' },
      { k: 'Prominence', q: 'How well known are you?', p: 'Reviews and how you answer them, regular posts and photos, the same name, address and phone across UK directories, links from local sites.' },
    ],
  },
  month: {
    eyebrow: 'A month of local SEO',
    h2: 'What I do each month on Growth',
    lead: 'An ordinary month for a plumber in Poole. Pick a week, or let it play.',
    label: 'Example month',
    steps: [
      { t: 'Week 1', h: 'A post on your Google profile', p: 'A short post with a photo of a recent job, so your profile stays active and shows the work you want more of.', k: 'post', a: 'Boiler services for spring', b: 'Annual service slots open in Poole and Bournemouth this month. Book from the website.' },
      { t: 'Week 2', h: 'Review requests after each job', p: 'A polite message goes out after every finished job, with a reminder if needed. I draft the replies to new reviews for you to approve.', k: 'review', a: 'New 5-star review', b: 'Fixed our leak the same morning. Clear price, tidy work.' },
      { t: 'Week 3', h: 'Maps positions on 5 searches', p: 'I check where you appear in Maps for the 5 searches that matter to you, and whether ChatGPT and Gemini mention you.', k: 'rank', a: 'Positions in Google Maps', b: '' },
      { t: 'Week 4', h: 'A plain monthly report', p: 'Calls and website visits from Google, new reviews and positions, compared with last month, plus what I am doing next.', k: 'report', a: 'Your month on Google', b: '' },
    ],
    ranks: [
      { q: 'plumber poole', v: '3' },
      { q: 'emergency plumber poole', v: '2' },
      { q: 'boiler service poole', v: '5' },
      { q: 'plumber bournemouth', v: '8' },
      { q: 'leak repair poole', v: '4' },
    ],
    report: ['Calls from your profile', 'Website clicks', 'Direction requests', 'New reviews'],
    reportNote: 'Real numbers come from your own Google profile and site.',
  },
  plans: {
    eyebrow: 'Plans',
    h2: 'What each plan covers on Google',
    lead: `Already have a website? Plans start at ${P.start} a month with ${P.notice} days' notice. Need a new site too? The same plans with a website start at ${P.fromWith} a month ${START.en.plus}.`,
    seg: { label: 'Your situation', no: 'I have a website', yes: 'I need one too' },
    per: '/month',
    rec: 'Most firms pick this',
    rows: [
      { k: 'Website basics: titles, descriptions, structured data, speed, sitemap, Search Console and Bing', v: [true, true, true] },
      { k: 'Google Business Profile set up or tidied, verified, categories, services, photos and area', v: [true, true, true] },
      { k: 'Bing Places and Apple Business Connect', v: [true, true, true] },
      { k: 'Review link, QR code and a message to send', v: [true, true, true] },
      { k: 'A weekly Google post, photos, holiday hours, questions and answers', v: [false, true, true] },
      { k: 'Automatic review requests after each job, with a reminder', v: [false, true, true] },
      { k: 'Maps positions on 5 searches, and mentions in ChatGPT, Gemini and Perplexity', v: [false, true, true] },
      { k: 'Clean-up across 10 to 15 UK directories', v: [`add-on ${P.citations}`, `add-on ${P.citations}`, true] },
      { k: 'A new service or town page every month (on a website I host)', v: [false, '1 a month', '2 a month'] },
      { k: 'Monthly report', v: ['basic', 'full', 'full'] },
      { k: 'A 15-minute call', v: [false, 'every quarter', 'every month'] },
    ] as { k: string; v: [Cell, Cell, Cell] }[],
    fine: `No VAT: I'm not VAT registered · without a website: ${P.notice} days' notice, no minimum · with a website: ${START.en.tag}, minimum ${PRICES.minMonthsWithWebsite} months`,
    more: 'See every plan and add-on',
  },
  addons: {
    eyebrow: 'One-off',
    h2: 'Fixes you can order on their own',
    items: [
      { ic: 'pin', h: 'Google Business Profile only', p: 'Set up or tidied, verified, categories, services, photos, Bing and Apple, plus a review link and QR code.', price: P.listing },
      { ic: 'globe', h: 'Directory clean-up', p: 'The same name, address and phone across 10 to 15 UK directories, including Yell, Thomson Local and Yelp.', price: P.citations },
      { ic: 'alert', h: 'Suspended profile recovery', p: 'I prepare the appeal and the evidence Google asks for. Google decides, so you pay only if the profile comes back.', price: P.recovery },
      { ic: 'star', h: 'Review cards and QR stand', p: 'Designs for cards, stickers and a stand that send customers straight to your review form. You pay for printing.', price: P.cards },
    ],
  },
  wont: {
    eyebrow: 'What I won\'t do',
    h2: 'No tricks that put your profile at risk',
    items: [
      { h: 'Promise you first place', p: 'Google decides. You see the work and the positions in your report every month.' },
      { h: 'Buy or fake reviews', p: 'It breaks Google\'s rules and can get your profile suspended. I help you ask real customers.' },
      { h: 'Stuff your business name with keywords', p: 'It is against Google\'s guidelines. Your profile shows your real trading name.' },
      { h: 'Make copy-paste town pages', p: 'A town page goes up only with real content for the people there, never the same text with a new name.' },
    ],
  },
  steps: {
    eyebrow: 'How it starts',
    h2: 'From free check-up to your first report',
    items: [
      { h: 'Free check-up', p: 'A 10-minute video: your profile, where you sit in Maps, 3 competitors and the 3 things to fix first.' },
      { h: 'First week', p: 'Profile tidied, categories and services set, Bing and Apple listings, review link and QR code.' },
      { h: 'Every week', p: 'On Growth: a post, review requests and replies, positions checked on your 5 searches.' },
      { h: 'Every month', p: 'A plain report and small changes whenever you message me.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Questions about local SEO',
    lead: 'Can\'t see yours? Send it in the form and I\'ll answer within 24 hours.',
    items: [
      { q: 'How much do local SEO services cost?', a: `With me, ${P.start} a month for the basics on the site you already have, ${P.growth} for weekly work on your Google profile, reviews and Maps positions, or ${P.pro} with UK directory clean-up and a monthly call. ${P.notice} days' notice, no minimum. I'm not VAT registered, so those are final prices.` },
      { q: 'Can you guarantee first place in Google Maps?', a: 'No, and nobody honestly can. Google says there is no way to request or pay for a better local ranking. I work on what Google says it uses, relevance, distance and prominence, and show you the positions every month.' },
      { q: 'How long does local SEO take to work?', a: 'Fixing the profile and categories can change things within weeks. Reviews and prominence build over months. Distance never changes: in a busy area you may show near your base first and further out later.' },
      { q: 'Do I need a new website for local SEO?', a: `No. The plans without a website work around the site you have. If the site is slow, unclear or missing your services, I'll say so in the check-up, and I can build a new one from ${P.fromWith} a month or once for ${gbp(PRICES.website)}.` },
      { q: 'I don\'t have a shop. Can I still rank in Maps?', a: 'Yes. Service-area businesses hide their address and set the towns they cover instead. Most trades work this way, and I set it up for you.' },
      { q: 'Are you a local SEO agency?', a: 'No, it\'s just me. I live in Bournemouth and work with trades and small firms across the UK. The person who replies to you is the person doing the work.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. plumber, Poole' },
  cta: TM.cta,
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', gbpSuspended: 'Suspended Google profile', plumberSeo: 'SEO for plumbers', roofingSeo: 'Roofing SEO', electricianSeo: 'SEO for electricians', webDesignBournemouth: 'Web design in Bournemouth',
    tradesmen: 'Web design for tradesmen', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

export const planPrices = (withSite: boolean) =>
  Object.fromEntries(PLAN_IDS.map((id) => [id, planPrice(id, withSite)])) as Record<PlanId, number>;
