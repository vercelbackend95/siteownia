// The preview window (#preview): the visitor's business name, four trades and the language switch drive a
// small-business site drawn as HTML. While the window is on screen and nobody has touched it, the site
// switches between English and Polish every 3.5 s (the pause disc stops it; any choice stops it for good).
import { gsap } from 'gsap';

type Lang = 'en' | 'pl';
interface Words { label: string; sub: string; h: string; p: string; services: string[]; call: string; nav: string[]; alt: string }
interface Trade { id: string; name: string; ink: string; accent: string; pos: string; src: string; en: Words; pl: Words }

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28);

export function initPreview(frame: HTMLElement) {
  const trades: Trade[] = JSON.parse(frame.dataset.trades || '[]');
  if (!trades.length) return;
  const $ = <T extends Element = HTMLElement>(s: string) => frame.querySelector<T>(s)!;
  const site = $('[data-pv-site]');
  const page = $('[data-pv-page]');
  const nameIn = $<HTMLInputElement>('[data-pv-name]');
  const logo = $('[data-pv-logo]');
  const mark = $('[data-pv-mark]');
  const url = $('[data-pv-url]');
  const h = $('[data-pv-h]'), p = $('[data-pv-p]');
  const nav = $('[data-pv-nav]'), call = $('[data-pv-call]'), call2 = $('[data-pv-call2]');
  const services = $('[data-pv-services]');
  const photoBox = $('.pv-photo');
  const pause = $<HTMLButtonElement>('[data-pv-pause]');
  const tradeIns = [...frame.querySelectorAll<HTMLInputElement>('.pv-trades input')];
  const langIns = [...frame.querySelectorAll<HTMLInputElement>('.pv-langs input')];

  let trade = trades[0];
  let lang = (langIns.find((i) => i.checked)?.value || 'en') as Lang;
  let busy: gsap.core.Timeline | null = null;

  const nameNow = () => nameIn.value.trim() || trade.name;
  const setUrl = () => {
    const typed = nameIn.value.trim();
    url.textContent = `siteownia.co.uk/preview/${typed ? slugify(typed) || trade.id : trade.id}${lang === 'pl' ? '/pl' : ''}`;
  };
  const fill = () => {
    const w = trade[lang];
    h.textContent = w.h; p.textContent = w.p;
    nav.replaceChildren(...w.nav.map((n) => Object.assign(document.createElement('span'), { textContent: n })));
    call.textContent = w.call; call2.textContent = w.call;
    services.querySelectorAll('li > span').forEach((s, i) => { s.textContent = w.services[i]; });
    page.lang = lang === 'pl' ? 'pl' : 'en-GB';
    nameIn.placeholder = trade.name;
    logo.textContent = nameNow();
    setUrl();
  };
  const swapTargets = () => [h, p, nav, call, services.querySelectorAll('li > span'), call2];

  // words leave upward and come back from below, in reading order; colours ease by CSS
  const swap = (also?: () => void) => {
    if (busy) busy.progress(1);
    if (reduce()) { also?.(); fill(); return; }
    const t = swapTargets();
    busy = gsap.timeline({ onComplete: () => { busy = null; } })
      .to(t, { opacity: 0, y: -6, duration: 0.16, ease: 'power2.in', stagger: 0.015 })
      .add(() => { also?.(); fill(); })
      .fromTo(t, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.035, clearProps: 'transform,opacity' });
  };

  const setPhoto = (t: Trade) => {
    const old = photoBox.querySelector('img')!;
    const img = new Image();
    img.src = t.src; img.alt = t[lang].alt; img.decoding = 'async';
    img.style.objectPosition = t.pos;
    const show = () => {
      photoBox.append(img);
      if (reduce()) { old.remove(); return; }
      gsap.fromTo(img, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out', onComplete: () => old.remove() });
    };
    img.decode().then(show, show);
  };

  const pickTrade = (id: string) => {
    const t = trades.find((x) => x.id === id);
    if (!t || t === trade) return;
    trade = t;
    site.style.setProperty('--s-ink', t.ink); site.style.setProperty('--s-accent', t.accent);
    mark.style.background = t.accent;
    setPhoto(t);
    swap();
  };
  const pickLang = (l: Lang) => {
    if (l === lang) return;
    lang = l;
    langIns.forEach((i) => { i.checked = i.value === l; });
    const img = photoBox.querySelector('img'); if (img) img.alt = trade[l].alt;
    swap();
  };

  // auto switch
  let auto = !reduce();
  let paused = false, visible = false, timer = 0;
  const schedule = () => {
    clearTimeout(timer);
    if (!auto || paused || !visible) return;
    timer = window.setTimeout(() => { pickLang(lang === 'en' ? 'pl' : 'en'); schedule(); }, 3500);
  };
  const stopAuto = () => { auto = false; clearTimeout(timer); pause.hidden = true; };
  if (!auto) pause.hidden = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; schedule(); }, { threshold: 0.45 }).observe(frame);
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', (paused ? pause.dataset.labelPlay : pause.dataset.labelPause) || '');
    schedule();
  });

  // the visitor's own choices
  nameIn.addEventListener('focus', stopAuto);
  nameIn.addEventListener('input', () => {
    logo.textContent = nameNow(); setUrl();
    if (!reduce()) gsap.fromTo(logo, { opacity: 0.55 }, { opacity: 1, duration: 0.3, ease: 'power1.out' });
  });
  tradeIns.forEach((i) => i.addEventListener('change', () => { stopAuto(); pickTrade(i.value); }));
  langIns.forEach((i) => i.addEventListener('change', () => { stopAuto(); pickLang(i.value as Lang); }));

  // the other trades' photographs, fetched once the page is idle
  const warm = () => trades.slice(1).forEach((t) => { const i = new Image(); i.src = t.src; });
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 2000);
}
