// @ts-check
import { defineConfig } from 'astro/config';

// Static output: PL at /, EN at /en/ (strategia/03-seo.md). No auto-redirects between languages.
export default defineConfig({
  site: 'https://siteownia.co.uk',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
