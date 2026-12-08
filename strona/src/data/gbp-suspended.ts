// Every word on /google-business-profile-suspended/ (English only, no Polish pair). Rendered by GbpSuspended.astro.
// Search (Porter, Google UK, 8.12.2026): "google business profile suspended" 1,300 a month on average (KD 7; peaks
// 3,600 in February, 2,400 in November), long tail of ~40 phrases at 10–50 each ("…for no reason" 50, "…suspicious
// activity" 50, "…how to fix" 30, "…after changing address" 30). In AI assistants ~40 a month across the variants.
// SERP: an AI Overview built from Google's help pages, then blogs from 2022–2025 (WooHelpDesk, Ranktracker, Emitrr),
// Facebook groups and Reddit. No UK page with a price and a UK evidence list. ChatGPT (8.12) answers from Google's
// help only, and on 5.12 named UK specialists with a price page (£250). So: a guide that answers first, a checker,
// UK documents mapped to Google's list, and the service with a price paid only on reinstatement (Bartek, 8.12).
// Facts about Google only from Google's help (GH) or a named, linked source. My price from pricing.ts.
import { PRICES, gbp } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';

const SRC = {
  fix: { name: 'Google Business Profile Help: Fix suspended or disabled profiles', short: 'Google Help', url: 'https://support.google.com/business/answer/4569145?hl=en-GB' },
  appeal: { name: 'Google Business Profile Help: Appeal Business Profile content and profile restrictions', short: 'Google Help', url: 'https://support.google.com/business/answer/13597551?hl=en-GB' },
  rules: { name: 'Google Business Profile Help: Guidelines for representing your business on Google', short: 'Google guidelines', url: 'https://support.google.com/business/answer/3038177?hl=en-GB' },
  reviews: { name: 'Google Business Profile Help: Tips to get more reviews', short: 'Google Help', url: 'https://support.google.com/business/answer/3474122?hl=en-GB' },
  ws: { name: 'Whitespark: Unverified vs disabled vs suspended GBPs, what is the difference (Miriam Ellis, October 2024)', short: 'Whitespark', url: 'https://whitespark.ca/blog/unverified-vs-disabled-vs-suspended-gbps-whats-the-difference/' },
} as const;
type SrcId = keyof typeof SRC;

export const APPEALS_TOOL = 'https://support.google.com/business/?p=manage_appeals';
export const CHECKED = '8 December 2026';

export const P = { fee: gbp(PRICES.addons.gbpRecovery), listing: gbp(PRICES.googleListing), website: gbp(PRICES.website) };

/** Things that commonly get a profile suspended. Each one names Google's rule and the fix. Order = fix order. */
const TRIGGERS = [
  { id: 'name', t: 'My name on Google has extra words in it', e: 'A town, a service, “24/7”, “cheap”, “best”', rule: 'Including unnecessary information in your business name isn’t permitted.', s: 'rules' as SrcId,
    fix: 'Change the name back to your real trading name, exactly as it is on your van, invoices and (for a limited company) Companies House.' },
  { id: 'home', t: 'I go to customers, but my home address shows', e: 'A plumber, electrician or cleaner with the street address visible', rule: 'If you’re a service-area business, you should hide your business address from customers.', s: 'rules' as SrcId,
    fix: 'Clear the address from public view and list the towns you cover as service areas instead.' },
  { id: 'virtual', t: 'My address is a virtual office, PO box or desk I rent', e: 'A mail-forwarding address, a coworking desk with no sign', rule: 'P.O. boxes or mailboxes located at remote locations aren’t acceptable.', s: 'rules' as SrcId,
    fix: 'Use the address you really work from. If customers never come to it, keep it hidden and show service areas.' },
  { id: 'area', t: 'My service area covers half the country', e: 'Whole counties or cities far away', rule: 'Your service area shouldn’t extend farther than about 2 hours of driving time from where your business is based.', s: 'rules' as SrcId,
    fix: 'Cut the list down to towns within about two hours of your base.' },
  { id: 'dupe', t: 'There’s more than one profile for my business', e: 'An old one, or a new one made after the suspension', rule: 'There should only be one profile per business.', s: 'rules' as SrcId,
    fix: 'Don’t make another one. Note both in your appeal, so Google sees one business, not two.' },
  { id: 'edits', t: 'I changed the name, address, category or phone recently', e: 'Several big edits in a few days', rule: 'Google may reject some types of edits, such as significant changes to the business name or category.', s: 'appeal' as SrcId,
    fix: 'Stop editing. Make sure the profile matches your website and documents, then appeal once.' },
  { id: 'phone', t: 'My phone or website goes to someone else', e: 'A lead site, a directory page or a number you don’t control', rule: 'The phone number must be under the direct control of the business.', s: 'rules' as SrcId,
    fix: 'Put your own number and your own website on the profile.' },
  { id: 'reviews', t: 'I paid, swapped or gave a discount for reviews', e: 'Even a small discount counts', rule: 'Offering incentives, like free of cost or discounted goods or services, in exchange for customers to post reviews is strictly prohibited.', s: 'reviews' as SrcId,
    fix: 'Stop it today. Say so honestly in the appeal and ask real customers for reviews from now on.' },
] as const;

/** Google's list of evidence (Fix suspended or disabled profiles), and what that means for a UK business. */
const EVIDENCE = {
  google: 'Official business registration, a business licence, tax certificates and utility bills. The business name and address on each one should match the profile.',
  rows: [
    { g: 'Business registration', ltd: 'Certificate of incorporation from Companies House', sole: 'There isn’t one for a sole trader: lean on the rows below' },
    { g: 'Business licence', ltd: 'Trade registration: Gas Safe, NICEIC or NAPIT, a waste carrier licence', sole: 'The same: Gas Safe, NICEIC or NAPIT, a waste carrier licence' },
    { g: 'Tax certificate', ltd: 'A letter from HMRC to the company (Corporation Tax or VAT)', sole: 'A letter from HMRC about your Self Assessment' },
    { g: 'Utility bill', ltd: 'Electricity, water, phone or broadband bill to the company at the address on the profile', sole: 'A recent bill at the address on the profile, in the trading name if you can' },
  ],
  note: 'The left column is Google’s list. The two on the right are my reading of it for UK firms: Google doesn’t name UK documents. Whatever you send, the name and address must match the profile letter for letter.',
};

const GS = {
  meta: {
    title: 'Google Business Profile Suspended? How to Fix It (UK)',
    description: `Why Google suspends business profiles, what to fix first, which UK documents to send and how to appeal. Or I do it for ${P.fee}, paid only if reinstated.`,
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Suspended Google Business Profile' },
  updated: `Checked against Google’s help pages on ${CHECKED}`,
  hero: {
    pre: 'Suspended profile help, UK',
    h1: ['Google', 'Business', 'Profile', 'suspended?', 'Here’s', 'how', 'to', 'fix', 'it.'],
    mark: 3,
    answer: `A suspended Google Business Profile usually means Google thinks it breaks the rules: extra words in the name, an address you don’t work from, a home address on show for a business that goes to customers, or a second profile for the same firm. Fix the cause first, then send one appeal through Google’s appeals tool with documents that show the same name and address. Google says an appeal can only be sent once and a decision can take up to five working days. Or I prepare it with you for ${P.fee}, and you pay only if Google reinstates the profile.`,
    cta1: 'Find the likely cause',
    cta2: `Ask me to fix it, ${P.fee}`,
  },
  facts: [
    { n: '1', k: 'appeal per decision, says Google' },
    { n: '5 days', k: 'working days, at most, for a decision' },
    { n: P.fee, k: 'with me, only if it’s reinstated' },
  ],
  // Hero card: an example of how a case moves, labelled as an example.
  card: {
    label: 'Example case · a roofer in Poole',
    biz: 'Example Roofing Ltd',
    status: [
      { k: 'Suspended', d: 'Name had “Roofer Poole Bournemouth” added' },
      { k: 'Fixed', d: 'Name back to the real one, home address hidden' },
      { k: 'Appeal sent', d: 'Certificate of incorporation + a utility bill' },
      { k: 'Reinstated', d: 'Back in Maps, reviews still there' },
    ],
    note: 'An example to show the steps, not a real client.',
  },
  strip: ['Suspended', 'Disabled', 'Unverified', 'Appeals tool', 'Evidence', 'Service areas', 'Business name', 'Duplicates', 'Reviews', 'Reinstated'],
  checker: {
    eyebrow: 'Find the cause',
    h2: 'What probably got your profile suspended',
    lead: 'Tick everything that’s true for you. You get the fixes in the order to do them, and the documents to send for your kind of business. Nothing leaves this page.',
    h3: 'Is any of this true?',
    kindLabel: 'Your business is',
    kinds: { sole: 'Sole trader', ltd: 'Limited company' },
    whereLabel: 'Customers',
    wheres: { travel: 'I go to them', premises: 'They come to me' },
    out: {
      none: 'Nothing ticked. Google doesn’t always give a reason, and some trades get swept up in clean-ups. You can still appeal: fix nothing for the sake of it, and send clean evidence.',
      fixH: 'Fix first, in this order',
      evH: 'Then attach',
      travelEv: 'Keep your street address hidden on the profile, even though the documents show it.',
      premisesEv: 'If you have a sign, a photo of it with the street in view can help.',
      one: 'likely cause', many: 'likely causes',
      send: 'Send me this, I’ll check it free',
    },
  },
  kinds: {
    eyebrow: 'Know which one you have',
    h2: 'Suspended, disabled or unverified: not the same thing',
    lead: 'Google itself doesn’t define the difference in its help pages. This is how Whitespark, a local search firm, describes the three, and it matches what owners see.',
    cols: ['Status', 'Can customers see it?', 'Can you edit it?', 'Usual cause', 'What to do'],
    rows: [
      { k: 'Unverified', see: 'Yes', edit: 'Limited: no replies, photos or posts', why: 'Edits to the name, address or phone; a moved pin; no edits for a long time', todo: 'Verify again, usually by video', hot: false },
      { k: 'Disabled', see: 'Yes', edit: 'No, until the appeal is granted', why: 'Keywords in the name, false 24-hour opening, too many edits, overlapping areas', todo: 'Fix the cause, then appeal', hot: false },
      { k: 'Suspended', see: 'No, it’s gone from Search and Maps', edit: 'You can still edit and appeal', why: 'Not eligible, repeated breaches, clean-ups in heavily spammed trades', todo: 'Fix the cause, then appeal with evidence', hot: true },
    ],
    src: 'ws' as SrcId,
  },
  steps: {
    eyebrow: 'Step by step',
    h2: 'How to get a suspended profile back',
    items: [
      { h: 'Read what Google sent you', p: 'Open the email and your Business Profile. Note the status (suspended, disabled) and any policy it names. Don’t delete the profile.', s: null },
      { h: 'Fix the cause first', p: 'Name, address, service area, phone, website: make the profile match the real business. Then stop editing.', s: 'rules' as SrcId },
      { h: 'Gather matching documents', p: 'Registration, licence, tax letter, utility bill. The name and address must match the profile. Scans or clear photos.', s: 'fix' as SrcId },
      { h: 'Send one appeal', p: 'In the appeals tool, confirm the Google account, pick the profile and the decision, add your evidence and a short explanation, then submit.', s: 'appeal' as SrcId, link: { t: 'Open the appeals tool', href: APPEALS_TOOL } },
      { h: 'Wait for the email', p: 'Google says a decision can take up to five working days. Don’t send a second appeal while you wait.', s: 'appeal' as SrcId },
      { h: 'If it’s not approved', p: 'Google says that only after a denied request it may be able to do an additional review. Read the reason, fix what’s left and ask for it.', s: 'fix' as SrcId },
    ],
  },
  once: {
    eyebrow: 'The one rule',
    before: 'You get',
    strong: 'one appeal',
    after: 'per decision, so fix first, prove second and appeal last.',
    quote: 'Appeals can only be submitted once.',
    dont: [
      { h: 'Don’t make a new profile', p: 'Google says not to create a new Business Profile for the same business. A second one breaks the one-profile rule.' },
      { h: 'Don’t appeal again while you wait', p: 'A second appeal for the same decision doesn’t speed anything up.' },
      { h: 'Don’t keep editing', p: 'Every big edit can send the profile back for review. Fix once, then leave it.' },
      { h: 'Don’t delete it', p: 'You’d lose the reviews and photos that make it worth saving.' },
    ],
  },
  evidence: {
    eyebrow: 'UK evidence',
    h2: 'Which UK documents to send with the appeal',
    lead: 'Google lists four kinds of proof. Here is what each one means for a UK sole trader and a limited company.',
    cols: ['Google asks for', 'Limited company', 'Sole trader'],
  },
  service: {
    eyebrow: 'Or let me do it',
    h2: `I fix it with you for ${P.fee}, and you pay only if it’s reinstated`,
    lead: `I work alone from ${BUSINESS.locality}, online with firms all over the UK. Google wants the appeal sent from the account that owns the profile, so you press Submit; I prepare everything before that.`,
    items: [
      { ic: 'search', h: 'Free check', p: 'You send the email from Google and a link to the profile. Within 24 hours I tell you honestly if an appeal has a chance. If it doesn’t, I say so.' },
      { ic: 'wrench', h: 'Fix the profile', p: 'Name, address, service areas, categories, phone and website: I tell you exactly what to change, or change it with you.' },
      { ic: 'inbox', h: 'Appeal with the right proof', p: 'I pick the documents that match, write the explanation and walk you through the appeals tool, step by step.' },
      { ic: 'check', h: 'After it’s back', p: 'I check it shows in Maps, that the reviews are there, and leave you a short list of what not to touch.' },
    ],
    pay: `${P.fee}, one-off, paid only once Google reinstates your profile. If it stays suspended, you pay nothing. I’m not VAT registered, so that’s the full price.`,
    no: 'Nobody can promise Google’s decision, me included. If you were told your profile is “guaranteed” back, be careful.',
  },
  market: {
    eyebrow: 'What it costs',
    h2: 'What UK firms charge to get a profile reinstated',
    lead: 'Doing it yourself costs nothing but time. These are the public prices of four UK firms that offer it, each linked to its own page.',
    cols: ['Who', 'Price', 'If it isn’t reinstated', 'Checked'],
    rows: [
      { k: 'You, through Google’s appeals tool', v: '£0', n: '—', url: APPEALS_TOOL },
      { k: 'onebluepixel.co.uk', v: 'From £199', n: 'Free assessment first; no guarantee stated', url: 'https://onebluepixel.co.uk/services/google-business-profile/reinstatement/' },
      { k: 'onedigitalcreations.co.uk', v: 'From £250 + VAT', n: 'No refund terms stated on the page', url: 'https://onedigitalcreations.co.uk/google-business-profile-suspended/' },
      { k: 'mishoplocal.co.uk', v: '£250 + VAT', n: 'No reinstatement, no fee', url: 'https://mishoplocal.co.uk/google-profile-suspended/' },
      { k: 'gbpresolve.co.uk', v: '£750–£1,250 (service-area)', n: 'No guarantee of reinstatement', url: 'https://gbpresolve.co.uk/' },
    ],
    me: { k: `${BUSINESS.shortName} (me)`, v: P.fee, n: 'You pay nothing' },
    note: `Prices from each firm’s own page, checked ${CHECKED}. “+ VAT” adds 20%.`,
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Suspended profile questions',
    lead: 'Anything else, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'Why was my Google Business Profile suspended?', a: 'Usually because Google thinks it breaks its guidelines: extra words in the business name, a PO box or virtual office address, a home address shown for a business that goes to customers, a service area wider than about two hours’ drive, or a second profile for the same business. Sometimes Google gives no reason at all.' },
      { q: 'How long does a Google Business Profile suspension last?', a: 'It doesn’t run out on its own. The profile stays suspended until an appeal is approved. Google says appeal reviews and decisions can take up to five working days.' },
      { q: 'Can I just create a new profile?', a: 'No. Google says not to create a new Business Profile for the same business. A second profile breaks the one-profile rule and tends to get suspended as well.' },
      { q: 'What’s the difference between suspended and disabled?', a: 'Google doesn’t define it clearly. As Whitespark describes it, a disabled profile can still be seen by customers but you can’t edit it, while a suspended one disappears from Search and Maps. Both are fixed the same way: correct the cause, then appeal.' },
      { q: 'What documents does Google accept for an appeal in the UK?', a: 'Google lists official business registration, a business licence, tax certificates and utility bills, with the same name and address as the profile. For a UK limited company that can be the certificate of incorporation; for a sole trader, an HMRC letter, a trade registration such as Gas Safe or NICEIC, and a utility bill.' },
      { q: 'What if my appeal is not approved?', a: 'Google says that only if a reinstatement request is denied, it may be able to do an additional review to prove your eligibility. Read the reason, fix what’s left and gather stronger evidence before you ask for it.' },
      { q: 'Will I get my reviews back?', a: 'Usually the reviews and photos come back with the profile, but not always: Whitespark notes reviews can be lost even after reinstatement. That’s one more reason not to delete a suspended profile and start again.' },
      { q: 'How much does it cost to fix a suspended Google Business Profile in the UK?', a: `Doing it yourself is free. UK firms charge from about £199 to £250 + VAT, and more for complex cases. With me it’s ${P.fee}, paid only if Google reinstates the profile.` },
      { q: 'Can you guarantee my profile comes back?', a: 'No, and nobody honestly can: Google makes the decision. What I can promise is a straight answer on whether it’s worth appealing, and that you pay nothing if it stays suspended.' },
    ],
  },
  contact: {
    ...TM.contact,
    eyebrow: 'Free check',
    h2: 'Send me your case. I’ll check it for free.',
    lead: `Paste what Google sent you and a link to your profile. Within 24 hours I tell you what probably triggered it and whether an appeal has a chance. If you go ahead, it’s ${P.fee}, paid only if your profile is reinstated.`,
    ticks: ['A reply within 24 hours', `${P.fee}, only if reinstated`, 'In English or Polish'],
    title: 'Your suspended profile',
    legend: 'What happened?',
    needs: [
      { v: 'gbp', t: 'Profile suspended' },
      { v: 'gbp', t: 'Profile disabled' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Your business name and town',
    tradePh: 'e.g. Smith Plumbing, Poole',
    msg: 'What Google said',
    msgPh: 'Paste the email or the reason shown on your profile',
    send: 'Send for a free check',
  },
  cta: 'Free check',
  links: {
    gbp: 'Google Business Profile setup', localSeo: 'Local SEO services', reviewLink: 'Free review link and QR code',
    tradesmen: 'Web design for tradesmen', pricing: 'Pricing', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

/** Small words the component needs around the copy. */
const UI = {
  source: 'Source', googleWords: 'Google’s words', payTag: 'only if reinstated', checkedShort: '8 Dec 2026', dateLocale: 'en-GB',
  ck: { kind: { sole: 'sole trader', ltd: 'limited company' }, where: { travel: 'goes to customers', premises: 'customers come to them' }, head: 'Checker', ticked: 'Ticked' },
  trading: (name: string, full: string) => `${name} is a trading name of ${full}.`,
};

export const EN = { ...GS, src: SRC, triggers: TRIGGERS, docs: EVIDENCE, ui: UI };
