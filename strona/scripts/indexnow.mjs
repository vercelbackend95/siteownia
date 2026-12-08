// IndexNow: tells Bing (and Yandex, Seznam, Naver; they share submissions) which pages changed, so they recrawl
// within hours instead of days. Google does not use IndexNow: for Google, the sitemap and Search Console are enough.
//
// Usage (Node 18+):  node strona/scripts/indexnow.mjs                 every page in the live sitemap
//                    node strona/scripts/indexnow.mjs /pricing/ /pl/  only these paths
// Runs by itself after each production deploy (.github/workflows/indexnow.yml). The key file lives in
// strona/public/<key>.txt; to change the key, rename that file and change KEY here.
const SITE = 'https://tradesbury.co.uk';
const KEY = '2585ca2ab0c8f1930f3038facabb619f';

async function sitemapUrls() {
  const index = await (await fetch(`${SITE}/sitemap-index.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const map of maps) {
    const xml = await (await fetch(map)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  return urls;
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => new URL(p, SITE).href) : await sitemapUrls();
if (!urlList.length) { console.error('[indexnow] no URLs to send'); process.exit(1); }

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`[indexnow] ${SITE}/${KEY}.txt is not live yet (HTTP ${keyCheck.status}); nothing sent`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
// 200 = accepted, 202 = accepted, key still being checked. 422/403 = key or URL problem.
console.log(`[indexnow] sent ${urlList.length} URLs, HTTP ${res.status}`);
if (res.status >= 300) { console.error(await res.text()); process.exit(1); }
