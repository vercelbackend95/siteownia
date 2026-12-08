// Runs after `astro build` (package.json). The Vercel adapter writes each redirect from astro.config.mjs for one exact
// path, so '/cennik' would move but '/cennik/' (the form every old link and the old sitemap used) would not, and with
// trailingSlash 'ignore' Vercel does not add the slash itself. This adds a slashed twin of every 301 to config.json.
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../.vercel/output/config.json', import.meta.url);
const config = JSON.parse(await readFile(file, 'utf8').catch(() => 'null'));
if (!config?.routes) process.exit(0); // not a Vercel build: nothing to do

const have = new Set(config.routes.map((r) => r.src));
const twins = config.routes
  .filter((r) => r.status === 301 && r.headers?.Location && /^\^\/.+[^/]\$$/.test(r.src || ''))
  .map((r) => ({ ...r, src: r.src.replace(/\$$/, '/$') }))
  .filter((r) => !have.has(r.src));
const at = config.routes.findIndex((r) => r.status === 301);
config.routes.splice(at < 0 ? 0 : at, 0, ...twins);
await writeFile(file, JSON.stringify(config, null, 2));
console.log(`[slashed-redirects] added ${twins.length} redirects with a trailing slash`);
