// Trades section (TradeScenes.astro): a slow carousel. While the section is in view the open trade moves on every
// few seconds; the picture crossfades and the example enquiry changes with it. Picking a trade opens it and restarts
// the count from there; hovering pauses. Reduced motion: no autoplay, the first trade is rendered open without script.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STEP = 6000;

export function tradeScenes() {
  const root = document.querySelector<HTMLElement>('[data-ts]');
  if (!root) return;
  const its = Array.from(root.querySelectorAll<HTMLElement>('.ts-it'));
  const btns = its.map((it) => it.querySelector<HTMLButtonElement>('.ts-btn')!);
  const imgs = Array.from(root.querySelectorAll<HTMLElement>('.ts-img'));
  const jobs = Array.from(root.querySelectorAll<HTMLElement>('.ts-job'));
  root.style.setProperty('--ts-step', STEP + 'ms');
  let cur = 0, timer = 0, inView = false, paused = false;

  const show = (n: number) => {
    const prev = cur;
    cur = (n + its.length) % its.length;
    its.forEach((it, i) => it.classList.toggle('is-on', i === cur));
    btns.forEach((b, i) => b.setAttribute('aria-expanded', String(i === cur)));
    imgs.forEach((im, i) => {
      im.classList.toggle('is-on', i === cur);
      im.classList.toggle('is-out', i === prev && prev !== cur);
    });
    jobs.forEach((j, i) => j.classList.toggle('is-on', i === cur));
    plan();
  };
  const plan = () => {
    clearTimeout(timer);
    root.classList.remove('is-run');
    if (still || !inView) return;
    void root.offsetWidth;
    root.classList.add('is-run');
    root.classList.toggle('is-paused', paused);
    if (!paused) timer = window.setTimeout(() => show(cur + 1), STEP);
  };

  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  // Hover or keyboard focus pauses where the progress bar stands; leaving restarts the count for the open trade.
  root.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType !== 'mouse') return; paused = true; clearTimeout(timer); root.classList.add('is-paused'); });
  root.addEventListener('pointerleave', () => { if (!paused) return; paused = false; plan(); });
  root.addEventListener('focusin', () => { paused = true; clearTimeout(timer); root.classList.add('is-paused'); });
  root.addEventListener('focusout', (e) => { if (root.contains(e.relatedTarget as Node)) return; paused = false; plan(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) plan(); else { clearTimeout(timer); root.classList.remove('is-run'); }
    }, { threshold: 0.35 }).observe(root);
  }
}
