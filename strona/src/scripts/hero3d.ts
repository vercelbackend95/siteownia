// The hero object: a plumber's website taken apart into five slabs (the site in English and in Polish, its
// Google result, its Maps listing, its monthly report). At rest it is exactly the poster under it
// (scripts/make-poster.mjs renders the poster from this file), so the canvas fades in over it unseen.
// Under a fine pointer the slabs open apart in depth and the group leans toward the pointer; the slab
// under the pointer lifts. Nothing moves on its own: one breath after it mounts, then only the pointer.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, ExtrudeGeometry, PlaneGeometry,
  MeshBasicMaterial, MeshStandardMaterial, CanvasTexture, SRGBColorSpace, AmbientLight, DirectionalLight,
  Raycaster, Vector2, LinearMipmapLinearFilter, Color, type BufferGeometry,
} from 'three';
import { gsap } from 'gsap';
import { paintPanels, SIZES, type PanelId } from './panels';
import type { Locale } from '../data/copy';

type V3 = [number, number, number];
interface Pose { p: V3; r: V3 }
interface Spec { id: PanelId; w: number; rest: Pose; spread: Pose; edge?: number }
type Mode = 'wide' | 'tall';

// world units: the camera sees 3.49 units of height at z = 0
// 'en' is the front site and 'pl' the one behind it; on the Polish page the Polish site stands in front
const LAYOUTS: Record<Mode, { aspect: number; px: [number, number]; group: V3; panels: Spec[] }> = {
  wide: {
    aspect: 2560 / 1132, px: [2560, 1132], group: [-0.05, 0.1, 0],
    panels: [
      { id: 'pl', w: 2.9, rest: { p: [-0.32, 0.4, -0.6], r: [0, 0.2, 0] }, spread: { p: [0.06, 0.5, -1.1], r: [0, 0.25, 0] } },
      { id: 'en', w: 2.9, rest: { p: [-0.78, -0.02, 0], r: [0, 0.2, 0] }, spread: { p: [-0.82, -0.04, 0.22], r: [0, 0.16, 0] } },
      { id: 'report', w: 1.26, rest: { p: [-2.6, -0.52, 0.32], r: [0, 0.34, 0.015] }, spread: { p: [-2.36, -0.58, 0.5], r: [0.03, 0.38, 0.02] } },
      { id: 'search', w: 1.9, rest: { p: [1.72, 0.84, 0.12], r: [0, -0.16, 0] }, spread: { p: [1.84, 0.86, 0.62], r: [0.03, -0.22, 0] } },
      { id: 'maps', w: 0.88, edge: 0x1d1d1f, rest: { p: [2.84, -0.36, 0.36], r: [0, -0.3, 0] }, spread: { p: [2.6, -0.36, 0.5], r: [0, -0.36, -0.02] } },
    ],
  },
  tall: {
    aspect: 1100 / 1250, px: [1100, 1250], group: [-0.04, 0.1, 0],
    panels: [
      { id: 'pl', w: 2.3, rest: { p: [0.28, 0.95, -0.6], r: [0, 0.18, 0] }, spread: { p: [0.28, 0.95, -0.6], r: [0, 0.18, 0] } },
      { id: 'en', w: 2.3, rest: { p: [-0.12, 0.65, 0], r: [0, 0.18, 0] }, spread: { p: [-0.12, 0.65, 0], r: [0, 0.18, 0] } },
      { id: 'search', w: 1.6, rest: { p: [-0.42, -0.3, 0.3], r: [0, 0.12, 0] }, spread: { p: [-0.42, -0.3, 0.3], r: [0, 0.12, 0] } },
      { id: 'report', w: 1.06, rest: { p: [-0.62, -1.08, 0.45], r: [0, 0.22, 0] }, spread: { p: [-0.62, -1.08, 0.45], r: [0, 0.22, 0] } },
      { id: 'maps', w: 0.74, edge: 0x1d1d1f, rest: { p: [0.92, -0.65, 0.36], r: [0, -0.26, 0] }, spread: { p: [0.92, -0.65, 0.36], r: [0, -0.26, 0] } },
    ],
  },
};
const FOV = 28, DIST = 6.6, DEPTH = 0.035;

function slab(w: number, h: number, r: number): BufferGeometry {
  const s = new Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: false, curveSegments: 10 });
  // the caps (group 0) take the face texture across the slab's own width and height
  const pos = g.attributes.position, uv = g.attributes.uv;
  const cap = g.groups[0];
  for (let i = cap.start; i < cap.start + cap.count; i++) {
    const vi = g.index ? g.index.getX(i) : i;
    uv.setXY(vi, (pos.getX(vi) - x) / w, (pos.getY(vi) - y) / h);
  }
  uv.needsUpdate = true;
  g.translate(0, 0, -DEPTH);
  return g;
}

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d')!;
  x.filter = 'blur(18px)'; x.fillStyle = 'rgba(48, 10, 14, 0.5)';
  x.beginPath(); x.roundRect(40, 40, 176, 176, 16); x.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export interface Opts { poster?: Mode | null }

export async function mount(stage: HTMLElement, opts: Opts = {}) {
  const locale = (stage.dataset.hero3d || 'en') as Locale;
  const mode: Mode = opts.poster || 'wide';
  const L = LAYOUTS[mode];
  const posterMode = !!opts.poster;
  const budget = () => (window as any).__tpGl || 0;
  if (!posterMode && budget() >= ((window as any).__tpGlMax || 4)) return null;

  const scale = posterMode ? 2.4 : 1.6;
  const faces = await paintPanels(locale, scale);

  const canvas = document.createElement('canvas');
  canvas.className = 'hero3d';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: posterMode, powerPreference: 'high-performance' });
  } catch { return null; }
  (window as any).__tpGl = budget() + 1;
  renderer.setClearColor(0x000000, 0);
  // a GPU that rejects a shader leaves the canvas empty: then the still poster stays and the canvas never shows
  let shaderFailed = false;
  renderer.debug.onShaderError = () => { shaderFailed = true; };
  renderer.setPixelRatio(posterMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, L.aspect, 0.1, 50);
  camera.position.set(0, 0, DIST);
  scene.add(new AmbientLight(0xffffff, 1.4));
  const sun = new DirectionalLight(0xffffff, 1.6); sun.position.set(-3, 5, 6); scene.add(sun);

  const root = new Group();
  root.rotation.set(L.group[0], L.group[1], L.group[2]);
  scene.add(root);
  const shadowTex = shadowTexture();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const items = L.panels.map((spec) => {
    const [tw, th] = SIZES[spec.id];
    const w = spec.w, h = w * th / tw;
    const r = (spec.id === 'maps' ? 58 : 22) / tw * w;
    const faceOf = (id: PanelId): PanelId => (id === 'en' ? locale : id === 'pl' ? (locale === 'en' ? 'pl' : 'en') : id);
    const tex = new CanvasTexture(faces[faceOf(spec.id)]);
    tex.colorSpace = SRGBColorSpace; tex.anisotropy = Math.min(8, maxAniso); tex.minFilter = LinearMipmapLinearFilter;
    const face = new MeshBasicMaterial({ map: tex });
    const edge = new MeshStandardMaterial({ color: new Color(spec.edge ?? 0xf2f0ef), roughness: 0.55, metalness: 0 });
    const mesh = new Mesh(slab(w, h, r), [face, edge]);
    mesh.userData.id = spec.id;
    const shadow = new Mesh(new PlaneGeometry(w * 1.3, h * 1.3), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.42 }));
    shadow.position.set(0.04, -0.07, -DEPTH - 0.02);
    shadow.renderOrder = -1;
    const g = new Group(); g.add(shadow); g.add(mesh);
    root.add(g);
    return { spec, g, mesh, lift: { v: 0 } };
  });

  const state = { spread: 0 };
  const lean = { x: 0, y: 0 };
  const pose = () => {
    const k = state.spread;
    for (const it of items) {
      const a = it.spec.rest, b = it.spec.spread, l = it.lift.v;
      it.g.position.set(lerp(a.p[0], b.p[0], k), lerp(a.p[1], b.p[1], k) + l * 0.04, lerp(a.p[2], b.p[2], k) + l * 0.3);
      it.g.rotation.set(lerp(a.r[0], b.r[0], k), lerp(a.r[1], b.r[1], k), lerp(a.r[2], b.r[2], k));
      it.g.scale.setScalar(1 + l * 0.025);
    }
    root.rotation.set(L.group[0] + lean.x, L.group[1] + lean.y, L.group[2]);
  };

  // size: the poster frame (aspect L.aspect) is fitted inside the stage like object-fit: contain, and the
  // canvas draws the whole stage around it through the camera's view offset
  const size = () => {
    if (posterMode) {
      renderer.setSize(L.px[0], L.px[1], false);
      camera.aspect = L.aspect; camera.clearViewOffset(); camera.updateProjectionMatrix();
      return;
    }
    // the canvas is the stage (page.css); the opened slabs are spread inside the poster's frame, so none is cut
    const sw = Math.max(1, stage.clientWidth), sh = Math.max(1, stage.clientHeight);
    const cw = Math.max(1, canvas.clientWidth), ch = Math.max(1, canvas.clientHeight);
    const ox = canvas.offsetLeft, oy = canvas.offsetTop;
    let rw = sw, rh = sw / L.aspect;
    if (rh > sh) { rh = sh; rw = sh * L.aspect; }
    renderer.setSize(cw, ch, false);
    camera.aspect = L.aspect;
    camera.setViewOffset(rw, rh, -((sw - rw) / 2) + ox, -((sh - rh) / 2) + oy, cw, ch);
    camera.updateProjectionMatrix();
  };
  const render = () => { pose(); renderer.render(scene, camera); };

  if (posterMode) {
    size();
    document.body.append(canvas);
    render();
    (window as any).__poster = canvas.toDataURL('image/webp', 0.92);
    document.documentElement.dataset.poster = 'done';
    return null;
  }

  // live: render only while something moves
  let liveUntil = 0;
  const wake = (ms = 120) => { liveUntil = Math.max(liveUntil, performance.now() + ms); };
  const tick = () => { if (performance.now() < liveUntil) render(); };
  gsap.ticker.add(tick);

  stage.append(canvas);
  size();
  render();
  if (shaderFailed || renderer.getContext().isContextLost()) {
    gsap.ticker.remove(tick);
    renderer.dispose(); canvas.remove();
    (window as any).__tpGl = Math.max(0, budget() - 1);
    return null;
  }
  const img = stage.querySelector<HTMLImageElement>('img');
  gsap.to(canvas, { opacity: 1, duration: 0.45, ease: 'power1.out', onComplete: () => {
    if (img) img.style.visibility = 'hidden';
    stage.classList.add('is-3d');
    // one breath, to show that it opens
    if (!entered) gsap.timeline({ onUpdate: () => wake() })
      .to(state, { spread: 0.16, duration: 0.9, ease: 'power2.inOut' })
      .to(state, { spread: 0, duration: 1.1, ease: 'power3.inOut' });
  } });

  const ro = new ResizeObserver(() => { size(); render(); });
  ro.observe(stage);

  // pointer
  const qx = gsap.quickTo(lean, 'x', { duration: 0.9, ease: 'power3.out', onUpdate: () => wake() });
  const qy = gsap.quickTo(lean, 'y', { duration: 0.9, ease: 'power3.out', onUpdate: () => wake() });
  const ray = new Raycaster(), ndc = new Vector2();
  let hovered: (typeof items)[number] | null = null;
  let entered = false;
  const setHover = (it: typeof hovered) => {
    if (it === hovered) return;
    if (hovered) gsap.to(hovered.lift, { v: 0, duration: 0.5, ease: 'power3.out', onUpdate: () => wake() });
    hovered = it;
    if (it) gsap.to(it.lift, { v: 1, duration: 0.55, ease: 'back.out(1.6)', onUpdate: () => wake() });
  };
  const onEnter = () => {
    entered = true;
    gsap.killTweensOf(state);
    gsap.to(state, { spread: 1, duration: 1.2, ease: 'expo.out', onUpdate: () => wake() });
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (!entered) onEnter();
    const b = stage.getBoundingClientRect();
    const nx = ((e.clientX - b.left) / b.width) * 2 - 1, ny = ((e.clientY - b.top) / b.height) * 2 - 1;
    qy(nx * 0.09); qx(ny * 0.07);
    ndc.set(nx, -ny);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(items.map((i) => i.mesh), false)[0];
    setHover(hit ? items.find((i) => i.mesh === hit.object) || null : null);
    wake(200);
  };
  const onLeave = () => {
    entered = false;
    setHover(null);
    qx(0); qy(0);
    gsap.killTweensOf(state);
    gsap.to(state, { spread: 0, duration: 1.0, ease: 'power3.inOut', onUpdate: () => wake() });
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);

  const destroy = () => {
    gsap.ticker.remove(tick); ro.disconnect();
    canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave);
    items.forEach((it) => { it.mesh.geometry.dispose(); (it.mesh.material as any[]).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    renderer.dispose(); canvas.remove();
    if (img) img.style.visibility = '';
    stage.classList.remove('is-3d');
    (window as any).__tpGl = Math.max(0, budget() - 1);
  };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); destroy(); }, { once: true });
  addEventListener('pagehide', destroy, { once: true });
  return { destroy };
}
