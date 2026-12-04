// The hero map of the bay on /en/web-design-bournemouth/: a field of dots from Poole Harbour to Southampton Water,
// land lit, the sea breathing, a lime ring travelling out from Bournemouth to the towns around it, and dots that rise
// under the pointer. Brand colours only (#000, #2B2B2B, #4D4D4D, #8C8C8C, #E8E8E8, #DFFE02), written straight into the
// shader as sRGB. The outline is drawn by hand from the shape of the coast: it is a picture of the area, not a map
// of anyone's address. Loaded lazily after the hero text; without WebGL it draws the same dots flat on a 2D canvas.
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Points,
  Vector3, Vector2, Raycaster, Plane,
} from 'three';

type LL = [number, number];

// Extent of the picture (lon, lat) and the dot spacing in km.
const LON0 = -2.12, LON1 = -1.28, LAT0 = 50.57, LAT1 = 50.95;
const KX = 70.6, KZ = 111.2, STEP = 0.42;
const HOME: LL = [-1.875, 50.724];

// Land, drawn west to east along the coast, then round the top of the frame.
const MAINLAND: LL[] = [
  [-2.16, 50.99], [-2.16, 50.6], [-2.06, 50.582], [-1.98, 50.59], [-1.95, 50.597], [-1.956, 50.612], [-1.94, 50.626],
  [-1.92, 50.641], [-1.936, 50.651], [-1.946, 50.666], [-1.946, 50.679], [-1.936, 50.685], [-1.925, 50.692],
  [-1.905, 50.703], [-1.876, 50.716], [-1.85, 50.72], [-1.815, 50.722], [-1.785, 50.716], [-1.757, 50.706],
  [-1.744, 50.712], [-1.739, 50.724], [-1.715, 50.732], [-1.68, 50.737], [-1.64, 50.735], [-1.6, 50.726],
  [-1.575, 50.715], [-1.553, 50.706], [-1.546, 50.733], [-1.53, 50.745], [-1.47, 50.765], [-1.4, 50.785],
  [-1.33, 50.8], [-1.31, 50.818], [-1.3, 50.81], [-1.24, 50.81], [-1.24, 50.99],
];
const WIGHT: LL[] = [
  [-1.59, 50.663], [-1.56, 50.672], [-1.53, 50.695], [-1.5, 50.707], [-1.45, 50.72], [-1.4, 50.731], [-1.35, 50.746],
  [-1.3, 50.766], [-1.27, 50.761], [-1.24, 50.745], [-1.24, 50.56], [-1.3, 50.575], [-1.4, 50.617], [-1.48, 50.643], [-1.55, 50.654],
];
const BROWNSEA: LL[] = [[-1.992, 50.688], [-1.966, 50.685], [-1.958, 50.693], [-1.985, 50.696]];
// Water inside the land.
const HOLES: LL[][] = [
  // Poole Harbour
  [[-1.946, 50.679], [-1.936, 50.686], [-1.95, 50.696], [-1.966, 50.706], [-1.986, 50.712], [-2.01, 50.718], [-2.04, 50.714],
   [-2.07, 50.7], [-2.085, 50.685], [-2.05, 50.668], [-2.0, 50.671], [-1.97, 50.667], [-1.955, 50.672]],
  // Christchurch Harbour
  [[-1.743, 50.716], [-1.758, 50.721], [-1.776, 50.726], [-1.772, 50.736], [-1.755, 50.734], [-1.741, 50.726]],
  // Southampton Water
  [[-1.316, 50.812], [-1.3, 50.83], [-1.36, 50.872], [-1.4, 50.896], [-1.432, 50.906], [-1.422, 50.889], [-1.39, 50.868],
   [-1.343, 50.834], [-1.326, 50.813]],
];

export const TOWNS: Record<string, LL> = {
  poole: [-1.962, 50.726],
  bournemouth: HOME,
  christchurch: [-1.778, 50.739],
  forest: [-1.575, 50.866],
  southampton: [-1.405, 50.912],
};

const inside = ([x, y]: LL, poly: LL[]) => {
  let r = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r;
  }
  return r;
};
const isLand = (p: LL) =>
  ((inside(p, MAINLAND) && !HOLES.some((h) => inside(p, h))) || inside(p, WIGHT) || inside(p, BROWNSEA));

// km from the middle of the frame: x east, z south (the camera looks north).
const LONC = (LON0 + LON1) / 2, LATC = (LAT0 + LAT1) / 2;
export const toXZ = ([lon, lat]: LL): [number, number] => [(lon - LONC) * KX, -(lat - LATC) * KZ];
const toLL = (x: number, z: number): LL => [x / KX + LONC, -z / KZ + LATC];

function grid() {
  const x0 = (LON0 - LONC) * KX, x1 = (LON1 - LONC) * KX;
  const z0 = -(LAT1 - LATC) * KZ, z1 = -(LAT0 - LATC) * KZ;
  const nx = Math.floor((x1 - x0) / STEP), nz = Math.floor((z1 - z0) / STEP);
  const land = new Uint8Array((nx + 1) * (nz + 1));
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) land[j * (nx + 1) + i] = isLand(toLL(x0 + i * STEP, z0 + j * STEP)) ? 1 : 0;
  const pos: number[] = [], aLand: number[] = [], aCoast: number[] = [];
  const at = (i: number, j: number) => (i < 0 || j < 0 || i > nx || j > nz ? 1 : land[j * (nx + 1) + i]);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const l = at(i, j);
    const coast = l && (!at(i - 1, j) || !at(i + 1, j) || !at(i, j - 1) || !at(i, j + 1)) ? 1 : 0;
    pos.push(x0 + i * STEP, 0, z0 + j * STEP);
    aLand.push(l);
    aCoast.push(coast);
  }
  return { pos: new Float32Array(pos), land: new Float32Array(aLand), coast: new Float32Array(aCoast), count: aLand.length };
}

const VERT = /* glsl */ `
attribute float aLand;
attribute float aCoast;
uniform float uTime, uIntro, uSize, uPR, uPtrOn;
uniform vec2 uHome, uPtr;
varying vec3 vCol;
varying float vA;
void main(){
  vec3 p = position;
  float dHome = distance(p.xz, uHome);
  float rev = smoothstep(dHome / 46.0, dHome / 46.0 + 0.14, uIntro * 1.14);
  float w = sin(p.x * 0.36 + uTime * 0.9) * 0.5 + sin(p.z * 0.44 - uTime * 0.7 + p.x * 0.12) * 0.5;
  float ringR = fract(uTime / 3.6) * 34.0;
  float ring = exp(-pow((dHome - ringR) / 1.15, 2.0)) * (1.0 - ringR / 34.0);
  float hov = uPtrOn * smoothstep(5.5, 0.0, distance(p.xz, uPtr));
  float y = (1.0 - aLand) * w * 0.22 + aLand * (ring * 0.9 + hov * 1.5) + (1.0 - aLand) * hov * 0.35 - (1.0 - rev) * 3.0;
  vec4 mv = modelViewMatrix * vec4(p.x, y, p.z, 1.0);
  gl_Position = projectionMatrix * mv;
  float near = smoothstep(24.0, 0.0, dHome);
  vec3 sea = vec3(0.17) + w * 0.05;
  vec3 land = mix(vec3(0.42), vec3(0.72), near);
  land = mix(land, vec3(1.0), aCoast);
  vec3 lime = vec3(0.875, 0.996, 0.008);
  vec3 c = mix(sea, land, aLand);
  c = mix(c, lime, clamp(aLand * (ring * 1.25 + hov), 0.0, 1.0));
  c = mix(c, vec3(0.302), (1.0 - aLand) * hov * 0.7);
  vCol = c;
  float depth = -mv.z;
  vA = rev * mix(0.55, 1.0, aLand) * mix(1.0, 0.45, smoothstep(60.0, 130.0, depth));
  float s = uSize * mix(0.7, 1.0, aLand) * (1.0 + aLand * (ring * 0.7 + hov * 0.9));
  gl_PointSize = s * uPR * (60.0 / depth);
}`;

const FRAG = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vCol, smoothstep(0.5, 0.36, d) * vA);
}`;

export type Bay = { setScroll(p: number): void; destroy(): void };

/**
 * Mounts the map in `canvas`, keeping each town label (`[data-town="poole"]` …) over its place.
 * `still`: one frame, no loop (reduced motion).
 */
export function mountBay(canvas: HTMLCanvasElement, labels: HTMLElement[], still: boolean, host: HTMLElement = canvas): Bay | null {
  const g = grid();
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  } catch {
    flat(canvas, g);
    return null;
  }
  const pr = Math.min(devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 1, 400);
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(g.pos, 3));
  geo.setAttribute('aLand', new BufferAttribute(g.land, 1));
  geo.setAttribute('aCoast', new BufferAttribute(g.coast, 1));
  const home = toXZ(HOME);
  const U = {
    uTime: { value: still ? 1.4 : 0 }, uIntro: { value: still ? 1 : 0 }, uSize: { value: 3.1 }, uPR: { value: pr },
    uHome: { value: new Vector2(home[0], home[1]) }, uPtr: { value: new Vector2(999, 999) }, uPtrOn: { value: 0 },
  };
  const mat = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U, transparent: true, depthWrite: false });
  scene.add(new Points(geo, mat));

  const towns = labels.map((el) => {
    const [x, z] = toXZ(TOWNS[el.dataset.town || ''] || HOME);
    return { el, v: new Vector3(x, 0, z), p: new Vector3() };
  });

  // Camera: orbit round a target near Bournemouth; the pointer leans it, the scroll lifts it.
  const view = { yaw: 0, pitch: 0, scroll: 0, w: 1, h: 1, wide: true };
  const lean = { yaw: 0, pitch: 0 };
  const place = () => {
    const aspect = view.w / view.h;
    view.wide = view.w >= 900;
    const half = Math.tan((16 * Math.PI) / 180);
    const R = Math.max(view.wide ? 44 : 40, (view.wide ? 19 : 13) / (half * aspect)) * (1 - view.scroll * 0.22);
    const pitch = (view.wide ? 0.8 : 0.95) + lean.pitch + view.scroll * 0.45;
    const yaw = lean.yaw - view.scroll * 0.18;
    const tx = home[0] + (view.wide ? -8 : 2), tz = home[1] + (view.wide ? -3 : 9) - view.scroll * 6;
    camera.position.set(tx + Math.sin(yaw) * R * Math.cos(pitch), R * Math.sin(pitch), tz + Math.cos(yaw) * R * Math.cos(pitch));
    camera.lookAt(tx, 0, tz);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  };
  const labelsUpdate = () => {
    for (const t of towns) {
      t.p.copy(t.v).project(camera);
      const vis = t.p.z < 1 && Math.abs(t.p.x) < 0.96 && Math.abs(t.p.y) < 0.92;
      t.el.style.transform = `translate3d(${((t.p.x + 1) / 2) * view.w}px, ${((1 - t.p.y) / 2) * view.h}px, 0)`;
      t.el.classList.toggle('is-off', !vis);
    }
  };
  const size = () => {
    const r = canvas.getBoundingClientRect();
    view.w = Math.max(1, r.width); view.h = Math.max(1, r.height);
    renderer.setSize(view.w, view.h, false);
    place();
  };
  size();

  // Pointer: where it meets the ground, the dots rise.
  const ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3(), ndc = new Vector2();
  const target = { yaw: 0, pitch: 0, on: 0 };
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    target.yaw = -ndc.x * 0.1;
    target.pitch = ndc.y * 0.05;
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(ground, hit)) { U.uPtr.value.set(hit.x, hit.z); target.on = 1; }
  };
  const onLeave = () => { target.yaw = 0; target.pitch = 0; target.on = 0; };
  if (fine && !still) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); }

  let raf = 0, last = performance.now(), visible = true, running = false;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    U.uTime.value += dt;
    U.uIntro.value = Math.min(1, U.uIntro.value + dt / 2.4);
    const k = 1 - Math.pow(0.0015, dt);
    lean.yaw += (target.yaw - lean.yaw) * k;
    lean.pitch += (target.pitch - lean.pitch) * k;
    U.uPtrOn.value += (target.on - U.uPtrOn.value) * k;
    place();
    renderer.render(scene, camera);
    labelsUpdate();
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (running || still) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const once = () => { place(); renderer.render(scene, camera); labelsUpdate(); };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !document.hidden) start(); else stop(); });
  io.observe(canvas);
  const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
  document.addEventListener('visibilitychange', onVis);
  const ro = new ResizeObserver(() => { size(); if (!running) once(); });
  ro.observe(canvas);

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); });
  if (still) once(); else start();
  canvas.classList.add('is-on');

  return {
    setScroll(p: number) { view.scroll = p; if (!running) once(); },
    destroy() {
      stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
      geo.dispose(); mat.dispose(); renderer.dispose();
    },
  };
}

/** No WebGL: the same dots, flat, from above. */
function flat(canvas: HTMLCanvasElement, g: ReturnType<typeof grid>) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const r = canvas.getBoundingClientRect();
  const pr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = r.width * pr; canvas.height = r.height * pr;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const [hx, hz] = toXZ(HOME);
  const s = (Math.min(r.width / 60, r.height / 46)) * pr;
  const cx = canvas.width * (r.width >= 900 ? 0.66 : 0.5), cz = canvas.height * 0.62;
  for (let i = 0; i < g.count; i++) {
    const x = cx + (g.pos[i * 3] - hx) * s, z = cz + (g.pos[i * 3 + 2] - hz) * s;
    ctx.fillStyle = g.coast[i] ? '#E8E8E8' : g.land[i] ? '#4D4D4D' : '#2B2B2B';
    ctx.beginPath(); ctx.arc(x, z, 1.2 * pr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#DFFE02'; ctx.beginPath(); ctx.arc(cx, cz, 5 * pr, 0, Math.PI * 2); ctx.fill();
  canvas.classList.add('is-on', 'is-flat');
}
