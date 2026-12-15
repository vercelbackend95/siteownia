// Photographs for the example plumber site (/examples/plumber-website/), generated in Porter on 15.12.2026.
// The cloud sandbox cannot download from mcp.portermetrics.com, so run this on the PC, from strona/:
//   node scripts/example-photos.mjs
// It downloads each PNG, writes WebP at 800 and 1600 px wide to public/img/examples/plumber/ and og.jpg (1200x630)
// from the hero. Swap a URL here to replace a picture, then run it again.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const OUT = new URL('../public/img/examples/plumber/', import.meta.url);
const A = 'https://mcp.portermetrics.com/creative/asset/';
const PHOTOS = {
  hero: A + 'eyJjbyI6IjhmMDMxNTFiLWE0NzEtNGJkOC05YTcyLTk2ODQ1Mjg4M2I1NSIsImoiOiJhZmFmZDU2NS03YTMzLTQ0OWEtOWU4ZC03NWIzZjk3ODA0NjMiLCJ1IjoiZ3M6Ly9wb3J0ZXItbWNwLWhpZ2dzZmllbGQtcHJvZC84ZjAzMTUxYi1hNDcxLTRiZDgtOWE3Mi05Njg0NTI4ODNiNTUvYWZhZmQ1NjUtN2EzMy00NDlhLTllOGQtNzViM2Y5NzgwNDYzL2M4YmJhMjg3LTQ5YzItNGZlYy1iZjM2LTEyMzVjOGI3NmJlNi5wbmciLCJrIjoiaW1hZ2UifQ.37c31b3a484234e9da1f72929e0655dd988d7194155a5c15ee80dd3ecfc2ff0d',
  arrive: A + 'eyJjbyI6IjhmMDMxNTFiLWE0NzEtNGJkOC05YTcyLTk2ODQ1Mjg4M2I1NSIsImoiOiJlMzYzOGMzOC02ZTA4LTQyZWUtODhmNS0xZGNjMjgzZWZjN2MiLCJ1IjoiZ3M6Ly9wb3J0ZXItbWNwLWhpZ2dzZmllbGQtcHJvZC84ZjAzMTUxYi1hNDcxLTRiZDgtOWE3Mi05Njg0NTI4ODNiNTUvZTM2MzhjMzgtNmUwOC00MmVlLTg4ZjUtMWRjYzI4M2VmYzdjLzAyMzdkZjhiLWE4ZDUtNDRhOS05NDZlLWMyNmI3MGIwYWZiZi5wbmciLCJrIjoiaW1hZ2UifQ.1b15cd8bb095cfa73e1310a02725df5367dc5ee01cd279607fb9b5186b6b5a32',
  check: A + 'eyJjbyI6IjhmMDMxNTFiLWE0NzEtNGJkOC05YTcyLTk2ODQ1Mjg4M2I1NSIsImoiOiJlNWY0MGVjZC04ZTlkLTRmMmUtYjFhMS0zNjFmZTQwNDk1NWIiLCJ1IjoiZ3M6Ly9wb3J0ZXItbWNwLWhpZ2dzZmllbGQtcHJvZC84ZjAzMTUxYi1hNDcxLTRiZDgtOWE3Mi05Njg0NTI4ODNiNTUvZTVmNDBlY2QtOGU5ZC00ZjJlLWIxYTEtMzYxZmU0MDQ5NTViLzdjZThiMTI2LTNmN2ItNDQ4ZC1iY2RlLWNkODdkYWY4ZGZmMS5wbmciLCJrIjoiaW1hZ2UifQ.b1152d19e2860899d2f43b1796f15d24e052a59cc53f308b9b5950333e1bf52d',
  fix: A + 'eyJjbyI6IjhmMDMxNTFiLWE0NzEtNGJkOC05YTcyLTk2ODQ1Mjg4M2I1NSIsImoiOiJlNzA0YjAyMy02YjViLTQxYTItOGRlNS02NDNlYmIxODFkOGIiLCJ1IjoiZ3M6Ly9wb3J0ZXItbWNwLWhpZ2dzZmllbGQtcHJvZC84ZjAzMTUxYi1hNDcxLTRiZDgtOWE3Mi05Njg0NTI4ODNiNTUvZTcwNGIwMjMtNmI1Yi00MWEyLThkZTUtNjQzZWJiMTgxZDhiLzNmMjNlMWMwLTQ4OWQtNDc0OC1hYTczLWMxY2U0NjViZThlMS5wbmciLCJrIjoiaW1hZ2UifQ.4c8f3ab1e8542f17341a3cb79aaad17bc9ddd4bc7e53f60e35825c0d27c167eb',
  done: A + 'eyJjbyI6IjhmMDMxNTFiLWE0NzEtNGJkOC05YTcyLTk2ODQ1Mjg4M2I1NSIsImoiOiIwNzlhNGEzYi1hNjRiLTQ2OTAtOTBmZS05NGZlZDA0YWEwYTIiLCJ1IjoiZ3M6Ly9wb3J0ZXItbWNwLWhpZ2dzZmllbGQtcHJvZC84ZjAzMTUxYi1hNDcxLTRiZDgtOWE3Mi05Njg0NTI4ODNiNTUvMDc5YTRhM2ItYTY0Yi00NjkwLTkwZmUtOTRmZWQwNGFhMGEyLzQ4ZjEyMDQ5LWE3Y2QtNDU4Yi04MmY3LWJkOTNhNjcwMGE3OS5wbmciLCJrIjoiaW1hZ2UifQ.0c86b6dda695bda9f0713db0ce427f7921c865729376032409cd4f0d22933fe3',
};

await mkdir(OUT, { recursive: true });
for (const [name, url] of Object.entries(PHOTOS)) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  for (const w of [800, 1600]) {
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 1000 ? 74 : 78 }).toFile(fileURLToPath(new URL(`${name}-${w}.webp`, OUT)));
  }
  if (name === 'hero') {
    const og = await sharp(buf).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    await writeFile(new URL('og.jpg', OUT), og);
  }
  console.log('ok', name);
}
