// Words for the per-trade English pages, in the same shape as tradesmen.ts (TradeCopy), rendered by TradePage.astro.
// /website-for-plumbers/: "website for plumbers" 390 + "plumbing website design" 260 (strategia/03).
// /construction-website-design/: "web design for construction companies" 390, "construction website design" 390 + 210.
// /website-for-electricians/: "website for electricians" 210 + "electrician website design" 170 (strategia/03).
// /roofing-website-design/ (Porter, UK, en, checked 8.12.2026): "roofing web design" 90 (CPC £12.97), "roofing websites" 70
//   (KD 5), "roofer website" 70, "roofing website" 50, "web design for roofers" 40 (CPC £13.31), "roofing website design" 10.
//   About 320 a month with the highest CPC of any trade checked. "website for roofers" is left out: Google reads it as
//   "find a roofer" (directories only, research/notatki/rynek_en_i_konkurencja_uk.md). Top 10: Pinterest, US studios,
//   Dribbble and one London local pack; no UK page with a price. ChatGPT answers £1,500–£2,500 for a UK roofer's site.
// Prices from pricing.ts, never typed. First person singular. No in-person meetings. Market numbers only with a source.
import { PRICES, planPrice, gbp } from './pricing';
import { TM, type TradeCopy } from './tradesmen';
import { START } from './pricing';

const P = {
  website: gbp(PRICES.website),
  setup: gbp(PRICES.setup),
  from: gbp(planPrice('start', true)),
};

const CENSUS = {
  src: 'Digital Royalty census of 6,266 claimed Google Business Profiles in 12 UK towns and cities, reported by TechRadar Pro, November 2026',
  url: 'https://www.techradar.com/pro/a-third-of-businesses-on-google-maps-have-no-working-website-and-many-of-those-that-do-are-struggling-to-keep-them-up-to-date',
};

export const PLUMBERS: TradeCopy = {
  ...TM,
  example: { text: 'See a working example: a plumber’s site with quotes, reviews and an assistant', href: '/examples/plumber-website/' },
  meta: {
    title: `Websites for Plumbers UK, from ${P.from}/month | Tradesbury`,
    description: `Plumber website design from ${P.from} a month or ${P.website} one-off: emergency calls up front, Google Business Profile set up, live in 7 days.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Websites for plumbers' },
  hero: {
    ...TM.hero,
    pre: 'Plumbing website design · UK',
    h1: ['Websites', 'for', 'plumbers'],
    mark: 2,
    answer: `I'm Bart, a web designer in Bournemouth. I build websites for plumbers across the UK, set up the Google Business Profile that brings “plumber near me” calls, and make sure an enquiry still reaches you when you're under a sink. ${P.website} one-off or from ${P.from} a month.`,
    stat: {
      n: '41%',
      t: 'of plumbers on Google Maps have no working website',
      rows: [{ k: 'Plumbers', v: '41%' }, { k: 'All trades', v: '35%' }],
      ...CENSUS,
    },
  },
  leads: {
    ...TM.leads,
    before: 'An urgent job goes to whoever answers first.',
    strong: 'A site and Google profile that take the enquiry for you',
    after: 'keep that job yours while your hands are full.',
  },
  get: {
    ...TM.get,
    h2: 'A plumbing website that brings in calls and enquiries',
    items: [
      { k: 'site', h: 'Emergency work on the first screen', p: 'Leaks, blocked drains and boiler breakdowns up front, with the areas you cover and a clear button. Fast on a phone, where people search in a hurry.' },
      { k: 'google', h: 'Found for “plumber near me”', p: 'Your Google Business Profile set up and verified, with the right categories, services and service area, plus a review link and QR code.' },
      { k: 'enq', h: 'No enquiry lost under a sink', p: "A form that replies for you, with room for a photo of the problem. On the Growth plan, every caller you miss gets a text with a link." },
    ],
  },
  trades: {
    eyebrow: 'Pages',
    h2: 'A page for every kind of job you want',
    lead: 'People search for the job, not for “plumber”. Each service gets its own page, so Google can match you to the search.',
    howK: 'What they search for',
    setK: 'On the page',
    items: [
      { k: 'emergency', ic: 'clock', h: 'Emergency plumbing', how: '“Emergency plumber near me” at seven in the morning, with water on the floor. They ring whoever answers first.', job: 'Burst pipe in the airing cupboard · Poole', p: 'Leaks and burst pipes, with how fast you can come out and the areas you cover.' },
      { k: 'boiler', ic: 'bolt', h: 'Boilers and heating', how: 'No hot water, a boiler showing a fault code, or a service that’s due. People check for Gas Safe before they call.', job: 'Boiler showing F28, no heating · Bournemouth', p: 'Servicing, repairs and installs. If you are Gas Safe registered, your number goes on the page.' },
      { k: 'bathroom', ic: 'tapDrop', h: 'Bathrooms and kitchens', how: 'Planned work, weeks ahead: they look through finished bathrooms and ask two or three plumbers to quote.', job: 'New bathroom suite, quote please · Christchurch', p: 'Finished jobs with photos and a quote form that asks the right questions.' },
      { k: 'areas', ic: 'pin', h: 'Towns you cover', how: 'They add the town to the search: “plumber Wimborne”, “boiler repair Poole”. A page per town is what shows up.', job: 'Leaking radiator valve · Wimborne', p: 'The towns you work in, written for people there, not copied page after page.' },
    ],
  },
  faq: {
    ...TM.faq,
    h2: 'Questions plumbers ask me',
    items: [
      { q: 'How much does a website for a plumber cost?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'I miss calls when I am on a job. What happens to them?', a: "Your site takes enquiries in writing and replies straight away, so people don't move on to the next plumber. On the Growth plan, every call you miss gets a text with a link to tell you what they need." },
      { q: 'Is Checkatrade or a website better for a plumber?', a: "They do different jobs. On a marketplace you pay for a listing or leads, often shared with other firms. Your own site and Google profile send enquiries only to you, and the reviews stay yours. Many plumbers keep both for a while." },
      { q: 'Can you add my Gas Safe number?', a: 'Yes. If you are Gas Safe registered, your number and a link to check it go on the site. I only add registrations you actually hold.' },
      { q: 'How quickly will I show up on Google Maps?', a: "Verifying your profile usually takes from a few days to a few weeks, and Google decides. Climbing the results takes weeks to months. I won't promise a top-3 spot; you'll see the work in your monthly report." },
    ],
  },
  mock: {
    ...TM.mock,
    ic: 'tapDrop',
    h: 'Emergency plumber in Poole, out within the hour',
    p: 'Leaks, boilers and blocked drains. Gas Safe registered engineers.',
    s: [{ ic: 'tapDrop', t: 'Leaks' }, { ic: 'bolt', t: 'Boilers' }, { ic: 'clock', t: '24/7' }],
    toastV: 'Boiler not heating · Poole',
  },
  strip: ['Emergency plumbing', 'Boiler repairs', 'Leaks', 'Blocked drains', 'Bathrooms', 'Central heating', 'Gas Safe'],
  flow: {
    ...TM.flow,
    steps: [
      { t: '07:52', h: "A call you can't take", p: "You're under a sink on another job. The customer has water on the floor and won't wait long.", k: 'call', a: 'Missed call', b: '07700 900456' },
      { t: '07:53', h: 'They get a text straight away', p: 'A text with a link goes out on its own, so they send you the details instead of ringing the next plumber.', k: 'sms', a: "Sorry I missed your call. Send me a photo of the leak here and I'll call you back shortly.", b: 'Send the details' },
      { t: '07:58', h: 'The enquiry lands with a photo', p: 'Where the leak is, the address and a photo arrive in one inbox and on your phone.', k: 'enq', a: 'New enquiry', b: 'Pipe leaking under the kitchen sink. Photo attached.' },
      { t: 'Next day', h: 'A review, asked for you', p: 'After the job a polite review request goes out by itself, so your Google rating keeps growing.', k: 'review', a: 'Leave a review', b: 'Came within the hour and fixed the leak.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. plumber, Poole' },
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', plumberSeo: 'SEO for plumbers',
    webDesignBournemouth: 'Web design in Bournemouth', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};

export const CONSTRUCTION: TradeCopy = {
  ...TM,
  meta: {
    title: `Construction Website Design UK, from ${P.website} | Tradesbury`,
    description: `Construction website design for UK builders from ${P.website} or ${P.from} a month: project galleries, quote follow-ups and Google set up.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Construction website design' },
  hero: {
    ...TM.hero,
    pre: 'Web design · for construction companies',
    h1: ['Construction', 'website', 'design'],
    mark: 0,
    answer: `I'm Bart, a web designer in Bournemouth. I build websites for small construction companies and builders across the UK: your projects with photos, a quote form that follows up for you, and a Google Business Profile. ${P.website} one-off or from ${P.from} a month.`,
    cta2: 'See the plans',
    stat: {
      n: '846,000',
      t: 'small and medium-sized construction businesses in the UK at the start of 2026',
      rows: [{ k: 'Share of all UK SMEs', v: '15%' }],
      src: 'Department for Business and Trade, Business population estimates for the UK and regions 2026, published 5 November 2026',
      url: 'https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release',
    },
  },
  leads: {
    ...TM.leads,
    before: 'Big jobs start with a quote, and quotes go quiet when nobody follows them up.',
    strong: 'Your site shows the work, takes the enquiry and reminds you to chase it,',
    after: 'so fewer quotes slip away.',
  },
  get: {
    ...TM.get,
    h2: 'A construction website that wins quotes',
    items: [
      { k: 'site', h: 'Your projects, shown properly', p: 'Finished jobs with photos, what you build and where you work. Clear on a phone, because that is where most people look first.' },
      { k: 'google', h: 'Found by people nearby', p: 'Your Google Business Profile set up and verified for builder and construction searches, with your services, area and a review link.' },
      { k: 'enq', h: 'Quotes that get followed up', p: 'A quote form that asks the right questions. On the Growth plan, a follow-up goes out after every quote and you get a reminder to call back.' },
    ],
  },
  trades: {
    eyebrow: 'Pages',
    h2: 'Built around the work you want more of',
    lead: 'Extensions, new builds or groundwork: each kind of job gets its own page, so Google can match you to the search.',
    items: [
      { k: 'projects', ic: 'bricks', h: 'Projects', p: 'Before and after photos with a few plain lines on each job. Real jobs only, with the client’s permission.' },
      { k: 'services', ic: 'wrench', h: 'Services', p: 'Extensions, renovations, roofing or groundwork, each on its own page with what it involves.' },
      { k: 'quote', ic: 'mail', h: 'Quote form', p: 'Job type, rough size, photos and timing, so your first reply can be a real answer.' },
      { k: 'areas', ic: 'pin', h: 'Areas you cover', p: 'The towns you work in, written for people there, not copied page after page.' },
    ],
  },
  faq: {
    ...TM.faq,
    h2: 'Questions builders ask me',
    items: [
      { q: 'How much does a construction website cost?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'I have lots of project photos on my phone. Can you use them?', a: 'Yes. Send them as they are and I pick the best, crop them and keep them fast to load. A few lines per job about what you did is enough.' },
      { q: 'Can the site follow up quotes for me?', a: 'On the Growth plan, yes: every enquiry lands in one inbox, you get a reminder to call back and a follow-up goes out after each quote.' },
      { q: 'I already have a website that brings nothing in. What then?', a: 'I start with a free check-up to see what stops people. If the site itself is the problem, I can move it from Wix, WordPress or Yell for the price of a new site.' },
      { q: 'Will I be number one on Google?', a: "I won't promise that, and nobody honest can. I set up everything Google looks at for local builders, and you'll see the work and the enquiries in your monthly report." },
    ],
  },
  mock: {
    ...TM.mock,
    ic: 'bricks',
    h: 'Extensions and renovations in Bournemouth',
    p: 'Single and double storey extensions, lofts and full renovations, priced room by room.',
    s: [{ ic: 'bricks', t: 'Extensions' }, { ic: 'roof', t: 'Lofts' }, { ic: 'wrench', t: 'Renovations' }],
    toastV: 'Rear extension quote · Christchurch',
  },
  calc: { ...TM.calc, value: 1500 },
  strip: ['Extensions', 'Loft conversions', 'Renovations', 'New builds', 'Groundwork', 'Roofing', 'Kitchens'],
  flow: {
    ...TM.flow,
    eyebrow: 'Quotes, followed up',
    h2: 'What happens after you send a quote',
    lead: 'A normal week on the Growth plan. Pick a moment, or let it play.',
    steps: [
      { t: 'Mon 09:02', h: 'An enquiry with photos', p: 'The quote form asks for the type of job, the rough size, photos and timing, so you know what you are pricing.', k: 'enq', a: 'New enquiry', b: 'Rear extension, about 4 x 5 m. Photos attached.' },
      { t: 'Mon 18:30', h: 'You send the quote', p: 'You price it in the evening and send it the way you always do.', k: 'sms', a: 'Your quote for the rear extension is ready. Any questions, just reply here.', b: 'View quote' },
      { t: 'Thu 09:00', h: 'A follow-up goes out on its own', p: 'If nothing comes back, a polite follow-up goes out and you get a reminder to call.', k: 'call', a: 'Reminder: call back', b: 'Rear extension · Christchurch' },
      { t: 'Thu 11:40', h: 'The customer replies', p: 'Quotes that would have gone quiet turn into a conversation, and into work.', k: 'reply', a: 'New reply', b: 'Thanks for checking in. Could you start in March?' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. builder, Southampton' },
};

export const ELECTRICIANS: TradeCopy = {
  ...TM,
  meta: {
    title: `Websites for Electricians UK, from ${P.from}/month | Tradesbury`,
    description: `Electrician website design from ${P.from} a month or ${P.website} one-off: your NICEIC registration, EICR and EV charger pages, Google profile set up.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Websites for electricians' },
  hero: {
    ...TM.hero,
    pre: 'Electrician website design · UK',
    h1: ['Websites', 'for', 'electricians'],
    mark: 2,
    answer: `I'm Bart, a web designer in Bournemouth. I build websites for electricians across the UK, set up the Google Business Profile behind “electrician near me” searches, and make sure an enquiry still reaches you when you're in a loft. ${P.website} one-off or from ${P.from} a month.`,
    stat: {
      n: '38%',
      t: 'of electricians on Google Maps have no working website',
      rows: [{ k: 'Electricians', v: '38%' }, { k: 'All trades', v: '35%' }],
      ...CENSUS,
    },
  },
  leads: {
    ...TM.leads,
    before: 'Most people ring two or three electricians and book whoever gets back first.',
    strong: 'A site and Google profile that answer for you',
    after: 'keep the job yours while you finish the one you are on.',
  },
  get: {
    ...TM.get,
    h2: 'An electrician website that brings in calls and enquiries',
    items: [
      { k: 'site', h: 'Your work and registrations up front', p: 'Fault finding, rewires, EICRs and EV chargers on the first screen, with the areas you cover and the schemes you belong to. Fast on a phone.' },
      { k: 'google', h: 'Found for “electrician near me”', p: 'Your Google Business Profile set up and verified, with the right categories, services and service area, plus a review link and QR code.' },
      { k: 'enq', h: 'Enquiries with a photo of the fuse board', p: 'A form that replies for you and asks for a photo, so you can price before you call. On the Growth plan, every caller you miss gets a text with a link.' },
    ],
  },
  trades: {
    eyebrow: 'Pages',
    h2: 'A page for every kind of job you want more of',
    lead: 'People search for the job, not for “electrician”. Each service gets its own page, so Google can match you to the search.',
    howK: 'What they search for',
    setK: 'On the page',
    items: [
      { k: 'eicr', ic: 'check', h: 'EICRs for landlords', how: 'Landlords and letting agents search “EICR near me” before a tenancy starts, and book whoever can come this week.', job: 'EICR for a two-bed rental · Southampton', p: 'Landlords in England need a report at least every five years. A page for them, with what you check and how fast you send it.' },
      { k: 'evChargers', ic: 'bolt', h: 'EV chargers', how: 'New EV owners compare installers: the chargers you fit, the price and how soon you can survey the driveway.', job: 'Home charger on the driveway · Eastleigh', p: 'Home charger installs, with the makes you fit, what a survey covers and a form that asks about the driveway and fuse board.' },
      { k: 'rewires', ic: 'wrench', h: 'Rewires and consumer units', how: 'Old fuse boards and older houses: they want to see past jobs and know how long they’ll be without power.', job: 'Rewire of a 1960s semi · Romsey', p: 'Finished jobs with photos, how long a rewire takes and what it means for the people living there.' },
      { k: 'areas', ic: 'pin', h: 'Towns you cover', how: 'They add the town to the search: “electrician Winchester”, “EICR Southampton”. A page per town is what shows up.', job: 'Lights tripping after rain · Winchester', p: 'The towns you work in, written for people there, not copied page after page.' },
    ],
  },
  faq: {
    ...TM.faq,
    h2: 'Questions electricians ask me',
    items: [
      { q: 'How much does a website for an electrician cost?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'Can you show my NICEIC or NAPIT registration?', a: "Yes. The scheme you belong to goes on the site with a link to check you on its register. I only add registrations and qualifications you actually hold." },
      { q: 'Do I need separate pages for EICRs and EV chargers?', a: 'If you want more of that work, yes. A landlord looking for an EICR and a driver looking for a charger search differently, and one page for each lets Google match you to both.' },
      { q: 'I miss calls when I am on a job. What happens to them?', a: "Your site takes enquiries in writing and replies straight away, so people don't move on to the next electrician. On the Growth plan, every call you miss gets a text with a link to tell you what they need." },
      { q: 'How quickly will I show up on Google Maps?', a: "Verifying your profile usually takes from a few days to a few weeks, and Google decides. Climbing the results takes weeks to months. I won't promise a top-3 spot; you'll see the work in your monthly report." },
    ],
  },
  mock: {
    ...TM.mock,
    ic: 'bolt',
    h: 'Electrician in Southampton, EICRs this week',
    p: 'Fault finding, rewires and EV chargers. Free quotes within a day.',
    s: [{ ic: 'check', t: 'EICRs' }, { ic: 'bolt', t: 'EV chargers' }, { ic: 'wrench', t: 'Rewires' }],
    area: 'Covering Southampton & Eastleigh',
    toastV: 'EICR for a rental · Southampton',
  },
  strip: ['Fault finding', 'Rewires', 'Consumer units', 'EICRs for landlords', 'EV chargers', 'Lighting', 'Smoke alarms', 'Outdoor sockets'],
  flow: {
    ...TM.flow,
    steps: [
      { t: '09:10', h: "A call you can't take", p: "You're in a loft running cable. The customer's sockets keep tripping and they want someone this week.", k: 'call', a: 'Missed call', b: '07700 900789' },
      { t: '09:11', h: 'They get a text straight away', p: 'A text with a link goes out on its own, so they describe the problem instead of ringing the next electrician.', k: 'sms', a: "Sorry I missed your call. Tell me what's tripping here and I'll call you back between jobs.", b: 'Describe the problem' },
      { t: '09:24', h: 'The enquiry lands with a photo', p: 'What happens, the address and a photo of the fuse board arrive in one inbox and on your phone.', k: 'enq', a: 'New enquiry', b: 'RCD trips when the kettle goes on. Photo of the fuse board attached.' },
      { t: 'Friday', h: 'A review, asked for you', p: 'After the job a polite review request goes out by itself, so your Google rating keeps growing.', k: 'review', a: 'Leave a review', b: 'Found the fault in twenty minutes and explained everything.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. electrician, Southampton' },
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', electricianSeo: 'SEO for electricians',
    webDesignBournemouth: 'Web design in Bournemouth', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};

export const ROOFERS: TradeCopy = {
  ...TM,
  meta: {
    title: `Roofing Website Design UK, from ${P.from}/month | Tradesbury`,
    description: `Roofing website design from ${P.from} a month or ${P.website} one-off: repairs, flat roofs and fascias on their own pages, photo quotes, Google set up.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Roofing website design' },
  hero: {
    ...TM.hero,
    pre: 'Roofing website design · UK',
    h1: ['Roofing', 'website', 'design'],
    mark: 0,
    answer: `I'm Bart, a web designer in Bournemouth. I build websites for roofers across the UK: repairs, new roofs and flat roofing on their own pages, a quote form that asks for photos of the roof, and the Google Business Profile behind “roofer near me”. ${P.website} one-off or from ${P.from} a month, and the site is yours.`,
    stat: {
      n: '35%',
      t: 'of UK trades on Google Maps have no working website',
      rows: [{ k: 'Plumbers', v: '41%' }, { k: 'Electricians', v: '38%' }, { k: 'All trades', v: '35%' }],
      ...CENSUS,
    },
  },
  leads: {
    ...TM.leads,
    before: 'After a storm, everyone with a slipped tile rings round at once.',
    strong: 'A site that takes the job in writing, with photos,',
    after: 'keeps it yours while you are up a ladder.',
  },
  get: {
    ...TM.get,
    h2: 'A roofing website that brings in quotes, not just visits',
    items: [
      { k: 'site', h: 'Your roofs, not stock photos', p: 'Finished jobs with before and after photos, the guarantees you give and the areas you cover, on a site that loads fast on a phone.' },
      { k: 'google', h: 'Found for “roofer near me”', p: 'Your Google Business Profile set up and verified, with roofing categories, every service you offer and your service area, plus a review link and QR code.' },
      { k: 'enq', h: 'Quote requests with photos of the roof', p: 'A form that asks what the problem is, the type of roof and for a few photos, so you can tell a repair from a re-roof before you climb up.' },
    ],
  },
  trades: {
    eyebrow: 'Pages',
    h2: 'A page for every kind of roofing job you want more of',
    lead: 'Homeowners search for the job: “roof leak repair”, “flat roof replacement”, “new fascias”. Each service gets its own page, so Google can match you to the search.',
    howK: 'What they search for',
    setK: 'On the page',
    items: [
      { k: 'repairs', ic: 'roof', h: 'Roof repairs and leaks', how: '“Roof leak repair” the morning after a storm, when everyone calls at once. The roofer who answers gets the job.', job: 'Slipped tiles over the porch · Bath', p: 'Slipped tiles, leaks and storm damage, with how quickly you can come out and what a repair usually involves.' },
      { k: 'flat', ic: 'bricks', h: 'Flat roofs', how: 'Extensions and garages: they search the system by name, EPDM or GRP, and want to see a guarantee.', job: 'Garage flat roof keeps leaking · Bristol', p: 'EPDM, GRP fibreglass or felt: the systems you fit, the guarantee you give and photos of finished jobs.' },
      { k: 'fascias', ic: 'wrench', h: 'Fascias, soffits and guttering', how: 'Small, quick jobs people book from a phone: a gutter overflowing or rotten fascia boards they spotted from the garden.', job: 'Gutter overflowing at the back · Keynsham', p: 'Smaller jobs that keep the diary full, with a form that asks for the length of the house and a photo.' },
      { k: 'areas', ic: 'pin', h: 'Towns you cover', how: 'They add the town to the search: “roofer Clevedon”, “flat roof Bath”. A page per town is what shows up.', job: 'Loose ridge tiles · Clevedon', p: 'The towns you work in, written for people there, not copied page after page.' },
    ],
  },
  faq: {
    ...TM.faq,
    h2: 'Questions roofers ask me',
    items: [
      { q: 'How much does a roofing website cost in the UK?', a: `With me, ${P.website} one-off with your Google Business Profile included, or from ${P.from} a month ${START.en.plus} on a plan that also covers hosting, changes and enquiries. I'm not VAT registered, so those are final prices.` },
      { q: 'Do I own the website?', a: `Yes. Your domain, Google Business Profile and analytics are in your name from day one. If you pay once, the site's code is yours straight away; on a plan, it's yours after ${PRICES.codeAfterPayments} payments, and the plan then drops by ${gbp(PRICES.withWebsiteExtra)} a month.` },
      { q: 'Can you show my guarantees and memberships?', a: 'Yes. Insurance-backed guarantees, manufacturer warranties and trade bodies such as the NFRC go on the site, with a link to check you where one exists. I only add memberships and guarantees you actually hold.' },
      { q: 'Do I need separate pages for repairs, flat roofs and fascias?', a: 'If you want more of that work, yes. Someone with a leak and someone replacing a flat roof on an extension search differently, and one page for each lets Google match you to both.' },
      { q: 'How quickly will I show up on Google Maps?', a: "Verifying your profile usually takes from a few days to a few weeks, and Google decides. Climbing the results takes weeks to months. I won't promise a top-3 spot; you'll see the work in your monthly report." },
    ],
  },
  mock: {
    ...TM.mock,
    ic: 'roof',
    h: 'Roofer in Bristol, repairs this week',
    p: 'Leaks, flat roofs and fascias. Free quotes from photos within a day.',
    s: [{ ic: 'roof', t: 'Repairs' }, { ic: 'bricks', t: 'Flat roofs' }, { ic: 'wrench', t: 'Fascias' }],
    area: 'Covering Bristol & Bath',
    toastV: 'Leak after the storm · Bristol',
  },
  calc: { ...TM.calc, value: 400 },
  strip: ['Roof repairs', 'Storm damage', 'New roofs', 'Flat roofs', 'EPDM and GRP', 'Fascias and soffits', 'Guttering', 'Chimneys'],
  flow: {
    ...TM.flow,
    steps: [
      { t: '10:15', h: "A call you can't take", p: "You're on a roof two streets away. The customer has water coming through the bedroom ceiling after last night's wind.", k: 'call', a: 'Missed call', b: '07700 900321' },
      { t: '10:16', h: 'They get a text straight away', p: 'A text with a link goes out on its own, so they send photos instead of ringing the next roofer.', k: 'sms', a: "Sorry I missed your call. Send me a few photos of the roof here and I'll call you back today.", b: 'Send photos' },
      { t: '10:31', h: 'The enquiry lands with photos', p: 'The address, the type of roof and three photos arrive in one inbox and on your phone, so you can price before you go.', k: 'enq', a: 'New enquiry', b: 'Leak over the bay window after the storm. 3 photos attached.' },
      { t: 'Next week', h: 'A review, asked for you', p: 'After the job a polite review request goes out by itself, so your Google rating keeps growing.', k: 'review', a: 'Leave a review', b: 'Came out the same day and found the slipped tiles.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. roofer, Bristol' },
  links: {
    pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', roofingSeo: 'Roofing SEO',
    webDesignBournemouth: 'Web design in Bournemouth', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
};
