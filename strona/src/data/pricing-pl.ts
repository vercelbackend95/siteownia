// Cennik dla firm w Polsce (tradesbury.pl). Decyzja Bartka 10.12.2026 (wariant A, strategia/14-propozycja-cen-start.md).
// Ceny w PLN, faktura z UK bez VAT (import usług po stronie klienta, art. 28b). Jedno źródło cen dla przyszłych stron pl-PL.

export const PLN_PLAN_IDS = ['start', 'growth', 'pro'] as const;
export type PlnPlanId = (typeof PLN_PLAN_IDS)[number];

export const PRICES_PL = {
  currency: 'PLN',
  plans: {
    start: { withWebsite: 129, withoutWebsite: 79 },
    growth: { withWebsite: 229, withoutWebsite: 179 },
    pro: { withWebsite: 399, withoutWebsite: 349 },
  },
  setup: 0,                    // 0 zł na start
  annualMonths: 10,            // płatność roczna = 10 rat
  website: 1790,               // strona jednorazowo
  googleListing: 290,          // wizytówka Google jednorazowo
  extraPage: 250,              // dodatkowa podstrona
  gbpRecovery: 590,            // odzyskanie zawieszonej wizytówki
  minMonthsWithWebsite: 6,
  withWebsiteExtra: 50,        // różnica „ze stroną” vs „bez strony”
  codeAfterPayments: 12,       // kod strony klienta po 12 ratach
} as const;

export const zl = (n: number) => `${n.toLocaleString('pl-PL').replace(/ /g, ' ')} zł`;
export const planPricePl = (id: PlnPlanId, withWebsite: boolean) =>
  withWebsite ? PRICES_PL.plans[id].withWebsite : PRICES_PL.plans[id].withoutWebsite;
export const annualPricePl = (id: PlnPlanId, withWebsite: boolean) => planPricePl(id, withWebsite) * PRICES_PL.annualMonths;
export const fromMonthlyPl = Math.min(...PLN_PLAN_IDS.map((id) => planPricePl(id, false)));
