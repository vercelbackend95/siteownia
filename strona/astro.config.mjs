// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Old addresses (before 8.12.2026 Polish was at the root and English under /en/): 301 to the new ones, so links and
// indexed pages keep working.
const moved = {
  '/en': '/',
  '/en/about': '/about/',
  '/en/construction-website-design': '/construction-website-design/',
  '/en/contact': '/contact/',
  '/en/free-google-review-link-qr-code': '/free-google-review-link-qr-code/',
  '/en/google-business-profile-setup': '/google-business-profile-setup/',
  '/en/local-seo-services': '/local-seo-services/',
  '/en/pay-monthly-website': '/pay-monthly-website/',
  '/en/pricing': '/pricing/',
  '/en/privacy': '/privacy/',
  '/en/terms': '/terms/',
  '/en/web-design-bournemouth': '/web-design-bournemouth/',
  '/en/web-design-for-tradesmen': '/web-design-for-tradesmen/',
  '/en/website-cost-uk': '/website-cost-uk/',
  '/en/website-for-electricians': '/website-for-electricians/',
  '/en/website-for-plumbers': '/website-for-plumbers/',
  '/cennik': '/pl/cennik/',
  '/kontakt': '/pl/kontakt/',
  '/o-mnie': '/pl/o-mnie/',
  '/polityka-prywatnosci': '/pl/polityka-prywatnosci/',
  '/strona-w-abonamencie': '/pl/strona-w-abonamencie/',
  '/strony-dla-fachowcow': '/pl/strony-dla-fachowcow/',
  '/strony-dla-firm-budowlanych': '/pl/strony-dla-firm-budowlanych/',
  '/strony-dla-hydraulikow': '/pl/strony-dla-hydraulikow/',
  '/tworzenie-stron-internetowych': '/pl/tworzenie-stron-internetowych/',
  '/warunki': '/pl/warunki/',
  '/wizytowka-google': '/pl/wizytowka-google/',
};

// Static pages (EN at /, PL at /pl/), on-demand routes only under /api/ (lead, missed-call, review) and /panel/ (the owner's panel). No automatic redirects between languages.
export default defineConfig({
  site: 'https://tradesbury.co.uk',
  output: 'static',
  // Web Analytics is injected by scripts/analytics.ts (only on public pages), not by the adapter, which would add it to the panel too.
  adapter: vercel({ webAnalytics: { enabled: false }, maxDuration: 300 }),
  trailingSlash: 'ignore',
  redirects: Object.fromEntries(Object.entries(moved).map(([from, to]) => [from, { status: 301, destination: to }])),
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  // Clients' websites post their forms and counters here from other domains (/api/k/*, a plain HTML form
  // works too), which Astro's built-in origin check would refuse. Every route that changes something checks
  // the origin itself instead: /panel/* only from this site, /api/k/* only from the client's own site.
  security: { checkOrigin: false },
  // three.js (the Bournemouth hero map, ~130 KB gzipped) is one lazy chunk loaded after the page paints.
  vite: { build: { chunkSizeWarningLimit: 600 } },
  env: {
    schema: {
      // System zapytań (system-zapytan/README.md). Every one is optional: unset parts simply do nothing.
      // The lead sheet: the Apps Script web app URL each enquiry is POSTed to as JSON.
      LEAD_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      // '0' turns the visitor's confirmation email off; otherwise it goes out whenever SES is set up.
      LEAD_SENDS_CONFIRMATION: envField.string({ context: 'server', access: 'secret', optional: true }),
      // AWS (SES email, End User Messaging SMS). Not AWS_*: Vercel reserves those names.
      LEAD_AWS_REGION: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_AWS_KEY_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_AWS_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Sender of every email (an address on the SES-verified domain) and where Bartek's notifications go.
      LEAD_MAIL_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_NOTIFY_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      // SMS sender: the registered sender ID (e.g. Tradesbury) or an AWS phone number in E.164.
      LEAD_SMS_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Reports: the DynamoDB table with daily counters (lib/metrics-store.ts), in LEAD_AWS_REGION with the same keys.
      // Unset = "tradesbury-metrics".
      LEAD_METRICS_TABLE: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Google (Search Console, later GA4): the service account's JSON key, as downloaded or base64 of it (raporty/README.md).
      GOOGLE_SERVICE_ACCOUNT: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Only for local tests: another host for the Google APIs (and the token endpoint).
      GOOGLE_API_ENDPOINT: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Only for local tests: another DynamoDB endpoint (DynamoDB Local or scripts/dynamo-mock.mjs).
      LEAD_METRICS_ENDPOINT: envField.string({ context: 'server', access: 'secret', optional: true }),
      // The AI analyst (lib/analyst.ts): Claude API key from platform.claude.com. Unset = the panel shows the
      // facts-only note written by code.
      ANTHROPIC_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Shared key for /api/missed-call and /api/review (at least 24 characters).
      LEAD_INTERNAL_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // The owner's panel (/panel/): its password (min. 12 characters; unset = panel locked) and an optional read-only
      // Vercel token for the deployment list.
      PANEL_PASSWORD: envField.string({ context: 'server', access: 'secret', optional: true }),
      PANEL_VERCEL_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Hourly monitoring (vercel.json crons → /api/cron/monitor): Vercel sends it as a Bearer token. Unset = cron refused.
      CRON_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Stripe (klienci/README.md, „Płatności”): the secret API key and the webhook signing secret. Unset = payment
      // links show "not ready yet" and /api/stripe/webhook refuses everything.
      STRIPE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      STRIPE_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/') && !page.endsWith('/404/') && !page.endsWith('/system/') && !page.includes('/panel') && !page.includes('/k/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', pl: 'pl-GB' } },
    }),
  ],
});
