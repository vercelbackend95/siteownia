// /wizytowka-google/ and /en/google-business-profile-setup/: the profile check, the ranking-factor filter, the video
// verification viewfinder, the price odometers and the page's motion (GSAP, ScrollTrigger, SplitText, Flip), plus the
// three.js field of pins in the hero (pins.ts, loaded after the text has painted).
// The page reads fine without this file. Reduced motion: no entrance, no pinning or scrubbing; the pins draw one still
// frame, the check and the filter switch state without animating.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import type { Pins } from './pins';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

type Data = { keys: string[]; weights: Record<string, number>; titles: Record<string, string>; msg: string; complete: string; send: string; cta: string };

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

let pins: Pins | null = null;

export function initGbp() {
  initCheck();
  initFactors();
  const verify = initVerify();
  initSpot();
  mountPins();
  if (reduced) { $('[data-gb-hl]')?.classList.add('is-on'); return; }
  document.documentElement.classList.add('gb-run');
  motion(verify);
}

/* A SplitText mask clips at the line box, and the headings sit at line-height ~1, so j, y, g and ę lose their tails
   while they rise. Each mask gets room below the baseline, taken back with a negative margin so nothing moves. */
function room(items: Element[], split: SplitText) {
  items.forEach((el) => {
    const m = el.parentElement;
    if (m && m !== split.elements[0]) { m.style.paddingBottom = '0.14em'; m.style.marginBottom = '-0.14em'; }
  });
  return { items, revert: () => { split.revert(); } };
}

/* The field of pins: three.js after the first paint, so the words come first */
function mountPins() {
  const canvas = $<HTMLCanvasElement>('[data-gb-canvas]');
  const hero = $('[data-gb-hero]');
  const card = $('[data-gb-pcard]');
  if (!canvas || !hero) return;
  // Sizes read once and on resize, never in the frame loop (that would force a layout every frame).
  let cardW = 244, heroW = hero.clientWidth;
  const measure = () => { cardW = card?.offsetWidth || 244; heroW = hero.clientWidth; };
  new ResizeObserver(measure).observe(hero);
  const onPin =(x: number, y: number, on: boolean) => {
    if (!card) return;
    // To the right of the pin; to its left when the right edge would cut the card off (tablet widths).
    const left = x + 34 + cardW > heroW - 16 ? x - 34 - cardW : x + 34;
    card.style.transform = `translate3d(${left.toFixed(1)}px, ${(y - 30).toFixed(1)}px, 0)`;
    card.classList.toggle('is-on', on);
  };
  const go = () => import('./pins').then(({ mountPins: mount }) => {
    pins = mount(canvas, hero, reduced, onPin);
  }).catch(() => { /* the still picture stays, the words are all there */ });
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 700 });
  else setTimeout(go, 150);
}

/* 01 · The profile check: each switch fills the phone, the score and the list of what is missing */
function initCheck() {
  const root = $('[data-gb-check]');
  const D: Data = JSON.parse($('#gb-data')?.textContent || '{}');
  if (!root || !D.keys) return;
  const inputs = $$<HTMLInputElement>('[data-ck]', root);
  const phone = $('[data-gb-phone]', root);
  const scoreEl = $('[data-gb-score]', root);
  const ring = $<SVGCircleElement>('[data-gb-ring]', root);
  const list = $('[data-gb-missing]', root);
  const done = $('[data-gb-done]', root);
  const msg = $<HTMLInputElement>('[data-gb-msg]');
  const from = $('[data-gb-from]');
  const mScore = $('[data-gb-mscore]', root);
  const mBar = $('[data-gb-mbar]', root);
  const C = 2 * Math.PI * 52;
  const shown = { v: Number(scoreEl?.textContent || 0) };

  const missing = () => inputs.filter((i) => !i.checked).map((i) => i.value);
  const update = () => {
    const off = missing();
    const score = D.keys.reduce((s, k) => s + (off.includes(k) ? 0 : D.weights[k]), 0);
    D.keys.forEach((k) => phone?.classList.toggle('has-' + k, !off.includes(k)));
    if (ring) ring.style.strokeDashoffset = (C * (1 - score / 100)).toFixed(1);
    mBar?.style.setProperty('--p', String(score / 100));
    const paint = (v: number) => { const t = String(Math.round(v)); if (scoreEl) scoreEl.textContent = t; if (mScore) mScore.textContent = t; };
    if (reduced) paint(score);
    else gsap.to(shown, { v: score, duration: 0.8, ease: 'expo.out', overwrite: true, onUpdate: () => paint(shown.v) });
    if (list) list.replaceChildren(...off.map((k) => Object.assign(document.createElement('li'), { textContent: D.titles[k] })));
    if (done) done.hidden = off.length > 0;
    root.classList.toggle('is-full', !off.length);
    const bt = $('[data-gb-order-t]', root);
    if (bt) bt.textContent = off.length ? D.send : D.cta;
    if (msg && msg.value) msg.value = message(off);
  };
  const message = (off: string[]) => off.length ? `${D.msg} ${off.map((k) => D.titles[k]).join('; ')}.` : D.complete;

  inputs.forEach((i) => i.addEventListener('change', update));
  $('[data-gb-order]', root)?.addEventListener('click', () => {
    if (msg) msg.value = message(missing());
    if (from) from.hidden = false;
    const need = $<HTMLInputElement>('#order input[name="need"][value="gbp"]');
    if (need) need.checked = true;
  });
  update();
}

/* 04 · Ranking factors: show all ten, or only the ones that can be set. Flip slides the rows into place. */
function initFactors() {
  const seg = $('[data-gb-fseg]');
  const fac = $('[data-gb-fac]');
  if (!seg || !fac) return;
  const btns = $$<HTMLButtonElement>('[data-gb-fmode]', seg);
  btns.forEach((b) => b.addEventListener('click', () => {
    const mine = b.dataset.gbFmode === 'mine';
    if (fac.classList.contains('is-mine') === mine) return;
    seg.classList.toggle('is-b', mine);
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const rows = $$('[data-gb-f]', fac);
    if (reduced) { fac.classList.toggle('is-mine', mine); ScrollTrigger.refresh(); return; }
    const state = Flip.getState(rows);
    fac.classList.toggle('is-mine', mine);
    Flip.from(state, {
      duration: 0.7, ease: 'expo.inOut', absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'expo.out', delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.25 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }));
}

/* 03 · Video verification: three shots in a viewfinder. Buttons pick a shot; on wide screens the scroll runs the take. */
type Verify = { set(i: number, p?: number): void; root: HTMLElement; vf: HTMLElement; btns: HTMLButtonElement[] } | null;
function initVerify(): Verify {
  const root = $('[data-gb-verify]');
  const vf = $('[data-gb-vf]');
  if (!root || !vf) return null;
  const items = $$('[data-gb-shot]', root);
  const btns = $$<HTMLButtonElement>('[data-gb-shotb]', root);
  const bars = $$('[data-gb-vbar]', root);
  const tc = $('[data-gb-tc]', root);
  const cnt = $('[data-gb-cnt]', root);
  const STARTS = [0, 35, 70], LEN = 35;
  let cur = -1;
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const set = (i: number, p = 1) => {
    if (i !== cur) {
      cur = i;
      vf.dataset.shot = String(i);
      items.forEach((it, k) => it.classList.toggle('is-on', k === i));
      btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      if (cnt) cnt.textContent = String(i + 1);
    }
    bars.forEach((b, k) => b.style.setProperty('--p', String(k < i ? 1 : k === i ? p : 0)));
    if (tc) tc.textContent = fmt(STARTS[i] + LEN * p);
  };
  set(0, 0);
  btns.forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.gbShotb);
    const st = ScrollTrigger.getById('gb-verify');
    if (st) {
      const y = st.start + (st.end - st.start) * ((i + 0.08) / 3);
      window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    } else set(i, 1);
  }));
  return { set, root, vf, btns };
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

function motion(verify: Verify) {
  // Scroll progress
  gsap.fromTo('[data-gb-prog]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Hero entrance: the words rise, the lime mark draws under "Google", then the lead, buttons and facts
  const h1 = $('[data-gb-h1]');
  // Queried fresh each time: SplitText's revert puts the original markup back, so a held reference (and a class
  // added to it mid-entrance) can be lost.
  const mark = () => $('[data-gb-hl]')?.classList.add('is-on');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (h1) {
    gsap.set(h1, { visibility: 'visible' });
    const st = SplitText.create(h1, { type: 'words', mask: 'words' });
    const split = room(st.words, st);
    tl.from(split.items, { yPercent: 110, duration: 1.2, stagger: 0.06, onComplete: () => { split.revert(); mark(); } }, 0.1);
  }
  tl.add(mark, 0.75);
  tl.from('.gb-fade', { y: 22, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.4);

  // The field of pins pulls in as the hero scrolls away
  const hero = $('[data-gb-hero]');
  if (hero) ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => pins?.setScroll(s.progress) });

  // Section headings rise line by line
  document.fonts?.ready.then(() => {
    $$('[data-gb-split]').forEach((el) => {
      const st = SplitText.create(el, { type: 'lines', mask: 'lines' });
      const s = room(st.lines, st);
      gsap.from(s.items, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%' }, onComplete: s.revert });
    });
    ScrollTrigger.refresh();
  });

  stack();
  if (verify) verifyScroll(verify);

  // The closing line of the factors rises word by word when it arrives
  const say = $('[data-gb-say]');
  if (say) {
    const st = SplitText.create(say, { type: 'words', mask: 'words' });
    const s = room(st.words, st);
    gsap.from(s.items, { yPercent: 105, duration: 1, ease: 'expo.out', stagger: 0.035, scrollTrigger: { trigger: say, start: 'top 85%' }, onComplete: s.revert });
  }

  // Prices roll up from zero when the cards arrive
  const odo = $$('[data-odo]');
  odo.forEach((d) => d.style.setProperty('--d', '0'));
  if (odo.length) ScrollTrigger.create({ trigger: '.gb-pc', start: 'top 80%', once: true, onEnter: () => odo.forEach((d) => d.style.setProperty('--d', d.dataset.odo || '0')) });

  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* 02 · Six parts: each card sticks under the last one; the one below it settles back as it is covered, and the
   small picture on a card plays once as the card arrives. */
function stack() {
  const cards = $$('[data-gb-card]');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.94, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${96 + (i + 1) * 14}px`, scrub: true, invalidateOnRefresh: true },
      });
    });
  });
  cards.forEach((card) => {
    const t = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    const parts = $$('[data-pl]', card);
    if (parts.length) t.from(parts, { y: 18, autoAlpha: 0, scale: 0.96, duration: 0.9, stagger: 0.09 }, 0.1);
    const mods = $$('.v-qr .md rect', card);
    if (mods.length) t.from(mods, { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: { each: 0.0025, from: 'random' } }, 0);
    ScrollTrigger.create({ trigger: card, start: 'top 72%', once: true, onEnter: () => t.play() });
    // The seal turns with the scroll, never on its own.
    const seal = $('.v-seal svg', card);
    if (seal) gsap.fromTo(seal, { rotation: -40 }, { rotation: 140, ease: 'none', transformOrigin: '50% 50%', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

/* 03 · On wide, tall enough screens the section holds still while the scroll runs the take through three shots */
function verifyScroll(v: NonNullable<Verify>) {
  const pin = $('[data-gb-vpin]', v.root);
  if (!pin) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px) and (min-height: 700px)', () => {
    v.root.classList.add('is-pinned');
    ScrollTrigger.create({
      id: 'gb-verify', trigger: pin, start: 'top top', end: '+=180%', pin: true, scrub: true, anticipatePin: 1,
      onUpdate: (s) => {
        const x = Math.min(2.999, s.progress * 3);
        const i = Math.floor(x);
        v.set(i, x - i);
      },
    });
    return () => v.root.classList.remove('is-pinned');
  });
}
