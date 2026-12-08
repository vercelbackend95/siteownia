// Renders the share images (1200x630) public/og-en.jpg and public/og-pl.jpg from the built pages, so the headline
// and price always match the site. Run after a build, then build again:  npm run build && npm run og && npm run build
// Needs Chrome, Edge or Chromium installed (CHROME_PATH overrides the default locations; in the cloud it finds
// the preinstalled Playwright Chromium in /opt/pw-browsers).
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = resolve('.');
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/opt/pw-browsers/chromium',
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error('No Chrome or Edge found: set CHROME_PATH');

const text = (html, re) => (html.match(re)?.[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// Inlined as data URLs: a page set with setContent has no file origin, so file:// fonts and images would not load.
const dataUrl = async (file, type) => `data:${type};base64,${(await readFile(file)).toString('base64')}`;
const font = (p) => dataUrl(join(root, 'node_modules', p), 'font/woff2');
const fonts = {
  a: await font('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2'),
  aExt: await font('@fontsource-variable/archivo/files/archivo-latin-ext-wght-normal.woff2'),
  m: await font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2'),
  mExt: await font('@fontsource-variable/geist-mono/files/geist-mono-latin-ext-wght-normal.woff2'),
};
const photo = await dataUrl(join(root, 'public/img/electrician-980.webp'), 'image/webp');

const pages = [
  { lang: 'en', file: 'dist/client/index.html', out: 'public/og-en.jpg' },
  { lang: 'pl', file: 'dist/client/pl/index.html', out: 'public/og-pl.jpg' },
];

const profile = await mkdtemp(join(tmpdir(), 'siteownia-og-'));
const browser = await puppeteer.launch({ executablePath, headless: true, userDataDir: profile, args: ['--allow-file-access-from-files', '--no-sandbox'] });
try {
  for (const p of pages) {
    const html = await readFile(p.file, 'utf8');
    const h1 = text(html, /<h1[^>]*>([\s\S]*?)<\/h1>/);
    const price = text(html, /<p class="price-big"[^>]*>([\s\S]*?)<\/p>/);
    const pre = text(html, /<p class="pre"[^>]*>([\s\S]*?)<\/p>/);
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
      @font-face{font-family:A;src:url(${fonts.a}) format('woff2');font-weight:100 900}
      @font-face{font-family:A;src:url(${fonts.aExt}) format('woff2');font-weight:100 900;unicode-range:U+0100-02BA}
      @font-face{font-family:M;src:url(${fonts.m}) format('woff2');font-weight:100 900}
      @font-face{font-family:M;src:url(${fonts.mExt}) format('woff2');font-weight:100 900;unicode-range:U+0100-02BA}
      *{box-sizing:border-box;margin:0}
      body{width:1200px;height:630px;background:#FFFFFF;font-family:A,sans-serif;color:#000000;display:grid;grid-template-columns:1fr 470px;gap:28px;padding:28px}
      .l{display:flex;flex-direction:column;justify-content:space-between;padding:22px 8px 18px 22px}
      .logo{display:flex;align-items:center;gap:12px;font-weight:760;font-size:30px;letter-spacing:-.045em}
      .pre{align-self:flex-start;font-family:M,monospace;font-size:15px;letter-spacing:.07em;text-transform:uppercase;background:#000000;color:#FFFFFF;padding:9px 15px;border-radius:999px;display:flex;gap:10px;align-items:center}
      .pre i{width:9px;height:9px;border-radius:50%;background:#DFFE02}
      h1{font-size:${p.lang === 'pl' ? 52 : 50}px;line-height:1;letter-spacing:-.042em;font-weight:720}
      .price{display:inline-flex;align-items:baseline;gap:8px;font-size:44px;font-weight:720;letter-spacing:-.04em}
      .price small{font-size:18px;font-weight:500;letter-spacing:0;color:#4D4D4D}
      .r{border-radius:28px;overflow:hidden;position:relative;background:#D4D4D4}
      .r img{width:100%;height:100%;object-fit:cover;object-position:58% 28%}
      .tag{position:absolute;left:18px;bottom:18px;right:18px;background:#000000;color:#FFFFFF;border-radius:18px;padding:16px 18px;display:flex;gap:14px;align-items:center}
      .tag b{width:44px;height:44px;border-radius:13px;background:#DFFE02;flex:none}
      .tag p{font-weight:680;font-size:19px;letter-spacing:-.01em}
      .tag span{display:block;font-weight:400;font-size:15px;color:#8C8C8C}
    </style></head><body>
      <div class="l">
        <div class="logo"><svg width="38" height="38" viewBox="0 0 30 30"><rect x="1" y="1" width="28" height="28" rx="8" fill="#000000"/><path d="M1 10h28" stroke="#FFFFFF" stroke-width="2"/><circle cx="20" cy="19.5" r="3.6" fill="#DFFE02"/></svg>Tradesbury</div>
        <p class="pre"><i></i>${pre}</p>
        <h1>${h1}</h1>
        <p class="price">${price.replace(/(\/\S+)$/, '<small>$1</small>')}</p>
      </div>
      <div class="r"><img src="${photo}" alt=""><div class="tag"><b></b><p>${p.lang === 'pl' ? 'Nowe zapytanie od Emmy' : 'New enquiry from Emma'}<span>${p.lang === 'pl' ? 'Wywala bezpieczniki · Poole · 1 zdjęcie' : 'Fuse box keeps tripping · Poole · 1 photo'}</span></p></div></div>
    </body></html>`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.screenshot({ type: 'jpeg', quality: 86 });
    await writeFile(p.out, buf);
    console.log(`${p.out}: ${buf.length} bytes`);
    await page.close();
  }
} finally {
  await browser.close();
  await rm(profile, { recursive: true, force: true });
}
