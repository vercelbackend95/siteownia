// One source of truth for every price: the page (PL and EN), the JSON-LD Offer, llms.txt and the <title>.
// Never type a price into copy: read it from here.

// Price stage: 'intro' now. 'regular' when Bartek decides (plan: after 5 clients on a plan and 5 Google reviews).
export const PRICE_STAGE: 'intro' | 'regular' = 'intro';

const STAGES = {
  intro: {
    website: 495,        // website, one-off
    googleListing: 99,   // Google Business Profile only, no website (every website includes it)
    setup: 49,           // setup fee on plans with a website
    plans: { start: 29, growth: 69, pro: 129 }, // monthly WITHOUT a website
  },
  regular: {
    website: 695, googleListing: 99, setup: 99,
    plans: { start: 39, growth: 99, pro: 159 },
  },
} as const;

export const PRICES = {
  ...STAGES[PRICE_STAGE],
  withWebsiteExtra: 20,       // plan with a website = plan without a website + 20 (intro: £49 / £89 / £149)
  proAiMinutes: 100,          // AI assistant minutes a month on Pro
  minMonthsWithWebsite: 6,
  noticeDaysWithoutWebsite: 30,
  codeAfterPayments: 12,      // after 12 payments the site belongs to the client and the plan drops by withWebsiteExtra
  addons: {
    extraPage: 75, businessEmail: 79, gbpRecovery: 149, citations: 99,
    reviewCards: 49, quoteForm: 149, payments: 49, booking: 99, softwareLink: 149,
  },
} as const;

export type PlanId = keyof typeof PRICES.plans;
export type AddonId = keyof typeof PRICES.addons;

export const PLAN_IDS: PlanId[] = ['start', 'growth', 'pro'];
export const ADDON_IDS: AddonId[] = ['extraPage', 'businessEmail', 'gbpRecovery', 'citations', 'reviewCards', 'quoteForm', 'payments', 'booking', 'softwareLink'];

/** Monthly price of a plan, with or without a website. */
export const planPrice = (id: PlanId, withWebsite: boolean) =>
  PRICES.plans[id] + (withWebsite ? PRICES.withWebsiteExtra : 0);

/** The lowest monthly price with a website ("from £49/month"). */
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
