// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Static pages (PL at /, EN at /en/), on-demand routes only under /api/ (lead, missed-call, review) and /panel/ (the owner's panel). No automatic redirects between languages.
export default defineConfig({
  site: 'https://tradesbury.co.uk',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: false } }),
  trailingSlash: 'ignore',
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
      LEAD_NOTIFY_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      // SMS sender: the registered sender ID (e.g. Tradesbury) or an AWS phone number in E.164.
      LEAD_SMS_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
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
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-GB', en: 'en-GB' } },
    }),
  ],
});
