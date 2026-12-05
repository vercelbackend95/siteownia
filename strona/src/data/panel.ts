// The owner's panel (/panel/): one screen for the whole business. Labels, the goal and what the panel checks.
// Data lives in the lead sheet (system-zapytan/apps-script/Code.gs: tabs "Zapytania" and "Klienci"), read and
// written through src/lib/panel-store.ts, so swapping the sheet for a database later changes one file.
import { BUSINESS } from './business';

/** Monthly revenue goal in GBP (strategia/STRATEGIA.md). */
export const GOAL_MONTHLY = 3000;

/** Enquiry statuses, in the order of the pipeline. The same list as STATUSY in Code.gs. */
export const STATUSES = ['Nowe', 'Oddzwonić', 'Oferta wysłana', 'Wygrane', 'W realizacji', 'Zakończone', 'Przegrane', 'Spam'] as const;
/** Statuses that still need the owner to act: these show under "Dziś". */
export const ACTIVE = ['Nowe', 'Oddzwonić', 'Oferta wysłana'] as const;
/** Statuses the panel hides from the main list (still in the sheet). */
export const HIDDEN = ['Spam', 'Test'] as const;

export const CLIENT_PLANS = ['Start', 'Wzrost', 'Pro', 'Strona jednorazowo', 'Wizytówka', 'Inne'] as const;
export const CLIENT_STATUSES = ['Aktywny', 'Wdrożenie', 'Wstrzymany', 'Odszedł'] as const;

/** Payment status of a client, as /api/stripe/webhook writes it ("Płatność" in the sheet). Empty = payments not set up. */
export const BILLING = {
  mandate: 'Polecenie zapłaty', // mandate saved, no payment yet: the plan starts on publication ("Uruchom abonament")
  pending: 'Mandat w toku',  // Checkout done, the Direct Debit mandate and first payment are on their way (~3 working days)
  paid: 'Opłacone',          // the last payment went through
  half: 'Połowa opłacona',   // one-off website: the first (non-refundable) half is paid, the second is due before publication
  failed: 'Zaległa',         // a payment failed: Stripe retries, I get an email
  ending: 'Kończy się',      // cancelled at the end of the paid period
  cancelled: 'Anulowane',
} as const;

/** The client id of Tradesbury's own enquiries. Every record carries a client id, so one store serves every client. */
export const OWN_CLIENT = 'siteownia';

/** Vercel project the panel reads deployments from (PANEL_VERCEL_TOKEN must be able to read it). */
export const VERCEL = { project: 'siteownia', team: 'team_GdO6pCXk8YyVs4tlwuRltvbJ' } as const;

/** Names of the pages in the panel (keys of BUSINESS.pages). A new page without a name here shows its key. */
const PAGE_NAMES: Record<string, string> = {
  home: 'Strona główna', pricing: 'Cennik', privacy: 'Prywatność', payMonthly: 'Strona w abonamencie',
  webDesignBournemouth: 'Web design Bournemouth', gbp: 'Wizytówka Google', webDesign: 'Tworzenie stron',
  about: 'O mnie', contact: 'Kontakt', terms: 'Warunki',
};

/** Every page of the site the panel opens on each check, plus the machine files and the form's endpoint. */
export function pagesToCheck(): { path: string; label: string; expect: number }[] {
  const out: { path: string; label: string; expect: number }[] = [];
  for (const [key, pair] of Object.entries(BUSINESS.pages)) {
    for (const [lang, path] of Object.entries(pair as Record<string, string>)) out.push({ path, label: `${PAGE_NAMES[key] || key} · ${lang.toUpperCase()}`, expect: 200 });
  }
  out.push(
    { path: '/robots.txt', label: 'robots.txt', expect: 200 },
    { path: '/sitemap-index.xml', label: 'mapa strony', expect: 200 },
    { path: '/llms.txt', label: 'llms.txt', expect: 200 },
    // GET on the form endpoint answers 405: proof that the server function is up without sending a lead.
    { path: '/api/lead', label: 'formularz (API)', expect: 405 },
  );
  return out;
}
