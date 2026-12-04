// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Static pages (PL at /, EN at /en/), one on-demand route: /api/lead. No automatic redirects between languages.
export default defineConfig({
  site: 'https://siteownia.co.uk',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: false } }),
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  // three.js (the Bournemouth hero map, ~130 KB gzipped) is one lazy chunk loaded after the page paints.
  vite: { build: { chunkSizeWarningLimit: 600 } },
  env: {
    schema: {
      // Where each enquiry is POSTed as JSON (Make, n8n, Zapier or similar). Unset: leads are only logged.
      LEAD_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      // '1' only if that webhook emails the visitor a confirmation; the page then says so.
      LEAD_SENDS_CONFIRMATION: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/') && !page.endsWith('/404/') && !page.endsWith('/system/'),
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-GB', en: 'en-GB' } },
    }),
  ],
});
