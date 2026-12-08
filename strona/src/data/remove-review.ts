// Every word on /how-to-remove-a-google-review/ (English only: Polish demand in the UK is ~10 a month per phrase).
// Rendered by RemoveReview.astro.
// Search (Porter, Google UK, 8.12.2026): "how to remove a google review" 1,600 a month (KD 8, steady all year),
// "remove / delete google review" 1,300 (KD 15–20), "report google review" 260 (KD 5), "fake google reviews" 260,
// "how to remove bad reviews from google my business" 170 (KD 10), "google review removal service" 140 (CPC £10).
// In AI assistants: "how to remove a google review" ~140 a month. SERP: an AI Overview split between "delete a review
// you wrote" and "report one on your business", then generic blogs (Emitrr, JSMT, OneTap, Reverb), none UK-specific.
// ChatGPT (8.12) answers from Google's help and GOV.UK only and asks "what kind of review is it?", which is exactly
// what the checker below does. So: answer first, a checker by kind of review with Google's own policy and a reply to
// copy, Google's report and appeal steps, UK law (DMCC Act, CMA and Google undertakings), and a free check from me.
// Facts about Google only from Google's help; UK law only from GOV.UK and legislation.gov.uk.
import { PRICES, gbp } from './pricing';
import { BUSINESS } from './business';
import { TM } from './tradesmen';

const SRC = {
  report: { name: 'Google Business Profile Help: Report inappropriate reviews on your Business Profile', short: 'Google Help', url: 'https://support.google.com/business/answer/4596773?hl=en-GB' },
  policy: { name: 'Maps User Contributed Content Policy: Prohibited and restricted content', short: 'Google policy', url: 'https://support.google.com/contributionpolicy/answer/7400114?hl=en-GB' },
  own: { name: 'Google Maps Help: Add, edit or delete Google Maps reviews and ratings', short: 'Google Help', url: 'https://support.google.com/maps/answer/6230175?hl=en-GB' },
  cma: { name: 'GOV.UK, 24 January 2025: CMA secures important changes from Google to tackle fake reviews', short: 'GOV.UK', url: 'https://www.gov.uk/government/news/cma-secures-important-changes-from-google-to-tackle-fake-reviews' },
  law: { name: 'GOV.UK: Short guide for businesses on publishing consumer reviews (CMA, April 2025)', short: 'GOV.UK', url: 'https://www.gov.uk/government/publications/fake-reviews/short-guide-for-businesses-publishing-consumer-reviews-and-complying-with-consumer-protection-law' },
  defamation: { name: 'Defamation Act 2013, section 1 (England and Wales)', short: 'legislation.gov.uk', url: 'https://www.legislation.gov.uk/ukpga/2013/26/section/1' },
} as const;
type SrcId = keyof typeof SRC;

export const TOOL = 'https://support.google.com/business/workflow/9945796';
export const CHECKED = '8 December 2026';
export const CHECKED_PL = '8 grudnia 2026';
const P = { cards: gbp(PRICES.addons.reviewCards), start: gbp(PRICES.plans.start) };

/** Kinds of bad review. Each: Google's policy (quoted), the odds, what to do, what to keep, and a reply to copy.
 *  odds: 'good' = clearly against a named rule; 'maybe' = against a rule if you can show it; 'low' = allowed. */
const KINDS = [
  { id: 'never', t: 'Someone who was never my customer', e: 'No quote, no job, no messages under that name', odds: 'maybe', pol: 'Fake engagement',
    rule: 'Contributions to Google Maps should reflect a genuine experience at a place or business.',
    todo: ['Search your quotes, invoices, texts and emails for the name and the job they describe.', 'Report it as not based on a real experience.', 'If Google keeps it, appeal once and say what you searched and found nothing.'],
    keep: 'A screenshot of the review and the reviewer’s profile, and a note of where you searched.',
    reply: 'Thanks for taking the time to write this. I can’t find any job, quote or message under this name, and I keep a record of every one. If I have missed something, please get in touch through my website and I’ll look into it straight away.' },
  { id: 'rival', t: 'A competitor, an ex-employee or someone with a grudge', e: 'You know who it is, or the timing gives it away', odds: 'maybe', pol: 'Conflict of interest',
    rule: 'Content that is based on a conflict of interest.',
    todo: ['Report it as a conflict of interest.', 'In the appeal, explain who they are in one or two plain sentences, without insults.', 'Don’t name them in your public reply.'],
    keep: 'Anything that links the reviewer to the other firm or the dispute: their profile, dates, messages.',
    reply: 'This review doesn’t describe a job I have done for this person. I’ve reported it to Google. Anyone who wants to check my work is welcome to ask for references through my website.' },
  { id: 'wrong', t: 'A review meant for a different business', e: 'Wrong trade, wrong town, a name that isn’t yours', odds: 'good', pol: 'Off-topic',
    rule: 'Only post content that is based on your experience or questions about experiences at a specific location.',
    todo: ['Report it as off-topic.', 'Reply politely so customers see the mix-up.', 'If it stays, appeal and point to the details that are not yours.'],
    keep: 'A screenshot that shows the wrong name, trade or place.',
    reply: 'I think this review was meant for another business: I don’t offer this service in this area and have no record of the job. I hope you get it sorted with the right firm.' },
  { id: 'abuse', t: 'Swearing, threats or personal insults', e: 'Abuse aimed at you or your staff, not the work', odds: 'good', pol: 'Harassment; Obscenity and profanity',
    rule: 'Harassment, obscenity and profanity are on Google’s list of prohibited content.', para: true,
    todo: ['Report it as harassment or profanity, whichever fits best.', 'Don’t answer the insults; if you reply, keep it to one calm line.', 'If there are real threats, keep a copy and report them to the police on 101.'],
    keep: 'Screenshots with the date, in case it’s edited or deleted.',
    reply: 'I’m sorry you feel this way. I’m happy to talk through any problem with the work, so please contact me directly through my website.' },
  { id: 'private', t: 'My home address, phone or personal details', e: 'Or a staff member’s full name and details', odds: 'good', pol: 'Personal information',
    rule: 'Personal information is on Google’s list of prohibited content.', para: true,
    todo: ['Report it as personal information.', 'Don’t repeat the details in your reply.', 'Appeal once if it stays up.'],
    keep: 'A screenshot that shows the details.',
    reply: 'Thanks for the feedback. For privacy I won’t discuss details here: please contact me through my website and I’ll help.' },
  { id: 'demand', t: 'Someone who said “pay me or I’ll leave a bad review”', e: 'A refund, free work or cash, or the review stays', odds: 'maybe', pol: 'Fake engagement',
    rule: 'Contributions to Google Maps should reflect a genuine experience at a place or business.',
    todo: ['Don’t pay and don’t argue. Keep every message.', 'Report the review and attach the threat in the appeal.', 'Threats to get money can be a crime: report it to the police on 101.'],
    keep: 'Every text, email or voicemail with the demand, with dates.',
    reply: 'I always try to put things right when a job goes wrong. I can’t agree to the demands made before this review was posted, and I’ve reported it. I’m still happy to talk through the work itself.' },
  { id: 'burst', t: 'Several one-star ratings in a few days, mostly no text', e: 'Accounts with no other reviews, all at once', odds: 'maybe', pol: 'Fake engagement; Rating manipulation',
    rule: 'Fake engagement is not allowed and will be removed.',
    todo: ['Report each one; you can appeal up to 10 at once later.', 'In the appeal, give the dates and say they came together with no jobs behind them.', 'Ask your real customers for reviews as usual: no rewards, no picking.'],
    keep: 'A list with each reviewer, the date and the stars.',
    reply: 'I don’t have any job on record for this person. I’ve reported a group of reviews that arrived on the same days with no work behind them.' },
  { id: 'real', t: 'A real customer who is unhappy or unfair', e: 'They had the job done, you see it differently', odds: 'low', pol: 'None: this is allowed',
    rule: 'Google says not to report a review just because you disagree with it or dislike it.', para: true, s: 'report',
    todo: ['Don’t report it: Google won’t remove it and you’ll waste your one appeal.', 'Reply calmly once: thank them, give the facts in one line, offer to sort it.', 'Ask your other customers for reviews, so this one sinks.'],
    keep: 'The job sheet, photos and messages, in case it ever goes further.',
    reply: 'Thanks for the feedback, and I’m sorry you weren’t happy. The job was quoted and agreed in writing before I started, and I’d still like to put this right. Please contact me through my website and I’ll come back to you the same day.' },
] as const;

const RR = {
  meta: {
    title: 'How to Remove a Google Review From Your Business (UK)',
    description: 'You can’t delete a Google review on your business, but Google removes ones that break its rules. Check yours, report it, appeal once and reply well.',
    ogLocale: 'en_GB',
  },
  crumbs: { home: 'Home', here: 'Remove a Google review' },
  updated: `Checked against Google’s help pages on ${CHECKED}`,
  hero: {
    pre: 'Bad review help, UK',
    h1: ['How', 'to', 'remove', 'a', 'Google', 'review', 'from', 'your', 'business'],
    mark: 2,
    answer: 'You can’t delete a review left on your Google Business Profile, and neither can anyone you pay. Only the person who wrote it can, or Google, and Google removes a review only when it breaks one of its rules: fake, off-topic, a conflict of interest, abuse or personal details. Report it in Google’s Reviews Management Tool, wait for the decision (Google says several days), and if it stays, appeal once. If it’s a real customer who is just unhappy, it won’t come down: reply calmly and get more genuine reviews instead.',
    cta1: 'Check your review',
    cta2: 'Ask me to check it, free',
  },
  facts: [
    { n: '0', k: 'reviews you can delete on your own profile' },
    { n: '1', k: 'appeal per review, says Google' },
    { n: '10', k: 'reviews at most in one appeal' },
  ],
  // Hero card: an example review going through the report, labelled as an example.
  card: {
    label: 'Example · a plumber in Poole',
    who: 'J. M.',
    when: '2 days ago',
    text: 'Never turned up, total cowboys. Avoid!!',
    status: [
      { k: 'Reported', d: 'Not a real customer: no quote, job or message' },
      { k: 'Decision pending', d: 'Google says it typically takes several days' },
      { k: 'Removed', d: 'Gone from Maps and Search' },
    ],
    note: 'An example to show the steps, not a real review or client.',
  },
  strip: ['Fake reviews', 'Off-topic', 'Conflict of interest', 'Harassment', 'Personal information', 'Reviews Management Tool', 'One appeal', 'Reply', 'New reviews'],
  checker: {
    eyebrow: 'Check your review',
    h2: 'Will Google remove this review?',
    lead: 'Pick the one that fits best. You get Google’s own rule, your odds, what to do and a reply you can copy. Nothing leaves this page.',
    h3: 'The review is from…',
    signLabel: 'Sign replies as (optional)',
    signPh: 'e.g. Dave, Smith Plumbing',
    odds: { good: 'Good chance it comes down', maybe: 'Possible, if you can show it', low: 'Google will leave it up' },
    out: {
      pick: 'Pick a kind of review on the left.',
      polH: 'Google’s rule', todoH: 'What to do', keepH: 'Keep', replyH: 'A reply you can post',
      copy: 'Copy reply', copied: 'Copied',
      send: 'Send me this, I’ll check it free',
    },
  },
  own: {
    eyebrow: 'Did you write it?',
    h2: 'Deleting a review you wrote yourself takes a minute',
    lead: 'If the review is yours, you can delete or edit it any time. Google says a deleted review can’t be recovered.',
    items: [
      { h: 'On a computer', p: 'Open Google Maps signed in to the account you reviewed with. Menu, then Your contributions, then Reviews. Next to the review, click More, then Delete review.' },
      { h: 'On a phone', p: 'In the Google Maps app, tap your profile picture, then Your contributions, then Reviews. Tap More next to the review, then Delete review.' },
      { h: 'Just want to change it?', p: 'Pick Edit review instead and change the stars or the words. Nothing else to do.' },
    ],
    src: 'own' as SrcId,
  },
  rules: {
    eyebrow: 'What comes down',
    h2: 'Which reviews Google removes, and which it leaves up',
    lead: 'Google removes reviews that break its policy for Maps content, not reviews that are unfair. Here is the policy in a tradesman’s terms.',
    cols: ['Google’s policy', 'What it looks like for a trade', 'Removed?'],
    rows: [
      { k: 'Fake engagement', v: 'Someone who never hired you; a burst of one-star ratings', r: 'Yes, if you can show it', y: true },
      { k: 'Conflict of interest', v: 'A rival firm, an ex-employee, the review of a family feud', r: 'Yes, if you can show it', y: true },
      { k: 'Off-topic', v: 'A review meant for another business, or about politics or the news', r: 'Yes', y: true },
      { k: 'Harassment, hate speech, profanity', v: 'Insults, swearing, threats aimed at you or your staff', r: 'Yes', y: true },
      { k: 'Personal information', v: 'Your home address, phone number or a worker’s full details', r: 'Yes', y: true },
      { k: 'Advertising and solicitation', v: 'A review that’s really an advert or a link to another firm', r: 'Yes', y: true },
      { k: 'A real but bad experience', v: 'Late, messy, too expensive, rude, in the customer’s view', r: 'No', y: false },
      { k: 'A real but unfair experience', v: 'They exaggerate, or leave out that they didn’t pay', r: 'No: reply instead', y: false },
    ],
  },
  steps: {
    eyebrow: 'Report and appeal',
    h2: 'How to report a Google review and appeal the decision',
    items: [
      { h: 'Open the Reviews Management Tool', p: 'Confirm the email linked to your Business Profile (or switch account), then select your business.', s: 'report' as SrcId, link: { t: 'Open the tool', href: TOOL } },
      { h: 'Report the review', p: 'Continue, then Report a new review for removal. Next to the review, select Report and pick the reason that fits the rule it breaks.', s: 'report' as SrcId },
      { h: 'Wait for the decision', p: 'The review shows “Decision pending”. Google says this typically takes several days. If it breaks the policy, it’s removed from Maps and Search.', s: 'report' as SrcId },
      { h: 'If it stays, appeal once', p: 'In the same tool, check the status of the report, then Appeal eligible reviews. You can pick up to 10 reviews. Explain why, with facts.', s: 'report' as SrcId },
      { h: 'Read the email', p: 'Google emails the result. If the review stays live, its status becomes “Escalated – check your email for updates”.', s: 'report' as SrcId },
      { h: 'Reply in public', p: 'Whatever happens, one calm reply shows future customers how you deal with problems. Keep it short and never personal.', s: null },
    ],
  },
  once: {
    eyebrow: 'The one rule',
    before: 'Google removes reviews that',
    strong: 'break a rule,',
    after: 'not reviews that are unfair.',
    quote: 'Google doesn’t get involved in conflict between businesses and customers.',
    dont: [
      { h: 'Don’t pay a “removal service”', p: 'Nobody can delete a review for you. They can only report it, which you can do for free, and a guarantee is a warning sign.' },
      { h: 'Don’t bury it with fake praise', p: 'Fake reviews have been banned under UK consumer law since 6 April 2025, and Google can put a warning on your profile.' },
      { h: 'Don’t pay them to take it down', p: 'Refund if the job deserves it, not on condition the review goes. It can look like you’re buying your rating.' },
      { h: 'Don’t report every bad review', p: 'Report the ones that break a rule. You get one appeal per review, so save it for a strong case.' },
    ],
  },
  law: {
    eyebrow: 'UK law',
    h2: 'What UK law says about fake Google reviews',
    lead: 'Two changes in 2025 matter to every UK business on Google. Neither lets you delete a review, but both work against fake ones.',
    items: [
      { h: 'Fake reviews are banned', p: 'Since April 2025 UK consumer law bans fake reviews and reviews that hide they were paid for or rewarded. That covers reviews you buy for yourself and ones bought against you.', s: 'law' as SrcId },
      { h: 'Google agreed to act in the UK', p: 'After a CMA investigation, Google committed to delete fake reviews, ban people who keep posting them, and add warning alerts to profiles of firms that boost their rating with fake reviews.', s: 'cma' as SrcId },
      { h: 'Defamation is the last resort', p: 'In England and Wales a statement is only defamatory if it causes or is likely to cause serious harm to reputation. It’s slow and expensive: speak to a solicitor before you threaten anyone.', s: 'defamation' as SrcId },
    ],
    quote: 'Businesses will also have their review function deactivated, meaning they cannot receive any new reviews.',
    note: 'This is a plain summary, not legal advice.',
  },
  sink: {
    eyebrow: 'Make it matter less',
    h2: 'One bad review sinks under ten good ones',
    lead: 'Most bad reviews can’t be removed. What you can change is how many good ones sit on top of it, and how your reply reads.',
    items: [
      { ic: 'chat', h: 'Reply once, calmly', p: 'Thank them, give the facts in one line, offer to sort it privately. Future customers read the reply more than the review.' },
      { ic: 'star', h: 'Ask every customer', p: 'Send your review link after every job. No rewards and no picking only the happy ones: both break Google’s rules.', link: 'reviewLink' },
      { ic: 'mail', h: 'Make asking easy', p: `A QR code on the van, a card left after the job. I design review cards for ${P.cards}; you pay the printer.` },
      { ic: 'bell', h: 'Or let me do it', p: `On my local SEO plans review requests go out after each job and I draft replies for you to approve. From ${P.start} a month.`, link: 'localSeo' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Google review questions',
    lead: 'Anything else, ask in the form below. I reply within 24 hours.',
    items: [
      { q: 'Can I delete a Google review on my business?', a: 'No. A business owner can’t delete a review on their own profile. You can report it to Google, and Google removes it only if it breaks one of its rules. Only the person who wrote it can delete it themselves.' },
      { q: 'How do I get a fake Google review removed?', a: 'Report it in Google’s Reviews Management Tool as not based on a real experience. If Google keeps it, appeal once and explain what you checked: no quote, job, invoice or message under that name. Keep screenshots.' },
      { q: 'How long does Google take to remove a reported review?', a: 'Google says a report typically takes several days to evaluate. While it’s checked, the review shows “Decision pending”. An appeal result comes by email.' },
      { q: 'What if Google refuses to remove the review?', a: 'You can send a one-time appeal through the same tool, for up to 10 reviews at once. If it still stays, reply calmly in public and focus on getting more genuine reviews.' },
      { q: 'Will Google remove a negative review that is unfair?', a: 'Not because it’s unfair. Google says not to report a review just because you disagree with it, and it doesn’t get involved in disputes between businesses and customers. Unfair but genuine reviews stay.' },
      { q: 'Do review removal services work?', a: 'They can only report reviews through the same tools you have. Nobody can delete a review for you, so be wary of anyone who guarantees removal or wants paying upfront per review.' },
      { q: 'Can I ask a customer to remove their review?', a: 'You can ask them to look again once you’ve put things right, and they can edit or delete it themselves. Don’t make a refund or discount depend on it.' },
      { q: 'Are fake reviews illegal in the UK?', a: 'Yes. Since April 2025 UK consumer law bans fake reviews and reviews that hide they were rewarded, and the CMA can act against businesses that use them. Google also agreed with the CMA to remove fake reviews and warn customers about profiles that use them.' },
      { q: 'Can I sue someone for a fake Google review?', a: 'Sometimes, for defamation, but only if it causes serious harm, and it’s slow and costly. Report it to Google first and speak to a solicitor before any legal step. If someone threatens a bad review to get money, report it to the police.' },
    ],
  },
  contact: {
    ...TM.contact,
    eyebrow: 'Free check',
    h2: 'Send me the review. I’ll tell you if it can come down.',
    lead: `Paste the review and a link to your profile. Within 24 hours I tell you honestly whether it breaks one of Google’s rules, which one, and send you the wording for the report and the reply. Free, no obligation.`,
    ticks: ['A reply within 24 hours', 'Free and honest', 'In English or Polish'],
    title: 'Your review',
    legend: 'What kind of review?',
    needs: [
      { v: 'gbp', t: 'Fake or not a customer' },
      { v: 'gbp', t: 'Abusive or off-topic' },
      { v: 'gbp', t: 'Real but unfair' },
      { v: 'other', t: 'A question' },
    ],
    trade: 'Your business name and town',
    tradePh: 'e.g. Smith Plumbing, Poole',
    msg: 'The review',
    msgPh: 'Paste the review text and the reviewer’s name',
    send: 'Send for a free check',
  },
  cta: 'Free check',
  links: {
    reviewLink: 'Free review link and QR code', gbp: 'Google Business Profile setup', gbpSuspended: 'Suspended Google profile', localSeo: 'Local SEO services',
    tradesmen: 'Web design for tradesmen', pricing: 'Pricing', about: 'About me', contact: 'Contact', terms: 'Terms of business',
  },
  footerDesc: TM.footerDesc,
};

const UI = {
  source: 'Source', cmaWords: 'The CMA’s words', dateLocale: 'en-GB',
  ck: { head: 'Checker', kind: 'Review from' },
  trading: (name: string, full: string) => `${name} is a trading name of ${full}.`,
};

export const EN = { ...RR, src: SRC, list: KINDS, ui: UI, owner: BUSINESS.firstNameEn };
