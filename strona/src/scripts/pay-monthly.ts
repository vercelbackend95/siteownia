// /en/pay-monthly-website/: the first-year scrubber, the plan toggle and the page's motion (GSAP, ScrollTrigger,
// SplitText). The page reads fine without this file; the scrubber and toggle then show their first state.
// Reduced motion: no entrance, no scroll effects; the scrubber jumps straight to payment 12.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

type YearData = {
  setup: number; with: number; without: number; code: number; months: number;
  story: [number, string, string][]; yours: string; inMonths: string; label: string;
  plans: Record<string, { with: number; without: number }>;
  subWith: string; subWithout: string; firstWith: string; firstWithout: string;
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Sets each odometer column in `cols` to the digits of n (left-padded with zeros to the column count). */
function roll(cols: HTMLElement[], n: number) {
  const s = String(n).padStart(cols.length, '0');
  cols.forEach((el, i) => el.style.setProperty('--d', s[i]));
}

export function initPayMonthly() {
  const D: YearData = JSON.parse($('#pm-data')?.textContent || '{}');
  const year = initYear(D);
  initPlans(D);
  initSpot();
  if (reduced) { year?.set(D.code); return; }
  document.documentElement.classList.add('pm-run');
  motion(year);
}

/* The first year: 18 months, a story line per month, paid-so-far, ownership at payment 12 */
function initYear(D: YearData) {
  const root = $('[data-pm-year]');
  if (!root || !D.months) return null;
  const cells = $$<HTMLButtonElement>('.pm-cell', root);
  const nums = $$('.pm-nums span', root);
  const range = $<HTMLInputElement>('[data-y="range"]', root);
  const story = $('.pm-story', root);
  const out = (k: string) => $(`[data-y="${k}"]`, root);
  const odo = $$('[data-odo-month]', root);
  let month = 1;
  let tween: gsap.core.Tween | null = null;

  const set = (m: number) => {
    m = Math.max(1, Math.min(D.months, m));
    const prev = month;
    month = m;
    cells.forEach((c, i) => {
      const n = i + 1;
      const dist = m >= prev ? n - prev : prev - n;
      c.style.setProperty('--dl', Math.max(0, Math.min(dist, 12)) * 35 + 'ms');
      c.classList.toggle('fill', n <= m);
      c.setAttribute('aria-pressed', String(n === m));
    });
    nums.forEach((s, i) => s.classList.toggle('on', i + 1 === m));
    if (range) range.value = String(m);
    roll(odo, m);
    const row = [...D.story].reverse().find(([from]) => m >= from) || D.story[0];
    const title = out('title'), text = out('text');
    if (title && title.textContent !== row[1]) {
      title.textContent = row[1];
      if (text) text.textContent = row[2];
      if (story && !reduced) { story.classList.remove('is-swap'); void story.offsetWidth; story.classList.add('is-swap'); }
    }
    const paid = D.setup + D.with * Math.min(m, D.code) + D.without * Math.max(0, m - D.code);
    const p = out('paid'), now = out('now'), owner = out('owner'), sr = out('sr');
    if (p) p.textContent = String(paid);
    if (now) now.textContent = String(m <= D.code ? D.with : D.without);
    if (owner) {
      owner.textContent = m >= D.code ? D.yours : D.inMonths.replace('{n}', String(D.code - m));
      owner.classList.toggle('is-yours', m >= D.code);
    }
    if (sr) sr.textContent = `${D.label} ${m}`;
  };

  const user = (m: number) => { tween?.kill(); tween = null; root.dataset.touched = '1'; set(m); };
  cells.forEach((c) => c.addEventListener('click', () => user(Number(c.dataset.m))));
  range?.addEventListener('input', () => user(Number(range.value)));

  const play = () => {
    if (reduced) { set(D.code); return; }
    tween?.kill();
    const o = { m: 1 };
    set(1);
    tween = gsap.to(o, { m: D.code, duration: 3.6, ease: 'power2.inOut', delay: 0.25, onUpdate: () => set(Math.round(o.m)), onComplete: () => { tween = null; } });
  };
  $('[data-y="play"]', root)?.addEventListener('click', () => { root.dataset.touched = '1'; play(); });

  return { set, play, root };
}

/* Plans: with a website or for the site you already have. Prices roll; the form learns the choice. */
function initPlans(D: YearData) {
  const seg = $('[data-seg]');
  if (!seg || !D.plans) return;
  const btns = $$<HTMLButtonElement>('button[data-site]', seg);
  const mode = $<HTMLInputElement>('[data-h="mode"]');
  const pick = (withSite: boolean) => {
    seg.classList.toggle('is-b', !withSite);
    btns.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.site === 'with') === withSite)));
    Object.entries(D.plans).forEach(([id, p]) => {
      const price = withSite ? p.with : p.without;
      roll($$(`[data-odo-plan="${id}"]`), price);
      const sr = $(`[data-price-sr="${id}"]`);
      if (sr) sr.textContent = `£${price} a month`;
    });
    $$('[data-plan-sub]').forEach((el) => { el.textContent = withSite ? D.subWith : D.subWithout; });
    const first = $('[data-plan-first]');
    if (first) first.textContent = withSite ? D.firstWith : D.firstWithout;
    if (mode) mode.value = withSite ? 'with' : 'without';
  };
  btns.forEach((b) => b.addEventListener('click', () => pick(b.dataset.site === 'with')));

  const plan = $<HTMLInputElement>('[data-h="plan"]');
  $$('[data-plan-pick]').forEach((a) => a.addEventListener('click', () => {
    if (!plan) return;
    plan.value = a.dataset.planPick || '';
    plan.disabled = !plan.value;
  }));
}

/* A soft light that follows the pointer across each plan card */
function initSpot() {
  if (!fine) return;
  $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

function motion(year: ReturnType<typeof initYear>) {
  const root = $('[data-pm]');
  if (!root) return;

  // Scroll progress
  gsap.fromTo('[data-pm-prog]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Hero entrance: words rise, the price marker sweeps, the photo opens, the cards land, the price rolls up
  const h1 = $('[data-pm-h1]');
  const card = $('[data-pm-card]');
  const heroDigits = $$('[data-odo-hero]');
  heroDigits.forEach((d) => d.style.setProperty('--d', '0'));
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (h1) {
    gsap.set(h1, { visibility: 'visible' });
    const split = SplitText.create(h1, { type: 'words' });
    tl.from(split.words, { yPercent: 115, rotate: 5, autoAlpha: 0, duration: 1.15, stagger: 0.05, onComplete: () => split.revert() }, 0);
  }
  tl.fromTo('[data-pm-hl]', { backgroundSize: '0% 36%' }, { backgroundSize: '100% 36%', duration: 1, ease: 'expo.inOut' }, 0.75)
    .from('.pm-fade', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.3)
    .fromTo(card, { clipPath: 'inset(9% 9% 9% 9% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
    .from('[data-pm-img]', { scale: 1.28, duration: 2 }, 0.1)
    .from('[data-pm-tile]', { y: 60, autoAlpha: 0, duration: 1.1 }, 0.6)
    .call(() => heroDigits.forEach((d) => d.style.setProperty('--d', d.dataset.odoHero || '0')), [], 0.75)
    .from('[data-pm-chip]', { y: 30, autoAlpha: 0, scale: 0.9, duration: 0.9, stagger: 0.16, ease: 'back.out(1.7)' }, 0.8);
  $$('[data-pm-chip]').forEach((el, i) => gsap.to(el, { y: '+=9', duration: 2.2 + i * 0.45, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.3 + i * 0.2 }));

  if (card) {
    gsap.to('[data-pm-par]', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: card, start: 'top top', end: 'bottom top', scrub: true } });
    if (fine) {
      const layers = $$('[data-depth]', card).map((el) => ({
        d: Number(el.dataset.depth), x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
      }));
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
      });
      card.addEventListener('pointerleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));
    }
  }

  // Marquee: steady drift that speeds up and turns with the scroll
  const mq = gsap.to('[data-pm-mq]', { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
  mq.totalTime(34 * 40);
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      const boost = s.direction * (1 + Math.min(Math.abs(s.getVelocity()) / 350, 6));
      gsap.timeline().to(mq, { timeScale: boost, duration: 0.2, overwrite: true }).to(mq, { timeScale: s.direction, duration: 1.2 });
    },
  });

  // Section headings rise line by line
  document.fonts?.ready.then(() => {
    $$('[data-pm-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.from(s.lines, { yPercent: 108, duration: 1.15, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%' }, onComplete: () => s.revert() });
    });
    ScrollTrigger.refresh();
  });

  // Cards, rows and the form rise in as they arrive
  const rv = $$('[data-rv]');
  gsap.set(rv, { y: 56, autoAlpha: 0 });
  const show = (b: Element[]) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true, clearProps: 'transform,opacity,visibility' });
  // A jump past them (a #plans or #check link, a reload mid-page) still shows them: onLeave and onEnterBack too.
  ScrollTrigger.batch(rv, { start: 'top 90%', onEnter: show, onLeave: show, onEnterBack: show });
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  // Small live details inside the cards
  const up = $$('[data-up]');
  if (up.length) gsap.from(up, { scaleY: 0.15, duration: 0.9, ease: 'expo.out', stagger: { each: 0.03, from: 'random' }, scrollTrigger: { trigger: up[0], start: 'top 92%' } });
  const bub = $$('[data-bub]');
  if (bub.length) gsap.from(bub, { y: 18, autoAlpha: 0, scale: 0.94, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.45, scrollTrigger: { trigger: bub[0], start: 'top 92%' } });
  const bars = $$('[data-bar]');
  if (bars.length) gsap.from(bars, { scaleX: 0, duration: 1.3, ease: 'expo.out', stagger: 0.14, scrollTrigger: { trigger: bars[0], start: 'top 90%' } });

  // Brief to live: the line draws with the scroll and each day lights up as it passes
  const tlEl = $('[data-tl]');
  if (tlEl) {
    gsap.fromTo('[data-tl-line]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: tlEl, start: 'top 78%', end: 'top 30%', scrub: 0.6 } });
    $$('[data-step]', tlEl).forEach((el, i) => ScrollTrigger.create({
      trigger: tlEl, start: `top ${78 - i * 14}%`,
      onEnter: () => el.classList.add('on'), onLeaveBack: () => el.classList.remove('on'),
    }));
  }

  // The year plays itself once, unless someone has already touched it
  if (year) ScrollTrigger.create({ trigger: year.root, start: 'top 55%', once: true, onEnter: () => { if (!year.root.dataset.touched) year.play(); } });

  // Buttons lean towards the pointer
  if (fine) $$('[data-mag]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.22);
      y((e.clientY - r.top - r.height / 2) * 0.32);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}
