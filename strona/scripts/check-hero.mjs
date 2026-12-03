// Dev check for the hero object: serves dist/, moves a mouse over the stage and saves three shots
// (rest, opened, a slab lifted) to shots/hero-*.png, plus the console's warnings.
import { createServer } from 'node:http';
import { readFile, mkdir, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer from 'puppeteer-core';

const root = resolve('dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = join(root, p);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, userDataDir: await mkdtemp(join(tmpdir(), 'siteownia-hero-')),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  await mkdir('shots', { recursive: true });
  const page = await browser.newPage();
  page.on('console', (m) => { if (['error', 'warn'].includes(m.type())) console.log('console:', m.text()); });
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`http://127.0.0.1:${server.address().port}/${process.argv[2] === 'pl' ? '' : 'en/'}`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.hero__stage.is-3d', { timeout: 30000 });
  await new Promise((r) => setTimeout(r, 2600));
  await page.screenshot({ path: 'shots/hero-rest.png' });
  const b = await page.$eval('.hero__stage', (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  await page.mouse.move(b.x + b.w * 0.05, b.y + b.h * 0.95);
  for (let i = 1; i <= 12; i++) { await page.mouse.move(b.x + b.w * (0.05 + i * 0.03), b.y + b.h * (0.95 - i * 0.04)); await new Promise((r) => setTimeout(r, 40)); }
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: 'shots/hero-open.png' });
  await page.mouse.move(b.x + b.w * 0.86, b.y + b.h * 0.6, { steps: 8 });
  await new Promise((r) => setTimeout(r, 1300));
  await page.screenshot({ path: 'shots/hero-lift.png' });
  console.log('gl contexts held:', await page.evaluate(() => window.__tpGl));
} finally { await browser.close(); server.closeAllConnections?.(); server.close(); process.exit(0); }
