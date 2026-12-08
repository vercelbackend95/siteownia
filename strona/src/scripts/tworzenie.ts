// /pl/tworzenie-stron-internetowych/: the build frame that assembles a site stage by stage, the trade and device preview,
// the Polish-to-English demo, the price odometers and the page's motion (GSAP: ScrollTrigger, SplitText, Flip,
// ScrambleText, Text), plus the three.js stack of sheets in the hero (layers.ts, loaded after the text has painted).
// The page reads fine without this file. Reduced motion: no entrance, no pinning or scrubbing; the sheets draw one
// still frame, the preview and the demo switch state without animating.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import type { Layers, LayerWords } from './layers';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, ScrambleTextPlugin, TextPlugin);

type Trade = { t: string; brand: string; h: string; p: string; s: string[] };
type Data = {
  trades: Record<string, Trade>; svcIc: Record<string, string[]>; tradeIc: Record<string, string>;
  steps: string[]; stepLabel: string;
  examples: { t: string; pl: string; h: string; p: string }[];
  msg: string; moveMsg: string; layer: LayerWords;
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const D: Data = JSON.parse($('#wd-data')?.textContent || '{}');

let layers: Layers | null = null;
let pickedTrade = '';

export function initWebDesign() {
  if (!D.steps) return;
  const build = initBuild();
  initPreview();
  initLang();
  initForm();
  initSpot();
  mountLayers();
  if (reduced) { $('[data-wd-hl]')?.classList.add('is-on'); return; }
  document.documentElement.classList.add('wd-run');
  motion(build);
}

/* SplitText masks clip at the line box; headings sit at line-height ~1, so descenders (g, y, ę) get room below. */
function room(items: Element[], split: SplitText) {
  items.forEach((el) => {
    const m = el.parentElement;
    if (m && m !== split.elements[0]) { m.style.paddingBottom = '0.14em'; m.style.marginBottom = '-0.14em'; }
  });
  return { items, revert: () => { split.revert(); } };
}

/* The stack of sheets: three.js after the first paint, so the words come first */
function mountLayers() {
  const canvas = $<HTMLCanvasElement>('[data-wd-canvas]');
  const hero = $('[data-wd-hero]');
  if (!canvas || !hero || !D.layer) return;
  const tags = $$('[data-wd-ltag]', hero);
  const go = () => import('./layers').then(({ mountLayers: mount }) => {
    layers = mount(canvas, hero, reduced, tags, D.layer);
  }).catch(() => { /* the still picture stays, the words are all there */ });
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 700 });
  else setTimeout(go, 150);
}

/* 01 · The build frame: five stages, set by the scroll (pinned on wide screens) or by the step buttons */
type Build = { set(i: number, p?: number): void; root: HTMLElement; btns: HTMLButtonElement[]; steps: HTMLElement[] } | null;
function initBuild(): Build {
  const root = $('[data-wd-build]');
  const br = $('[data-wd-br]');
  if (!root || !br) return null;
  const steps = $$('[data-wd-step]', root);
  const btns = $$<HTMLButtonElement>('[data-wd-stepb]', root);
  const stn = $('[data-wd-stn]', root);
  const stt = $('[data-wd-stt]', root);
  const bar = $('[data-wd-bbar]', root);
  let cur = -1;
  const set = (i: number, p = 1) => {
    if (i !== cur) {
      cur = i;
      br.className = br.className.replace(/\bs\d\b/g, '').trim() + ' s' + i;
      steps.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-done', k < i); });
      btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      if (stn) stn.textContent = String(i + 1).padStart(2, '0');
      if (stt) stt.textContent = D.steps[i];
    }
    bar?.style.setProperty('--p', String(Math.min(1, (i + p) / D.steps.length)));
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.wdStepb);
    const st = ScrollTrigger.getById('wd-build');
    if (st) {
      const y = st.start + (st.end - st.start) * ((i + 0.35) / D.steps.length);
      window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    } else set(i, 1);
  }));
  // With motion on, the frame starts empty and the scroll builds it; without, it shows the finished site.
  if (!reduced) set(0, 0); else set(D.steps.length - 1, 1);
  return { set, root, btns, steps };
}

/* 02 · Preview: the trade rewrites the first screen, the switch moves it between a phone and a desktop */
function initPreview() {
  const root = $('[data-wd-preview]');
  const dev = $('[data-wd-device]');
  if (!root || !dev) return;
  const brand = $('[data-wd-pv="brand"]', dev);
  const h = $('[data-wd-pv="h"]', dev);
  const p = $('[data-wd-pv="p"]', dev);
  const svc = $$('[data-wd-pvs]', dev);
  const logoIc = $('[data-wd-pvic] path', dev);
  const svcIc = $$('.pv-s i path', dev);

  $$<HTMLInputElement>('[data-wd-trade]', root).forEach((r) => r.addEventListener('change', () => {
    if (!r.checked) return;
    const k = r.value;
    const T = D.trades[k];
    if (!T) return;
    pickedTrade = T.t;
    syncMessage();
    const swap = () => {
      if (brand) brand.textContent = T.brand;
      if (h) h.textContent = T.h;
      if (p) p.textContent = T.p;
      svc.forEach((s, i) => { s.textContent = T.s[i] || ''; });
      logoIc?.setAttribute('d', D.tradeIc[k]);
      svcIc.forEach((ic, i) => ic.setAttribute('d', D.svcIc[k][i] || D.tradeIc[k]));
    };
    if (reduced) { swap(); return; }
    const parts = [brand, h, p, ...svc].filter(Boolean) as HTMLElement[];
    gsap.timeline()
      .to(parts, { autoAlpha: 0, y: -10, duration: 0.22, ease: 'power2.in', stagger: 0.02 })
      .add(swap)
      .fromTo(parts, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.05 })
      .fromTo($$('.pv-logo i, .pv-s i', dev), { scale: 0.6, rotate: -20 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.04 }, '<');
  }));

  const seg = $('[data-wd-dseg]', root);
  const btns = $$<HTMLButtonElement>('[data-wd-dev]', root);
  btns.forEach((b) => b.addEventListener('click', () => {
    const desk = b.dataset.wdDev === 'desk';
    if (dev.classList.contains('is-desk') === desk) return;
    seg?.classList.toggle('is-b', desk);
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const inner = $$('.pv-nav, .pv-hero, .pv-h, .pv-btns, .pv-svc, .pv-s, .pv-area', dev);
    if (reduced) { dev.classList.toggle('is-desk', desk); dev.classList.toggle('is-phone', !desk); return; }
    const state = Flip.getState([dev, ...inner]);
    dev.classList.toggle('is-desk', desk);
    dev.classList.toggle('is-phone', !desk);
    Flip.from(state, { duration: 0.85, ease: 'expo.inOut', nested: true, scale: false, absolute: false, props: 'borderRadius' });
  }));
}

/* 03 · Polish in, English out: the Polish line types itself, then the English page scrambles into place */
function initLang() {
  const root = $('[data-wd-lang]');
  if (!root || !D.examples) return;
  const pl = $('[data-wd-pl]', root);
  const eh = $('[data-wd-en="h"]', root);
  const ep = $('[data-wd-en="p"]', root);
  const picks = $$<HTMLButtonElement>('[data-wd-ex]', root);
  let tl: gsap.core.Timeline | null = null;
  const show = (i: number) => {
    const E = D.examples[i];
    picks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    if (reduced) { if (pl) pl.textContent = E.pl; if (eh) eh.textContent = E.h; if (ep) ep.textContent = E.p; return; }
    tl?.kill();
    tl = gsap.timeline();
    if (pl) tl.fromTo(pl, { text: '' }, { text: { value: E.pl }, duration: Math.min(1.6, E.pl.length * 0.022), ease: 'none' });
    if (eh) tl.to(eh, { scrambleText: { text: E.h, chars: 'abcdefghijklmnopqrstuvwxyz', speed: 0.6, revealDelay: 0.15 }, duration: 0.9 }, '-=0.15');
    if (ep) tl.to(ep, { scrambleText: { text: E.p, chars: 'lowerCase', speed: 0.8, revealDelay: 0.1 }, duration: 0.9 }, '<0.12');
    tl.fromTo($('.wd-arrow span', root), { x: -6 }, { x: 0, duration: 0.6, ease: 'back.out(3)' }, 0);
  };
  picks.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.wdEx))));
  // The first example plays once when the section arrives.
  if (!reduced) ScrollTrigger.create({ trigger: root, start: 'top 55%', once: true, onEnter: () => show(0) });
}

/* The form carries what the visitor picked in the preview, and says when the request is a site move */
function syncMessage() {
  const msg = $<HTMLInputElement>('[data-wd-msg]');
  const from = $('[data-wd-from]');
  const need = $<HTMLInputElement>('#order input[name="need"]:checked')?.value;
  const parts: string[] = [];
  if (need === 'other') parts.push(D.moveMsg);
  if (pickedTrade) parts.push(`${D.msg} ${pickedTrade}.`);
  if (msg) msg.value = parts.join(' ');
  if (from) from.hidden = !pickedTrade;
}
function initForm() {
  $$<HTMLInputElement>('#order input[name="need"]').forEach((r) => r.addEventListener('change', syncMessage));
}

/* A soft light that follows the pointer across the cards */
function initSpot() {
  if (!fine) return;
  $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

function motion(build: Build) {
  gsap.fromTo('[data-wd-prog]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Hero entrance: the words rise, the lime mark draws under "stron internetowych", then the lead, buttons and facts
  const h1 = $('[data-wd-h1]');
  const mark = () => $('[data-wd-hl]')?.classList.add('is-on');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (h1) {
    gsap.set(h1, { visibility: 'visible' });
    const st = SplitText.create(h1, { type: 'words', mask: 'words' });
    const split = room(st.words, st);
    tl.from(split.items, { yPercent: 110, duration: 1.2, stagger: 0.06, onComplete: () => { split.revert(); mark(); } }, 0.1);
  }
  tl.add(mark, 0.8);
  tl.from('.wd-fade', { y: 22, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.4);

  // The sheets press together into one page as the hero scrolls away
  const hero = $('[data-wd-hero]');
  if (hero) ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => layers?.setScroll(s.progress) });

  // Section headings rise line by line
  document.fonts?.ready.then(() => {
    $$('[data-wd-split]').forEach((el) => {
      const st = SplitText.create(el, { type: 'lines', mask: 'lines' });
      const s = room(st.lines, st);
      gsap.from(s.items, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%' }, onComplete: s.revert });
    });
    sayHighlight();
    ScrollTrigger.refresh();
  });

  if (build) buildScroll(build);

  // Prices roll up from zero when the cards arrive
  const odo = $$('[data-odo]');
  odo.forEach((d) => d.style.setProperty('--d', '0'));
  if (odo.length) ScrollTrigger.create({ trigger: '.wd-pc', start: 'top 80%', once: true, onEnter: () => odo.forEach((d) => d.style.setProperty('--d', d.dataset.odo || '0')) });

  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* The closing line of the language section lights up word by word with the scroll */
function sayHighlight() {
  const say = $('[data-wd-say]');
  if (!say) return;
  const st = SplitText.create(say, { type: 'words', wordsClass: 'w' });
  const words = st.words as HTMLElement[];
  ScrollTrigger.create({
    trigger: say, start: 'top 82%', end: 'bottom 48%', scrub: true,
    onUpdate: (s) => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('is-on', i < n)); },
  });
}

/* 01 · On wide, tall screens the section holds still while the scroll builds the site; elsewhere each step sets
   the stage as it reaches the middle of the screen, under the frame that sticks to the top. */
function buildScroll(b: NonNullable<Build>) {
  const pin = $('[data-wd-bpin]', b.root);
  if (!pin) return;
  const n = D.steps.length;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px) and (min-height: 700px)', () => {
    b.root.classList.add('is-pinned');
    ScrollTrigger.create({
      id: 'wd-build', trigger: pin, start: 'top top', end: '+=260%', pin: true, scrub: true, anticipatePin: 1,
      onUpdate: (s) => {
        const x = Math.min(n - 0.001, s.progress * n * 1.08);
        const i = Math.floor(x);
        b.set(i, x - i);
      },
    });
    return () => b.root.classList.remove('is-pinned');
  });
  mm.add('(max-width: 999px), (max-height: 699px)', () => {
    const triggers = b.steps.map((step, i) => ScrollTrigger.create({
      trigger: step, start: 'top 62%', end: 'bottom 62%',
      onToggle: (s) => { if (s.isActive) b.set(i, 1); },
    }));
    return () => triggers.forEach((t) => t.kill());
  });
}
