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

/* The scenario in #flow (trade pages and local SEO): a phone thread that plays step by step while in view.
   It never pauses on hover (that froze it whenever the pointer sat on the page); it waits while off screen or in a
   background tab, and the visitor can pause it with the button. Picking a step jumps there and playing carries on.
   Autoplay tells the whole story (banner, typing, then the message); a picked step just lands. Reduced motion:
   starts paused, and steps fade instead of moving. */
const EASE_SHEET = 'cubic-bezier(.32,.72,0,1)';
const EASE_OUT = 'cubic-bezier(.23,1,.32,1)';
const BANNER = new Set(['call', 'enq', 'review', 'post', 'rank', 'report']);

function flow() {
  document.querySelectorAll<HTMLElement>('[data-tm-flow]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    const stage = root.querySelector<HTMLElement>('.tm-fl-stage');
    const thread = root.querySelector<HTMLElement>('[data-thread]');
    const typing = root.querySelector<HTMLElement>('.tm-typing');
    const nt = root.querySelector<HTMLElement>('.tm-nt');
    const ntK = root.querySelector<HTMLElement>('[data-nt-k]');
    const ntV = root.querySelector<HTMLElement>('[data-nt-v]');
    const clock = root.querySelector<HTMLElement>('[data-ph-time]');
    const pp = root.querySelector<HTMLButtonElement>('[data-fl-pp]');
    if (!tabs.length || !panels.length) return;
    const durs = (stage?.dataset.dur || '').split(',').map(Number);
    const dur = (n: number) => durs[n] || 4200;
    tabs.forEach((t, i) => t.style.setProperty('--dur', dur(i) + 'ms'));

    let cur = 0, timer = 0, left = dur(0), startedAt = 0, inView = false;
    let userPaused = still, gen = 0;
    const later: number[] = [];
    const wait = (ms: number, fn: () => void) => { later.push(window.setTimeout(fn, ms)); };
    const cancelLater = () => { later.splice(0).forEach(clearTimeout); };
    const running = () => !userPaused && inView && !document.hidden;

    const setTabs = () => tabs.forEach((t, i) => {
      const on = i === cur;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.classList.remove('is-run');
    });
    const setClock = (txt?: string) => {
      if (!clock || !txt || clock.textContent === txt) return;
      if (still) { clock.textContent = txt; return; }
      clock.classList.add('is-swap');
      wait(180, () => { clock.textContent = txt; clock.classList.remove('is-swap'); });
    };
    const banner = (p: HTMLElement) => {
      if (!nt || !ntK || !ntV || !p.dataset.nk) return false;
      ntK.textContent = p.dataset.nk;
      ntV.textContent = p.dataset.nv || '';
      nt.classList.add('is-in');
      wait(2300, () => nt.classList.remove('is-in'));
      return true;
    };
    // The thread is bottom-anchored: a new message pushes the earlier ones up. FLIP: the list starts where it was
    // (offset by the new message's height) and slides to rest while the message itself rises in.
    let lift = 0;
    const setLift = (px: number) => {
      if (!thread || still) return;
      const from = `translateY(${-lift}px)`, to = `translateY(${-px}px)`;
      lift = px;
      thread.style.transform = to;
      thread.animate([{ transform: from }, { transform: to }], { duration: 380, easing: EASE_OUT });
    };
    const land = (p: HTMLElement, quick: boolean) => {
      p.hidden = false;
      p.classList.add('is-on', 'is-new');
      if (!thread || still) {
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
        return;
      }
      const gap = parseFloat(getComputedStyle(thread).rowGap) || 0;
      const h = p.offsetHeight + gap;
      const d = quick ? 420 : 620;
      thread.style.transform = '';
      thread.animate([{ transform: `translateY(${h - lift}px)` }, { transform: 'translateY(0)' }], { duration: d, easing: EASE_SHEET });
      lift = 0;
      p.animate([
        { opacity: 0, transform: 'translateY(16px) scale(.96)' },
        { opacity: 1, transform: 'none' },
      ], { duration: d, easing: EASE_SHEET, delay: quick ? 0 : 60, fill: 'backwards' });
    };
    const clearNew = () => panels.forEach((x) => x.classList.remove('is-new'));

    // Runs step n. `quick`: a visitor picked it, so it lands at once without the banner or typing.
    const play = (n: number, quick: boolean) => {
      const my = ++gen;
      cancelLater();
      cur = n;
      setTabs();
      clearNew();
      nt?.classList.remove('is-in');
      typing?.classList.remove('is-on');
      const p = panels[cur];
      if (quick) {
        panels.forEach((x, i) => { x.hidden = i >= cur; x.classList.toggle('is-on', false); });
        if (thread) { thread.getAnimations().forEach((a) => a.cancel()); thread.style.transform = ''; lift = 0; }
      } else {
        panels.forEach((x) => x.classList.remove('is-on'));
      }
      setClock(p.dataset.t);
      const k = [...p.classList].find((c) => c.startsWith('k-'))?.slice(2) || '';
      if (quick || still) land(p, true);
      else if (k === 'reply' && typing) {
        typing.classList.add('is-on');
        setLift(typing.offsetHeight + 18);
        wait(1150, () => { if (my !== gen) return; typing.classList.remove('is-on'); land(p, false); });
      } else if (BANNER.has(k) && banner(p)) wait(420, () => { if (my === gen) land(p, false); });
      else land(p, false);
      left = dur(cur);
      arm();
    };
    // From the last step back to the first: the thread lifts away, then the story starts again.
    const restart = () => {
      const my = ++gen;
      cancelLater();
      nt?.classList.remove('is-in');
      if (!thread || still) { panels.forEach((x) => (x.hidden = true)); play(0, false); return; }
      const a = thread.animate([{ opacity: 1, transform: `translateY(${-lift}px)` }, { opacity: 0, transform: `translateY(${-lift - 24}px)` }], { duration: 420, easing: EASE_OUT, fill: 'forwards' });
      a.onfinish = () => {
        if (my !== gen) return;
        panels.forEach((x) => (x.hidden = true));
        a.cancel();
        thread.style.transform = '';
        lift = 0;
        play(0, false);
      };
    };
    const next = () => (cur + 1 >= panels.length ? restart() : play(cur + 1, false));

    // The advance timer and the tab's progress bar pause and resume together.
    const arm = () => {
      clearTimeout(timer);
      timer = 0;
      const t = tabs[cur];
      if (!t.classList.contains('is-run')) { void t.offsetWidth; t.classList.add('is-run'); }
      if (!running()) return;
      startedAt = performance.now();
      timer = window.setTimeout(next, left);
    };
    const hold = () => {
      if (!timer) return;
      clearTimeout(timer);
      timer = 0;
      left = Math.max(0, left - (performance.now() - startedAt));
    };
    const sync = () => {
      root.classList.toggle('is-paused', !running());
      if (running()) { if (!timer) arm(); } else hold();
    };
    const setPaused = (v: boolean) => {
      userPaused = v;
      if (pp) {
        pp.setAttribute('aria-label', (v ? pp.dataset.lPlay : pp.dataset.lPause) || '');
        pp.setAttribute('aria-pressed', String(v));
      }
      sync();
    };

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { play(i, true); sync(); });
      t.addEventListener('keydown', (e) => {
        const k = e.key;
        const step = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        play((cur + step + tabs.length) % tabs.length, true);
        tabs[cur].focus();
        sync();
      });
    });
    pp?.addEventListener('click', () => setPaused(!userPaused));
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(stage || root);
    } else inView = true;
    setPaused(userPaused);
    setTabs();
    tabs[0].classList.add('is-run');
  });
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

/* Hero phone leans a little towards the pointer and eases back (fine pointers only). A spring-like lerp on a
   wrapper, so it never fights the entrance animation on the phone itself. */
function tilt() {
  const stage = document.querySelector<HTMLElement>('.tm-stage');
  const el = stage?.querySelector<HTMLElement>('.tm-tilt');
  if (!stage || !el || still || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.09;
    y += (ty - y) * 0.09;
    el.style.transform = `perspective(1400px) rotateY(${(x * 7).toFixed(3)}deg) rotateX(${(-y * 5).toFixed(3)}deg)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  stage.addEventListener('pointermove', (e) => {
    const b = stage.getBoundingClientRect();
    tx = (e.clientX - b.left) / b.width - 0.5;
    ty = (e.clientY - b.top) / b.height - 0.5;
    go();
  });
  stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; go(); });
}
