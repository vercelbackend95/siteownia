/* Plan cards: a lime spotlight follows the pointer. Sets --mx / --my on the card; CSS does the rest. */
export function spot(sel = '.plan') {
  if (!matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  });
}
