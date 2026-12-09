// Prepares a Porter diorama for the Trades sections (data/trade-scenes.ts), the same way as the first series:
// 1. lime corrected to the brand #DFFE02 through a soft mask (Porter renders it a touch yellow and dull),
// 2. background flattened to #E8E8E8 (only near-neutral pixels close to the backdrop, shadows kept),
// 3. upscaled x4 with Real-ESRGAN (realesrgan-x4plus, if found), then downsized to 2400, 1600 and 800 px WebP.
// Usage (Windows, from strona/): node scripts/trade-scene-art.mjs <source.png> <name> [<source.png> <name> ...]
// Writes public/img/trades/{name}-2400.webp, {name}.webp (1600) and {name}-800.webp. Without Real-ESRGAN the 2400
// size is skipped, so nothing is blown up by plain interpolation.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { join } from 'node:path';

const ESRGAN = [process.env.REALESRGAN, join(homedir(), 'Desktop/Real-ESRGAN/realesrgan-ncnn-vulkan.exe')].find((p) => p && existsSync(p));
const OUT = 'public/img/trades';
const BG = 232; // #E8E8E8
const LIME = [223, 254, 2]; // #DFFE02

const hsv = (r, g, b) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx / 255];
};
const rgb = (h, s, v) => {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
};
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

async function correct(src) {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const [th, ts, tv] = hsv(...LIME);
  // brightest lime in the picture (98th percentile of V among strong lime pixels) is lifted to the brand value
  const vs = [];
  for (let i = 0; i < data.length; i += 3) { const [h, s, v] = hsv(data[i], data[i + 1], data[i + 2]); if (h > 52 && h < 84 && s > 0.75) vs.push(v); }
  vs.sort((a, b) => a - b);
  const vTop = vs.length ? vs[Math.floor(vs.length * 0.98)] : tv;
  const gain = Math.min(1.12, tv / vTop);
  // backdrop: median of the four corners
  const W = info.width, H = info.height;
  const at = (x, y) => data[(y * W + x) * 3 + 1];
  const bg = [at(4, 4), at(W - 5, 4), at(4, H - 5), at(W - 5, H - 5)].sort((a, b) => a - b)[1];
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    let r = data[i], g = data[i + 1], b = data[i + 2];
    const [h, s, v] = hsv(r, g, b);
    // lime mask: hue window with soft edges, saturation ramp so anti-aliased edges blend
    const w = smooth(44, 54, h) * (1 - smooth(82, 92, h)) * smooth(0.35, 0.6, s);
    if (w > 0) {
      const [nr, ng, nb] = rgb(th, Math.min(1, s + (ts - s) * 0.85), Math.min(1, v * gain));
      r += (nr - r) * w; g += (ng - g) * w; b += (nb - b) * w;
    }
    // backdrop: exposure matched to #E8E8E8, near-backdrop neutral pixels snapped flat (soft)
    const k = BG / bg;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    r *= k; g *= k; b *= k;
    const l = (r + g + b) / 3;
    const f = (1 - smooth(4, 10, Math.abs(l - BG))) * (1 - smooth(4, 10, sat));
    r += (BG - r) * f; g += (BG - g) * f; b += (BG - b) * f;
    out[i] = Math.round(Math.min(255, Math.max(0, r)));
    out[i + 1] = Math.round(Math.min(255, Math.max(0, g)));
    out[i + 2] = Math.round(Math.min(255, Math.max(0, b)));
  }
  return sharp(out, { raw: { width: W, height: H, channels: 3 } });
}

const args = process.argv.slice(2);
const tmp = mkdtempSync(join(tmpdir(), 'tsa-'));
for (let a = 0; a < args.length; a += 2) {
  const [src, name] = [args[a], args[a + 1]];
  const fixed = join(tmp, name + '.png');
  await (await correct(src)).png().toFile(fixed);
  let master = fixed;
  if (ESRGAN) {
    master = join(tmp, name + '-x4.png');
    execFileSync(ESRGAN, ['-i', fixed, '-o', master, '-n', 'realesrgan-x4plus', '-s', '4'], { stdio: 'ignore' });
  }
  const sizes = ESRGAN ? [[2400, '-2400'], [1600, ''], [800, '-800']] : [[1600, ''], [800, '-800']];
  for (const [w, suf] of sizes) {
    await sharp(master).resize({ width: w, kernel: 'lanczos3' }).webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(join(OUT, name + suf + '.webp'));
  }
  console.log(name, ESRGAN ? 'esrgan x4' : 'no esrgan (1600 is upscaled ' + (1600 / (await sharp(src).metadata()).width).toFixed(2) + 'x)');
}
