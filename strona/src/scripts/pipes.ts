// The hero scene of the example plumber site: a run of copper and chrome pipework with brass rings at the joints,
// one clear pipe with water racing through it, a red stop valve that turns, and a drop that falls from an open end
// and rings out on the floor. The group leans toward the pointer and the valve turns with the scroll. Loaded lazily
// after the hero text has painted; without WebGL (or with reduced motion) the hero keeps its still SVG.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Vector3, CurvePath, LineCurve3, QuadraticBezierCurve3, TubeGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, Mesh, TorusGeometry, CylinderGeometry, SphereGeometry, PMREMGenerator,
  BufferGeometry, BufferAttribute, Points, ShaderMaterial, AdditiveBlending, DirectionalLight, PointLight, AmbientLight,
  Quaternion, Color, RingGeometry, MeshBasicMaterial, DoubleSide, ACESFilmicToneMapping, SRGBColorSpace,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface Pipes { destroy(): void; setScroll(p: number): void }

const COPPER = new Color('#d0773c');
const CHROME = new Color('#e7ecef');
const BRASS = new Color('#c9a64a');
const VALVE = new Color('#ff3b2f');
const WATER = new Color('#22d3ff');

/** An orthogonal run through the corner points, each corner rounded with radius r. */
function run(points: Vector3[], r = 0.55) {
  const path = new CurvePath<Vector3>();
  let from = points[0].clone();
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const dIn = p.clone().sub(points[i - 1]).normalize();
    const dOut = points[i + 1].clone().sub(p).normalize();
    const a = p.clone().addScaledVector(dIn, -r);
    const b = p.clone().addScaledVector(dOut, r);
    path.add(new LineCurve3(from, a));
    path.add(new QuadraticBezierCurve3(a, p.clone(), b));
    from = b;
  }
  path.add(new LineCurve3(from, points[points.length - 1].clone()));
  return path;
}

export function mountPipes(canvas: HTMLCanvasElement): Pipes {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.6, 17);

  scene.add(new AmbientLight(0xffffff, 0.25));
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(4, 8, 6); scene.add(key);
  const aqua = new PointLight(WATER, 40, 18, 2); aqua.position.set(1.5, -0.5, 3); scene.add(aqua);
  const warm = new PointLight(0xff7a2f, 26, 16, 2); warm.position.set(6, 3, 2); scene.add(warm);

  const world = new Group();
  scene.add(world);

  const copper = new MeshStandardMaterial({ color: COPPER, metalness: 1, roughness: 0.26 });
  const chrome = new MeshStandardMaterial({ color: CHROME, metalness: 1, roughness: 0.12 });
  const brass = new MeshStandardMaterial({ color: BRASS, metalness: 1, roughness: 0.32 });
  const glass = new MeshPhysicalMaterial({ color: 0xbfefff, metalness: 0, roughness: 0.05, transmission: 0.92, thickness: 0.4, ior: 1.4, transparent: true, opacity: 0.5 });
  const valveMat = new MeshStandardMaterial({ color: VALVE, metalness: 0.2, roughness: 0.35 });

  const R = 0.2;
  const V = (x: number, y: number, z = 0) => new Vector3(x, y, z);
  // Three runs: copper (comes in from the top), the clear water pipe (from the left, through the valve), chrome (down).
  const runs = [
    { path: run([V(9, 7), V(9, 2.6), V(4.2, 2.6), V(4.2, -1.2, 0), V(1.2, -1.2, 0), V(1.2, -7)]), mat: copper },
    { path: run([V(-2, 0.9, -0.8), V(2.6, 0.9, -0.8), V(2.6, 4.6, -0.8), V(7.2, 4.6, -0.8), V(7.2, -0.4, -0.8), V(11, -0.4, -0.8)]), mat: glass, water: true },
    { path: run([V(5.8, 8, 0.9), V(5.8, 1.2, 0.9), V(8.6, 1.2, 0.9), V(8.6, -2.6, 0.9), V(3.2, -2.6, 0.9), V(3.2, -4.2, 0.9)]), mat: chrome, open: true },
  ];

  const tmpQ = new Quaternion();
  const up = new Vector3(0, 1, 0);
  const rings: Mesh[] = [];
  const ringGeo = new TorusGeometry(R * 1.18, R * 0.28, 12, 32);
  const capGeo = new CylinderGeometry(R * 1.22, R * 1.22, 0.36, 32);

  runs.forEach(({ path, mat }) => {
    const tube = new Mesh(new TubeGeometry(path, 260, R, 24, false), mat);
    world.add(tube);
    // Brass fittings either side of each bend: the curves alternate line, bend, line…
    path.curves.forEach((c, i) => {
      if (!(c instanceof QuadraticBezierCurve3)) return;
      for (const t of [0, 1]) {
        const p = c.getPoint(t);
        const tan = c.getTangent(t);
        const fit = new Mesh(capGeo, brass);
        fit.position.copy(p);
        fit.quaternion.copy(tmpQ.setFromUnitVectors(up, tan));
        world.add(fit);
      }
      void i;
    });
    // Ferrule rings along the straights
    for (let k = 1; k < 8; k++) {
      const t = k / 8;
      const p = path.getPointAt(t), tan = path.getTangentAt(t);
      const ring = new Mesh(ringGeo, brass);
      ring.position.copy(p);
      ring.quaternion.copy(tmpQ.setFromUnitVectors(new Vector3(0, 0, 1), tan));
      world.add(ring);
      rings.push(ring);
    }
  });

  // Water: glowing points racing along the clear pipe
  const waterPath = runs[1].path;
  const COUNT = 420;
  const offs = new Float32Array(COUNT);
  const pos = new Float32Array(COUNT * 3);
  const jit = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    offs[i] = Math.random();
    const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * R * 0.7;
    jit[i * 3] = Math.cos(a) * rr; jit[i * 3 + 1] = Math.sin(a) * rr; jit[i * 3 + 2] = (Math.random() - 0.5) * R * 0.7;
  }
  const wGeo = new BufferGeometry();
  wGeo.setAttribute('position', new BufferAttribute(pos, 3));
  const wMat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uColor: { value: WATER }, uSize: { value: 26 * renderer.getPixelRatio() } },
    vertexShader: 'uniform float uSize; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = uSize / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 uColor; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(uColor*1.6, a*0.9); }',
  });
  world.add(new Points(wGeo, wMat));
  const LUT = 600;
  const lut = Array.from({ length: LUT }, (_, i) => waterPath.getPointAt(i / (LUT - 1)));

  // Stop valve on the clear pipe: a red wheel with four spokes on a brass body
  const valve = new Group();
  const vAt = waterPath.getPointAt(0.16);
  valve.position.copy(vAt).add(V(0, 0, 0.62));
  const body = new Mesh(new CylinderGeometry(R * 1.6, R * 1.6, 0.6, 32), brass);
  body.rotation.x = Math.PI / 2; body.position.z = -0.32;
  const wheel = new Group();
  wheel.add(new Mesh(new TorusGeometry(0.62, 0.075, 16, 48), valveMat));
  for (let s = 0; s < 4; s++) {
    const spoke = new Mesh(new CylinderGeometry(0.05, 0.05, 1.24, 12), valveMat);
    spoke.rotation.z = (s * Math.PI) / 4 * 2;
    wheel.add(spoke);
  }
  wheel.add(new Mesh(new CylinderGeometry(0.14, 0.14, 0.12, 24), brass).rotateX(Math.PI / 2));
  valve.add(body, wheel);
  world.add(valve);

  // The drop from the open chrome end, and the ring it leaves
  const end = runs[2].path.getPointAt(1);
  const drop = new Mesh(new SphereGeometry(0.13, 24, 16), new MeshPhysicalMaterial({ color: 0xaeeeff, roughness: 0, transmission: 0.9, thickness: 0.3, transparent: true, opacity: 0.85 }));
  world.add(drop);
  const splash = new Mesh(new RingGeometry(0.1, 0.16, 48), new MeshBasicMaterial({ color: WATER, transparent: true, side: DoubleSide }));
  splash.rotation.x = -Math.PI / 2;
  const floorY = end.y - 2.6;
  splash.position.set(end.x, floorY, end.z);
  world.add(splash);

  let w = 0, h = 0, mobile = false;
  function size() {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    mobile = w < 900;
    camera.fov = mobile ? 46 : 32;
    camera.updateProjectionMatrix();
    world.position.set(mobile ? -3.6 : -1.2, mobile ? 1.2 : 0, mobile ? -6 : 0);
    world.scale.setScalar(mobile ? 0.82 : 1);
  }
  size();
  const ro = new ResizeObserver(size);
  ro.observe(canvas);

  let px = 0, py = 0, tx = 0, ty = 0, scroll = 0;
  const onMove = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; };
  addEventListener('pointermove', onMove, { passive: true });

  let raf = 0, visible = true, last = performance.now(), time = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); loop(); } });
  io.observe(canvas);

  function loop() {
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    world.rotation.y = -0.32 + px * 0.16;
    world.rotation.x = 0.12 + py * 0.08 - scroll * 0.2;
    camera.position.y = 0.6 - scroll * 2.2;

    // water
    for (let i = 0; i < COUNT; i++) {
      let t = (offs[i] + time * 0.11) % 1;
      const p = lut[Math.floor(t * (LUT - 1))];
      pos[i * 3] = p.x + jit[i * 3]; pos[i * 3 + 1] = p.y + jit[i * 3 + 1]; pos[i * 3 + 2] = p.z + jit[i * 3 + 2];
      void t;
    }
    wGeo.attributes.position.needsUpdate = true;

    wheel.rotation.z = time * 0.6 + scroll * 6;
    aqua.intensity = 36 + Math.sin(time * 3) * 6;

    // drip every 2.4 s: swell, fall, ring
    const cyc = (time % 2.4) / 2.4;
    if (cyc < 0.45) {
      const s = cyc / 0.45;
      drop.position.set(end.x, end.y - 0.05 - s * 0.12, end.z);
      drop.scale.set(0.6 + s * 0.4, 0.6 + s * 0.7, 0.6 + s * 0.4);
    } else if (cyc < 0.7) {
      const s = (cyc - 0.45) / 0.25;
      drop.position.set(end.x, end.y - 0.17 - s * s * (2.6 - 0.17), end.z);
      drop.scale.set(0.85, 1.5, 0.85);
    } else drop.scale.setScalar(0.0001);
    if (cyc >= 0.7) {
      const s = (cyc - 0.7) / 0.3;
      splash.scale.setScalar(1 + s * 9);
      (splash.material as MeshBasicMaterial).opacity = 0.8 * (1 - s);
    } else (splash.material as MeshBasicMaterial).opacity = 0;

    renderer.render(scene, camera);
  }
  loop();
  canvas.classList.add('is-live');

  return {
    setScroll(p: number) { scroll = p; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener('pointermove', onMove);
      renderer.dispose(); pmrem.dispose(); env.dispose();
    },
  };
}
