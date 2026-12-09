// Client behaviour for the homepage: header, scrollspy, mobile menu, hero card, problems, story, prices, forms.
// Everything works without this script (anchors, <details>, plain form POST); this layer adds the motion and state.
import { inject, track } from '@vercel/analytics';

type Text = {
  errBoth: string; errName: string; errContact: string; errNetwork: string; errNetworkOr: string;
  okTitle: string; banner: string; ok2: string; sendMore: string; sending: string;
  subWith: string; subWithout: string; planChip: string; withSite: string; forSite: string;
  plans: Record<string, string>; menu: string; close: string;
  fallback: { href: string; t: string }[];
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ev = (name: string, data?: Record<string, string>) => {
  try { track(name, data); } catch { /* analytics is optional */ }
  // The Tradesbury counter (public/k/t.js) counts a sent form on this event.
  if (name === 'lead_step1') document.dispatchEvent(new CustomEvent('tb:lead'));
};

let T: Text;
const state = { mode: 'with' as 'with' | 'without', chosen: '', leadId: '', name: '', contact: '' };

export function init() {
  T = JSON.parse($('#so-text')?.textContent || '{}');
  // Vercel serves the analytics script only on a deployment; a local preview has none to load.
  if (!/^(localhost|127\.|\[::1\]$)/.test(location.hostname)) { try { inject(); } catch { /* blocked or offline */ } }
  header();
  spy();
  menu();
  hero();
  problems();
  story();
  prices();
  forms();
  magnet();
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-ev]');
    if (a?.dataset.ev) ev(a.dataset.ev);
  });
}

/* Magnetic buttons ([data-mag], the hero CTAs): the button leans towards the pointer and settles back on leave.
   Uses the `translate` property, so the press (transform: scale) still works; the easing is the CSS transition. */
function magnet() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('[data-mag]').forEach((el) => {
    let tx = 0, ty = 0;
    el.addEventListener('pointermove', (e) => {
      const box = el.getBoundingClientRect();
      tx = (e.clientX - (box.left - tx) - box.width / 2) * 0.22;
      ty = (e.clientY - (box.top - ty) - box.height / 2) * 0.32;
      el.style.translate = tx.toFixed(1) + 'px ' + ty.toFixed(1) + 'px';
    });
    el.addEventListener('pointerleave', () => { tx = 0; ty = 0; el.style.translate = ''; });
  });
}

/* Header: solid bar after 24px, mobile contact bar */
function header() {
  const hdr = $('[data-hdr]');
  const bar = $('[data-mbar]');
  let formInView = false;
  const forms = [$('#quick'), $('#contact')].filter(Boolean) as HTMLElement[];
  const seen = new Set<Element>();
  if (bar && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
      formInView = seen.size > 0;
      update();
    });
    forms.forEach((f) => io.observe(f));
  }
  let queued = false;
  function update() {
    const y = window.scrollY;
    hdr?.classList.toggle('is-solid', y > 24);
    bar?.classList.toggle('is-on', y > 760 && !formInView);
  }
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }, { passive: true });
  update();
}

/* Scrollspy: the section at 45% of the viewport lights its nav link; the pill slides under it */
function spy() {
  const nav = $('[data-nav]');
  const pill = $('.nav-pill', nav || document);
  const links = $$<HTMLAnchorElement>('[data-spy]');
  const pairs: Record<string, string> = {
    'how-it-works': 'how-it-works', story: 'how-it-works', prices: 'prices', 'add-ons': 'prices', process: 'prices',
    'who-its-for': 'who-its-for', examples: 'examples', faq: 'faq',
  };
  let active = '';
  const placePill = () => {
    if (!nav || !pill) return;
    const a = $<HTMLAnchorElement>('a.is-on', nav);
    if (!a || !a.offsetWidth) { pill.style.opacity = '0'; return; }
    const first = pill.style.opacity !== '1';
    if (first) pill.style.transition = 'opacity .3s';
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.style.opacity = '1';
    if (first) requestAnimationFrame(() => { pill.style.transition = ''; });
  };
  const setActive = (id: string) => {
    if (id === active) return;
    active = id;
    links.forEach((a) => {
      const on = a.dataset.spy === id;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    placePill();
  };
  if (!('IntersectionObserver' in window)) return;
  const hits = new Set<string>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? hits.add(en.target.id) : hits.delete(en.target.id)));
    const id = Object.keys(pairs).find((k) => hits.has(k));
    setActive(id ? pairs[id] : '');
  }, { rootMargin: '-45% 0px -54% 0px' });
  Object.keys(pairs).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  addEventListener('resize', placePill);
  document.fonts?.ready.then(placePill);
}

/* Mobile menu: a modal sheet with a focus trap, Escape to close, scroll locked underneath */
function menu() {
  const sheet = $('[data-mnav]');
  const openBtn = $<HTMLButtonElement>('[data-menu-open]');
  if (!sheet || !openBtn) return;
  const closeBtn = $<HTMLButtonElement>('.menu-btn', sheet);
  const focusables = () => $$<HTMLElement>('a[href],button', sheet);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const open = () => {
    sheet.classList.remove('is-closing');
    sheet.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeBtn?.focus();
  };
  const close = (returnFocus: boolean) => {
    if (sheet.hidden) return;
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    const done = () => { sheet.hidden = true; sheet.classList.remove('is-closing'); };
    if (reduced) done();
    else {
      sheet.classList.add('is-closing');
      const t = setTimeout(done, 400);
      sheet.addEventListener('animationend', () => { clearTimeout(t); done(); }, { once: true });
    }
    if (returnFocus) openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  $$('[data-menu-close]', sheet).forEach((el) => el.addEventListener('click', () => close(el === closeBtn)));
  matchMedia('(min-width: 1101px)').addEventListener('change', (m) => { if (m.matches) close(false); });
}

/* Hero: the enquiry card steps through missed call, text, enquiry; the photo drifts with the pointer */
function hero() {
  const shot = $('[data-shot]');
  const card = $('[data-hc]');
  if (!shot || !card) return;
  const states = $$('.hc-s', card);
  const bars = $$('.hc-bar i', card);
  let cur = 0;
  const show = (n: number) => {
    cur = n;
    states.forEach((s, k) => s.classList.toggle('is-on', k === n));
    bars.forEach((b, k) => {
      b.classList.remove('is-on', 'is-done');
      if (k < n) b.classList.add('is-done');
      else if (k === n) { void b.offsetWidth; b.classList.add('is-on'); }
    });
  };
  if (reduced) {
    states.forEach((s, k) => s.classList.toggle('is-on', k === 2));
    bars.forEach((b) => { b.classList.remove('is-on'); b.classList.add('is-done'); });
    return;
  }
  let visible = true;
  let timer = 0;
  const run = () => {
    clearInterval(timer);
    timer = window.setInterval(() => { if (visible && !document.hidden) show((cur + 1) % states.length); }, 3400);
  };
  run();
  if ('IntersectionObserver' in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(shot);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    shot.addEventListener('pointerenter', () => { show(0); run(); });
    shot.addEventListener('pointermove', (e) => {
      const b = shot.getBoundingClientRect();
      shot.style.setProperty('--px', (((e.clientX - b.left) / b.width - 0.5) * -12).toFixed(1) + 'px');
      shot.style.setProperty('--py', (((e.clientY - b.top) / b.height - 0.5) * -9).toFixed(1) + 'px');
    });
    shot.addEventListener('pointerleave', () => { shot.style.setProperty('--px', '0px'); shot.style.setProperty('--py', '0px'); });
  }
}

/* Problems: one answer at a time; "see the plan" links flash the plan they name */
function problems() {
  const root = $('[data-problems]');
  if (root) {
    const items = $$('.pb', root);
    const panels = $$('.pa', root);
    $$<HTMLButtonElement>('[data-pb]', root).forEach((btn, k) => btn.addEventListener('click', () => {
      items.forEach((it, j) => {
        it.classList.toggle('is-active', j === k);
        $('[data-pb]', it)?.setAttribute('aria-expanded', j === k ? 'true' : 'false');
      });
      panels.forEach((p, j) => p.classList.toggle('is-on', j === k));
    }));
  }
  $$('[data-hl]').forEach((a) => a.addEventListener('click', () => {
    const id = a.dataset.hl;
    if (!id) return;
    const plan = document.getElementById('plan-' + id);
    if (!plan) return;
    plan.classList.remove('is-hl');
    setTimeout(() => {
      plan.classList.add('is-hl');
      setTimeout(() => plan.classList.remove('is-hl'), 1800);
    }, reduced ? 0 : 650);
  }));
}

/* Story: the step at 58% of the viewport drives the phone; a click jumps to its step */
function story() {
  const root = $('[data-story]');
  if (!root) return;
  const steps = $$('[data-step]', root);
  const screens = $$('.scr', root);
  const rail = $('.rail i', root);
  let locked = false;
  let lockT = 0;
  const set = (n: number) => {
    steps.forEach((s, k) => {
      s.classList.toggle('is-on', k === n);
      const b = $('.step-b', s);
      if (k === n) b?.setAttribute('aria-current', 'step'); else b?.removeAttribute('aria-current');
    });
    screens.forEach((s, k) => s.classList.toggle('is-on', k === n));
    rail?.style.setProperty('--r', String(n / Math.max(1, steps.length - 1)));
  };
  steps.forEach((s, k) => $('.step-b', s)?.addEventListener('click', () => {
    set(k);
    locked = true;
    clearTimeout(lockT);
    lockT = window.setTimeout(() => { locked = false; }, 1000);
    s.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (locked) return;
    const hit = entries.find((en) => en.isIntersecting);
    if (hit) set(steps.indexOf(hit.target as HTMLElement));
  }, { rootMargin: '-57% 0px -42% 0px' });
  steps.forEach((s) => io.observe(s));
}

/* Prices: the toggle rolls every digit to the other price; "Choose" carries the plan into the form */
function prices() {
  const seg = $('[data-seg]');
  const plans = $$('[data-plan]');
  const full = $<HTMLFormElement>('[data-form="full"]');
  if (!seg) return;
  const btns = $$<HTMLButtonElement>('[data-mode]', seg);
  const setMode = (mode: 'with' | 'without') => {
    state.mode = mode;
    seg.classList.toggle('is-b', mode === 'without');
    btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'));
    plans.forEach((p) => {
      const price = Number(p.dataset[mode]);
      const ds = String(price).padStart(3, ' ').split('');
      $$('.roll', p).forEach((r, k) => {
        r.classList.toggle('is-blank', ds[k] === ' ');
        if (ds[k] === ' ') return;
        // Every digit shows while the column rolls; at rest only the one in the window.
        r.classList.add('is-rolling');
        clearTimeout(Number(r.dataset.t));
        r.dataset.t = String(setTimeout(() => r.classList.remove('is-rolling'), reduced ? 0 : 1100));
        $('.roll-c', r)?.style.setProperty('--d', ds[k]);
        $$('.roll-c span', r).forEach((s, n) => s.classList.toggle('on', String(n) === ds[k]));
      });
      const sr = $('[data-sr-price]', p);
      if (sr) sr.textContent = sr.textContent!.replace(/£[\d,]+/, '£' + price.toLocaleString('en-GB'));
      const sub = $('[data-sub]', p);
      if (sub) sub.textContent = mode === 'with' ? T.subWith : T.subWithout;
    });
    const modeInput = full?.elements.namedItem('mode') as HTMLInputElement | null;
    if (modeInput) modeInput.value = mode;
    chip();
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const mode = b.dataset.mode as 'with' | 'without';
    if (mode === state.mode) return;
    setMode(mode);
    ev('plan_toggle', { mode });
  }));
  $$('[data-choose]').forEach((a) => a.addEventListener('click', () => {
    const id = a.dataset.choose!;
    state.chosen = id;
    if (full) {
      $$<HTMLInputElement>('input[name="plans"]', full).forEach((c) => { c.checked = c.value === id; });
      const need = $<HTMLInputElement>(`input[name="need"][value="${state.mode === 'with' ? 'website' : 'enquiries'}"]`, full);
      if (need) need.checked = true;
      const s2 = $<HTMLDetailsElement>('[data-s2]', full);
      if (s2) s2.open = true;
    }
    chip();
    ev('plan_choose', { plan: id, mode: state.mode });
  }));
}

function chip() {
  const el = $('[data-chip]');
  if (!el || !state.chosen) return;
  const span = $('span', el);
  if (span) span.textContent = `${T.planChip}: ${T.plans[state.chosen]} · ${state.mode === 'with' ? T.withSite : T.forSite}`;
  el.hidden = false;
}

/* Forms: step 1 saves the enquiry at once; step 2 appends to the same enquiry. Data never goes in the URL. */
function contactKind(v: string) {
  const s = v.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return 'email';
  if (/^[\d\s+().-]+$/.test(s) && s.replace(/\D/g, '').length >= 10) return 'phone';
  return '';
}

function forms() {
  const quick = $<HTMLFormElement>('[data-form="quick"]');
  const full = $<HTMLFormElement>('[data-form="full"]');
  [quick, full].forEach((f) => {
    if (!f) return;
    const ts = f.elements.namedItem('ts') as HTMLInputElement | null;
    if (ts) ts.value = String(Date.now());
    f.addEventListener('input', (e) => {
      const el = e.target as HTMLElement;
      if (el.getAttribute('aria-invalid') === 'true') el.removeAttribute('aria-invalid');
      if (!$('[aria-invalid="true"]', f)) { const err = $('.err', f); if (err) err.hidden = true; }
    });
    f.addEventListener('submit', (e) => { e.preventDefault(); send(f); });
  });
}

function showError(f: HTMLFormElement, msg: string, links = false) {
  const err = $('.err', f);
  const box = $('[data-err]', f);
  if (!err || !box) return;
  box.textContent = msg;
  if (links) {
    const list = T.fallback || [];
    if (list.length) {
      box.append(' ' + T.errNetworkOr + ' ');
      list.forEach((l, i) => {
        if (i) box.append(' · ');
        const a = document.createElement('a');
        a.href = l.href; a.textContent = l.t; a.className = 'lnk'; a.rel = 'noopener';
        box.append(a);
      });
    } else box.append('.');
  }
  err.hidden = false;
}

async function send(f: HTMLFormElement) {
  const btn = $<HTMLButtonElement>('button[type="submit"]', f);
  if (!btn || btn.disabled) return;
  const isQuick = f.dataset.form === 'quick';
  const appending = !isQuick && !!state.leadId;
  const fd = new FormData(f);
  const name = String(fd.get('name') || '').trim();
  const contact = String(fd.get('contact') || '').trim();
  const kind = appending ? (contactKind(state.contact) || 'phone') : contactKind(contact);

  if (!appending) {
    const nameEl = f.elements.namedItem('name') as HTMLInputElement;
    const contactEl = f.elements.namedItem('contact') as HTMLInputElement;
    nameEl.toggleAttribute('aria-invalid', !name);
    contactEl.toggleAttribute('aria-invalid', !kind);
    if (!name) nameEl.setAttribute('aria-invalid', 'true');
    if (!kind) contactEl.setAttribute('aria-invalid', 'true');
    if (!name || !kind) {
      showError(f, !name && !kind ? T.errBoth : !name ? T.errName : T.errContact);
      (!name ? nameEl : contactEl).focus();
      return;
    }
  }

  const payload: Record<string, unknown> = {};
  fd.forEach((v, k) => {
    if (k === 'plans' || k === 'addons') ((payload[k] as string[]) ||= []).push(String(v));
    else payload[k] = String(v);
  });
  if (appending) { payload.step = '2'; payload.id = state.leadId; payload.name = state.name; payload.contact = state.contact; }
  else payload.step = isQuick ? '1' : 'full';

  const ar = $('.ar', btn);
  const arHtml = ar?.innerHTML || '';
  btn.disabled = true;
  if (ar) ar.innerHTML = `<span class="spin" aria-hidden="true"></span><span class="sr">${T.sending}</span>`;
  const err = $('.err', f);
  if (err) err.hidden = true;

  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.ok) throw new Error('lead ' + res.status);
    done(f, { isQuick, appending, name: appending ? state.name : name, contact: appending ? state.contact : contact, id: out.id, confirm: !!out.confirm });
  } catch {
    showError(f, T.errNetwork, true);
  } finally {
    btn.disabled = false;
    if (ar) ar.innerHTML = arHtml;
  }
}

function done(f: HTMLFormElement, r: { isQuick: boolean; appending: boolean; name: string; contact: string; id: string; confirm: boolean }) {
  const okBox = $(`[data-ok="${r.isQuick ? 'quick' : 'full'}"]`);
  const fill = (s: string) => s.replace('{name}', r.name);
  if (!r.appending) { state.leadId = r.id || ''; state.name = r.name; state.contact = r.contact; }

  if (r.isQuick) {
    ev('lead_step1', { source: 'quick' });
    // The contact form becomes step 2 of the same enquiry.
    const full = $<HTMLFormElement>('[data-form="full"]');
    if (full) {
      const s1 = $('[data-s1]', full);
      if (s1) s1.hidden = true;
      (full.elements.namedItem('name') as HTMLInputElement).value = r.name;
      (full.elements.namedItem('contact') as HTMLInputElement).value = r.contact;
      const need = (f.elements.namedItem('need') as RadioNodeList | null)?.value;
      const mirror = need ? $<HTMLInputElement>(`input[name="need"][value="${need}"]`, full) : null;
      if (mirror) mirror.checked = true;
      const banner = $('[data-banner]', full);
      const bt = $('[data-banner-title]', full);
      if (bt) bt.textContent = fill(T.banner);
      if (banner) banner.hidden = false;
      const s2 = $<HTMLDetailsElement>('[data-s2]', full);
      if (s2) s2.open = true;
      const label = $('[data-btn-label]', full);
      if (label) label.textContent = T.sendMore;
    }
  } else {
    if (!r.appending) ev('lead_step1', { source: 'contact' });
    const extra = ['business', 'town', 'site', 'heard', 'message'].some((k) => String((f.elements.namedItem(k) as HTMLInputElement | null)?.value || '').trim())
      || !!$('input[name="plans"]:checked, input[name="addons"]:checked', f);
    if (r.appending || extra) ev('lead_step2');
  }

  f.hidden = true;
  if (!okBox) return;
  const title = $('[data-ok-title]', okBox);
  if (title) title.textContent = fill(r.isQuick ? T.okTitle : T.ok2);
  const email = $('[data-ok-email]', okBox);
  if (email) email.hidden = !r.confirm;
  okBox.hidden = false;
  okBox.tabIndex = -1;
  okBox.focus({ preventScroll: true });
}
