// Client panel: renders the quote, the tiles and the detail drawer from the model the page embeds (#db-data).
// No framework and no chart library: small SVG bar charts drawn here. Switching period re-renders the tiles.
import type { Dashboard, Model, Tile, TileId, PeriodLen } from '../lib/dashboard';
import type { Insight } from '../lib/insights';
import type { DashText } from '../data/dashboard-text';

type Data = { name: string; lang: 'pl' | 'en'; T: DashText; dashboard: Dashboard; insights: { week: Insight | null; month: Insight | null }; links: { inbox?: string; reports?: string } };

const ORDER: TileId[] = ['enquiries', 'calls', 'forms', 'visits', 'google', 'maps', 'ai'];
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const ICON = {
  go: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10V2.5M2.5 6 6 2.5 9.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2v7.5M2.5 6 6 9.5 9.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  x: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

export function mount() {
  const el = document.getElementById('db-data');
  const found = document.querySelector<HTMLElement>('[data-dash]');
  if (!el || !found) return;
  const root: HTMLElement = found;
  const D = JSON.parse(el.textContent || '{}') as Data;
  const { T, lang } = D;
  const loc = lang === 'pl' ? 'pl-PL' : 'en-GB';
  const nf = new Intl.NumberFormat(loc);
  const num = (n: number | null | undefined, digits = 0) => (n === null || n === undefined ? '–' : new Intl.NumberFormat(loc, { maximumFractionDigits: digits }).format(n));
  const date = (d: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { ...opts, timeZone: 'UTC' });
  let period: PeriodLen = 30;
  const model = (): Model => D.dashboard.models[period];

  // ---------- Quote ----------
  const q = (s: string) => root.querySelector<HTMLElement>(`[data-q-${s}]`)!;
  function quote(kind: 'week' | 'month') {
    const ins = D.insights[kind];
    root.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === kind)));
    q('text').textContent = ins?.quote || T.noQuote;
    q('kind').textContent = kind === 'week' ? T.quoteTitle : (lang === 'pl' ? 'Analiza miesiąca' : 'This month');
    q('range').textContent = ins ? `${date(ins.from, { day: 'numeric', month: 'long' })} – ${date(ins.to, { day: 'numeric', month: 'long' })}` : '';
    q('by').textContent = ins?.by === 'ai' ? T.quoteBy : '';
    const fill = (key: 'points' | 'tips', list: string[]) => {
      q(key).innerHTML = list.map((x) => `<li>${esc(x)}</li>`).join('');
      q(`${key}-wrap`).hidden = !list.length;
    };
    fill('points', ins?.points || []);
    fill('tips', ins?.tips || []);
  }
  root.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.addEventListener('click', () => quote(b.dataset.q as 'week' | 'month')));
  quote(D.insights.week || !D.insights.month ? 'week' : 'month');

  // ---------- Tiles ----------
  function delta(t: Tile) {
    if (t.value === null || t.prev === null || t.missing) return '';
    if (t.prev === 0 && t.value === 0) return '';
    if (t.prev === 0) return `<span class="db-delta is-up" title="${esc(`${T.vsPrev} ${T.periods[period]}: 0`)}">${ICON.up}${lang === 'pl' ? 'nowe' : 'new'}</span>`;
    const pct = Math.round(((t.value - t.prev) / t.prev) * 100);
    const cls = pct > 0 ? 'is-up' : pct < 0 ? 'is-down' : 'is-flat';
    return `<span class="db-delta ${cls}" title="${esc(`${T.vsPrev} ${T.periods[period]}: ${nf.format(t.prev)}`)}">${pct > 0 ? ICON.up : pct < 0 ? ICON.down : ''}${pct > 0 ? '+' : ''}${pct}%</span>`;
  }

  function sub(t: Tile): string {
    const S = T.sub;
    const b = (n: number | null | undefined, d = 0) => `<b>${num(n, d)}</b>`;
    switch (t.id) {
      case 'enquiries': return t.sub.missed ? `${b(t.sub.missed)} ${S.missed}` : esc(T.tiles.enquiries.hint);
      case 'calls': return `${b(t.sub.tel)} ${S.tel} · ${b(t.sub.whatsapp)} ${S.whatsapp}`;
      case 'forms': return `${b(t.sub.started)} ${S.started}${t.sub.rate !== null ? ` · ${b(t.sub.rate)}% ${S.rate}` : ''}`;
      case 'visits': return `${b(t.sub.unique)} ${S.unique}${t.sub.mobile !== null ? ` · ${b(t.sub.mobile)}% ${S.mobile}` : ''}`;
      case 'google': return `${b(t.sub.impressions)} ${S.impressions}${t.sub.position !== null ? ` · ${S.position} ${b(t.sub.position, 1)}` : ''}`;
      default: return esc(T.tiles[t.id].hint);
    }
  }

  function spark(series: (number | null)[], h: number) {
    const n = series.length || 1;
    const max = Math.max(1, ...series.map((v) => v || 0));
    const w = 100 / n;
    const gap = n > 40 ? 0.15 : n > 14 ? 0.3 : 0.9;
    return `<svg class="db-spark" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true">${series.map((v, i) => {
      const bh = v === null ? 0 : Math.max(v > 0 ? 2 : 0.8, (v / max) * (h - 2));
      return `<rect x="${(i * w + gap / 2).toFixed(2)}" y="${(h - bh).toFixed(2)}" width="${Math.max(0.2, w - gap).toFixed(2)}" height="${bh.toFixed(2)}" rx="${n > 40 ? 0 : 0.6}" class="${v ? 'is-cur' : ''}"/>`;
    }).join('')}</svg>`;
  }

  const tilesEl = root.querySelector<HTMLElement>('[data-tiles]')!;
  function tiles() {
    const m = model();
    root.querySelector<HTMLElement>('[data-range]')!.textContent = `${date(m.from, { day: 'numeric', month: 'long' })} – ${date(m.to, { day: 'numeric', month: 'long', year: 'numeric' })}`;
    tilesEl.innerHTML = ORDER.map((id) => {
      const t = m.tiles[id];
      const name = T.tiles[id].name;
      const wide = id === 'enquiries';
      const cls = `db-tile${wide ? ' db-tile--wide' : ''}${t.locked ? ' is-locked' : ''}${t.missing ? ' is-missing' : ''}`;
      const label = `${name}: ${t.locked ? T.locked : t.missing ? T.missing[id] : num(t.value)}. ${T.open}`;
      const body = t.missing && !t.locked
        ? `<p class="db-missing">${esc(T.missing[id])}</p>`
        : `<div class="db-num"><span class="db-val">${num(t.value)}</span>${delta(t)}</div><p class="db-sub">${sub(t)}</p>${spark(t.series, wide ? 40 : 30)}`;
      return `<button type="button" class="${cls}" data-tile="${id}" aria-label="${esc(label)}" aria-haspopup="dialog">
        <span class="db-tile-head"><span class="db-tile-name">${esc(name)}</span><span class="db-tile-go">${ICON.go}</span></span>
        ${body}
        ${t.locked ? `<span class="db-lock">${ICON.lock}${esc(T.locked)}</span>` : ''}
      </button>`;
    }).join('');
  }

  // ---------- Drawer ----------
  const drawer = root.querySelector<HTMLDialogElement>('[data-drawer]')!;
  const dr = root.querySelector<HTMLElement>('[data-dr]')!;

  function chart(series: (number | null)[], days: string[]) {
    const W = 560, H = 180, padL = 30, padB = 22, padT = 8;
    const n = series.length || 1;
    const max = Math.max(1, ...series.map((v) => v || 0));
    const step = Math.pow(10, Math.floor(Math.log10(max)));
    const top = Math.ceil(max / step) * step;
    const bw = (W - padL) / n;
    const gap = n > 40 ? 1 : n > 14 ? 2 : 6;
    const y = (v: number) => padT + (H - padB - padT) * (1 - v / top);
    const ticks = (top % 2 === 0 ? [0, top / 2, top] : [0, top]).filter((v, i, a) => a.indexOf(v) === i);
    const labEvery = n > 40 ? 15 : n > 14 ? 7 : 1;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.details.daily)}">`;
    s += ticks.map((v) => `<line class="grid" x1="${padL}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text class="lab" x="${padL - 6}" y="${y(v) + 4}" text-anchor="end">${num(v)}</text>`).join('');
    series.forEach((v, i) => {
      const x = padL + i * bw + gap / 2;
      if (v === null) { s += `<rect class="empty" x="${x}" y="${H - padB - 2}" width="${Math.max(1, bw - gap)}" height="2"/>`; return; }
      const yy = y(v);
      s += `<rect class="bar" data-i="${i}" x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${Math.max(1, bw - gap).toFixed(1)}" height="${Math.max(v ? 2 : 0, H - padB - yy).toFixed(1)}" rx="${n > 40 ? 0 : 2}"/>`;
    });
    days.forEach((d, i) => {
      if ((n - 1 - i) % labEvery) return;
      s += `<text class="lab" x="${padL + i * bw + bw / 2}" y="${H - 6}" text-anchor="${i === n - 1 && n > 7 ? 'end' : 'middle'}">${esc(date(d))}</text>`;
    });
    return `<div class="db-chart"><h3>${esc(T.details.daily)}</h3><div class="db-chart-wrap">${s}</svg><span class="db-tip" data-tip></span></div></div>`;
  }

  const list = (title: string, rows: [string, number][], name: (k: string) => string = (k) => k) => {
    if (!rows.length) return '';
    const max = Math.max(...rows.map((r) => r[1]), 1);
    return `<div class="db-list"><h3>${esc(title)}</h3><ol>${rows.map(([k, v]) => `<li style="--w:${Math.round((v / max) * 100)}%"><span>${esc(name(k))}</span><b>${nf.format(v)}</b></li>`).join('')}</ol></div>`;
  };
  const table = (title: string, rows: { key: string; clicks: number; impressions: number; position: number }[], first: string) => rows.length
    ? `<div class="db-list"><h3>${esc(title)}</h3><table class="db-table"><thead><tr><th>${esc(first)}</th><th>${esc(T.details.clicks)}</th><th>${esc(T.details.impr)}</th><th>${esc(T.details.pos)}</th></tr></thead><tbody>${rows.map((r) => `<tr><td title="${esc(r.key)}">${esc(r.key)}</td><td>${nf.format(r.clicks)}</td><td>${nf.format(r.impressions)}</td><td>${num(r.position, 1)}</td></tr>`).join('')}</tbody></table></div>`
    : '';
  const stats = (items: [string, number | null | undefined, number?][]) => `<dl class="db-stats">${items.map(([k, v, d]) => `<div><dt>${esc(k)}</dt><dd>${num(v ?? null, d || 0)}</dd></div>`).join('')}</dl>`;
  const note = (s: string) => `<p class="db-note">${esc(s)}</p>`;
  const srcName = (k: string) => T.sources[k] || k;
  const aiName = (k: string) => T.ai[k] || k;
  const enqSrc = (k: string) => k === 'missed-call' ? (lang === 'pl' ? 'Nieodebrany telefon' : 'Missed call') : k.replace(/^form\s*/, lang === 'pl' ? 'Formularz ' : 'Form ');

  function open(id: TileId) {
    const m = model();
    const t = m.tiles[id];
    const days = Array.from({ length: t.series.length }, (_, i) => { const d = new Date(m.from + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + i); return d.toISOString().slice(0, 10); });
    const L = m.lists, S = T.sub, X = T.details;
    let body = '';
    if (t.locked) body = note(T.locked);
    else if (t.missing) body = note(T.missing[id]);
    else {
      body += `<div class="db-num"><span class="db-val">${num(t.value)}</span>${delta(t)}</div>`;
      switch (id) {
        case 'enquiries': body += chart(t.series, days) + list(X.enquirySources, L.enquirySources, enqSrc) + (D.links.inbox ? `<p><a class="btn btn-primary" href="${esc(D.links.inbox)}"><span>${esc(T.tabs.inbox)}</span><span class="ar">${ICON.go}</span></a></p>` : ''); break;
        case 'calls': body += stats([[S.tel, t.sub.tel], [S.whatsapp, t.sub.whatsapp], [S.email, t.sub.email]]) + chart(t.series, days) + list(X.callPages, L.callPages); break;
        case 'forms': body += stats([[S.started, t.sub.started], [`% ${S.rate}`, t.sub.rate], [S.cta, t.sub.cta]]) + chart(t.series, days) + list(X.formPages, L.formPages) + list(X.ctas, L.ctas); break;
        case 'visits': body += stats([[S.unique, t.sub.unique], [S.views, t.sub.views], [`% ${S.mobile}`, t.sub.mobile]]) + chart(t.series, days) + list(X.sources, L.sources, srcName) + list(X.landing, L.landing) + list(X.pages, L.pages) + list(X.referrers, L.referrers) + list(X.devices, L.devices, (k) => T.devices[k] || k); break;
        case 'google': body += stats([[S.impressions, t.sub.impressions], [S.position, t.sub.position, 1], [`% ${S.ctr}`, t.sub.ctr, 1], [S.visits, t.sub.visits]]) + chart(t.series, days) + table(X.queries, L.queries, X.phrase) + table(X.searchPages, L.searchPages, X.page) + note(`${X.gscLag}${m.gscUntil ? ` (${T.until} ${date(m.gscUntil, { day: 'numeric', month: 'long' })})` : ''}`); break;
        case 'maps': body += chart(t.series, days) + note(X.mapsNote); break;
        case 'ai': body += chart(t.series, days) + list(X.ai, L.ai, aiName) + note(X.aiNote); break;
      }
    }
    dr.innerHTML = `<div class="db-dr-top"><div><h2 id="db-dr-title">${esc(T.tiles[id].name)}</h2><p>${esc(T.tiles[id].hint)} · ${esc(date(m.from, { day: 'numeric', month: 'short' }))} – ${esc(date(m.to, { day: 'numeric', month: 'short' }))}</p></div><button type="button" class="db-x" data-close aria-label="${esc(T.close)}">${ICON.x}</button></div>${body || `<p class="db-none">${esc(X.none)}</p>`}`;
    const tip = dr.querySelector<HTMLElement>('[data-tip]');
    const svg = dr.querySelector<SVGSVGElement>('.db-chart svg');
    if (tip && svg) {
      svg.addEventListener('pointermove', (e) => {
        const r = (e.target as Element).closest('rect.bar') as SVGRectElement | null;
        if (!r) { tip.style.opacity = '0'; return; }
        const i = Number(r.dataset.i);
        const box = svg.getBoundingClientRect(), rb = r.getBoundingClientRect();
        tip.textContent = `${date(days[i], { weekday: 'short', day: 'numeric', month: 'short' })}: ${num(t.series[i])}`;
        tip.style.left = `${rb.left - box.left + rb.width / 2}px`;
        tip.style.top = `${rb.top - box.top}px`;
        tip.style.opacity = '1';
      });
      svg.addEventListener('pointerleave', () => { tip.style.opacity = '0'; });
    }
    dr.querySelector('[data-close]')!.addEventListener('click', () => drawer.close());
    drawer.showModal();
    history.replaceState(null, '', `#${id}`);
  }
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
  drawer.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
  tilesEl.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-tile]');
    if (b) open(b.dataset.tile as TileId);
  });

  root.querySelectorAll<HTMLInputElement>('input[name="db-period"]').forEach((i) => i.addEventListener('change', () => {
    period = Number(i.value) as PeriodLen;
    tiles();
  }));
  tiles();
  const hash = location.hash.slice(1) as TileId;
  if (ORDER.includes(hash)) open(hash);
}
