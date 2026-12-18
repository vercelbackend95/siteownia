// One source of truth for every price: the page (PL and EN), the JSON-LD Offer, llms.txt and the <title>.
// Never type a price into copy: read it from here.

// Price stage: 'intro' now. 'regular' when Bartek decides (plan: after 5 clients on a plan and 5 Google reviews).
export const PRICE_STAGE: 'intro' | 'regular' = 'intro';

const STAGES = {
  intro: {
    website: 395,        // website, one-off (10.12: was 495)
    googleListing: 99,   // Google Business Profile only, no website (every website includes it)
    setup: 0,            // setup fee on plans with a website (10.12: was 49; the 6-month minimum covers the build)
    plans: { start: 19, growth: 49, pro: 109 }, // monthly WITHOUT a website (10.12: was 29 / 69 / 129)
  },
  regular: {
    website: 695, googleListing: 99, setup: 99,
    plans: { start: 39, growth: 99, pro: 159 },
  },
} as const;

export const PRICES = {
  ...STAGES[PRICE_STAGE],
  withWebsiteExtra: 20,       // plan with a website = plan without a website + 20 (intro: £39 / £69 / £129)
  proAiMinutes: 100,          // AI assistant minutes a month on Pro
  minMonthsWithWebsite: 6,
  noticeDaysWithoutWebsite: 30,
  codeAfterPayments: 12,      // after 12 payments the site belongs to the client and the plan drops by withWebsiteExtra
  addons: {
    extraPage: 75, businessEmail: 79, gbpRecovery: 149, citations: 99,
    reviewCards: 49, quoteForm: 149, payments: 49, booking: 99, softwareLink: 149,
  },
  // Wish List (/bespoke-software-development/, 18.12.2026): one bespoke feature at a fixed price, by size.
  // Proposed by Claude 18.12 from the market (ChatGPT cites £395–£499 starts); Bartek to confirm. large is a "from" price.
  wishes: { small: 295, medium: 695, large: 1495 },
  wishHosting: 9,             // a month, for a wish that keeps data (database, scheduled emails) without a Growth/Pro plan
} as const;

export type PlanId = keyof typeof PRICES.plans;
export type AddonId = keyof typeof PRICES.addons;

export const PLAN_IDS: PlanId[] = ['start', 'growth', 'pro'];
export const ADDON_IDS: AddonId[] = ['extraPage', 'businessEmail', 'gbpRecovery', 'citations', 'reviewCards', 'quoteForm', 'payments', 'booking', 'softwareLink'];

/** Monthly price of a plan, with or without a website. */
export const planPrice = (id: PlanId, withWebsite: boolean) =>
  PRICES.plans[id] + (withWebsite ? PRICES.withWebsiteExtra : 0);

/** The lowest monthly price with a website ("from £39/month" at intro prices). */
export const fromMonthly = planPrice('start', true);

export const isIntro = (PRICE_STAGE as string) === 'intro';

export const gbp = (n: number) => `£${n.toLocaleString('en-GB')}`;

/** True when plans with a website carry a setup fee (regular stage). Intro stage: £0 to start. */
export const hasSetup = PRICES.setup > 0;

/** Ready phrases about the start fee, so copy reads right at £0 and at £99. */
export const START = {
  en: {
    plus: hasSetup ? `plus ${gbp(PRICES.setup)} to start` : 'with £0 to start',
    tag: hasSetup ? `+ ${gbp(PRICES.setup)} to start` : '£0 to start',
    short: `${gbp(PRICES.setup)} to start`,
  },
  pl: {
    plus: hasSetup ? `plus ${gbp(PRICES.setup)} na start` : 'bez opłaty na start',
    tag: hasSetup ? `+ ${gbp(PRICES.setup)} na start` : '£0 na start',
    short: `${gbp(PRICES.setup)} na start`,
  },
} as const;
