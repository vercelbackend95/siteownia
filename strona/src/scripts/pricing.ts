// Pricing page: the live estimate (hero), plan picks, add-on toggles, the comparison filter and the estimate pill.
// One state drives every view. Without this script the page still reads: every price is in the HTML, the filter
// shows everything, the form posts. GSAP tweens the numbers and the chart and animates the filter with Flip;
// under reduced motion every change lands at once.
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

type Mode = 'with' | 'without' | 'once';
type OnceItem = 'website' | 'gbp';
type Data = {
  lang: 'pl' | 'en';
  setup: number; extra: number; code: number;
  plans: Record<string, { with: number; without: number; name: string }>;
  once: Record<OnceItem, number>;
  onceNames: Record<OnceItem, string>;
  addons: Record<string, { price: number; name: string }>;
  modes: Record<Mode, string>;
  per: string; perOnce: string; noAddons: string; sr: string;
  rows: { today: string; year: string; after: string; addons: string; then: string };
  empty: string; picked: string; pick: string; added: string; add: string;
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n: number) => '£' + Math.round(n).toLocaleString('en-GB');

let D: Data;
const state = { mode: 'with' as Mode, plan: 'growth', once: 'website' as OnceItem, addons: new Set<string>() };

export function initPricing() {
  const raw = $('#pr-data')?.textContent;
  const calc = $<HTMLFormElement>('[data-calc]');
  if (!raw || !calc) return;
  D = JSON.parse(raw);
  wireCalc(calc);
  wirePicks();
  wireAddons();
  wireFilter();
  wirePill();
  render(true);
}

/* ---------- the numbers ---------- */

function figures() {
  const addonSum = [...state.addons].reduce((s, id) => s + (D.addons[id]?.price || 0), 0);
  if (state.mode === 'once') {
    const price = D.once[state.once];
    return { big: price, today: price + addonSum, year: price + addonSum, after: 0, addonSum, monthly: 0 };
  }
  const monthly = D.plans[state.plan][state.mode];
  const setup = state.mode === 'with' ? D.setup : 0;
  const after = state.mode === 'with' ? monthly - D.extra : monthly;
  return { big: monthly, today: setup + monthly + addonSum, year: setup + 12 * monthly + addonSum, after, addonSum, monthly };
}

/** Two years of payments, one bar a month: month 1 carries the setup and add-ons. */
function series(f: ReturnType<typeof figures>) {
  return Array.from({ length: 24 }, (_, i) => {
    if (state.mode === 'once') return i === 0 ? f.today : 0;
    if (i === 0) return f.today;
    return i < D.code ? f.monthly : f.after;
  });
}

/** Tweens the number in an element from what it shows now to `to`; `fmt` writes it. */
const tweens = new WeakMap<Element, { v: number }>();
function count(el: HTMLElement | null, to: number, fmt: (n: number) => string, instant: boolean) {
  if (!el) return;
  let o = tweens.get(el);
  if (!o) { o = { v: Number(el.dataset.v ?? to) }; tweens.set(el, o); }
  el.dataset.v = String(to);
  if (instant || reduced) { gsap.killTweensOf(o); o.v = to; el.textContent = fmt(to); return; }
  gsap.to(o, { v: to, duration: 0.55, ease: 'power3.out', overwrite: true, onUpdate: () => { el.textContent = fmt(o!.v); } });
}

let srTimer = 0;
function render(first = false) {
  const f = figures();
  const calc = $('[data-calc]')!;
  const once = state.mode === 'once';
  const per = once ? ' ' + D.perOnce : D.per;

  // segmented control thumb and the plan / one-off pickers
  $('[data-seg3]')?.style.setProperty('--i', String(['with', 'without', 'once'].indexOf(state.mode)));
  const planSet = $<HTMLFieldSetElement>('[data-pills="plan"]', calc)!;
  const onceSet = $<HTMLFieldSetElement>('[data-pills="once"]', calc)!;
  planSet.hidden = once;
  onceSet.hidden = !once;
  $$<HTMLInputElement>('input[name="mode"]', calc).forEach((r) => { r.checked = r.value === state.mode; });
  $$<HTMLInputElement>('input[name="plan"]', calc).forEach((r) => { r.checked = r.value === state.plan; });
  $$<HTMLInputElement>('input[name="onceItem"]', calc).forEach((r) => { r.checked = r.value === state.once; });
  if (!once) {
    $$('[data-plan-price]', calc).forEach((el) => count(el, D.plans[el.dataset.planPrice!][state.mode as 'with' | 'without'], money, first));
  }

  // the outputs
  count($('[data-out="big"]', calc), f.big, (n) => Math.round(n).toLocaleString('en-GB'), first);
  const perEl = $('[data-out="per"]', calc);
  if (perEl) perEl.textContent = per;
  count($('[data-out="today"]', calc), f.today, money, first);
  count($('[data-out="year"]', calc), f.year, money, first);
  count($('[data-out="after"]', calc), f.after, (n) => money(n) + D.per, first);
  ($('[data-row="year"]', calc) as HTMLElement).hidden = once;
  ($('[data-row="after"]', calc) as HTMLElement).hidden = once;
  ($('[data-row="then"]', calc) as HTMLElement).hidden = !once;
  const addEl = $('[data-out="addons"]', calc);
  if (addEl) addEl.textContent = state.addons.size ? `${state.addons.size} · ${money(f.addonSum)}` : D.noAddons;

  chart(series(f), first);
  pickButtons();
  addonButtons();
  summary(f);
  pill(f);

  if (!first) {
    clearTimeout(srTimer);
    srTimer = window.setTimeout(() => {
      const sr = $('[data-calc-sr]');
      if (sr) sr.textContent = `${D.sr} ${money(f.big)}${per}, ${D.rows.today.toLowerCase()} ${money(f.today)}.`;
    }, 700);
  }
}

/* ---------- the chart: 24 bars, each scaled to the largest payment ---------- */

let chartDrawn = false;
function chart(values: number[], first: boolean) {
  const bars = $$('[data-chart] .chart-bars i');
  if (!bars.length) return;
  const max = Math.max(...values, 1);
  const target = (i: number) => Math.max(values[i] / max, values[i] ? 0.04 : 0.015);
  if (reduced) { bars.forEach((b, i) => gsap.set(b, { scaleY: target(i) })); return; }
  if (first && !chartDrawn) {
    // On load the bars grow in after the hero card has landed.
    chartDrawn = true;
    gsap.fromTo(bars, { scaleY: 0 }, { scaleY: (i) => target(i), duration: 0.9, ease: 'expo.out', stagger: 0.022, delay: 0.75 });
    return;
  }
  gsap.to(bars, { scaleY: (i) => target(i), duration: 0.6, ease: 'expo.out', stagger: { each: 0.012, from: 'start' }, overwrite: true });
}

/* ---------- inputs ---------- */

function wireCalc(calc: HTMLFormElement) {
  calc.addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name === 'mode') state.mode = el.value as Mode;
    if (el.name === 'plan') state.plan = el.value;
    if (el.name === 'onceItem') state.once = el.value as OnceItem;
    render();
  });
}

function wirePicks() {
  $$<HTMLButtonElement>('[data-pick]').forEach((b) => b.addEventListener('click', () => {
    state.plan = b.dataset.pick!;
    if (state.mode === 'once') state.mode = 'with';
    render();
    const card = b.closest('.plan');
    if (card && !reduced) gsap.fromTo(card, { y: 0 }, { y: -6, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 });
  }));
  $$<HTMLButtonElement>('[data-once]').forEach((b) => b.addEventListener('click', () => {
    state.mode = 'once';
    state.once = b.dataset.once as OnceItem;
    render();
    $('[data-calc]')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }));
}

function pickButtons() {
  $$<HTMLButtonElement>('[data-pick]').forEach((b) => {
    const on = state.mode !== 'once' && b.dataset.pick === state.plan;
    if (b.getAttribute('aria-pressed') === String(on)) return;
    b.setAttribute('aria-pressed', String(on));
    const label = $('[data-pick-label]', b);
    if (label) label.textContent = on ? D.picked : `${D.pick} ${D.plans[b.dataset.pick!].name}`;
    const path = $('.ar path', b);
    if (path) path.setAttribute('d', on ? 'M5 12.5l4.2 4.2L19 7' : 'M12 5v14M5 12h14');
  });
}

function wireAddons() {
  $$<HTMLButtonElement>('[data-addon]').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.addon!;
    if (state.addons.has(id)) state.addons.delete(id); else state.addons.add(id);
    render();
    const ic = $('.add-ti', b);
    if (ic && !reduced) gsap.fromTo(ic, { scale: 0.8 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
  }));
}

function addonButtons() {
  $$<HTMLButtonElement>('[data-addon]').forEach((b) => {
    const on = state.addons.has(b.dataset.addon!);
    b.setAttribute('aria-pressed', String(on));
    const label = $('[data-addon-label]', b);
    if (label) label.textContent = on ? D.added : D.add;
    const path = $('.add-ti path', b);
    if (path) path.setAttribute('d', on ? 'M5 12.5l4.2 4.2L19 7' : 'M12 5v14M5 12h14');
  });
}

/* ---------- the comparison filter: rows outside the group leave, the rest close up (Flip) ---------- */

function wireFilter() {
  const bar = $('[data-filters]');
  const table = $('[data-table]');
  if (!bar || !table) return;
  const rows = $$('[data-group]', table);
  $$<HTMLButtonElement>('[data-filter]', bar).forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.filter!;
    if (b.getAttribute('aria-pressed') === 'true') return;
    $$('[data-filter]', bar).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const st = Flip.getState(rows);
    rows.forEach((r) => { r.hidden = g !== 'all' && r.dataset.group !== g; });
    if (reduced) return;
    Flip.from(st, {
      duration: 0.5, ease: 'expo.out', absolute: false, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.025 }),
    });
  }));
}

/* ---------- the closing form: the estimate in words and as hidden fields ---------- */

function summary(f: ReturnType<typeof figures>) {
  const title = $('[data-sum-title]');
  const list = $('[data-sum-list]');
  const form = $<HTMLFormElement>('[data-form="quick"]');
  const name = state.mode === 'once' ? D.onceNames[state.once] : `${D.plans[state.plan].name} · ${D.modes[state.mode]}`;
  if (title) title.textContent = name;
  if (list) {
    const rows: [string, string][] = [[D.rows.today, money(f.today)]];
    if (state.mode !== 'once') rows.push([D.rows.year, money(f.year)], [D.rows.after, money(f.after) + D.per]);
    state.addons.forEach((id) => rows.push([D.addons[id].name, money(D.addons[id].price)]));
    list.replaceChildren(...rows.map(([k, v]) => {
      const li = document.createElement('li');
      const s = document.createElement('span'); s.textContent = k;
      const b = document.createElement('b'); b.className = 'mono'; b.textContent = v;
      li.append(s, b);
      return li;
    }));
  }
  if (!form) return;
  const set = (key: string, v: string) => { const el = $<HTMLInputElement>(`[data-h="${key}"]`, form); if (el) el.value = v; };
  set('need', state.mode === 'without' ? 'enquiries' : state.mode === 'once' && state.once === 'gbp' ? 'gbp' : 'website');
  set('mode', state.mode === 'without' ? 'without' : 'with');
  const planInput = $<HTMLInputElement>('[data-h="plan"]', form);
  if (planInput) { planInput.value = state.plan; planInput.disabled = state.mode === 'once'; }
  // one hidden input per add-on, so the form posts them as a list
  $$('input[data-h-addon]', form).forEach((el) => el.remove());
  const anchor = $('[data-h="addons"]', form);
  state.addons.forEach((id) => {
    const inp = document.createElement('input');
    inp.type = 'hidden'; inp.name = 'addons'; inp.value = id; inp.dataset.hAddon = '';
    anchor?.after(inp);
  });
}

/* ---------- the estimate pill: shows once the hero card is off screen, hides at the form ---------- */

function pill(f: ReturnType<typeof figures>) {
  const v = $('[data-est-v]');
  const per = $('[data-est-per]');
  if (v) v.textContent = money(f.big);
  if (per) per.textContent = state.mode === 'once' ? ' ' + D.perOnce : D.per;
}

function wirePill() {
  const el = $('[data-est]');
  const calc = $('[data-calc]');
  const contact = $('#contact');
  if (!el || !calc || !('IntersectionObserver' in window)) return;
  let calcSeen = true, contactSeen = false, touched = false;
  const update = () => el.classList.toggle('is-on', touched && !calcSeen && !contactSeen);
  new IntersectionObserver(([e]) => { calcSeen = e.isIntersecting; update(); }).observe(calc);
  if (contact) new IntersectionObserver(([e]) => { contactSeen = e.isIntersecting; update(); }).observe(contact);
  // the pill appears only after the visitor has shaped an estimate, so it never nags a passer-by
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest('[data-pick],[data-addon],[data-once]')) { touched = true; update(); }
  });
  $('[data-calc]')?.addEventListener('change', () => { touched = true; update(); });
}
