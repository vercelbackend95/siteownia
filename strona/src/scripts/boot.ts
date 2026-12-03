// Page script: the preview window at once; the hero object after load, only where it can be used
// (a fine pointer, 1024px and up, motion allowed). make-poster.mjs calls it with ?poster=wide|tall.
import { initPreview } from './preview';

const pv = document.querySelector<HTMLElement>('[data-pv]');
if (pv) initPreview(pv);

const stage = document.querySelector<HTMLElement>('[data-hero3d]');
const poster = new URLSearchParams(location.search).get('poster') as 'wide' | 'tall' | null;
const live = () => !matchMedia('(prefers-reduced-motion: reduce)').matches
  && matchMedia('(pointer: fine) and (min-width: 1024px) and (min-height: 600px)').matches;

if (stage && (poster || live())) {
  const go = () => import('./hero3d').then((m) => m.mount(stage, { poster })).catch((e) => console.warn('hero3d:', e));
  if (poster) go();
  else {
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => go(), { timeout: 1500 }) : setTimeout(go, 400));
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
  }
}
