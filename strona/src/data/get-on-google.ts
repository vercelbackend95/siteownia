// Every word on /how-to-get-your-business-on-google/ (EN). Polish pair in get-on-google-pl.ts, written separately.
// Rendered by GetOnGoogle.astro.
// Search (Porter, Google UK, 8.12.2026): "add business to google" 880 a month (KD 27, CPC £11, commercial intent
// alongside), "how to get a business / my business on google" 480 (KD 25–29, CPC £18), "how to register business on
// google" 390, "how to add business to google maps" 320, "how to put my business on google" 210, "how to add my
// business to google" 170, "list my business on google" 110. About 2,500 a month in all; high CPC = buyers.
// In AI assistants: "add business to google" ~65, "how to add my business to google" ~50, "is google business profile
// free" ~47. SERP: AI Overview from Google's help, then Staunton Rook (UK agency), Facebook, meanit.ie and 2019–2022 US
// blogs. ChatGPT (8.12) answers a home-based plumber with "service-area business, hide your address" and cites only
// Google. Our angle: a path-finder by situation (new or claim, go to customers or not, what to film for verification),
// where you show up and what it costs, and the setup for a fixed price from pricing.ts. The setup page
// (/google-business-profile-setup/) targets "google business profile setup"; this one targets the how-to cluster.
import { PRICES, gbp, fromMonthly } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';
import { START } from './pricing';

const SRC = {
  add: { name: 'Google Business Profile Help: Add or claim your Business Profile', short: 'Google Help', url: 'https://support.google.com/business/answer/2911778?hl=en-GB' },
  verify: { name: 'Google Business Profile Help: Verify your business on Google', short: 'Google Help', url: 'https://support.google.com/business/answer/7107242?hl=en-GB' },
  elig: { name: 'Google Business Profile Help: Business eligibility and ownership guidelines', short: 'Google Help', url: 'https://support.google.com/business/answer/13763036?hl=en-GB' },
  area: { name: 'Google Business Profile Help: Manage your service area', short: 'Google Help', url: 'https://support.google.com/business/answer/9157481?hl=en-GB' },
  rules: { name: 'Google Business Profile Help: Guidelines for representing your business on Google', short: 'Google guidelines', url: 'https://support.google.com/business/answer/3038177?hl=en-GB' },
} as const;

export const ADD_URL = 'https://business.google.com/add';
export const CHECKED = '8 December 2026';
export const CHECKED_PL = '8 grudnia 2026';
export const P = { listing: gbp(PRICES.googleListing), website: gbp(PRICES.website), from: gbp(fromMonthly), setup: gbp(PRICES.setup) };

/** The path-finder: three questions, each answer adds its own steps. Order of output = order of the work. */
const PATH = {
  q: {
    listing: { label: 'Is your business on Google Maps already?', opts: { none: 'No', unclaimed: 'Yes, not claimed', other: 'Yes, someone else runs it' } },
    serve: { label: 'Where do you work?', opts: { travel: 'I go to customers', premises: 'Customers come to me', both: 'Both' } },
    base: { label: 'Where are you based?', opts: { home: 'At home', site: 'A unit, shop or office' } },
  },
  steps: {
    none: ['Go to business.google.com/add and sign in with the Google account you want to own the profile.', 'Type your real trading name, exactly as on your van and invoices, and pick the main category that fits most of your work.'],
    unclaimed: ['Find the listing in Google Maps, select “Claim this business”, then “Manage now”.', 'Check the name, category and phone on it before you verify, so the details match your business.'],
    other: ['Don’t make a second profile. On the listing, select “Claim this business” and request access: the current owner gets an email.', 'If an old web designer or ex-partner set it up, ask them to add you as owner. It’s quicker than waiting.'],
    travel: ['When asked if customers visit your address, say no. List the towns or postcodes you cover: up to 20, within about two hours’ drive.'],
    premises: ['Add the full address customers come to, and set the pin on the door, not the middle of the street.'],
    both: ['Show the address customers come to and add the towns you travel to as service areas, within about two hours’ drive.'],
    home: ['Your home address is used to verify you, but it stays hidden if customers don’t come to it.'],
    site: ['Make sure a sign with your business name is up: Google may ask to see it.'],
    end: ['Verify with the method Google offers you. Then add hours, services, photos of real jobs and your website.'],
  },
  film: {
    h: 'If Google asks for a video, film',
    home: ['The street sign or your road, then your van with the name on it', 'Your tools or stock, in one take', 'Proof you run it: an invoice, a trade card, your Google account open on the phone'],
    site: ['The street, then the sign over your door', 'Inside: the workshop, counter or desk', 'Proof you run it: keys opening the door, an invoice, a trade card'],
  },
  ready: { h: 'Have ready', items: ['A Google account you’ll keep (not a staff member’s)', 'Your trading name exactly as on invoices', 'A phone number you answer', 'The towns you cover', '3–5 photos of real jobs'] },
  out: { h: 'Your steps', send: 'Send me this, I’ll set it up' },
};

const GG = {
  meta: {
    title: 'How to Get Your Business on Google for Free (UK)',
    description: `Add or claim your business on Google, set your service area, pass verification and appear in Maps. Step by step for UK trades, or I do it for ${P.listing}.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Get your business on Google' },
  updated: `Checked against Google’s help pages on ${CHECKED}`,
  hero: {
    pre: 'Get on Google Maps, UK',
    h1: ['How', 'to', 'get', 'your', 'business', 'on', 'Google'],
    mark: 6,
    answer: `Getting your business on Google is free: you create, or claim, a Google Business Profile at business.google.com/add, choose your category, add your address or the towns you cover, and verify that you run the business. Google says verification reviews take up to five working days. Once verified, the profile can show in Google Maps and in the map results on Search. To be eligible you must meet customers in person, at your place or theirs. Or I set it up with you for ${P.listing}, one-off.`,
    cta1: 'Find your steps',
    cta2: `Set it up for me, ${P.listing}`,
  },
  facts: [
    { n: '£0', k: 'to be on Google Maps' },
    { n: '5 days', k: 'working days, at most, for verification review' },
    { n: '20', k: 'service areas, at most' },
  ],
  card: {
    label: 'Example · an electrician in Poole',
    biz: 'Example Electrical',
    status: [
      { k: 'Profile created', d: 'Name, category “Electrician”, 12 towns covered' },
      { k: 'Video verification', d: 'Street, van, tools and an invoice, in one take' },
      { k: 'In Google Maps', d: 'Address hidden, area and phone shown' },
    ],
    note: 'An example to show the steps, not a real client.',
  },
  strip: ['Google Business Profile', 'Google Maps', 'Verification', 'Service areas', 'Categories', 'Photos', 'Reviews', 'Bing Places', 'Apple Business Connect'],
  path: {
    eyebrow: 'Your situation',
    h2: 'Your way onto Google, in three questions',
    lead: 'Answer three questions. You get the steps for your situation, what to have ready and what to film if Google asks for a video. Nothing leaves this page.',
  },
  steps: {
    eyebrow: 'Step by step',
    h2: 'How to add your business to Google Maps',
    items: [
      { h: 'Check you’re eligible', p: 'Google says a business must make in-person contact with customers during its stated hours. Trades that go to customers qualify; online-only businesses don’t.', s: 'elig' },
      { h: 'Add or claim it', p: 'Go to business.google.com/add and follow the steps. If a listing already exists, find it in Maps and select “Claim this business” instead.', s: 'add', link: { t: 'Add your business', href: ADD_URL } },
      { h: 'Name and category', p: 'Your real trading name, nothing added. The main category is the trade most of your work falls under: Plumber, Electrician, Roofer.', s: 'rules' },
      { h: 'Address or service area', p: 'If customers don’t come to you, remove the address and list up to 20 towns or postcodes, within about two hours’ drive.', s: 'area' },
      { h: 'Verify', p: 'Google picks the method: phone, text, email, video or post. Google says reviews take up to five working days, and most postcards arrive within 14 days.', s: 'verify' },
      { h: 'Fill it in', p: 'Hours, services with a line on each, photos of real jobs, your website and a short description. Then ask your first customers for reviews.', s: null },
    ],
  },
  once: {
    eyebrow: 'The one rule',
    before: 'Being on Google is free.',
    strong: 'Getting it wrong',
    after: 'is what costs you: a suspended or hidden profile.',
    quote: 'To qualify for a Business Profile, a business must make in-person contact with customers during its stated hours.',
    dont: [
      { h: 'Don’t add words to the name', p: 'No towns, services or “24/7” in the name. It’s the most common reason for a suspension.' },
      { h: 'Don’t use a virtual office', p: 'Google doesn’t accept PO boxes or mailboxes. Use where you really work, hidden if customers don’t come.' },
      { h: 'Don’t make a second profile', p: 'If one exists, claim it. Two profiles for one business break the rules.' },
      { h: 'Don’t show your home address', p: 'If you go to customers, hide it and list service areas. It’s safer and it’s the rule.' },
    ],
  },
  where: {
    eyebrow: 'Where you show up',
    h2: 'A Google profile gets you on the map. Not everywhere else.',
    lead: '“On Google” means four different places. Each needs something different, and only one of them comes from the profile.',
    cols: ['Where', 'What you need', 'How long'],
    rows: [
      { k: 'Google Maps', v: 'A verified Business Profile', t: 'Days after verification' },
      { k: 'The map results on Google Search', v: 'The same profile, with the right category, reviews and area', t: 'Weeks to months, by area and competition' },
      { k: 'The normal results on Google Search', v: 'A website with a page for each service and area', t: 'Months, and it builds over time' },
      { k: 'ChatGPT, Gemini and other AI answers', v: 'A website with clear facts, plus the profile and reviews', t: 'Months; nobody controls it' },
    ],
    note: 'Nobody can promise a position on Google, me included. Distance from the person searching matters and can’t be changed.',
  },
  cost: {
    eyebrow: 'What it costs',
    h2: 'Do it yourself, or let me set it up',
    lead: 'The profile itself is free. You pay only for someone’s time, if you want it done for you.',
    items: [
      { k: 'Yourself', n: '£0', p: 'An hour or two, plus the verification. This page has every step.', link: { t: 'Add your business', href: ADD_URL } },
      { k: 'Profile only, with me', n: P.listing, p: 'Set up or tidied, verification walked through with you, categories, services, photos, plus Bing and Apple listings and a review link.', cta: true },
      { k: 'With a website', n: P.website, p: `A website with the profile set up and linked, in one payment. Or from ${P.from} a month on a plan, ${START.en.tag}.`, to: 'pricing' },
    ],
    note: 'I’m not VAT registered, so these are final prices. The profile always sits in your own Google account.',
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Getting on Google: questions',
    lead: 'Anything else, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'Is it free to put my business on Google?', a: `Yes. A Google Business Profile is free, and so is showing in Google Maps. You only pay if you want someone to set it up for you: with me it’s ${P.listing}, one-off.` },
      { q: 'How long does it take for my business to show on Google Maps?', a: 'After you verify. Google says verification reviews take up to five working days, sometimes longer, and most postcards arrive within 14 days. Ranking well in the map results then takes weeks to months.' },
      { q: 'Can I put my business on Google without an address?', a: 'You need an address to verify, but you don’t have to show it. If you go to customers, remove the address from the profile and list the areas you cover instead.' },
      { q: 'Can I use my home address?', a: 'Yes, to verify. If customers don’t come to your home, keep it hidden and show service areas. Don’t use a PO box or a virtual office: Google doesn’t accept them.' },
      { q: 'How do I verify my business on Google?', a: 'Google chooses the method for you: phone or text, email, a live video call, a recorded video or a postcard. For a video, show where you are, your van or tools, and something that proves you run the business.' },
      { q: 'My business is already on Google, but I didn’t add it. What do I do?', a: 'Find it in Google Maps and select “Claim this business”. If someone else manages it, you can request access and the current owner is emailed. Don’t create a second profile.' },
      { q: 'How do I get my business on Google Search, not just Maps?', a: 'The profile puts you in Maps and the map results on Search. To appear in the normal results below them you need a website with a page for each service and area.' },
      { q: 'Do I need a website to be on Google?', a: 'No. A profile works without one. But a website helps the profile, gives Google and AI assistants more facts about you, and catches people who don’t use Maps.' },
    ],
  },
  contact: {
    ...TM.contact,
    eyebrow: 'Set it up for me',
    h2: `Your business on Google, set up for ${P.listing}`,
    lead: `I work alone from ${BUSINESS.locality}, online with trades all over the UK. Tell me your trade and the towns you cover. I reply within 24 hours with what I need, and the profile stays in your own Google account.`,
    ticks: ['A reply within 24 hours', `${P.listing}, one-off`, 'In English or Polish'],
    title: 'Get on Google',
    legend: 'What do you need?',
    needs: [
      { v: 'gbp', t: 'New profile' },
      { v: 'gbp', t: 'Claim or fix mine' },
      { v: 'website', t: 'Website and profile' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Your trade and town',
    tradePh: 'e.g. electrician, Poole',
    msg: 'Anything else',
    msgPh: 'e.g. the towns you cover, or a link to an old listing',
    send: 'Send my enquiry',
  },
  cta: `Set it up, ${P.listing}`,
  links: {
    gbp: 'Google Business Profile setup', gbpSuspended: 'Suspended Google profile', removeReview: 'Remove a Google review', reviewLink: 'Free review link and QR code',
    localSeo: 'Local SEO services', tradesmen: 'Web design for tradesmen', pricing: 'Pricing', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

const UI = {
  source: 'Source', googleWords: 'Google’s words', dateLocale: 'en-GB',
  ck: { head: 'Path-finder' },
  trading: (name: string, full: string) => `${name} is a trading name of ${full}.`,
};

export const EN = { ...GG, src: SRC, flow: PATH, ui: UI };
