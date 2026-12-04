// The hero of the Google Business Profile page: a street grid seen from above at an angle, a field of grey map pins
// that grow out of it in a wave, and one lime pin with an ink outline that drops in last and sends rings across the
// ground. Pins near the pointer rise; the pointer also leans the camera, and the scroll pulls it in. Brand colours only
// (#FFFFFF ground, #E8E8E8 streets, #D4D4D4 / #8C8C8C pins, #DFFE02 + #000000 for yours). Loaded lazily after the
// hero text has painted; without WebGL the page keeps the still SVG drawn under the canvas.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, LatheGeometry, Vector2,
  Vector3, InstancedMesh, MeshLambertMaterial, MeshBasicMaterial, Mesh, Object3D, PlaneGeometry, CircleGeometry,
  RingGeometry, BackSide, Raycaster, Plane, Group, DynamicDrawUsage,
} from 'three';

export type Pins = { setScroll(p: number): void; destroy(): void };

const N = 70;            // grey pins
const SPREAD = 30;       // how far the field reaches
const LAND = 1.05;       // seconds before your pin starts to drop
const DROP = 0.85;       // how long the drop takes

// Seeded, so every visit sees the same town.
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** A map pin, turned on a lathe: a cone from the tip to a sphere, tangent where they meet. Tip at y = 0, ~2.15 tall. */
function pinGeometry() {
  const c = 1.6, r = 0.55;
  const yt = c - (r * r) / c, rt = r * Math.sqrt(1 - (r * r) / (c * c));
  const pts = [new Vector2(0, 0), new Vector2(rt, yt)];
  const a0 = Math.atan2(yt - c, rt);
  for (let i = 1; i <= 18; i++) {
    const a = a0 + ((Math.PI / 2 - a0) * i) / 18;
    pts.push(new Vector2(i === 18 ? 0 : r * Math.cos(a), c + r * Math.sin(a)));
  }
  return new LatheGeometry(pts, 36);
}

const easeBack = (t: number) => { const s = 1.9; t -= 1; return t * t * ((s + 1) * t + s) + 1; };
const easeBounce = (t: number) => {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};

/**
 * Mounts the field in `canvas`. `host` takes the pointer. `onPin(x, y, on)` gets the screen position (px, in the
 * canvas) of the top of your pin every frame, for the listing card beside it. `still`: one finished frame, no loop.
 */
export function mountPins(canvas: HTMLCanvasElement, host: HTMLElement, still: boolean, onPin: (x: number, y: number, on: boolean) => void): Pins | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const pr = Math.min(devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0xffffff, 1);

  const scene = new Scene();
  scene.background = new Color(0xffffff);
  scene.fog = new Fog(0xffffff, 30, 62);
  const camera = new PerspectiveCamera(30, 1, 1, 200);

  scene.add(new HemisphereLight(0xffffff, 0xd4d4d4, 2.1));
  const sun = new DirectionalLight(0xffffff, 1.5);
  sun.position.set(-6, 14, 8);
  scene.add(sun);

  // Streets: one instanced strip, scaled and turned into every road.
  const roads: { x: number; z: number; len: number; w: number; rot: number }[] = [];
  for (let x = -44; x < 44; x += 3.4 + rnd() * 4) roads.push({ x, z: 0, len: 110, w: rnd() > 0.82 ? 0.62 : 0.3, rot: 0 });
  for (let z = -44; z < 44; z += 3.4 + rnd() * 4) roads.push({ x: 0, z, len: 110, w: rnd() > 0.82 ? 0.62 : 0.3, rot: Math.PI / 2 });
  roads.push({ x: 4, z: -2, len: 120, w: 0.95, rot: 0.62 }, { x: -10, z: 6, len: 120, w: 0.8, rot: -0.9 });
  const roadGeo = new PlaneGeometry(1, 1);
  roadGeo.rotateX(-Math.PI / 2);
  const roadMat = new MeshBasicMaterial({ color: 0xe8e8e8 });
  const roadMesh = new InstancedMesh(roadGeo, roadMat, roads.length);
  const o = new Object3D();
  roads.forEach((r, i) => {
    o.position.set(r.x, 0, r.z);
    o.rotation.set(0, r.rot, 0);
    o.scale.set(r.w, 1, r.len);
    o.updateMatrix();
    roadMesh.setMatrixAt(i, o.matrix);
  });
  scene.add(roadMesh);

  // Grey pins: everyone else in the search.
  const geo = pinGeometry();
  const greyMat = new MeshLambertMaterial({ color: 0xffffff });
  const greys = new InstancedMesh(geo, greyMat, N);
  greys.instanceMatrix.setUsage(DynamicDrawUsage);
  const shadowGeo = new CircleGeometry(0.62, 28);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.08, depthWrite: false });
  const shadows = new InstancedMesh(shadowGeo, shadowMat, N);
  shadows.instanceMatrix.setUsage(DynamicDrawUsage);
  const P: { x: number; z: number; s: number; d: number; lift: number }[] = [];
  const tint = new Color();
  while (P.length < N) {
    const a = rnd() * Math.PI * 2, d = 3.4 + Math.pow(rnd(), 0.75) * SPREAD;
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.8;
    if (P.some((p) => Math.hypot(p.x - x, p.z - z) < 2)) continue;
    P.push({ x, z, s: 0.72 + rnd() * 0.3, d, lift: 0 });
    greys.setColorAt(P.length - 1, tint.set(rnd() > 0.78 ? 0x8c8c8c : 0xd4d4d4));
  }
  scene.add(shadows, greys);

  // Yours: lime with an ink outline (the back faces of a slightly larger copy), its rings and its shadow.
  const you = new Group();
  const youMat = new MeshLambertMaterial({ color: 0xdffe02, emissive: 0xdffe02, emissiveIntensity: 0.38 });
  const youMesh = new Mesh(geo, youMat);
  const lineGeo = pinGeometry();
  lineGeo.scale(1.07, 1.045, 1.07);
  lineGeo.translate(0, -0.05, 0);
  const lineMat = new MeshBasicMaterial({ color: 0x000000, side: BackSide });
  you.add(new Mesh(lineGeo, lineMat), youMesh);
  you.scale.setScalar(1.75);
  scene.add(you);
  const youShadow = new Mesh(new CircleGeometry(1.05, 40).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14, depthWrite: false }));
  youShadow.position.y = 0.01;
  scene.add(youShadow);
  const ringGeo = new RingGeometry(0.94, 1, 72).rotateX(-Math.PI / 2);
  const rings = [0, 1].map(() => {
    const m = new Mesh(ringGeo, new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthWrite: false }));
    m.position.y = 0.02;
    scene.add(m);
    return m;
  });

  // Camera: orbit round your pin; setViewOffset puts it where the layout wants it on screen.
  const view = { w: 1, h: 1, wide: true, scroll: 0 };
  const lean = { yaw: 0, pitch: 0 }, target = { yaw: 0, pitch: 0 };
  const place = () => {
    const pitch = 0.9 + lean.pitch + view.scroll * 0.32;
    const yaw = 0.42 + lean.yaw + view.scroll * 0.2;
    const R = (view.wide ? 36 : 40) * (1 - view.scroll * 0.3);
    camera.position.set(Math.sin(yaw) * R * Math.cos(pitch), R * Math.sin(pitch), Math.cos(yaw) * R * Math.cos(pitch));
    camera.lookAt(0, 1.2, 0);
    // Wide: right of the words. Tablet: top right, clear of the copy. Phone: centred in the map band the CSS leaves
    // above the words (the pin's foot ~190px down the hero).
    const phone = view.w < 700;
    const fx = view.wide ? 0.7 : phone ? 0.5 : 0.76;
    const fy = view.wide ? 0.5 : phone ? Math.min(0.3, 190 / view.h) : 0.32;
    camera.setViewOffset(view.w, view.h, (0.5 - fx) * view.w, (0.5 - fy) * view.h, view.w, view.h);
    camera.aspect = view.w / view.h;
    camera.updateProjectionMatrix();
  };
  const size = () => {
    const r = canvas.getBoundingClientRect();
    view.w = Math.max(1, r.width); view.h = Math.max(1, r.height);
    view.wide = view.w > 1100;
    renderer.setSize(view.w, view.h, false);
    place();
  };
  size();

  // Pointer: where it meets the ground, pins rise.
  const ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3(), ndc = new Vector2();
  const ptr = { x: 999, z: 999, on: 0, aim: 0 };
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    target.yaw = -ndc.x * 0.09;
    target.pitch = ndc.y * 0.04;
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(ground, hit)) { ptr.x = hit.x; ptr.z = hit.z; ptr.aim = 1; }
  };
  const onLeave = () => { target.yaw = 0; target.pitch = 0; ptr.aim = 0; };
  if (fine && !still) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); }

  const head = new Vector3();
  let t = still ? 99 : 0;
  const draw = (dt: number) => {
    t += dt;
    const k = 1 - Math.pow(0.002, dt);
    lean.yaw += (target.yaw - lean.yaw) * k;
    lean.pitch += (target.pitch - lean.pitch) * k;
    ptr.on += (ptr.aim - ptr.on) * k;
    place();

    // The wave: each grey pin grows a moment after the one nearer the middle.
    for (let i = 0; i < N; i++) {
      const p = P[i];
      const g = Math.min(1, Math.max(0, (t - 0.15 - p.d * 0.028) / 0.6));
      const grow = g <= 0 ? 0 : easeBack(g);
      const near = Math.max(0, 1 - Math.hypot(p.x - ptr.x, p.z - ptr.z) / 6) * ptr.on;
      p.lift += (near * near * 1.4 - p.lift) * k;
      const s = p.s * grow * (1 + p.lift * 0.12);
      o.position.set(p.x, p.lift, p.z);
      o.rotation.set(0, 0, 0);
      o.scale.set(s, s, s);
      o.updateMatrix();
      greys.setMatrixAt(i, o.matrix);
      o.position.set(p.x, 0.01, p.z);
      const sh = grow * p.s * Math.max(0.35, 1 - p.lift * 0.35);
      o.scale.set(sh, 1, sh);
      o.updateMatrix();
      shadows.setMatrixAt(i, o.matrix);
    }
    greys.instanceMatrix.needsUpdate = true;
    shadows.instanceMatrix.needsUpdate = true;

    // Your pin drops, bounces, and the rings go out.
    const dq = Math.min(1, Math.max(0, (t - LAND) / DROP));
    const y = dq <= 0 ? 40 : (1 - easeBounce(dq)) * 9;
    you.position.y = y + (still ? 0 : Math.sin(Math.max(0, t - LAND - DROP) * 1.6) * 0.12);
    you.visible = dq > 0;
    youShadow.scale.setScalar(Math.max(0.2, 1 - y / 10));
    youShadow.visible = dq > 0;
    const landed = t - LAND - DROP;
    rings.forEach((m, i) => {
      if (landed < 0) { (m.material as MeshBasicMaterial).opacity = 0; return; }
      const f = still ? 0.35 + i * 0.3 : ((landed / 2.6) + i * 0.5) % 1;
      m.scale.setScalar(1.3 + f * 8);
      (m.material as MeshBasicMaterial).opacity = 0.4 * (1 - f);
    });

    renderer.render(scene, camera);
    head.set(0, you.position.y + 2.25 * 1.75, 0).project(camera);
    const vis = head.z < 1 && Math.abs(head.x) < 1 && Math.abs(head.y) < 1;
    onPin(((head.x + 1) / 2) * view.w, ((1 - head.y) / 2) * view.h, vis && landed > 0.15);
  };

  let raf = 0, last = performance.now(), visible = true, running = false;
  // Real elapsed time (a slow device still lands the pin on time), capped so a tab coming back does not jump.
  const frame = (now: number) => {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    draw(dt);
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (running || still) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const once = () => draw(0);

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
      [geo, lineGeo, roadGeo, shadowGeo, ringGeo].forEach((g) => g.dispose());
      [greyMat, youMat, lineMat, roadMat, shadowMat].forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
