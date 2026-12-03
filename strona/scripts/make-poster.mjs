// Renders the hero object's rest pose to the posters the page shows first (and keeps on phones and under
// reduced motion): hero-still-wide-<locale>.webp and hero-still-tall-<locale>.webp in public/assets/img.
// Run after a build (it serves dist/), then build again:  npm run build && npm run poster && npm run build
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer from 'puppeteer-core';

const root = resolve('dist');
const out = resolve('public/assets/img');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = join(root, p);
    if (!file.startsWith(root)) throw new Error('outside');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome']
  .find((p) => existsSync(p));
const profile = await mkdtemp(join(tmpdir(), 'siteownia-poster-'));
const browser = await puppeteer.launch({
  executablePath: chrome, headless: true, userDataDir: profile,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-first-run'],
});
try {
  await mkdir(out, { recursive: true });
  for (const locale of ['en', 'pl']) {
    for (const mode of ['wide', 'tall']) {
      const page = await browser.newPage();
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warn') console.log(`  [${locale}/${mode}]`, m.text()); });
      await page.setViewport({ width: 1440, height: 900 });
      await page.goto(`http://127.0.0.1:${port}${locale === 'en' ? '/en/' : '/'}?poster=${mode}`, { waitUntil: 'networkidle0', timeout: 120000 });
      await page.waitForFunction(() => document.documentElement.dataset.poster === 'done', { timeout: 120000 });
      const data = await page.evaluate(() => window.__poster);
      const buf = Buffer.from(data.split(',')[1], 'base64');
      const file = join(out, `hero-still-${mode}-${locale}.webp`);
      await writeFile(file, buf);
      console.log('wrote', file, Math.round(buf.length / 1024) + ' KB');
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
