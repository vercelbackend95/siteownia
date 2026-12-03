// prints pixel colours of a screenshot at the given points: node scripts/px.mjs file.png x,y x,y ...
import { readFile, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer from 'puppeteer-core';
const [file, ...pts] = process.argv.slice(2);
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const b = await puppeteer.launch({ executablePath: chrome, headless: true, userDataDir: await mkdtemp(join(tmpdir(), 'siteownia-px-')) });
const p = await b.newPage();
const url = 'data:image/png;base64,' + (await readFile(file)).toString('base64');
const out = await p.evaluate(async (url, pts) => {
  const i = new Image(); i.src = url; await i.decode();
  const c = new OffscreenCanvas(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  return pts.map((s) => { const [a, b] = s.split(',').map(Number); return s + ' ' + [...x.getImageData(a, b, 1, 1).data].join(','); });
}, url, pts);
console.log(out.join('\n'));
await b.close(); process.exit(0);
