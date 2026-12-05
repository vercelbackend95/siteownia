// Every word on /en/free-google-review-link-qr-code/ (English only, no Polish pair). Rendered by ReviewLink.astro.
// Search (Porter, Google UK, 5.12.2026): "google review link" 1,600 (KD 5), "google review qr code" 1,000 (KD 8),
// "google review link generator" 590 (KD 18, up from ~140 a month in spring), "qr code for google reviews" 320 (KD 6),
// "place id finder" 320, "how to get google review link" 170 (KD 2), "google business review link" 110,
// "google review qr code generator" 110. "google review card" 5,400 is people buying printed cards: one line, not a page.
// Facts about Google come only from its own help pages in SRC. The tool runs in the browser: nothing typed is sent.
// Prices from pricing.ts, never typed. First person singular. No in-person meetings.
import { PRICES, gbp, planPrice } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';

export const SRC = {
  link: { name: 'Google Business Profile Help: create a Google link or QR code to request reviews', short: 'Google Help', url: 'https://support.google.com/business/answer/16816815?hl=en', checked: '5 December 2026' },
  policy: { name: 'Google Business Profile Help: tips to get more reviews', short: 'Google Help', url: 'https://support.google.com/business/answer/3474122?hl=en-GB', checked: '5 December 2026' },
  placeId: { name: 'Google Maps Platform: Place ID Finder', url: 'https://developers.google.com/maps/documentation/places/web-service/place-id' },
} as const;

const P = { gbp: gbp(PRICES.googleListing), cards: gbp(PRICES.addons.reviewCards), growth: gbp(planPrice('growth', false)) };

export const RL = {
  meta: {
    title: `Free Google Review Link & QR Code Generator (UK) | ${BUSINESS.shortName}`,
    description: 'Make your Google review link and a QR code in seconds: paste the link from your Business Profile or your Place ID, then download the QR code, print review cards or copy a ready text for WhatsApp. Free, no sign-up.',
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Google review link and QR code' },
  hero: {
    pre: 'Free tool · no sign-up',
    h1: ['Free', 'Google', 'review', 'link', 'and', 'QR', 'code'],
    mark: 5,
    answer: 'Google gives every business its own review link: in your Business Profile on a computer, open Read reviews, then Get more reviews, and copy it. Paste it here, or paste your Place ID, and you get a QR code to download, review cards to print and a text to send customers after a job. It runs in your browser, so nothing you type is sent to me.',
    cta2: 'How to find your link',
  },
  tool: {
    label: 'Review link and QR code',
    tabs: { link: 'I have my review link', id: 'I have a Place ID' },
    linkLabel: 'Your review link from Google',
    linkPh: 'https://g.page/r/…/review',
    idLabel: 'Your Place ID',
    idPh: 'ChIJ…',
    idHelp: 'Find it in Google’s Place ID Finder',
    nameLabel: 'Business name, for the cards',
    namePh: 'e.g. Poole Plumbing',
    errLink: 'That doesn’t look like a Google link. Copy it from Get more reviews in your Business Profile.',
    errId: 'A Place ID is one long word of letters, numbers, - and _ (it often starts with ChIJ).',
    empty: 'Your QR code appears here',
    yourLink: 'Your link',
    copy: 'Copy', copied: 'Copied',
    test: 'Test it',
    png: 'Download PNG', svg: 'Download SVG', print: 'Print review cards',
    msgH: 'A text to send after a job',
    msgH2: 'Copy, paste, send',
    msgLead: 'Your link and business name fill in as you type above. Send it the same day the job ends.',
    msgs: {
      whatsapp: { k: 'WhatsApp or text', t: 'Hi, thanks for choosing {name}. If you’re happy with the job, would you leave us a quick Google review? It really helps a small business: {link}' },
      email: { k: 'Email', t: 'Thank you for choosing {name}. If you have a minute, a short Google review would mean a lot to us and helps other people find a business they can trust. You can leave one here: {link}' },
    },
    nameFallback: 'us',
    card: { k: 'Happy with the work?', h: 'Leave us a Google review', p: 'Scan with your phone camera. It takes a minute.' },
    privacy: 'Runs in your browser. Nothing you type is sent anywhere.',
    idNote: 'Google doesn’t list the Place ID address on its help pages, so the link from your profile is the safer choice.',
  },
  facts: [
    { n: '1 min', k: 'from your link to a printable QR code' },
    { n: '£0', k: 'no sign-up, no email, no watermark' },
    { n: 'Static', k: 'the QR code holds your link, so it never expires' },
  ],
  strip: ['Review link', 'QR code', 'PNG', 'SVG', 'Print cards', 'WhatsApp text', 'Email text', 'Place ID', 'No sign-up'],
  how: {
    eyebrow: 'Get your link',
    h2: 'Where Google keeps your review link',
    lead: 'Google makes the link and its own QR code inside your Business Profile. Google says this works on a computer browser only, not on a phone.',
    steps: [
      { h: 'Open your Business Profile', p: 'Search for your business name on Google while signed in to the account that manages it, or go to your profile from Google Maps.' },
      { h: 'Read reviews, then Get more reviews', p: 'Google shows a box with your link and a QR code.' },
      { h: 'Copy the link', p: 'Use the copy icon, then paste the link into the tool above for print-ready cards and a text for customers.' },
    ],
    src: 'Steps from Google Help, checked 5 December 2026',
    noProfile: { h: 'No Business Profile yet?', p: `Then there is no review link to share. I set up and verify Business Profiles for UK firms for ${P.gbp} one-off, review link and QR code included.` },
  },
  use: {
    eyebrow: 'Where to use it',
    h2: 'Put the link where the job ends',
    lead: 'The best moment to ask is when the work is done and the customer is pleased. Google itself suggests receipts, thank-you emails, the end of a chat and printed codes.',
    items: [
      { ic: 'chat', k: 'The text after the job', p: 'Send it the same day, while they’re still looking at the new boiler or the finished wall.' },
      { ic: 'mail', k: 'Invoices and receipts', p: 'Add the QR code next to your bank details. It’s printed once and works on every invoice.' },
      { ic: 'wrench', k: 'Your van and your toolbox', p: 'A sticker with the QR code where customers see it at the end of a visit.' },
      { ic: 'star', k: 'A card you leave behind', p: 'Print the cards from the tool and leave one with every finished job.' },
    ],
  },
  rules: {
    eyebrow: 'Google’s rules',
    before: 'Ask every customer, but',
    strong: 'never pay',
    after: 'for a review: no discounts, no freebies, no prize draws.',
    quote: 'Offering incentives, like free of cost or discounted goods or services, in exchange for customers to post reviews is strictly prohibited.',
    items: [
      { h: 'Real customers only', p: 'Google says reviews must reflect a genuine experience. Don’t ask friends, family or staff.' },
      { h: 'No rewards', p: 'A discount for a review counts as fake engagement in Google’s rules, even a small one.' },
      { h: 'They need a Google account', p: 'Customers have to be signed in to leave a review, so tell them it takes a minute, not that it’s instant.' },
    ],
  },
  more: {
    eyebrow: 'Done for you',
    h2: 'Want the cards designed, or the asking done for you?',
    lead: 'The tool is free and stays free. If you’d rather not think about it, this is what I do for UK trades.',
    items: [
      { k: 'Review cards, stickers and a QR stand', v: P.cards, u: 'one-off, design only', p: 'Designed in your colours and ready for any printer. You pay the printer directly.' },
      { k: 'Google Business Profile setup', v: P.gbp, u: 'one-off', p: 'Set up and verified, with your review link and QR code included.' },
      { k: 'Review requests after every job', v: P.growth, u: 'a month, Growth plan', p: 'Automatic review requests after each job, new-review alerts and ready replies, for the website you already have.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Review link questions',
    lead: 'Anything else, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'How do I get my Google review link?', a: 'On a computer, open your Business Profile, choose Read reviews, then Get more reviews, and copy the link with the copy icon. Google says this works only in a computer browser, not on a phone.' },
      { q: 'Is this QR code generator free?', a: 'Yes. No sign-up, no email and no watermark. The QR code holds your Google link directly, not a link through my site, so it keeps working even if you never come back here.' },
      { q: 'Does the QR code expire?', a: 'No. It is a static code that holds your review link. It works for as long as Google keeps that link working.' },
      { q: 'Can I make a review QR code on my phone?', a: 'Google’s own QR code needs a computer. This tool works on a phone: copy the link on a computer once, send it to yourself, and you can make the code and cards anywhere.' },
      { q: 'What is a Place ID?', a: 'A code Google uses for one place on Maps. If you can’t reach your Business Profile, you can look up your Place ID in Google’s Place ID Finder and paste it here. Google doesn’t list that review address on its help pages, so the link from your profile is the safer choice.' },
      { q: 'Can I offer a discount for a Google review?', a: 'No. Google treats rewards for reviews, such as free or discounted goods or services, as fake engagement and strictly prohibits them.' },
      { q: 'Do customers need a Google account to leave a review?', a: 'Yes. Google requires a customer to be signed in to a Google account to post a review.' },
    ],
  },
  contact: { ...TM.contact, tradePh: 'e.g. plumber, Poole' },
  cta: TM.cta,
  links: {
    gbp: 'Google Business Profile setup', localSeo: 'Local SEO services', websiteCost: 'Website cost in the UK', pricing: 'Pricing',
    tradesmen: 'Web design for tradesmen', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};
