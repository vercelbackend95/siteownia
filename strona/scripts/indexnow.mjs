// IndexNow: tells Bing (and Yandex, Seznam, Naver; they share submissions) which pages changed, so they recrawl
// within hours instead of days. Google does not use IndexNow: for Google, the sitemap and Search Console are enough.
//
// Usage (Node 18+):  node strona/scripts/indexnow.mjs                 every page in the live sitemap
//                    node strona/scripts/indexnow.mjs /pricing/ /pl/  only these paths
//                    INDEXNOW_DRY_RUN=1 node strona/scripts/indexnow.mjs   show what would be sent, send nothing
// Runs by itself after each production deploy (.github/workflows/indexnow.yml).
//
// The key: Bing Webmaster Tools → IndexNow. It is public by design (search engines read it from the site), so it lives
// in strona/public/<key>.txt, whose content is the key itself. This script finds that file on its own; to change the key,
// replace the file. INDEXNOW_KEY overrides it (only needed if the file ever moves). INDEXNOW_SITE overrides the domain.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = (process.env.INDEXNOW_SITE || 'https://tradesbury.co.uk').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const DRY_RUN = !!process.env.INDEXNOW_DRY_RUN;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH = 10000; // protocol limit per request

const log = (msg) => console.log(`[indexnow] ${msg}`);
const fail = (msg) => { console.error(`[indexnow] ${msg}`); process.exit(1); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const keys = readdirSync(pub)
    .map((f) => /^([a-zA-Z0-9-]{8,128})\.txt$/.exec(f)?.[1])
    .filter((k) => k && readFileSync(join(pub, `${k}.txt`), 'utf8').trim() === k);
  if (keys.length !== 1) fail(`expected exactly one key file in strona/public, found ${keys.length}`);
  return keys[0];
}

// Fetch with a few retries: right after a deploy the domain can still be switching over to the new build.
async function get(url, tries = 6) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
      if (res.ok || i >= tries) return res;
    } catch (err) {
      if (i >= tries) throw err;
    }
    await sleep(10000);
  }
}

async function keyIsLive(key) {
  const url = `${SITE}/${key}.txt`;
  for (let i = 1; i <= 6; i++) {
    const res = await get(url, 1).catch(() => null);
    if (res?.ok && (await res.text()).trim() === key) return true;
    if (i < 6) await sleep(15000);
  }
  return false;
}

async function sitemapUrls() {
  const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  const indexRes = await get(`${SITE}/sitemap-index.xml`);
  if (!indexRes.ok) fail(`sitemap-index.xml: HTTP ${indexRes.status}`);
  const urls = [];
  for (const map of locs(await indexRes.text())) {
    const res = await get(map);
    if (!res.ok) fail(`${map}: HTTP ${res.status}`);
    urls.push(...locs(await res.text()));
  }
  return urls;
}

const key = findKey();
const args = process.argv.slice(2).filter(Boolean);
const all = args.length ? args.map((p) => new URL(p, SITE).href) : await sitemapUrls();
// IndexNow rejects the whole request if one URL is on another host.
const urlList = [...new Set(all)].filter((u) => new URL(u).host === HOST);
if (urlList.length < all.length) log(`skipped ${all.length - urlList.length} URLs not on ${HOST}`);
if (!urlList.length) fail('no URLs to send');

if (DRY_RUN) {
  log(`dry run: would send ${urlList.length} URLs with key file ${SITE}/${key.slice(0, 4)}….txt`);
  urlList.forEach((u) => log(`  ${u}`));
  process.exit(0);
}

if (!(await keyIsLive(key))) fail(`${SITE}/${key.slice(0, 4)}….txt is not live (or its content does not match); nothing sent`);

for (let i = 0; i < urlList.length; i += BATCH) {
  const batch = urlList.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: batch }),
  });
  // 200 = accepted, 202 = accepted while the key is being verified (normal for a new key).
  // 400 bad request, 403 key not valid, 422 URL not on this host or key mismatch, 429 too many requests.
  log(`sent ${batch.length} URLs, HTTP ${res.status}`);
  if (res.status >= 300) fail(await res.text());
}
