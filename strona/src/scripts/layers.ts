// The hero of /pl/tworzenie-stron-internetowych/: one client website taken apart into five sheets lying one above the
// other, seen from above at an angle. Bottom to top: the layout (dashed boxes), the design (colour fills), the words and
// the photograph, Google (a search result and its tags) and enquiries (a new-enquiry card and the chat button). Each
// sheet carries only its own part, so when the scroll presses them together they make the whole page. The sheets drop
// in one after another, float a little, lean with the pointer and lift under it. Brand colours only (#FFFFFF, #E8E8E8,
// #D4D4D4, #8C8C8C, #4D4D4D, #000000, #DFFE02). Loaded lazily after the hero text has painted; without WebGL the page
// keeps the still SVG drawn under the canvas.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, PlaneGeometry, Mesh, MeshBasicMaterial, CanvasTexture,
  SRGBColorSpace, Group, Raycaster, Vector2, Vector3,
} from 'three';

export type Layers = { setScroll(p: number): void; destroy(): void };
export type LayerWords = {
  brand: string; nav: string[]; h: string; p: string; btn: string; btn2: string; cards: string[];
  serpUrl: string; serpTitle: string; serpDesc: string; tags: string[]; toastH: string; toastP: string; auto: string;
  area: string; img: string; icons: string[]; chat: string; check: string; inbox: string; pin: string; globe: string;
};

const W = 16, D = 10;            // a sheet, in scene units (1600 × 1000 px on its canvas)
const PX = 100;                  // canvas pixels per unit
const GAP = 2.9;                // distance between sheets, spread out
const N = 5;

const INK = '#000000', LIME = '#DFFE02', G1 = '#E8E8E8', G2 = '#D4D4D4', G3 = '#8C8C8C', G4 = '#4D4D4D', WHITE = '#FFFFFF';
const FONT = "'Archivo Variable', 'Archivo', system-ui, sans-serif";
const MONO = "'Geist Mono Variable', ui-monospace, monospace";

const easeBack = (t: number) => { const s = 1.5; t -= 1; return t * t * ((s + 1) * t + s) + 1; };
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

/* ---------- drawing helpers on a 1600 × 1000 canvas ---------- */
function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
function icon(c: CanvasRenderingContext2D, d: string, x: number, y: number, size: number, color: string, width = 1.9) {
  c.save();
  c.translate(x, y);
  c.scale(size / 24, size / 24);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.stroke(new Path2D(d));
  c.restore();
}
function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, tracking = '0px') {
  c.font = font;
  c.fillStyle = color;
  (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = tracking;
  c.fillText(s, x, y);
}
/** Wraps `s` into lines no wider than `max`. */
function wrap(c: CanvasRenderingContext2D, s: string, font: string, max: number) {
  c.font = font;
  const out: string[] = [];
  let line = '';
  for (const w of s.split(' ')) {
    const next = line ? line + ' ' + w : w;
    if (c.measureText(next).width > max && line) { out.push(line); line = w; } else line = next;
  }
  if (line) out.push(line);
  return out;
}
function sheetEdge(c: CanvasRenderingContext2D) {
  rr(c, 4, 4, 1592, 992, 34);
  c.lineWidth = 5;
  c.strokeStyle = INK;
  c.stroke();
}

// Where the parts of the mock site sit on every sheet, so they line up when the sheets meet.
const BOX = {
  logo: [64, 62, 50, 50], navLinks: 760, cta: [1290, 60, 246, 54],
  h: [64, 278], p: [64, 418], b1: [64, 560, 300, 70], b2: [380, 560, 210, 70],
  img: [860, 196, 676, 452], cards: [[64, 700], [568, 700], [1072, 700]], cardW: 464, cardH: 112, foot: [0, 860, 1600, 140],
};

function drawLayout(c: CanvasRenderingContext2D) {
  c.fillStyle = WHITE;
  rr(c, 4, 4, 1592, 992, 34);
  c.fill();
  c.setLineDash([16, 12]);
  c.lineWidth = 4;
  c.strokeStyle = G3;
  const dash = (x: number, y: number, w: number, h: number, r = 14) => { rr(c, x, y, w, h, r); c.stroke(); };
  const [lx, ly, lw, lh] = BOX.logo; dash(lx, ly, lw, lh, 12);
  dash(128, 72, 200, 30, 8);
  for (let i = 0; i < 4; i++) dash(BOX.navLinks + i * 118, 74, 92, 26, 8);
  const [cx, cy, cw, ch] = BOX.cta; dash(cx, cy, cw, ch, 14);
  c.beginPath(); c.moveTo(64, 150); c.lineTo(1536, 150); c.stroke();
  dash(64, 200, 700, 84, 12); dash(64, 300, 520, 84, 12);
  dash(64, 418, 680, 26, 8); dash(64, 458, 610, 26, 8); dash(64, 498, 420, 26, 8);
  dash(BOX.b1[0], BOX.b1[1], BOX.b1[2], BOX.b1[3], 16); dash(BOX.b2[0], BOX.b2[1], BOX.b2[2], BOX.b2[3], 16);
  dash(BOX.img[0], BOX.img[1], BOX.img[2], BOX.img[3], 28);
  BOX.cards.forEach(([x, y]) => dash(x, y, BOX.cardW, BOX.cardH, 22));
  dash(64, 892, 1472, 76, 16);
  c.setLineDash([]);
  sheetEdge(c);
}

function drawDesign(c: CanvasRenderingContext2D) {
  const [lx, ly, lw, lh] = BOX.logo;
  c.fillStyle = INK; rr(c, lx, ly, lw, lh, 13); c.fill();
  c.fillStyle = LIME; c.beginPath(); c.arc(lx + 34, ly + 34, 9, 0, Math.PI * 2); c.fill();
  const [cx, cy, cw, ch] = BOX.cta; c.fillStyle = INK; rr(c, cx, cy, cw, ch, 14); c.fill();
  c.fillStyle = G2; c.fillRect(64, 149, 1472, 3);
  c.fillStyle = LIME; rr(c, BOX.b1[0], BOX.b1[1], BOX.b1[2], BOX.b1[3], 16); c.fill();
  c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  rr(c, BOX.b2[0], BOX.b2[1], BOX.b2[2], BOX.b2[3], 16); c.stroke();
  c.fillStyle = G2; rr(c, BOX.img[0], BOX.img[1], BOX.img[2], BOX.img[3], 28); c.fill();
  BOX.cards.forEach(([x, y]) => {
    c.fillStyle = G1; rr(c, x, y, BOX.cardW, BOX.cardH, 22); c.fill();
    c.fillStyle = INK; rr(c, x + 24, y + 26, 60, 60, 15); c.fill();
  });
  c.fillStyle = INK; rr(c, 64, 892, 1472, 76, 16); c.fill();
  c.fillStyle = LIME; c.beginPath(); c.arc(108, 930, 10, 0, Math.PI * 2); c.fill();
  sheetEdge(c);
}

function drawWords(c: CanvasRenderingContext2D, w: LayerWords, img: HTMLImageElement | null) {
  text(c, w.brand, 132, 100, `760 32px ${FONT}`, INK, '-1px');
  w.nav.forEach((n, i) => text(c, n, BOX.navLinks + i * 118, 97, `600 22px ${FONT}`, G4));
  const [cx, cy] = BOX.cta; text(c, w.btn, cx + 26, cy + 35, `650 22px ${FONT}`, WHITE);
  const hl = wrap(c, w.h, `780 92px ${FONT}`, 740);
  hl.forEach((l, i) => text(c, l, BOX.h[0] - 4, BOX.h[1] + i * 92, `780 92px ${FONT}`, INK, '-4px'));
  const pl = wrap(c, w.p, `450 27px ${FONT}`, 700).slice(0, 3);
  const py = BOX.h[1] + hl.length * 92 + 8;
  pl.forEach((l, i) => text(c, l, BOX.p[0], py + i * 39, `450 27px ${FONT}`, G4));
  text(c, w.btn, BOX.b1[0] + 34, BOX.b1[1] + 44, `680 25px ${FONT}`, INK);
  icon(c, w.chat, BOX.b2[0] + 30, BOX.b2[1] + 22, 26, INK, 2.1);
  text(c, w.btn2, BOX.b2[0] + 68, BOX.b2[1] + 44, `680 25px ${FONT}`, INK);
  if (img) {
    const [x, y, iw, ih] = BOX.img;
    c.save(); rr(c, x, y, iw, ih, 28); c.clip();
    const s = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    c.drawImage(img, x + (iw - dw) / 2, y + (ih - dh) * 0.35, dw, dh);
    c.restore();
  }
  BOX.cards.forEach(([x, y], i) => {
    icon(c, w.icons[i] || w.check, x + 39, y + 41, 30, LIME, 2.2);
    text(c, w.cards[i] || '', x + 106, y + 66, `680 27px ${FONT}`, INK, '-.5px');
  });
  text(c, w.area, 140, 940, `500 24px ${MONO}`, WHITE);
  sheetEdge(c);
}

function drawGoogle(c: CanvasRenderingContext2D, w: LayerWords) {
  const x = 120, y = 560, cw = 760, ch = 300;
  c.save();
  c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 50; c.shadowOffsetY = 26;
  c.fillStyle = WHITE; rr(c, x, y, cw, ch, 28); c.fill();
  c.restore();
  c.lineWidth = 5; c.strokeStyle = INK; rr(c, x, y, cw, ch, 28); c.stroke();
  icon(c, w.globe, x + 34, y + 34, 24, G4, 2);
  text(c, w.serpUrl, x + 70, y + 54, `500 21px ${MONO}`, G4);
  const tl = wrap(c, w.serpTitle, `650 31px ${FONT}`, cw - 70).slice(0, 2);
  tl.forEach((l, i) => {
    text(c, l, x + 34, y + 104 + i * 40, `650 31px ${FONT}`, INK, '-.5px');
    c.fillStyle = INK; c.fillRect(x + 34, y + 112 + i * 40, c.measureText(l).width, 2.5);
  });
  const dy = y + 112 + tl.length * 40;
  wrap(c, w.serpDesc, `450 23px ${FONT}`, cw - 70).slice(0, 2).forEach((l, i) => text(c, l, x + 34, dy + i * 32, `450 23px ${FONT}`, G4));
  let tx = x + 34;
  w.tags.forEach((t) => {
    c.font = `500 19px ${MONO}`;
    const tw = c.measureText(t).width + 28;
    c.fillStyle = LIME; rr(c, tx, y + ch - 62, tw, 36, 9); c.fill();
    c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    text(c, t, tx + 14, y + ch - 37, `500 19px ${MONO}`, INK);
    tx += tw + 10;
  });
  // A map pin over the photograph: the Google Business Profile that comes with the site.
  c.save(); c.translate(1420, 250); c.scale(3.6, 3.6);
  c.fillStyle = LIME; c.strokeStyle = INK; c.lineWidth = 1.6; c.lineJoin = 'round';
  const pin = new Path2D(w.pin); c.fill(pin); c.stroke(pin);
  c.restore();
  sheetEdge(c);
}

function drawEnquiries(c: CanvasRenderingContext2D, w: LayerWords) {
  const x = 980, y = 96, tw = 560, th = 132;
  c.save();
  c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 50; c.shadowOffsetY = 26;
  c.fillStyle = INK; rr(c, x, y, tw, th, 26); c.fill();
  c.restore();
  c.fillStyle = LIME; rr(c, x + 24, y + 30, 72, 72, 18); c.fill();
  icon(c, w.inbox, x + 42, y + 48, 36, INK, 2.2);
  text(c, w.toastH, x + 120, y + 60, `700 30px ${FONT}`, WHITE, '-.5px');
  text(c, w.toastP, x + 120, y + 96, `450 22px ${FONT}`, G3);
  // The auto-reply line under the card.
  c.fillStyle = WHITE; rr(c, x + 220, y + th + 14, 340, 48, 12); c.fill();
  c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  icon(c, w.check, x + 236, y + th + 26, 24, INK, 2.6);
  text(c, w.auto, x + 270, y + th + 46, `500 20px ${MONO}`, INK);
  // The chat button, bottom right.
  c.save();
  c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 36; c.shadowOffsetY = 18;
  c.fillStyle = LIME; c.beginPath(); c.arc(1470, 790, 62, 0, Math.PI * 2); c.fill();
  c.restore();
  c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.arc(1470, 790, 62, 0, Math.PI * 2); c.stroke();
  icon(c, w.chat, 1446, 766, 48, INK, 2.1);
  sheetEdge(c);
}

/** A soft dark rectangle, the shadow one sheet throws on the one below. */
function shadowTexture() {
  const cv = document.createElement('canvas');
  cv.width = 400; cv.height = 260;
  const c = cv.getContext('2d')!;
  c.filter = 'blur(22px)';
  c.fillStyle = 'rgba(0,0,0,1)';
  rr(c, 50, 50, 300, 160, 18); c.fill();
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/**
 * Mounts the stack in `canvas`. `host` takes the pointer. `tags` are the five HTML labels, placed beside each sheet's
 * left corner every frame. `still`: one finished frame, spread out, no loop.
 */
export function mountLayers(canvas: HTMLCanvasElement, host: HTMLElement, still: boolean, tags: HTMLElement[], words: LayerWords): Layers | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0xffffff, 1);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new Scene();
  scene.background = new Color(0xffffff);
  const camera = new PerspectiveCamera(24, 1, 1, 400);
  const stack = new Group();
  scene.add(stack);

  // One canvas and texture per sheet, drawn once (the words sheet again when the photograph arrives).
  const geo = new PlaneGeometry(W, D);
  geo.rotateX(-Math.PI / 2);
  const shadowTex = shadowTexture();
  type Sheet = { group: Group; paper: Mesh; ink: Mesh; shade: Mesh | null; cv: HTMLCanvasElement; tex: CanvasTexture; lift: number; y: number };
  const sheets: Sheet[] = [];
  for (let i = 0; i < N; i++) {
    const cv = document.createElement('canvas');
    cv.width = W * PX; cv.height = D * PX;
    const tex = new CanvasTexture(cv);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = aniso;
    const group = new Group();
    // A white sheet behind the drawing: opaque at the bottom, see-through above, gone when the sheets meet.
    const paper = new Mesh(geo, new MeshBasicMaterial({ color: 0xffffff, transparent: i > 0, opacity: i > 0 ? 0.14 : 1, depthTest: false, depthWrite: false }));
    const ink = new Mesh(geo, new MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }));
    paper.renderOrder = i * 3 + 1;
    ink.renderOrder = i * 3 + 2;
    paper.userData.sheet = i;
    group.add(paper, ink);
    let shade: Mesh | null = null;
    if (i > 0) {
      shade = new Mesh(new PlaneGeometry(W * 1.33, D * 1.62).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.16, depthTest: false, depthWrite: false }));
      shade.renderOrder = i * 3;
      stack.add(shade);
    }
    stack.add(group);
    sheets.push({ group, paper, ink, shade, cv, tex, lift: 0, y: 0 });
  }

  const paint = (img: HTMLImageElement | null) => {
    sheets.forEach((s, i) => {
      const c = s.cv.getContext('2d')!;
      c.clearRect(0, 0, s.cv.width, s.cv.height);
      if (i === 0) drawLayout(c);
      if (i === 1) drawDesign(c);
      if (i === 2) drawWords(c, words, img);
      if (i === 3) drawGoogle(c, words);
      if (i === 4) drawEnquiries(c, words);
      s.tex.needsUpdate = true;
    });
  };
  paint(null);
  // Redraw once the fonts and the photograph are in, so the words are set in Archivo.
  const fontsIn = Promise.all([
    document.fonts?.load(`780 92px 'Archivo Variable'`), document.fonts?.load(`450 27px 'Archivo Variable'`), document.fonts?.load(`500 20px 'Geist Mono Variable'`),
  ].filter(Boolean)).catch(() => null);
  const photo = new Image();
  photo.decoding = 'async';
  photo.src = words.img;
  Promise.all([fontsIn, photo.decode().catch(() => null)]).then(() => { paint(photo.naturalWidth ? photo : null); if (still) render(); });

  // Camera and layout. The stack sits right of the copy on wide screens and above it on narrow ones (a view offset
  // moves the picture without moving the camera).
  let w = 1, h = 1, narrow = false;
  const copy = (host.closest('section') ?? host).querySelector<HTMLElement>('.wd-hero-copy');
  const target = new Vector3(0, GAP * 2, 0);
  const resize = () => {
    w = Math.max(1, host.clientWidth);
    h = Math.max(1, host.clientHeight);
    narrow = w <= 1100 || w / h < 0.9;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const aspect = w / h;
    // Wide: fit the stack's width beside the copy. Narrow: the stack gets the band above the copy, sized to that
    // band's height (about 13.6 units tall, 20 wide, so never wider than the screen) and centred in it.
    const top = copy ? copy.getBoundingClientRect().top - host.getBoundingClientRect().top : h * 0.36;
    const stackPx = Math.min(Math.max(150, (top - 120) * 0.85), w * 0.62);
    camera.userData.dist = narrow ? (32 * h) / stackPx : 82 * Math.max(1, 1.6 / aspect);
    if (narrow) camera.setViewOffset(w, h, 0, h / 2 - (top + 80) / 2, w, h);
    else camera.setViewOffset(w, h, -w * 0.29, -h * 0.02, w, h);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(() => { resize(); if (still) render(); });
  ro.observe(host);

  // Pointer: lean the camera; the sheet under the pointer lifts.
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
  const ndc = new Vector2();
  const ray = new Raycaster();
  let hot = -1;
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    ndc.set(ptr.tx, -ptr.ty);
    ptr.inside = true;
  };
  const onLeave = () => { ptr.tx = 0; ptr.ty = 0; ptr.inside = false; };
  if (!still && matchMedia('(hover: hover)').matches) {
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
  }

  let scrollP = 0;
  const t0 = performance.now();
  const ENTER = 0.35, EACH = 0.16, DROP = 1.05;
  const corner = new Vector3();
  const corners = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]];
  const tagW = tags.map((t) => t.offsetWidth || 110);

  function frame(now: number) {
    const t = still ? 99 : (now - t0) / 1000;
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;

    // The camera circles a little with the pointer.
    const dist = camera.userData.dist as number;
    const az = 0.62 + ptr.x * 0.16;
    const el = 0.56 - ptr.y * 0.06;
    camera.position.set(target.x + Math.sin(az) * Math.cos(el) * dist, target.y + Math.sin(el) * dist, target.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(target);
    camera.updateMatrixWorld();

    // Which sheet is under the pointer (the highest one hit).
    if (ptr.inside && !still && scrollP < 0.3) {
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(sheets.map((s) => s.paper), false);
      hot = hits.length ? Math.max(...hits.map((x) => x.object.userData.sheet as number)) : -1;
    } else hot = -1;

    const press = easeOut(clamp01(scrollP * 1.5));
    const gap = GAP + (0.035 - GAP) * press;
    target.y = (gap * (N - 1)) / 2;
    sheets.forEach((s, i) => {
      const k = clamp01((t - ENTER - i * EACH) / DROP);
      const drop = (1 - easeBack(k)) * 9;
      s.lift += ((hot === i ? 0.75 : 0) - s.lift) * 0.1;
      const float = still ? 0 : Math.sin(t * 0.9 + i * 0.8) * 0.1 * (1 - press);
      s.y = i * gap + drop + float + s.lift * (1 - press);
      s.group.position.y = s.y;
      const vis = clamp01(k * 3);
      (s.ink.material as MeshBasicMaterial).opacity = vis;
      const pm = s.paper.material as MeshBasicMaterial;
      pm.opacity = i === 0 ? vis : 0.14 * (1 - press) * vis;
      if (s.shade) {
        const below = sheets[i - 1].y;
        s.shade.position.set(0.5 + (s.y - below) * 0.12, below + 0.01, 0.4 + (s.y - below) * 0.18);
        (s.shade.material as MeshBasicMaterial).opacity = 0.17 * (1 - press) * vis * clamp01((s.y - below) / GAP);
      }
      // The tag sits left of the sheet's leftmost corner on screen.
      const tag = tags[i];
      if (tag) {
        let best = Infinity, bx = 0, by = 0;
        for (const [cx, cz] of corners) {
          corner.set(cx, s.y, cz).project(camera);
          const sx = (corner.x * 0.5 + 0.5) * w, sy = (-corner.y * 0.5 + 0.5) * h;
          if (sx < best) { best = sx; bx = sx; by = sy; }
        }
        tag.style.transform = `translate3d(${(bx - tagW[i] - 14).toFixed(1)}px, ${(by - 15).toFixed(1)}px, 0)`;
        tag.classList.toggle('is-on', vis > 0.6 && press < 0.5 && !narrow);
        tag.classList.toggle('is-hot', hot === i);
      }
    });
    host.classList.toggle('is-hot', hot >= 0);
  }

  function render(now = performance.now()) {
    frame(now);
    renderer.render(scene, camera);
  }

  let raf = 0, running = false, visible = true;
  const loop = (now: number) => { render(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (!running && !still) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !document.hidden) start(); else stop(); });
  io.observe(host);
  const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
  document.addEventListener('visibilitychange', onVis);

  render();
  canvas.classList.add('is-on');
  if (!still) start();

  return {
    setScroll(p: number) { scrollP = p; if (still) render(); },
    destroy() {
      stop(); io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      renderer.dispose();
    },
  };
}
