// The hero object's five faces, painted on 2D canvases: a plumber's site in English and in Polish, its
// Google result, its Google Maps listing on a phone, and the monthly report. Everything here is the
// page's own copy (copy.ts); the numbers are the same sample figures the stat card shows.
import { COPY, TRADES, type Locale } from '../data/copy';

export type PanelId = 'en' | 'pl' | 'search' | 'maps' | 'report';
export const SIZES: Record<PanelId, [number, number]> = {
  en: [960, 640], pl: [960, 640], search: [720, 400], maps: [390, 800], report: [560, 440],
};

const DISPLAY = '"Funnel Display", system-ui, sans-serif';
const TEXT = '"Funnel Sans", system-ui, sans-serif';
const MONO = '"DM Mono", ui-monospace, monospace';
const OX = '#7d0c14';

type Ctx = CanvasRenderingContext2D;

const font = (c: Ctx, w: number, px: number, fam = TEXT) => { c.font = `${w} ${px}px ${fam}`; };
function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number | number[]) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
}
function fillRR(c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], fill: string) {
  rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function strokeRR(c: Ctx, x: number, y: number, w: number, h: number, r: number, stroke: string, lw = 1) {
  rr(c, x + lw / 2, y + lw / 2, w - lw, h - lw, r); c.strokeStyle = stroke; c.lineWidth = lw; c.stroke();
}
function lines(c: Ctx, text: string, maxW: number, max = 9) {
  const out: string[] = []; let line = '';
  for (const w of text.split(' ')) {
    const t = line ? line + ' ' + w : w;
    if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
  }
  if (line) out.push(line);
  if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/\s*\S*$/, '…'); }
  return out;
}
function text(c: Ctx, s: string, x: number, y: number, maxW: number, lh: number, max = 9) {
  const ls = lines(c, s, maxW, max);
  ls.forEach((l, i) => c.fillText(l, x, y + i * lh));
  return y + ls.length * lh;
}
function cover(c: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, px = .5, py = .5) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / s, sh = h / s;
  const sx = (img.naturalWidth - sw) * px, sy = (img.naturalHeight - sh) * py;
  c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}
function ring(c: Ctx, x: number, y: number, r: number, col: string) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.lineWidth = r * .42; c.strokeStyle = col; c.stroke();
}
function phoneIcon(c: Ctx, x: number, y: number, s: number, col: string) {
  c.save(); c.translate(x, y); c.scale(s / 16, s / 16); c.fillStyle = col;
  c.fill(new Path2D('M5.2 2.5 3.4 3.2c-.6.3-.9.9-.8 1.6.6 4.2 3.5 7.1 7.7 7.7.7.1 1.3-.2 1.6-.8l.7-1.8-2.6-1.4-1.2 1.2c-1.5-.6-2.6-1.7-3.2-3.2l1.2-1.2z'));
  c.restore();
}

/* ------------------------------------------------------------------ the site, in either language */
function site(c: Ctx, lang: Locale, photo: HTMLImageElement) {
  const t = TRADES[0]; const w = t[lang];
  const W = 960, H = 640;
  fillRR(c, 0, 0, W, H, 22, '#ffffff');
  // the browser's bar
  c.save(); rr(c, 0, 0, W, H, 22); c.clip();
  c.fillStyle = '#efefee'; c.fillRect(0, 0, W, 48);
  c.fillStyle = '#e2e2e0'; c.fillRect(0, 47, W, 1);
  ['#d6d6d4', '#d6d6d4', '#d6d6d4'].forEach((col, i) => { c.beginPath(); c.arc(28 + i * 20, 24, 6, 0, 7); c.fillStyle = col; c.fill(); });
  fillRR(c, 300, 11, 360, 26, 8, '#ffffff');
  font(c, 400, 14, MONO); c.fillStyle = '#6d6d6b'; c.textBaseline = 'middle'; c.textAlign = 'center';
  c.fillText(`siteownia.co.uk/preview/${t.id}${lang === 'pl' ? '/pl' : ''}`, 480, 25);
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  // the site's own header
  fillRR(c, 40, 74, 24, 24, 7, t.accent);
  font(c, 600, 20, DISPLAY); c.fillStyle = t.ink; c.fillText(t.name, 76, 93);
  font(c, 400, 15); c.fillStyle = '#5b6878';
  let nx = 560; for (const n of w.nav) { c.fillText(n, nx, 92); nx += c.measureText(n).width + 26; }
  font(c, 500, 15); const cw = c.measureText(w.call).width + 32;
  fillRR(c, W - 40 - cw, 70, cw, 34, 8, t.ink); c.fillStyle = '#fff'; c.fillText(w.call, W - 40 - cw + 16, 92);
  c.fillStyle = '#e8ecf0'; c.fillRect(40, 122, W - 80, 1);
  // the hero: words left, photograph right
  font(c, 500, 46, DISPLAY); c.fillStyle = t.ink;
  let y = text(c, w.h, 40, 196, 410, 50, 3);
  font(c, 400, 17); c.fillStyle = '#4d5b6b';
  y = text(c, w.p, 40, y + 14, 400, 26, 3);
  font(c, 500, 16);
  const b1 = c.measureText(w.call).width + 64;
  fillRR(c, 40, y + 18, b1, 46, 10, t.accent); phoneIcon(c, 60, y + 33, 16, '#fff');
  c.fillStyle = '#fff'; c.fillText(w.call, 84, y + 47);
  const b2 = c.measureText('WhatsApp').width + 40;
  strokeRR(c, 52 + b1, y + 18, b2, 46, 10, '#cdd5de', 1.5); c.fillStyle = t.ink; c.fillText('WhatsApp', 72 + b1, y + 47);
  c.save(); rr(c, 490, 148, 430, 300, 16); c.clip();
  const [px, py] = t.pos.split(' ').map((v) => parseFloat(v) / 100);
  cover(c, photo, 490, 148, 430, 300, px, py); c.restore();
  // three services
  const sw = (W - 80 - 32) / 3;
  w.services.forEach((s, i) => {
    const x = 40 + i * (sw + 16);
    fillRR(c, x, 476, sw, 124, 14, '#eef4fb');
    font(c, 400, 13, MONO); c.fillStyle = t.accent; c.fillText(`0${i + 1}`, x + 20, 506);
    font(c, 500, 19); c.fillStyle = t.ink; c.fillText(s, x + 20, 576);
  });
  c.restore();
}

/* ------------------------------------------------------------------ the search result */
function search(c: Ctx, lang: Locale) {
  const t = TRADES[0]; const w = t[lang];
  const W = 720, H = 400;
  fillRR(c, 0, 0, W, H, 20, '#ffffff');
  // the query field
  strokeRR(c, 28, 26, W - 56, 52, 26, '#dfe1e5', 1.5);
  c.beginPath(); c.arc(60, 51, 8, 0, 7); c.lineWidth = 2.4; c.strokeStyle = '#70757a'; c.stroke();
  c.beginPath(); c.moveTo(66, 57); c.lineTo(72, 63); c.stroke();
  font(c, 400, 19); c.fillStyle = '#202124'; c.fillText(lang === 'pl' ? 'hydraulik poole' : 'plumber poole', 88, 58);
  c.fillStyle = '#ececec'; c.fillRect(28, 100, W - 56, 1);
  // the result
  c.beginPath(); c.arc(46, 136, 14, 0, 7); c.fillStyle = '#eef4fb'; c.fill();
  fillRR(c, 39, 129, 14, 14, 4, t.accent);
  font(c, 500, 15); c.fillStyle = '#202124'; c.fillText(t.name, 72, 132);
  font(c, 400, 13); c.fillStyle = '#4d5156'; c.fillText(`siteownia.co.uk › preview › ${t.id}${lang === 'pl' ? ' › pl' : ''}`, 72, 151);
  font(c, 400, 24); c.fillStyle = '#1a0dab';
  let y = text(c, `${w.h} | ${t.name}`, 28, 200, W - 56, 30, 2);
  font(c, 400, 16); c.fillStyle = '#4d5156';
  y = text(c, w.p + (lang === 'pl' ? ' Zadzwoń albo napisz na WhatsApp.' : ' Call now or message on WhatsApp.'), 28, y + 6, W - 56, 24, 2);
  // sitelinks
  font(c, 500, 15);
  let x = 28;
  for (const s of w.services) {
    const sw = c.measureText(s).width + 28;
    strokeRR(c, x, y + 16, sw, 36, 18, '#dadce0', 1.5); c.fillStyle = '#1a0dab'; c.fillText(s, x + 14, y + 39);
    x += sw + 10;
  }
}

/* ------------------------------------------------------------------ the Maps listing, on a phone */
function maps(c: Ctx, lang: Locale) {
  const m = COPY[lang].found.maps; const t = TRADES[0];
  const W = 390, H = 800;
  fillRR(c, 0, 0, W, H, 58, '#1d1d1f');
  c.save(); rr(c, 12, 12, W - 24, H - 24, 47); c.clip();
  // the map
  c.fillStyle = '#eceee8'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#c9dcea';
  c.beginPath(); c.moveTo(0, 300); c.bezierCurveTo(90, 270, 160, 330, 250, 300); c.bezierCurveTo(310, 280, 360, 250, W, 262); c.lineTo(W, 420); c.lineTo(0, 420); c.fill();
  c.strokeStyle = '#ffffff'; c.lineCap = 'round';
  c.lineWidth = 16; c.beginPath(); c.moveTo(-20, 120); c.lineTo(180, 170); c.lineTo(420, 110); c.stroke();
  c.beginPath(); c.moveTo(120, -20); c.lineTo(210, 330); c.stroke();
  c.lineWidth = 7; c.beginPath(); c.moveTo(-10, 220); c.lineTo(420, 236); c.stroke();
  c.beginPath(); c.moveTo(320, -10); c.lineTo(290, 300); c.stroke();
  c.beginPath(); c.moveTo(40, -10); c.lineTo(60, 250); c.stroke();
  c.fillStyle = '#dfe9d6'; fillRR(c, 228, 168, 70, 50, 10, '#d7e6cc');
  // the pin
  c.save(); c.translate(196, 196); c.rotate(-Math.PI / 4);
  fillRR(c, -17, -17, 34, 34, [17, 17, 17, 0], t.accent); c.restore();
  c.beginPath(); c.arc(196, 196, 7, 0, 7); c.fillStyle = '#fff'; c.fill();
  // status bar
  font(c, 600, 15); c.fillStyle = '#1d1d1f'; c.fillText('9:41', 40, 46);
  fillRR(c, 140, 22, 110, 30, 15, '#1d1d1f');
  // the sheet
  c.shadowColor = 'rgba(0,0,0,.14)'; c.shadowBlur = 24; c.shadowOffsetY = -4;
  fillRR(c, 0, 330, W, H - 330, [28, 28, 0, 0], '#ffffff');
  c.shadowColor = 'transparent';
  fillRR(c, W / 2 - 22, 344, 44, 5, 3, '#d9d9d9');
  font(c, 500, 25); c.fillStyle = '#1f1f1f'; c.fillText(m.name, 30, 396);
  font(c, 400, 16); c.fillStyle = '#5f6368'; c.fillText(m.cat, 30, 424);
  font(c, 500, 16); c.fillStyle = '#188038'; c.fillText(m.open, 30, 450);
  const ow = c.measureText(m.open).width;
  font(c, 400, 16); c.fillStyle = '#5f6368'; c.fillText(` · ${m.closes}`, 30 + ow, 450);
  // actions
  let x = 30;
  m.actions.forEach((a, i) => {
    font(c, 500, 15); const aw = c.measureText(a).width + 30;
    if (i === 0) fillRR(c, x, 474, aw, 40, 20, '#0b57d0'); else strokeRR(c, x, 474, aw, 40, 20, '#c4c7c5', 1.5);
    c.fillStyle = i === 0 ? '#fff' : '#0b57d0'; c.fillText(a, x + 15, 500); x += aw + 8;
  });
  // rows
  let y = 540;
  for (const [k, v] of m.rows) {
    c.fillStyle = '#ebebeb'; c.fillRect(30, y, W - 60, 1);
    font(c, 400, 13); c.fillStyle = '#5f6368'; c.fillText(k, 30, y + 28);
    font(c, 400, 15); c.fillStyle = '#1f1f1f'; y = text(c, v, 30, y + 52, W - 70, 21, 2) + 8;
  }
  c.restore();
}

/* ------------------------------------------------------------------ the monthly report */
const REPORT = {
  en: { title: 'Monthly report', month: 'November 2026', calls: 'calls from Google Maps', vs: '+9 on October', found: 'Searches that found you', searches: ['plumber poole', 'boiler service poole', 'hydraulik poole'] },
  pl: { title: 'Raport miesięczny', month: 'Listopad 2026', calls: 'telefonów z Map Google', vs: '+9 wobec października', found: 'Wyszukiwania, które Cię znalazły', searches: ['hydraulik poole', 'serwis kotła poole', 'plumber poole'] },
};
function report(c: Ctx, lang: Locale) {
  const r = REPORT[lang];
  const W = 560, H = 440;
  fillRR(c, 0, 0, W, H, 22, '#ffffff');
  ring(c, 44, 46, 9, OX);
  font(c, 500, 17, DISPLAY); c.fillStyle = OX; c.fillText('Siteownia', 64, 52);
  font(c, 400, 14); c.fillStyle = '#7a4a4e'; c.textAlign = 'right'; c.fillText(r.month, W - 32, 52); c.textAlign = 'left';
  c.fillStyle = '#efe6e6'; c.fillRect(32, 78, W - 64, 1);
  font(c, 400, 14); c.fillStyle = '#7a4a4e'; c.fillText(r.title, 32, 110);
  font(c, 400, 76, DISPLAY); c.fillStyle = OX; c.fillText('38', 28, 186);
  const nw = c.measureText('38').width;
  font(c, 400, 16); c.fillStyle = '#3b1d20'; c.fillText(r.calls, 44 + nw, 160);
  font(c, 500, 14); const vw = c.measureText(r.vs).width + 22;
  fillRR(c, 44 + nw, 170, vw, 26, 13, '#f6e9e9'); c.fillStyle = OX; c.fillText(r.vs, 55 + nw, 188);
  // the bars
  const bars = [52, 61, 44, 70, 58, 66, 49, 74, 63, 80, 69, 86, 77, 98];
  const bw = (W - 64 - 13 * 8) / 14;
  bars.forEach((b, i) => fillRR(c, 32 + i * (bw + 8), 300 - b * .9, bw, b * .9, 4, i === bars.length - 1 ? OX : '#e9d7d8'));
  c.fillStyle = '#efe6e6'; c.fillRect(32, 316, W - 64, 1);
  font(c, 400, 13); c.fillStyle = '#7a4a4e'; c.fillText(r.found, 32, 346);
  let x = 32;
  font(c, 400, 14, MONO);
  for (const s of r.searches) {
    const sw = c.measureText(s).width + 24;
    if (x + sw > W - 32) break;
    fillRR(c, x, 362, sw, 32, 8, '#f5eeee'); c.fillStyle = '#3b1d20'; c.fillText(s, x + 12, 383); x += sw + 8;
  }
}

/* ------------------------------------------------------------------ paint them all */
async function fontsReady() {
  const want = ['400 16px "Funnel Sans"', '500 16px "Funnel Sans"', '600 16px "Funnel Sans"', '400 16px "Funnel Display"', '500 16px "Funnel Display"', '600 16px "Funnel Display"', '400 14px "DM Mono"'];
  try { await Promise.all(want.map((f) => document.fonts.load(f))); } catch { /* system faces then */ }
}
function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = rej; i.src = src;
  });
}

export async function paintPanels(locale: Locale, scale: number) {
  const photoSrc = `/assets/img/${TRADES[0].photo}-960.webp`;
  const [photo] = await Promise.all([loadImage(photoSrc), fontsReady()]);
  const out = {} as Record<PanelId, HTMLCanvasElement>;
  const paint: Record<PanelId, (c: Ctx) => void> = {
    en: (c) => site(c, 'en', photo), pl: (c) => site(c, 'pl', photo),
    search: (c) => search(c, locale), maps: (c) => maps(c, locale), report: (c) => report(c, locale),
  };
  for (const id of Object.keys(SIZES) as PanelId[]) {
    const [w, h] = SIZES[id];
    const cv = document.createElement('canvas');
    cv.width = Math.round(w * scale); cv.height = Math.round(h * scale);
    const c = cv.getContext('2d')!;
    c.scale(scale, scale);
    paint[id](c);
    out[id] = cv;
  }
  return out;
}
