// Example plumber site (components/ExamplePlumber.astro): menu, the next-slot card, the three-step quote dialog
// (a demo: it validates and shows the sent state, nothing leaves the browser), the scripted assistant and the
// phone action bar; v2 adds the motion layer (GSAP + ScrollTrigger) and the lazy three.js pipes in the hero.
import { track } from './analytics';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menu (phones) */
const toggle = $<HTMLButtonElement>('.ex-nav__toggle');
const nav = $('[data-nav]');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? toggle.dataset.close : toggle.dataset.open) || '');
  nav?.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('ex-lock', open);
});
$$('.ex-nav__links a').forEach((a) => a.addEventListener('click', () => {
  if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
}));

/* Header shadow once the page moves */
const onScroll = () => nav?.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Next free slot: the next half hour at least two hours ahead in UK time, 8:00 to 16:30; else tomorrow 9:00 */
const slot = $('[data-slot]');
if (slot) {
  const words = JSON.parse(slot.dataset.slot || '{}');
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/London' }));
  let mins = now.getHours() * 60 + now.getMinutes() + 120;
  mins = Math.ceil(mins / 30) * 30;
  let day = words.today;
  if (mins < 8 * 60) mins = 9 * 60;
  if (mins > 16 * 60 + 30) { day = words.tomorrow; mins = 9 * 60; }
  const hh = Math.floor(mins / 60), mm = mins % 60;
  $('[data-slot-day]', slot)!.textContent = day;
  $('[data-slot-time]', slot)!.textContent = `${hh}:${String(mm).padStart(2, '0')}`;
}

/* Quote dialog */
const dlg = $<HTMLDialogElement>('[data-dialog]');
const form = $<HTMLFormElement>('[data-steps]');
let step = 0;
let opener: HTMLElement | null = null;

function showStep(i: number) {
  if (!form) return;
  step = i;
  $$<HTMLFieldSetElement>('[data-step]', form).forEach((f) => { f.hidden = Number(f.dataset.step) !== i; });
  $$('[data-step-dot]', form).forEach((d) => {
    const n = Number(d.dataset.stepDot);
    d.classList.toggle('is-on', n === i);
    d.classList.toggle('is-done', n < i);
  });
  $('[data-back]', form)!.hidden = i === 0;
  $('[data-next]', form)!.hidden = i === 2;
  $('[data-send]', form)!.hidden = i !== 2;
}

function err(name: string, show: boolean) {
  const e = form && $(`[data-err="${name}"]`, form);
  if (e) e.hidden = !show;
  return show;
}

function valid(i: number) {
  if (!form) return false;
  const v = (n: string) => (new FormData(form).get(n) as string | null)?.trim() || '';
  let bad = false;
  if (i === 0) bad = err('problem', !v('problem')) || bad;
  if (i === 1) { bad = err('when', !v('when')) || bad; bad = err('area', !v('area')) || bad; }
  if (i === 2) {
    bad = err('name', !v('name')) || bad;
    bad = err('phone', v('phone').replace(/\D/g, '').length < 10) || bad;
  }
  if (bad) {
    const first = $$<HTMLElement>('.ex-err:not([hidden])', form)[0];
    const field = first?.previousElementSibling?.querySelector<HTMLElement>('input, select, textarea');
    field?.focus();
  }
  return !bad;
}

function openQuote(problem?: string, from?: HTMLElement | null, when?: string) {
  if (!dlg || !form) return;
  opener = from || null;
  if (!dlg.open) {
    form.reset();
    $$('.ex-err', form).forEach((e) => { e.hidden = true; });
    $('[data-sent]', form)!.hidden = true;
    $('[data-form-nav]', form)!.hidden = false;
    $('.ex-form__steps', form)!.hidden = false;
    const prev = $<HTMLImageElement>('[data-photo-preview]', form);
    if (prev) { prev.hidden = true; prev.removeAttribute('src'); }
    const pl = $('[data-photo-label]', form)!; pl.textContent = pl.dataset.label || pl.textContent;
  }
  let start = 0;
  if (problem) {
    const r = $<HTMLInputElement>(`input[name="problem"][value="${problem}"]`, form);
    if (r) { r.checked = true; start = 1; }
  }
  if (when && start === 1) {
    const w = $<HTMLInputElement>(`input[name="when"][value="${when}"]`, form);
    if (w) w.checked = true;
  }
  showStep(start);
  dlg.showModal();
  track('quote_open', { problem: problem || 'none' });
  const focus = start === 1 ? $<HTMLInputElement>('input[name="when"]', form) : $<HTMLInputElement>('input[name="problem"]', form);
  focus?.focus();
}

document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-quote]');
  if (!b) return;
  e.preventDefault();
  closeChat();
  openQuote(b.dataset.quote || undefined, b, b.dataset.when);
});

if (form && dlg) {
  const label = $('[data-photo-label]', form)!;
  label.dataset.label = label.textContent || '';
  $('[data-next]', form)!.addEventListener('click', () => { if (valid(step)) showStep(step + 1); });
  $('[data-back]', form)!.addEventListener('click', () => showStep(step - 1));
  $('[data-send]', form)!.addEventListener('click', () => {
    if (!valid(2)) return;
    $$<HTMLFieldSetElement>('[data-step]', form).forEach((f) => { f.hidden = true; });
    $('[data-form-nav]', form)!.hidden = true;
    $('.ex-form__steps', form)!.hidden = true;
    const sent = $('[data-sent]', form)!;
    sent.hidden = false;
    sent.focus();
    track('quote_demo_sent', {});
  });
  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'problem') { err('problem', false); if (!reduce) setTimeout(() => valid(0) && showStep(1), 180); else if (valid(0)) showStep(1); }
    if (t.name === 'when') err('when', false);
    if (t.name === 'area') err('area', false);
    if (t.dataset.photo !== undefined && t.files?.[0]) {
      const prev = $<HTMLImageElement>('[data-photo-preview]', form)!;
      prev.src = URL.createObjectURL(t.files[0]);
      prev.hidden = false;
      label.textContent = label.dataset.added || '';
    }
  });
  form.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'name' || t.name === 'phone') err(t.name, false);
  });
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') {
      e.preventDefault();
      if (step < 2) $('[data-next]', form)!.click(); else $('[data-send]', form)!.click();
    }
  });
  $('[data-dlg-close]', form)!.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => opener?.focus());
}

/* Assistant (scripted demo) */
const chat = $<HTMLElement>('#ex-chat');
const fab = $<HTMLButtonElement>('.ex-fab');
type Answer = { a: string; chips?: { id: string; label: string }[]; cta?: { label: string; problem: string } };
const A = chat ? JSON.parse(chat.dataset.assistant || '{}') as { hello: string; answers: Record<string, Answer>; starters: { id: string; q: string }[]; restart: string; typing: string } : null;
const log = chat && $('[data-chat-log]', chat);
const chips = chat && $('[data-chat-chips]', chat);
let started = false;

function bubble(text: string, who: 'bot' | 'you') {
  const p = document.createElement('p');
  p.className = `ex-msg ex-msg--${who}`;
  p.textContent = text;
  log!.append(p);
  log!.scrollTop = log!.scrollHeight;
  return p;
}

function setChips(list: { id: string; label: string; problem?: string }[]) {
  chips!.replaceChildren(...list.map((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = c.problem ? 'ex-btn ex-btn--primary ex-btn--sm' : 'ex-chip ex-chip--sm';
    b.textContent = c.label;
    if (c.problem) b.dataset.quote = c.problem; else b.dataset.say = c.id;
    return b;
  }));
}

function starters() { setChips(A!.starters.map((s) => ({ id: s.id, label: s.q }))); }

function say(id: string, label: string) {
  const ans = A!.answers[id];
  if (!ans) return;
  bubble(label, 'you');
  chips!.replaceChildren();
  const dots = document.createElement('p');
  dots.className = 'ex-msg ex-msg--bot ex-msg--typing';
  dots.innerHTML = `<span class="sr-only">${A!.typing}</span><i></i><i></i><i></i>`;
  log!.append(dots);
  log!.scrollTop = log!.scrollHeight;
  setTimeout(() => {
    dots.remove();
    bubble(ans.a, 'bot');
    const next: { id: string; label: string; problem?: string }[] = [];
    if (ans.chips) next.push(...ans.chips);
    if (ans.cta) next.push({ id: 'cta', label: ans.cta.label, problem: ans.cta.problem });
    if (!ans.chips) next.push({ id: 'restart', label: A!.restart });
    setChips(next);
    track('assistant_answer', { q: id });
  }, reduce ? 150 : 900);
}

function openChat() {
  if (!chat || !A) return;
  chat.hidden = false;
  requestAnimationFrame(() => chat.classList.add('is-open'));
  $$('[data-chat-open]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  if (!started) { started = true; bubble(A.hello, 'bot'); starters(); }
  $<HTMLElement>('button', chips!)?.focus();
  track('assistant_open', {});
}
function closeChat() {
  if (!chat || chat.hidden) return;
  chat.classList.remove('is-open');
  $$('[data-chat-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  setTimeout(() => { chat.hidden = true; }, reduce ? 0 : 220);
}

$$('[data-chat-open]').forEach((b) => b.addEventListener('click', () => (chat?.hidden ? openChat() : closeChat())));
$('[data-chat-close]')?.addEventListener('click', () => { closeChat(); fab?.focus(); });
chips?.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-say]');
  if (!b) return;
  if (b.dataset.say === 'restart') { starters(); return; }
  say(b.dataset.say!, b.textContent || '');
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && chat && !chat.hidden) { closeChat(); fab?.focus(); } });

/* Phone action bar: hidden while the hero's own buttons are on screen */
const bar = $('[data-bar]');
const heroBtns = $('.ex-hero .ex-btns');
if (bar && heroBtns && 'IntersectionObserver' in window) {
  new IntersectionObserver(([en]) => bar.classList.toggle('is-on', !en.isIntersecting && en.boundingClientRect.top < 0), { threshold: 0 }).observe(heroBtns);
}

/* ---------- Motion (v2) ---------- */
document.documentElement.classList.add('ex-js');

/* The 3D pipes: after first paint, only with WebGL and without reduced motion */
const pipesCanvas = $<HTMLCanvasElement>('[data-pipes]');
function hasGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (pipesCanvas && !reduce && hasGL()) {
  const go = () => import('./pipes').then(({ mountPipes }) => {
    const p = mountPipes(pipesCanvas);
    const hero = $('.ex-hero')!;
    ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', onUpdate: (st) => p.setScroll(st.progress) });
  }).catch(() => {});
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(go, { timeout: 1200 }); else setTimeout(go, 400);
}

/* Counters: count up once when seen */
function countUp(el: HTMLElement) {
  const to = parseFloat(el.dataset.count || '0');
  const dec = Number(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  const fmt = (v: number) => pre + v.toFixed(dec) + suf;
  if (!Number.isFinite(to)) return;
  const o = { v: 0 };
  el.textContent = fmt(0);
  gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); }, onComplete: () => { el.textContent = fmt(to); } });
}

const route = $<SVGPathElement>('[data-route]');
const van = $<SVGGElement>('[data-van]');
function placeVan(t: number) {
  if (!route || !van) return;
  const pt = route.getPointAtLength(t * route.getTotalLength());
  van.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
}

if (reduce) {
  placeVan(0.5);
} else {
  gsap.registerPlugin(ScrollTrigger);

  $$('[data-count]').forEach((el) => {
    if (el.closest('.ex-hero')) setTimeout(() => countUp(el), 900);
    else ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => countUp(el) });
  });

  /* Section headings rise word by word, once */
  $$('[data-reveal]').forEach((h) => {
    const text = (h.textContent || '').trim();
    h.setAttribute('aria-label', text);
    h.innerHTML = text.split(/\s+/).map((w) => `<span class="ex-rv" aria-hidden="true"><span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join(' ');
    const inner = $$('.ex-rv > span', h);
    gsap.set(inner, { yPercent: 110 });
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => gsap.to(inner, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }) });
  });

  /* How it works: the phone stays while the steps run and the messages arrive */
  const how = $('[data-how]');
  const howSec = how?.closest('section');
  if (how && howSec) {
    const steps = $$('[data-step-i]', how);
    const msgs = $$('[data-msg]', how);
    const setStep = (i: number) => steps.forEach((s, n) => s.classList.toggle('is-on', n <= i));
    setStep(0);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: howSec, start: 'top top', end: '+=1400', pin: true, scrub: 0.6,
        onUpdate: (st) => setStep(Math.min(steps.length - 1, Math.floor(st.progress * steps.length))) } });
      [0, 1, 2, 3].forEach((i) => {
        tl.to(msgs.filter((m) => m.dataset.msg === String(i)), { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.6)' }, i * 1.2);
      });
      tl.to({}, { duration: 0.6 });
    });
    mm.add('(max-width: 1023px)', () => { setStep(steps.length - 1); });
  }

  /* The van drives the route while the map is on screen */
  if (route && van) {
    const o = { t: 0 };
    placeVan(0);
    const drive = gsap.to(o, { t: 1, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true, onUpdate: () => placeVan(o.t) });
    ScrollTrigger.create({ trigger: route.closest('.ex-map') || route, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? drive.play() : drive.pause()) });
  }
}
