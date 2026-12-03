// One source of truth for every price on the site (strategia/05-strona-studia-wymagania.md):
// the EN page, the PL page, the pricing cards, the FAQ and the JSON-LD Offer all read from here.
// Proposed launch prices from strategia/01-model-biznesu.md, not yet signed off (decision 5).
export const PRICES = {
  website: 695,          // Strona Start, one-off
  payMonthlyStart: 99,   // pay monthly, setup
  payMonthly: 59,        // pay monthly, per month
  payMonthlyMin: 6,      // months
  googleListing: 129,    // Wizytówka Google UK, one-off
  care: 39,              // Opieka, per month
  bilingual: 195,        // PL/EN version add-on
  codeAfterPayments: 12, // pay monthly: code transfers after this many payments
} as const;

export const firstSixMonths = PRICES.payMonthlyStart + PRICES.payMonthlyMin * PRICES.payMonthly; // £453

export const gbp = (n: number) => `£${n.toLocaleString('en-GB')}`;
