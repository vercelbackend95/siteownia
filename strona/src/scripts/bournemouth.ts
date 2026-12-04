// /en/web-design-bournemouth/: the local search demo, the price odometers and the page's motion (GSAP, ScrollTrigger,
// SplitText), plus the three.js map of the bay in the hero (bay.ts, loaded after the text has painted).
// The page reads fine without this file. Reduced motion: no entrance, no pinning or scrubbing; the map draws one still
// frame and the demo switches state without the typing.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type { Bay } from './bay';

gsap.registerPlugin(ScrollTrigger, SplitText);

type SearchData = {
  trades: string[]; towns: string[];
  ui: { near: string; bare: string; full: string };
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

let bay: Bay | null = null;

export function initBournemouth() {
  const search = initSearch();
  initSpot();
  mountMap();
  if (reduced) return;
  document.documentElement.classList.add('wb-run');
  motion(search);
}

/* The map of the bay: three.js after the first paint, so the words come first */
function mountMap() {
  const canvas = $<HTMLCanvasElement>('[data-wb-canvas]');
  const hero = $('[data-wb-hero]');
  if (!canvas || !hero) return;
  const go = () => import('./bay').then(({ mountBay }) => {
    bay = mountBay(canvas, $$('.wb-town', hero), reduced, hero);
  }).catch(() => { /* the hero stays black, the words are all there */ });
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 900 });
  else setTimeout(go, 200);
}

/* Your listing in a local search: trade, town and the state of the profile */
function initSearch() {
  const root = $('[data-wb-search]');
  const D: SearchData = JSON.parse($('#wb-data')?.textContent || '{}');
  if (!root || !D.ui) return null;
  const phone = $('[data-s-phone]', root)!;
  const q = $('[data-s-q]', root);
  const seg = $('[data-s-seg]', root);
  const segBtns = $$<HTMLButtonElement>('[data-s-state]', root);
  const alert = $('[data-s-alert]', root);
  const pins = $$('[data-s-pin]', root).filter((p) => !p.hasAttribute('data-s-you-pin'));
  const S = { trade: D.trades[0], town: D.towns[0], mode: 'bare' as 'bare' | 'full' };
  let alertT = 0, hideT = 0;

  const shuffle = () => pins.forEach((p) => {
    p.style.left = 14 + Math.random() * 72 + '%';
    p.style.top = 24 + Math.random() * 50 + '%';
  });

  const query = () => {
    if (q) q.textContent = `${S.trade.toLowerCase()} ${D.ui.near} ${S.town.toLowerCase()}`;
    const tl = $('[data-s-trade-lbl]', root), to = $('[data-s-town-lbl]', root);
    if (tl) tl.textContent = S.trade;
    if (to) to.textContent = S.town;
    if (!reduced) { phone.classList.remove('is-swap'); void phone.offsetWidth; phone.classList.add('is-swap'); shuffle(); }
  };

  const setMode = (m: 'bare' | 'full') => {
    S.mode = m;
    phone.dataset.state = m;
    seg?.classList.toggle('is-b', m === 'full');
    segBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sState === m)));
    const meta = $('[data-s-meta]', root);
    if (meta) meta.textContent = m === 'full' ? D.ui.full : D.ui.bare;
    clearTimeout(alertT); clearTimeout(hideT);
    alert?.classList.remove('is-on');
    if (m === 'full' && alert) {
      alertT = window.setTimeout(() => alert.classList.add('is-on'), reduced ? 0 : 1100);
      hideT = window.setTimeout(() => alert.classList.remove('is-on'), reduced ? 4000 : 4300);
    }
  };

  $$<HTMLInputElement>('[data-s-trade]', root).forEach((i) => i.addEventListener('change', () => { S.trade = i.value; root.dataset.touched = '1'; query(); }));
  $$<HTMLInputElement>('[data-s-town]', root).forEach((i) => i.addEventListener('change', () => { S.town = i.value; root.dataset.touched = '1'; query(); }));
  segBtns.forEach((b) => b.addEventListener('click', () => { root.dataset.touched = '1'; setMode(b.dataset.sState === 'full' ? 'full' : 'bare'); }));
  setMode('bare');
  return { root, setMode };
}

/* A soft light that follows the pointer across each price card */
function initSpot() {
  if (!fine) return;
  $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

function motion(search: ReturnType<typeof initSearch>) {
  // Scroll progress
  gsap.fromTo('[data-wb-prog]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Hero entrance: the words rise, Bournemouth lands last, the facts and buttons follow
  const h1 = $('[data-wb-h1]');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (h1) {
    gsap.set(h1, { visibility: 'visible' });
    const split = SplitText.create(h1, { type: 'words', mask: 'words' });
    tl.from(split.words, { yPercent: 110, duration: 1.2, stagger: 0.06, onComplete: () => split.revert() }, 0.1);
  }
  tl.from('.wb-fade', { y: 22, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.35);

  // The map lifts away as the hero scrolls out
  const hero = $('[data-wb-hero]');
  if (hero) ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => bay?.setScroll(s.progress) });

  // Towns band: steady drift that speeds up and turns with the scroll
  const mq = gsap.to('[data-wb-mq]', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  mq.totalTime(40 * 40);
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      const boost = s.direction * (1 + Math.min(Math.abs(s.getVelocity()) / 350, 6));
      gsap.timeline().to(mq, { timeScale: boost, duration: 0.2, overwrite: true }).to(mq, { timeScale: s.direction, duration: 1.2 });
    },
  });

  // Section headings rise line by line
  document.fonts?.ready.then(() => {
    $$('[data-wb-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.from(s.lines, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%' }, onComplete: () => s.revert() });
    });
    ScrollTrigger.refresh();
  });

  // Cards and the form rise in as they arrive; a jump past them still shows them
  const rv = $$('[data-rv]');
  gsap.set(rv, { y: 48, autoAlpha: 0 });
  const show = (b: Element[]) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true, clearProps: 'transform,opacity,visibility' });
  ScrollTrigger.batch(rv, { start: 'top 90%', onEnter: show, onLeave: show, onEnterBack: show });

  // The search demo sets the profile up on its own once, unless someone has already touched it
  if (search) ScrollTrigger.create({ trigger: search.root, start: 'top 45%', once: true, onEnter: () => { if (!search.root.dataset.touched) setTimeout(() => { if (!search.root.dataset.touched) search.setMode('full'); }, 900); } });

  included();
  statement();

  // Prices roll up from zero when the cards arrive
  const odo = $$('[data-odo]');
  odo.forEach((d) => d.style.setProperty('--d', '0'));
  if (odo.length) ScrollTrigger.create({ trigger: '.wb-pc', start: 'top 80%', once: true, onEnter: () => odo.forEach((d) => d.style.setProperty('--d', d.dataset.odo || '0')) });

  // Brief to launch: the line draws with the scroll and each step lights up as it passes
  const tlEl = $('[data-tl]');
  if (tlEl) {
    gsap.fromTo('[data-tl-line]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: tlEl, start: 'top 78%', end: 'top 30%', scrub: 0.6 } });
    $$('[data-step]', tlEl).forEach((el, i) => ScrollTrigger.create({
      trigger: tlEl, start: `top ${78 - i * 14}%`,
      onEnter: () => el.classList.add('on'), onLeaveBack: () => el.classList.remove('on'),
    }));
  }

  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* What every website includes: on wide screens the section pins and the four panels pass sideways */
function included() {
  const sec = $('[data-wb-inc]');
  const pin = $('[data-wb-pin]');
  const track = $('[data-wb-track]');
  if (!sec || !pin || !track) return;
  const panels = $$('[data-wb-panel]', track);
  const count = $('[data-wb-count]');
  const pad = (n: number) => String(n).padStart(2, '0');

  // The small pictures inside each panel play as their panel arrives.
  const play = (panel: Element) => {
    const build = $$('[data-build]', panel), bub = $$('[data-bub]', panel), bars = $$('[data-bar]', panel);
    const t = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    if (build.length) t.from(build, { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0);
    if (bub.length) t.from(bub, { y: 18, autoAlpha: 0, scale: 0.94, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.4 }, 0);
    if (bars.length) t.from(bars, { scaleX: 0, duration: 1.2, stagger: 0.14 }, 0);
    return t;
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px)', () => {
    const dist = () => track.scrollWidth - document.documentElement.clientWidth;
    const move = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => { if (count) count.textContent = pad(Math.min(panels.length, 1 + Math.floor(s.progress * panels.length * 0.999))); },
      },
    });
    gsap.fromTo('[data-wb-rail]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), scrub: 0.8, invalidateOnRefresh: true } });
    panels.forEach((p, i) => {
      const t = play(p);
      if (i === 0) ScrollTrigger.create({ trigger: pin, start: 'top 60%', once: true, onEnter: () => t.play() });
      else ScrollTrigger.create({ trigger: p, containerAnimation: move, start: 'left 70%', once: true, onEnter: () => t.play() });
      // Panels lean in slightly as they cross the middle.
      gsap.fromTo(p, { scale: 0.94, opacity: 0.55 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: move, start: 'left right', end: 'left 45%', scrub: true } });
    });
  });
  mm.add('(max-width: 999px)', () => {
    panels.forEach((p) => { const t = play(p); ScrollTrigger.create({ trigger: p, start: 'top 75%', once: true, onEnter: () => t.play() }); });
  });
}

/* Based in Bournemouth: each word lights up as the paragraph passes the middle of the screen */
function statement() {
  const say = $('[data-wb-say]');
  if (!say) return;
  const words = $$('.w', say);
  const marks = $$('.m', say);
  let lit = -1;
  ScrollTrigger.create({
    trigger: say, start: 'top 78%', end: 'bottom 42%', scrub: true,
    onUpdate: (s) => {
      const n = Math.round(s.progress * words.length);
      if (n === lit) return;
      lit = n;
      words.forEach((w, i) => w.classList.toggle('on', i < n));
      marks.forEach((m) => m.classList.toggle('on', $$('.w', m).every((w) => w.classList.contains('on'))));
    },
    // A jump past it (a #prices link, a reload lower down) leaves it read.
    onLeave: () => { lit = words.length; words.forEach((w) => w.classList.add('on')); marks.forEach((m) => m.classList.add('on')); },
  });
}
