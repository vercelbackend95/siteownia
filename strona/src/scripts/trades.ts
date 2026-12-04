// Trade pages (EN and PL): the missed-call scenario, the page preview, the break-even sum, reveals, the hero count-up
// and phone tilt. The page reads fine without it: the first scenario step, first preview and the sum are rendered.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function trades() {
  flow();
  pages();
  calc();
  reveal();
  countUp();
  tilt();
}

/* Missed-call scenario: tabs that play on their own while in view, pause on hover, stop for good once a visitor
   picks a step. The phone keeps earlier messages above the newest one. Reduced motion: no autoplay. */
function flow() {
  const flow = document.querySelector<HTMLElement>('[data-tm-flow]');
  if (flow) {
    const tabs = Array.from(flow.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(flow.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    const STEP = 4200;
    let cur = 0, timer = 0, picked = false, inView = false, paused = false;
    const show = (n: number, focus = false) => {
      cur = (n + tabs.length) % tabs.length;
      tabs.forEach((t, i) => {
        const on = i === cur;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        t.classList.remove('is-run');
      });
      // The phone keeps the earlier messages above the newest one, like a real thread.
      panels.forEach((p, i) => { p.hidden = i > cur; p.classList.toggle('is-on', i === cur); });
      if (focus) tabs[cur].focus();
      plan();
    };
    const plan = () => {
      clearTimeout(timer);
      if (still || picked || !inView || paused) return;
      void tabs[cur].offsetWidth;
      tabs[cur].classList.add('is-run');
      timer = window.setTimeout(() => show(cur + 1), STEP);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { picked = true; flow.classList.add('is-picked'); show(i); });
      t.addEventListener('keydown', (e) => {
        const k = e.key;
        if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); picked = true; show(cur + 1, true); }
        if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); picked = true; show(cur - 1, true); }
      });
    });
    flow.addEventListener('pointerenter', () => { paused = true; tabs[cur].classList.remove('is-run'); clearTimeout(timer); });
    flow.addEventListener('pointerleave', () => { paused = false; plan(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) plan(); else clearTimeout(timer); }, { threshold: 0.4 }).observe(flow);
    }
  }
}

/* Page preview: hovering, focusing or tapping a page type shows its first screen in the browser frame. */
function pages() {
  const pages = document.querySelector<HTMLElement>('[data-tm-pages]');
  if (pages) {
    const items = Array.from(pages.querySelectorAll<HTMLElement>('.tm-tr'));
    const views = Array.from(pages.querySelectorAll<HTMLElement>('.tm-br-pg'));
    const urlEl = pages.querySelector<HTMLElement>('[data-tm-url]');
    const pick = (i: number) => {
      items.forEach((el, j) => el.classList.toggle('is-on', j === i));
      views.forEach((el, j) => el.classList.toggle('is-on', j === i));
      if (urlEl) urlEl.textContent = views[i]?.dataset.slug ?? '';
    };
    items.forEach((el, i) => {
      el.addEventListener('pointerenter', () => pick(i));
      el.addEventListener('focus', () => pick(i));
      el.addEventListener('click', () => pick(i));
    });
  }
}

/* Break-even: first year on the chosen plan (setup + 12 payments) divided by the visitor's profit per job. */
function calc() {
  const root = document.querySelector<HTMLElement>('[data-tm-calc]');
  if (!root) return;
  const D = JSON.parse(root.dataset.calc || '{}') as { setup: number; plans: Record<string, number>; names: Record<string, string>; jobs: string[]; months: string[]; every: string };
  const r = root.querySelector<HTMLInputElement>('[data-calc-r]')!;
  const q = (k: string) => root.querySelector<HTMLElement>(`[data-calc-${k}]`)!;
  const btns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-plan]'));
  let plan = 'growth';
  const gbp = (n: number) => '£' + n.toLocaleString('en-GB');
  const plural = (n: number, f: string[]) => {
    if (f.length < 3) return n === 1 ? f[0] : f[1];
    const t = n % 10, h = n % 100;
    return n === 1 ? f[0] : t >= 2 && t <= 4 && (h < 12 || h > 14) ? f[1] : f[2];
  };
  const draw = () => {
    const v = Number(r.value);
    const year = D.setup + 12 * D.plans[plan];
    const jobs = Math.ceil(year / v);
    const every = Math.max(1, Math.round(12 / jobs));
    r.style.setProperty('--p', ((v - Number(r.min)) / (Number(r.max) - Number(r.min))) * 100 + '%');
    q('v').textContent = gbp(v);
    q('n').textContent = String(jobs);
    q('u').textContent = plural(jobs, D.jobs);
    q('e').hidden = jobs > 12 || jobs < 2;
    q('e').textContent = `${D.every} ${every} ${plural(every, D.months)}`;
    q('p').textContent = D.names[plan];
    q('y').textContent = gbp(year);
  };
  r.addEventListener('input', draw);
  btns.forEach((b) => b.addEventListener('click', () => {
    plan = b.dataset.plan || 'growth';
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  }));
}

/* Blocks marked data-rv rise in once when they enter the viewport. */
function reveal() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'));
  if (still || !('IntersectionObserver' in window) || !els.length) return;
  document.documentElement.classList.add('tm-rv');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach((el) => io.observe(el));
}

/* The hero's sourced number counts up once (e.g. 35%). */
function countUp() {
  const el = document.querySelector<HTMLElement>('.tm-stat-n');
  const m = el?.textContent?.match(/^(\D*)(\d+)(.*)$/);
  if (!el || !m || still) return;
  const [, pre, num, post] = m;
  const to = Number(num), t0 = performance.now() + 700, dur = 1400;
  const step = (t: number) => {
    const k = Math.min(1, Math.max(0, (t - t0) / dur));
    el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 4))) + post;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Hero phone leans a little towards the pointer (fine pointers only). */
function tilt() {
  const stage = document.querySelector<HTMLElement>('.tm-stage');
  const ph = stage?.querySelector<HTMLElement>('.tm-ph');
  if (!stage || !ph || still || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  stage.addEventListener('pointermove', (e) => {
    const b = stage.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    ph.style.transform = `perspective(1200px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
  });
  stage.addEventListener('pointerleave', () => { ph.style.transform = ''; });
}
