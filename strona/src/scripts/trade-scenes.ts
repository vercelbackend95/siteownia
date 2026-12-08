// Trades section (TradeScenes.astro): browser tabs switch the illustrated trade site. Tabs play on their own while the
// section is in view, pause on hover, and stop for good once a visitor picks one. Loops in the drawings only run while
// the section is on screen (.is-live). Reduced motion: no autoplay; the first trade is rendered without the script.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STEP = 5200;

export function tradeScenes() {
  const root = document.querySelector<HTMLElement>('[data-ts]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const pgs = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const url = root.querySelector<HTMLElement>('[data-ts-url]');
  root.style.setProperty('--ts-step', STEP + 'ms');
  let cur = 0, timer = 0, picked = false, inView = false, paused = false;

  const show = (n: number, focus = false) => {
    cur = (n + tabs.length) % tabs.length;
    tabs.forEach((t, i) => {
      const on = i === cur;
      t.classList.toggle('is-on', on);
      t.classList.remove('is-run');
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    pgs.forEach((p, i) => {
      const on = i === cur;
      p.hidden = !on;
      p.classList.toggle('is-on', on);
      p.classList.remove('is-in');
      if (on) { void p.offsetWidth; p.classList.add('is-in'); }
    });
    if (url) url.textContent = tabs[cur].dataset.slug ?? '';
    if (focus) tabs[cur].focus();
    // Keep the open tab visible in the strip on phones, without scrolling the page.
    const strip = tabs[cur].parentElement!;
    const t = tabs[cur];
    if (t.offsetLeft < strip.scrollLeft || t.offsetLeft + t.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: t.offsetLeft - 10, behavior: still ? 'auto' : 'smooth' });
    }
    plan();
  };
  const plan = () => {
    clearTimeout(timer);
    if (still || picked || !inView || paused) return;
    void tabs[cur].offsetWidth;
    tabs[cur].classList.add('is-run');
    timer = window.setTimeout(() => show(cur + 1), STEP);
  };
  const pick = (i: number, focus = false) => { picked = true; root.classList.add('is-picked'); show(i, focus); };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); pick(cur + 1, true); }
      if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); pick(cur - 1, true); }
      if (k === 'Home') { e.preventDefault(); pick(0, true); }
      if (k === 'End') { e.preventDefault(); pick(tabs.length - 1, true); }
    });
  });
  root.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType !== 'mouse') return; paused = true; tabs[cur].classList.remove('is-run'); clearTimeout(timer); });
  root.addEventListener('pointerleave', () => { if (!paused) return; paused = false; plan(); });

  if ('IntersectionObserver' in window) {
    let first = true;
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      root.classList.toggle('is-live', inView && !still);
      if (inView && first) { first = false; show(cur); } else if (inView) plan(); else clearTimeout(timer);
    }, { threshold: 0.35 }).observe(root);
  }
}
