// /panel/ in the browser: loads /panel/api/dane (enquiries, clients, settings) and /panel/api/sprawdz (live checks),
// draws every section and sends changes back. No framework: plain DOM, one render per section.
import { STATUSES, ACTIVE, HIDDEN, GOAL_MONTHLY, OWN_CLIENT, BILLING } from '../data/panel';
import { PRICES, planPrice, type PlanId } from '../data/pricing';
import { buildRows, COLUMNS, STATE_WORD, type Row, type Flags } from './panel-services';

type Enquiry = Record<string, string> & { id: string; status: string; next: string; date: string };
type Client = { id: string; name: string; person: string; contact: string; site: string; plan: string; withWebsite: boolean; monthly: number; oneOff: number; since: string; status: string; gbp: string; notes: string; notifyEmail: string; lang: string; reviewUrl?: string; inboxLink?: string;
  billing?: string; payments?: number; lastPaid?: string; stripeSubscription?: string; stripeCustomer?: string; payLink?: string };
type Probe = { label: string; url: string; status: number; ms: number; ok: boolean; noindex?: boolean; error?: string; id?: string };
type Deploy = { id: string; state: string; created: number; message: string; branch: string; url: string; target: string };
type Monitored = { key: string; label: string; url: string; ok: boolean; status: number; ms: number; note: string; checked: string; since: string; uptime: number | null };
type Setting = { group: string; label: string; on: boolean; todo: string };

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const gbp = (n: number) => '£' + Math.round(n).toLocaleString('en-GB');

const state = {
  source: '' as string,
  enquiries: [] as Enquiry[],
  clients: [] as Client[],
  settings: [] as Setting[],
  monitoring: [] as Monitored[],
  clientProbes: new Map<string, Probe>(),
  filter: 'aktywne',
  /** '' = Stripe not connected, 'test' or 'live'. */
  stripe: '',
  flags: null as Flags | null,
  siteProbes: null as Probe[] | null,
  checkedAt: '',
  svcFilter: 'all' as 'all' | 'bad',
  svcOpen: '',
};

// ---------- dates ----------
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d; };
const parse = (s: string) => (s ? new Date(s) : null);
const dayStr = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmtDate = (s: string, time = false) => {
  const d = parse(s);
  if (!d || isNaN(+d)) return '';
  const days = Math.round((+new Date(dayStr(d)) - +new Date(dayStr(new Date()))) / 864e5);
  const rel = days === 0 ? 'dziś' : days === -1 ? 'wczoraj' : days === 1 ? 'jutro' : '';
  const base = rel || d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' });
  return time ? `${base}, ${d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}` : base;
};
const isActive = (e: Enquiry) => (ACTIVE as readonly string[]).includes(e.status);
const isDue = (e: Enquiry) => isActive(e) && (!e.next || +new Date(e.next) <= +endOfToday());
const isLate = (e: Enquiry) => isActive(e) && !!e.next && +new Date(e.next) < +startOfToday();
const visible = (e: Enquiry) => !(HIDDEN as readonly string[]).includes(e.status);
/** Tradesbury's own enquiries (the ones Bartek answers); the rest came from clients' websites. */
const own = (e: Enquiry) => !e.client || e.client === OWN_CLIENT;
const clientName = (id: string) => state.clients.find((c) => c.id === id)?.name || 'klient';

// ---------- helpers ----------
let toastTimer = 0;
function toast(msg: string) {
  const t = $('[data-toast]');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('is-on'), 3200);
}

async function api<T = any>(path: string, body?: unknown): Promise<T> {
  const res = await fetch('/panel/api/' + path, body === undefined ? { cache: 'no-store' } : {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  if (res.status === 401) { location.reload(); throw new Error('wylogowano'); }
  return res.json();
}

const contactLink = (e: Enquiry) => {
  const c = String(e.contact || '').replace(/^'/, '');
  if (!c) return '';
  const href = e.contactKind === 'e-mail' || c.includes('@') ? `mailto:${c}` : `tel:${c.replace(/[^\d+]/g, '')}`;
  return `<a class="pn-contact" href="${esc(href)}">${esc(c)}</a>`;
};
const who = (e: Enquiry) => e.name || (e.source === 'missed-call' ? 'Nieodebrany telefon' : '(bez imienia)');
const what = (e: Enquiry) => [e.need, e.business, e.town].filter(Boolean).join(' · ');

function statusTag(e: Enquiry) {
  if (isLate(e)) return `<span class="pn-tag pn-tag--late">po terminie</span>`;
  return `<span class="pn-tag${e.status === 'Nowe' ? ' pn-tag--new' : ''}">${esc(e.status)}</span>`;
}

function enquiryCard(e: Enquiry) {
  const details = [
    e.site && `strona: ${esc(e.site)}`, e.heard && `skąd: ${esc(e.heard)}`, e.plans && `plany: ${esc(e.plans)}`,
    e.addons && `dodatki: ${esc(e.addons)}`, e.source && `źródło: ${esc(e.source)}`, e.lang && esc(String(e.lang).toUpperCase()),
    e.review && `opinia: ${esc(e.review)}`,
  ].filter(Boolean).join(' · ');
  return `<article class="pn-enq${isLate(e) ? ' is-late' : ''}" data-id="${esc(e.id)}">
    <div class="pn-enq-top"><h3>${esc(who(e))}</h3>${statusTag(e)}</div>
    ${own(e) ? '' : `<div><span class="pn-tag pn-client-tag">ze strony: ${esc(clientName(e.client))}</span></div>`}
    <div class="pn-meta">${contactLink(e)}<span>${esc(what(e))}</span></div>
    <div class="pn-meta"><span>przyszło ${esc(fmtDate(e.date, true))}</span>${e.next ? `<span>kontakt: ${esc(fmtDate(e.next))}</span>` : ''}</div>
    ${e.message ? `<p class="pn-msg">${esc(e.message)}</p>` : ''}
    ${e.notes ? `<p class="pn-msg pn-muted">${esc(e.notes)}</p>` : ''}
    ${details ? `<div class="pn-meta">${details}</div>` : ''}
    <div class="pn-act">
      <select class="pn-inline" data-act="status" aria-label="Status">${STATUSES.map((s) => `<option${s === e.status ? ' selected' : ''}>${s}</option>`).join('')}</select>
      <button class="pn-chip" type="button" data-act="next" data-days="1">jutro</button>
      <button class="pn-chip" type="button" data-act="next" data-days="3">+3 dni</button>
      <button class="pn-chip" type="button" data-act="next" data-days="7">+7 dni</button>
    </div>
    <div class="pn-act">
      <input class="pn-inline" type="text" data-note placeholder="Notatka po rozmowie" maxlength="1000" aria-label="Notatka">
      <button class="pn-chip pn-chip--ink" type="button" data-act="note">Dodaj</button>
    </div>
  </article>`;
}

// ---------- payments ----------
const billed = (c: Client) => c.monthly > 0 || c.oneOff > 0;
const payLate = (c: Client) => c.billing === BILLING.failed && c.status !== 'Odszedł';
function payText(c: Client) {
  if (!billed(c)) return '';
  const n = c.payments ? ` · ${c.payments} ${c.payments === 1 ? 'opłata' : [2, 3, 4].includes(c.payments % 10) && ![12, 13, 14].includes(c.payments % 100) ? 'opłaty' : 'opłat'}${c.withWebsite && c.monthly > 0 ? ` z ${PRICES.codeAfterPayments} do przejęcia strony` : ''}` : '';
  const half = c.monthly > 0 || c.plan !== 'Strona jednorazowo' || !(c.oneOff > 0) ? ''
    : c.billing === BILLING.half ? ` · wyślij ten sam link przed publikacją: pobierze drugą połowę (£${Math.round((c.oneOff - Math.round(c.oneOff * 50) / 100) * 100) / 100})`
    : c.billing === BILLING.paid ? ' · obie połowy opłacone'
    : ` · link pobierze najpierw połowę (£${Math.round(c.oneOff * 50) / 100}, bezzwrotną)`;
  return `płatność: ${c.billing || 'nie ustawiona'}${n}${half}`;
}

// ---------- renders ----------
function renderKpis() {
  const vis = state.enquiries.filter(visible).filter(own);
  const due = vis.filter(isDue);
  const late = due.filter(isLate);
  $('[data-k-today]').textContent = String(due.length);
  const kl = $('[data-k-late]');
  kl.textContent = late.length ? `${late.length} po terminie` : due.length ? 'wszystko w terminie' : 'nikt nie czeka';
  kl.classList.toggle('is-warn', !!late.length);
  const weekAgo = Date.now() - 7 * 864e5;
  $('[data-k-week]').textContent = String(vis.filter((e) => +new Date(e.date) >= weekAgo).length);
  const decided = vis.filter((e) => ['Wygrane', 'W realizacji', 'Zakończone', 'Przegrane'].includes(e.status));
  const won = decided.filter((e) => e.status !== 'Przegrane').length;
  $('[data-k-won]').textContent = decided.length ? `wygrane ${won} z ${decided.length} rozstrzygniętych` : 'brak rozstrzygniętych';

  const active = state.clients.filter((c) => c.status === 'Aktywny');
  const mrr = active.reduce((s, c) => s + (Number(c.monthly) || 0), 0);
  const month = dayStr(new Date()).slice(0, 7);
  const oneOff = state.clients.filter((c) => c.status !== 'Odszedł' && String(c.since).slice(0, 7) === month).reduce((s, c) => s + (Number(c.oneOff) || 0), 0);
  const total = mrr + oneOff;
  $('[data-mrr]').textContent = gbp(total);
  const pct = Math.min(100, Math.round((total / GOAL_MONTHLY) * 100));
  const bar = $('[data-goalbar]');
  bar.style.setProperty('--p', pct + '%');
  bar.setAttribute('aria-valuenow', String(pct));
  $('[data-mrr-note]').textContent = `${pct}% celu · abonamenty ${gbp(mrr)} + jednorazowe w tym miesiącu ${gbp(oneOff)}`;
}

function renderToday() {
  const due = state.enquiries.filter(visible).filter(own).filter(isDue)
    .sort((a, b) => +new Date(a.next || a.date) - +new Date(b.next || b.date));
  const late = state.clients.filter(payLate).map((c) => `<article class="pn-card is-late"><h3>Płatność nie przeszła: ${esc(c.name)}</h3><p class="pn-muted">Stripe spróbuje jeszcze raz sam. Jeśli polecenie zapłaty anulowano, wyślij klientowi link do płatności.</p><div class="pn-act"><button class="pn-chip" type="button" data-edit-client="${esc(c.id)}">Otwórz klienta</button></div></article>`).join('');
  $('[data-today]').innerHTML = late + (due.length ? due.map(enquiryCard).join('') : late ? '' : `<p class="pn-empty">Dziś nikt nie czeka na odpowiedź.</p>`);
}

function renderList() {
  const f = state.filter;
  const rows = state.enquiries
    .filter((e) => (f === 'wszystkie' ? visible(e) : f === 'aktywne' ? isActive(e) : e.status === f))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  $('[data-list]').innerHTML = rows.length ? rows.map((e) => `<details class="pn-row" data-row="${esc(e.id)}">
      <summary><span class="pn-date">${esc(fmtDate(e.date, true))}</span><span class="pn-who">${own(e) ? '' : `<span class="pn-tag pn-client-tag">${esc(clientName(e.client))}</span> `}${esc(who(e))}</span><span class="pn-what">${esc(what(e))}</span><span class="pn-src">${esc(e.source || '')}</span>${statusTag(e)}</summary>
      ${enquiryCard(e)}
    </details>`).join('') : `<p class="pn-empty">Brak zapytań w tym widoku.</p>`;
}

function renderClients() {
  const list = [...state.clients].sort((a, b) => (a.status === 'Odszedł' ? 1 : 0) - (b.status === 'Odszedł' ? 1 : 0) || b.monthly - a.monthly);
  const active = state.clients.filter((c) => c.status === 'Aktywny');
  const byPlan = new Map<string, number>();
  for (const c of active) byPlan.set(c.plan, (byPlan.get(c.plan) || 0) + 1);
  const sum = `<div class="pn-sum"><span>Aktywni: <b>${active.length}</b></span><span>W abonamencie: <b>${active.filter((c) => c.monthly > 0).length}</b></span>${[...byPlan].map(([p, n]) => `<span>${esc(p)}: <b>${n}</b></span>`).join('')}${state.clients.some(payLate) ? `<span class="is-warn">Zaległe płatności: <b>${state.clients.filter(payLate).length}</b></span>` : ''}<span>Brakuje do celu: <b>${gbp(Math.max(0, GOAL_MONTHLY - active.reduce((s, c) => s + c.monthly, 0)))}</b>/mies.</span></div>`;
  const rows = list.map((c) => {
    const p = state.clientProbes.get(c.id);
    const dot = !c.site ? '' : !p ? 'sprawdzam' : p.ok ? 'is-ok' : 'is-bad';
    const leads = state.enquiries.filter((e) => e.client === c.id && visible(e));
    const recent = leads.filter((e) => +new Date(e.date) >= Date.now() - 30 * 864e5).length;
    const waiting = leads.filter(isActive).length;
    const mon = state.monitoring.find((x) => x.key === `site:${c.id}`);
    const form = state.monitoring.find((x) => x.key === `form:${c.id}`);
    const monTxt = [mon?.uptime != null ? `dostępność 7 dni ${mon.uptime}%` : '', form ? `formularz: ${form.ok ? form.note : 'NIE DZIAŁA'}` : ''].filter(Boolean).join(' · ');
    const siteTxt = !c.site ? 'bez strony' : state.source === 'sample' ? 'przykład, nie sprawdzam' : !p ? 'sprawdzam…' : p.ok ? `działa · ${p.ms} ms` : `NIE DZIAŁA (${p.status || p.error})`;
    return `<div class="pn-cl">
      <span class="pn-dot ${dot === 'sprawdzam' ? '' : dot}" title="${esc(siteTxt)}"></span>
      <div><h3>${esc(c.name)}</h3><div class="pn-muted">${esc([c.plan + (c.withWebsite ? ' ze stroną' : ''), c.status, c.person].filter(Boolean).join(' · '))}</div><div class="pn-muted">zapytania ze strony: ${recent} w 30 dni${waiting ? `, ${waiting} czeka na odpowiedź` : ''}${c.notifyEmail ? '' : ' · brak e-maila do zapytań'}</div></div>
      <div class="pn-hide-sm">${c.site ? `<a href="${esc(c.site)}" target="_blank" rel="noopener">${esc(c.site.replace(/^https?:\/\//, ''))}</a>` : ''}<div class="pn-muted">${esc(siteTxt)}</div>${monTxt ? `<div class="pn-muted">${esc(monTxt)}</div>` : ''}</div>
      <div class="pn-hide-sm"><span class="pn-money">${c.monthly ? gbp(c.monthly) + '/mies.' : '—'}</span>${c.oneOff ? `<div class="pn-muted">+ ${gbp(c.oneOff)} jednorazowo</div>` : ''}${billed(c) ? `<div class="pn-muted${payLate(c) ? ' is-warn' : ''}">${esc(payText(c))}</div>` : ''}</div>
      <div class="pn-act"><a class="pn-chip pn-chip-link" href="/panel/raport/?klient=${encodeURIComponent(c.id)}" target="_blank" rel="noopener">Raport</a><button class="pn-chip" type="button" data-edit-client="${esc(c.id)}">Edytuj</button></div>
    </div>`;
  }).join('');
  $('[data-clients]').innerHTML = sum + (rows || `<p class="pn-empty">Nie masz jeszcze klientów. Dodaj pierwszego przyciskiem „Dodaj klienta”.</p>`);
}

function renderSettings() {
  $('[data-settings]').innerHTML = state.settings.map((s) => `<li>
    <span class="pn-dot ${s.on ? 'is-ok' : ''}" aria-hidden="true"></span>
    <div><span class="pn-grp">${esc(s.group)}</span><br><b>${esc(s.label)}</b>: ${s.on ? 'działa' : 'jeszcze nie'}</div>
    ${!s.on && s.todo ? `<small>${esc(s.todo)}</small>` : ''}
  </li>`).join('');
}

function renderMonitor() {
  const el = $('[data-monitor]');
  const m = state.monitoring;
  if (!m.length) { el.innerHTML = `<li class="pn-empty">Jeszcze bez danych. Ruszy co godzinę po ustawieniu CRON_SECRET na Vercelu i podłączeniu arkusza; awarie przyjdą mailem.</li>`; return; }
  const bad = m.filter((x) => !x.ok);
  const last = m.reduce((a, x) => (x.checked > a ? x.checked : a), '');
  const test = m.find((x) => x.key === 'form-test');
  const pages = m.filter((x) => x.key.startsWith('page:') && x.uptime !== null);
  const minUp = pages.length ? Math.min(...pages.map((x) => x.uptime!)) : null;
  el.innerHTML = [
    ...bad.map((x) => `<li><span class="pn-dot is-bad" aria-hidden="true"></span><span class="pn-dmsg"><b>${esc(x.label)}</b>: ${esc(x.note || 'kod ' + x.status)}</span><span class="pn-num">od ${esc(fmtDate(x.since, true))}</span></li>`),
    `<li><span class="pn-dot ${bad.length ? '' : 'is-ok'}" aria-hidden="true"></span><span class="pn-dmsg">${bad.length ? `Pozostałe ${m.length - bad.length} działa` : `Wszystko działa (${m.length})`}${minUp !== null ? `, dostępność stron w 7 dni: min. ${minUp}%` : ''}</span><span class="pn-num">${esc(fmtDate(last, true))}</span></li>`,
    test ? `<li><span class="pn-dot ${test.ok ? 'is-ok' : 'is-bad'}" aria-hidden="true"></span><span class="pn-dmsg">Test formularza: ${test.ok ? 'zapytanie przyjęte' : esc(test.note)}</span><span class="pn-num">${esc(fmtDate(test.checked, true))}</span></li>` : '',
  ].join('');
}

function renderAll() { renderKpis(); renderToday(); renderList(); renderClients(); renderSettings(); renderMonitor(); renderOverview(); }

// ---------- overview: service table + "needs attention" ----------
const rows = (): Row[] => buildRows({
  source: state.source, origin: location.origin, flags: state.flags, clients: state.clients as any, enquiries: state.enquiries as any,
  monitoring: state.monitoring, siteProbes: state.siteProbes, clientProbes: state.clientProbes, checkedAt: state.checkedAt, ownId: OWN_CLIENT,
});

function renderServices(all: Row[]) {
  const shown = state.svcFilter === 'bad' ? all.filter((r) => r.cells.some((c) => c.state === 'bad')) : all;
  const head = `<thead><tr><th scope="col" class="pn-svc-name">Firma</th>${COLUMNS.map((c) => `<th scope="col" title="${esc(c.hint)}">${esc(c.label)}</th>`).join('')}</tr></thead>`;
  const body = shown.map((r) => {
    const bad = r.cells.filter((c) => c.state === 'bad').length;
    return `<tr class="${r.own ? 'is-own' : ''}">
      <th scope="row" class="pn-svc-name">${r.own ? `<span>${esc(r.name)}</span>` : `<button type="button" data-edit-client="${esc(r.id)}">${esc(r.name)}</button>`}<small>${esc(r.sub)}${bad ? ` · <b class="is-warn">${bad} ${bad === 1 ? 'problem' : 'problemy'}</b>` : ''}</small></th>
      ${r.cells.map((c, i) => `<td><button type="button" class="pn-cell is-${c.state}${state.svcOpen === `${r.id}|${i}` ? ' is-open' : ''}" data-cell="${esc(r.id)}|${i}" aria-label="${esc(`${r.name}, ${COLUMNS[i].label}: ${STATE_WORD[c.state]}, ${c.short}`)}"><i class="pn-st is-${c.state}" aria-hidden="true"></i>${c.short === '—' ? '' : `<span>${esc(c.short)}</span>`}</button></td>`).join('')}
    </tr>`;
  }).join('');
  const empty = !shown.length ? `<tbody><tr><td colspan="${COLUMNS.length + 1}" class="pn-empty">Nic nie zgłasza problemu.</td></tr></tbody>` : `<tbody>${body}</tbody>`;
  $('[data-svc]').innerHTML = `<caption class="sr-only">Stan usług: wiersz to firma, kolumna to usługa</caption>${head}${empty}`;
  const seg = $('[data-svc-seg]');
  seg.classList.toggle('is-b', state.svcFilter === 'bad');
  seg.querySelectorAll<HTMLButtonElement>('[data-svc-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.svcFilter === state.svcFilter)));
  renderCellDetail(all);
}

function renderCellDetail(all: Row[]) {
  const box = $('[data-svc-detail]');
  const [id, i] = state.svcOpen.split('|');
  const r = all.find((x) => x.id === id);
  const c = r?.cells[Number(i)];
  if (!r || !c) { box.hidden = true; return; }
  box.hidden = false;
  box.className = `pn-svc-detail is-${c.state}`;
  box.innerHTML = `<div><span class="pn-tag">${esc(STATE_WORD[c.state])}</span><h3>${esc(r.name)} · ${esc(COLUMNS[Number(i)].label)}</h3><p>${esc(c.detail)}</p>${c.checked ? `<p class="pn-muted">Sprawdzone: ${esc(fmtDate(c.checked, true))}</p>` : ''}</div>
    <div class="pn-act">${r.own ? '' : `<button class="pn-chip pn-chip--ink" type="button" data-edit-client="${esc(r.id)}">Otwórz klienta</button>`}<button class="pn-chip" type="button" data-cell-close>Zamknij</button></div>`;
}

type Attn = { text: string; sub: string; act: string };
function renderAttention(all: Row[]) {
  const items: Attn[] = [];
  if (state.source === 'error') items.push({ text: 'Arkusz nie odpowiada', sub: 'Zapytania i klienci mogą być nieaktualne.', act: `<a class="pn-chip pn-chip-link" href="#ustawienia">Ustawienia</a>` });
  for (const r of all) r.cells.forEach((c, i) => {
    if (c.state !== 'bad') return;
    items.push({ text: `${r.name}: ${COLUMNS[i].label.toLowerCase()}`, sub: c.detail, act: r.own ? `<a class="pn-chip pn-chip-link" href="#strona">Zobacz stronę</a>` : `<button class="pn-chip pn-chip--ink" type="button" data-edit-client="${esc(r.id)}">Otwórz klienta</button>` });
  });
  const late = state.enquiries.filter(visible).filter(own).filter(isLate);
  if (late.length) items.push({ text: `${late.length} ${late.length === 1 ? 'zapytanie' : 'zapytania'} po terminie`, sub: late.slice(0, 3).map(who).join(', ') + (late.length > 3 ? '…' : ''), act: `<a class="pn-chip pn-chip-link pn-chip--ink" href="#dzis">Odezwij się</a>` });
  const fresh = state.enquiries.filter(visible).filter(own).filter((e) => e.status === 'Nowe');
  if (fresh.length) items.push({ text: `${fresh.length} ${fresh.length === 1 ? 'nowe zapytanie' : 'nowe zapytania'}`, sub: fresh.slice(0, 3).map(who).join(', '), act: `<a class="pn-chip pn-chip-link" href="#dzis">Zobacz</a>` });
  const wrap = $('[data-attn-wrap]');
  const checking = !state.siteProbes;
  wrap.classList.toggle('is-ok', !items.length && !checking);
  wrap.classList.toggle('is-bad', !!items.length);
  $('[data-attn-title]').textContent = items.length ? `Wymaga uwagi: ${items.length}` : checking ? 'Sprawdzam, czy wszystko działa…' : 'Wszystko działa. Nic nie wymaga Twojej uwagi.';
  $('[data-attn]').innerHTML = items.map((x) => `<li><div><b>${esc(x.text)}</b><span>${esc(x.sub)}</span></div>${x.act}</li>`).join('');
  badge('przeglad', items.length);
}

function badge(tab: string, n: number) {
  const b = document.querySelector<HTMLElement>(`[data-badge="${tab}"]`);
  if (!b) return;
  b.hidden = !n;
  b.textContent = n > 99 ? '99+' : String(n);
}

function renderOverview() {
  const all = rows();
  renderServices(all);
  renderAttention(all);
  badge('zapytania', state.enquiries.filter(visible).filter(own).filter(isDue).length);
}

// ---------- views (tabs) ----------
const VIEWS = ['przeglad', 'zapytania', 'klienci', 'strona', 'odpowiedzi', 'ustawienia'];
/** Old anchors (#dzis, #uslugi) live inside the overview. */
const viewOf = (hash: string) => (VIEWS.includes(hash) ? hash : ['dzis', 'uslugi'].includes(hash) ? 'przeglad' : 'przeglad');
function showView(scrollTo?: string) {
  const hash = location.hash.slice(1);
  const v = viewOf(hash);
  document.querySelectorAll<HTMLElement>('[data-view]').forEach((el) => { el.hidden = el.dataset.view !== v; });
  document.querySelectorAll<HTMLElement>('[data-tab]').forEach((a) => { if (a.dataset.tab === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const target = scrollTo || (hash !== v ? hash : '');
  if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' });
  else window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', () => showView());
showView();

// ---------- loading ----------
async function loadData() {
  const d = await api('dane');
  state.source = d.source;
  state.enquiries = d.enquiries || [];
  state.clients = d.clients || [];
  state.settings = d.settings || [];
  state.monitoring = d.monitoring || [];
  state.stripe = d.stripe || '';
  state.flags = d.flags || null;
  const b = $('[data-source]');
  b.hidden = d.source === 'sheet';
  b.classList.toggle('is-err', d.source === 'error');
  b.textContent = d.source === 'sample'
    ? 'Przykładowe dane: arkusz zapytań nie jest jeszcze podłączony (LEAD_WEBHOOK_URL). Zmiany tutaj niczego nie zapisują.'
    : d.source === 'error' ? `Arkusz nie odpowiada: ${d.error}. Sprawdź wdrożenie Apps Script.` : '';
  renderAll();
}

async function loadChecks() {
  $('[data-k-site-note]').textContent = 'sprawdzam podstrony…';
  const d = await api('sprawdz');
  const site: Probe[] = d.site || [];
  const okCount = site.filter((p) => p.ok).length;
  $('[data-k-site]').textContent = `${okCount}/${site.length}`;
  const slow = site.filter((p) => p.ok && p.ms > 2500).length;
  const note = $('[data-k-site-note]');
  note.textContent = okCount === site.length ? `wszystko działa${slow ? `, ${slow} wolnych` : ''}` : `${site.length - okCount} nie działa`;
  note.classList.toggle('is-warn', okCount !== site.length);
  $('[data-probes]').innerHTML = site.map((p) => `<li>
    <span class="pn-dot ${p.ok ? 'is-ok' : 'is-bad'}" aria-hidden="true"></span>
    <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.label)} <span class="pn-num">${esc(new URL(p.url).pathname)}</span></a>
    <span class="pn-num">${p.noindex ? 'noindex' : ''}</span>
    <span class="pn-num">${p.ok ? `${p.ms} ms` : esc(p.error || 'kod ' + p.status)}</span>
  </li>`).join('');
  const deps: Deploy[] = d.deploys?.list || [];
  const depEl = $('[data-deploys]');
  if (d.deploys?.source === 'error') depEl.innerHTML = `<li class="pn-empty">${esc(d.deploys.error)}</li>`;
  else if (!deps.length) depEl.innerHTML = `<li class="pn-empty">Brak danych z Vercela (lokalnie albo bez PANEL_VERCEL_TOKEN).</li>`;
  else depEl.innerHTML = (d.deploys.source === 'env' ? `<li class="pn-empty">Teraz działa ta wersja. Pełna historia po dodaniu PANEL_VERCEL_TOKEN.</li>` : '') + deps.map((x) => `<li>
    <span class="pn-dot ${x.state === 'READY' ? 'is-ok' : x.state === 'ERROR' || x.state === 'CANCELED' ? 'is-bad' : ''}" aria-hidden="true"></span>
    <span class="pn-dmsg" title="${esc(x.message)}">${esc(x.message || x.id)}</span>
    <span class="pn-num">${esc(x.state === 'READY' ? (x.target === 'production' ? 'produkcja' : x.target) : x.state)}${x.created ? ' · ' + esc(fmtDate(new Date(x.created).toISOString(), true)) : ''}</span>
  </li>`).join('');
  state.clientProbes = new Map((d.clients || []).map((p: Probe) => [p.id!, p]));
  state.siteProbes = site;
  state.checkedAt = d.at || new Date().toISOString();
  renderClients();
  renderOverview();
  return d;
}

async function refresh() {
  const btn = $('[data-refresh]');
  btn.classList.add('is-busy');
  try {
    await Promise.all([loadData(), loadChecks()]);
    $('[data-stamp]').textContent = 'stan z ' + new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  } catch (err) {
    toast('Nie udało się odświeżyć: ' + (err instanceof Error ? err.message : err));
  } finally {
    btn.classList.remove('is-busy');
  }
}

// ---------- actions ----------
async function change(id: string, patch: { status?: string; next?: string; note?: string }) {
  const e = state.enquiries.find((x) => x.id === id);
  if (!e) return;
  const before = { ...e };
  if (patch.status) e.status = patch.status;
  if (patch.next !== undefined) e.next = patch.next ? new Date(patch.next + 'T09:00:00').toISOString() : '';
  if (patch.note) e.notes = (e.notes ? e.notes + '\n' : '') + `${new Date().toLocaleDateString('pl-PL')}: ${patch.note}`;
  renderAll();
  const r = await api('zapytanie', { id, ...patch }).catch((err) => ({ ok: false, error: String(err) }));
  if (!r.ok) { Object.assign(e, before); renderAll(); toast('Nie zapisano: ' + (r.error || 'błąd')); return; }
  toast(!r.saved ? 'Zmienione tylko na podglądzie (przykładowe dane).' : r.review ? `Zapisane. Opinia: ${r.review}.` : 'Zapisane w arkuszu.');
}

document.addEventListener('click', (ev) => {
  const t = ev.target as HTMLElement;
  const btn = t.closest<HTMLElement>('[data-act]');
  if (btn && btn.tagName === 'BUTTON') {
    const card = btn.closest<HTMLElement>('[data-id]')!;
    const id = card.dataset.id!;
    if (btn.dataset.act === 'next') {
      const d = new Date(); d.setDate(d.getDate() + Number(btn.dataset.days));
      const e = state.enquiries.find((x) => x.id === id);
      change(id, { next: dayStr(d), ...(e?.status === 'Nowe' ? { status: 'Oddzwonić' } : {}) });
    } else if (btn.dataset.act === 'note') {
      const input = $<HTMLInputElement>('[data-note]', card);
      if (input.value.trim()) change(id, { note: input.value.trim() });
    }
  }
  const edit = t.closest<HTMLElement>('[data-edit-client]');
  if (edit) openClient(state.clients.find((c) => c.id === edit.dataset.editClient));
  if (t.closest('[data-add-client]')) openClient();
  if (t.closest('[data-refresh]')) refresh();
  if (t.closest('[data-test-form]')) testForm(t.closest('[data-test-form]') as HTMLButtonElement);
  const cell = t.closest<HTMLElement>('[data-cell]');
  if (cell) { state.svcOpen = state.svcOpen === cell.dataset.cell ? '' : cell.dataset.cell!; renderServices(rows()); if (state.svcOpen) $('[data-svc-detail]').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  if (t.closest('[data-cell-close]')) { state.svcOpen = ''; renderServices(rows()); }
  const f = t.closest<HTMLButtonElement>('[data-svc-filter]');
  if (f) { state.svcFilter = f.dataset.svcFilter === 'bad' ? 'bad' : 'all'; renderServices(rows()); }
});

document.addEventListener('change', (ev) => {
  const t = ev.target as HTMLElement;
  if (t.matches('select[data-act="status"]')) {
    const id = t.closest<HTMLElement>('[data-id]')!.dataset.id!;
    change(id, { status: (t as HTMLSelectElement).value });
  }
  if (t.matches('[data-filters] input')) { state.filter = (t as HTMLInputElement).value; renderList(); }
});

document.addEventListener('keydown', (ev) => {
  const t = ev.target as HTMLElement;
  if (ev.key === 'Enter' && t.matches('[data-note]')) { ev.preventDefault(); (t.nextElementSibling as HTMLButtonElement)?.click(); }
});

async function testForm(btn: HTMLButtonElement) {
  const out = $('[data-test-result]');
  btn.disabled = true;
  out.hidden = false;
  out.className = 'pn-test';
  out.textContent = 'Wysyłam testowe zapytanie przez prawdziwy formularz…';
  const r = await api('test-formularza', {}).catch((err) => ({ ok: false, error: String(err), ms: 0 }));
  btn.disabled = false;
  out.classList.add(r.ok ? 'is-ok' : 'is-bad');
  toast(r.ok ? 'Formularz działa.' : 'Formularz NIE działa. Szczegóły w zakładce Strona.');
  out.textContent = r.ok
    ? `Formularz działa: zapytanie przyjęte w ${r.ms} ms. W arkuszu ma status „Test”, w panelu go nie widać.`
    : `Formularz NIE działa: ${r.error || 'kod ' + r.status}. Sprawdź arkusz i zmienne na Vercelu.`;
}

// ---------- client dialog ----------
const dialog = $<HTMLDialogElement>('[data-client-dialog]');
const form = $<HTMLFormElement>('[data-client-form]');
const PLAN_KEY: Record<string, PlanId> = { Start: 'start', Wzrost: 'growth', Pro: 'pro' };

function priceHint() {
  const plan = (form.elements.namedItem('plan') as HTMLSelectElement).value;
  const ww = (form.elements.namedItem('withWebsite') as HTMLInputElement).checked;
  const hint = $('[data-plan-hint]');
  if (PLAN_KEY[plan]) hint.textContent = `Cennik: ${plan} ${ww ? 'ze stroną' : 'bez strony'} ${gbp(planPrice(PLAN_KEY[plan], ww))}/mies.${ww && PRICES.setup > 0 ? ` + ${gbp(PRICES.setup)} na start` : ''}.`;
  else if (plan === 'Strona jednorazowo') hint.textContent = `Cennik: strona ${gbp(PRICES.website)} jednorazowo.`;
  else if (plan === 'Wizytówka') hint.textContent = `Cennik: wizytówka Google ${gbp(PRICES.googleListing)} jednorazowo.`;
  else hint.textContent = '';
  return { plan, ww };
}

function fillPrices() {
  const { plan, ww } = priceHint();
  const set = (n: string, v: number) => { (form.elements.namedItem(n) as HTMLInputElement).value = String(v); };
  if (PLAN_KEY[plan]) { set('monthly', planPrice(PLAN_KEY[plan], ww)); set('oneOff', ww ? PRICES.setup : 0); }
  else if (plan === 'Strona jednorazowo') { set('monthly', 0); set('oneOff', PRICES.website); }
  else if (plan === 'Wizytówka') { set('monthly', 0); set('oneOff', PRICES.googleListing); }
}
form.addEventListener('change', (ev) => {
  const n = (ev.target as HTMLInputElement).name;
  if (n === 'plan' || n === 'withWebsite') fillPrices();
});

function openClient(c?: Client) {
  form.reset();
  $('[data-cd-err]').hidden = true;
  $('[data-cd-title]').textContent = c ? 'Edytuj klienta' : 'Dodaj klienta';
  const v = c || { id: '', name: '', person: '', contact: '', site: '', plan: 'Wzrost', withWebsite: true, monthly: 0, oneOff: 0, since: dayStr(new Date()), status: 'Wdrożenie', gbp: '', notes: '', notifyEmail: '', lang: 'en' };
  for (const [k, val] of Object.entries(v)) {
    const el = form.elements.namedItem(k) as HTMLInputElement | null;
    if (!el) continue;
    if (el.type === 'checkbox') el.checked = !!val;
    else el.value = String(val ?? '');
  }
  if (!c) fillPrices(); else priceHint();
  const embed = $('[data-embed]');
  embed.hidden = !c?.id;
  if (c?.id) $('[data-embed-code]').textContent = embedCode(c.id);
  const hasInbox = !!c?.inboxLink;
  $('[data-inbox-row]').hidden = !hasInbox;
  $('[data-inbox-text]').hidden = !hasInbox;
  $('[data-stats-row]').hidden = !c?.id;
  if (c?.id) $<HTMLAnchorElement>('[data-stats-link]').href = `/panel/klient/?id=${encodeURIComponent(c.id)}`;
  const pay = !!c?.payLink && !!c && billed(c);
  $('[data-pay-row]').hidden = !pay;
  const pt = $('[data-pay-text]');
  pt.hidden = !pay;
  if (pay && c) pt.textContent = `${payText(c)}${c.lastPaid ? ` · ostatnia ${fmtDate(c.lastPaid)}` : ''}. Wyślij klientowi link: widzi kwoty z tego formularza i ustawia polecenie zapłaty w Stripe. Zmieniasz kwoty? Najpierw zapisz.${state.stripe ? (state.stripe === 'test' ? ' Stripe w trybie testowym.' : '') : ' Stripe nie jest jeszcze podłączony (STRIPE_SECRET_KEY), więc link pokaże „jeszcze nie działa”.'}`;
  $('[data-launch-pay]').hidden = !(c && c.monthly > 0 && c.stripeCustomer && !c.stripeSubscription);
  $('[data-cancel-pay]').hidden = !(c?.stripeSubscription && [BILLING.pending, BILLING.paid, BILLING.failed].includes(c.billing as never));
  if (!dialog.open) dialog.showModal();
}

/** The form a client's website pastes in: posts to the shared backend with the client's id. */
function embedCode(id: string) {
  const o = location.origin;
  return `<form data-siteownia="${id}" method="post" action="${o}/api/k/lead">
  <label>Name <input name="name" autocomplete="name"></label>
  <label>Phone or email <input name="contact" required></label>
  <label>What do you need? <textarea name="message" rows="4"></textarea></label>
  <button type="submit">Send enquiry</button>
  <p data-siteownia-status role="status"></p>
</form>
<script src="${o}/k/form.js" defer></script>`;
}

document.addEventListener('click', async (ev) => {
  const inb = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-copy-inbox]');
  if (inb) {
    const id = (form.elements.namedItem('id') as HTMLInputElement).value;
    const link = state.clients.find((c) => c.id === id)?.inboxLink || '';
    await navigator.clipboard.writeText(link).then(() => toast('Link do skrzynki skopiowany.'), () => toast(link));
    return;
  }
  if ((ev.target as HTMLElement).closest('[data-copy-pay]')) {
    const id = (form.elements.namedItem('id') as HTMLInputElement).value;
    const link = state.clients.find((c) => c.id === id)?.payLink || '';
    await navigator.clipboard.writeText(link).then(() => toast('Link do płatności skopiowany.'), () => toast(link));
    return;
  }
  const launch = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-launch-pay]');
  if (launch) {
    const id = (form.elements.namedItem('id') as HTMLInputElement).value;
    const c = state.clients.find((x) => x.id === id);
    if (!c || !window.confirm(`Uruchomić abonament ${c.name}: ${gbp(c.monthly)}/mies. z zapisanego polecenia zapłaty? Pierwsza płatność zejdzie za ok. 3 dni robocze. Rób to w dniu publikacji strony.`)) return;
    launch.disabled = true;
    const r = await api('platnosc', { id, action: 'start' }).catch((err) => ({ ok: false, error: String(err) }));
    launch.disabled = false;
    if (r.ok) { c.stripeSubscription = r.subscription; c.billing = BILLING.pending; renderClients(); openClient(c); }
    toast(r.ok ? 'Abonament uruchomiony. Stan zmieni się po pierwszej płatności.' : 'Nie udało się: ' + (r.error || 'błąd'));
    return;
  }
  const cancel = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-cancel-pay]');
  if (cancel) {
    const id = (form.elements.namedItem('id') as HTMLInputElement).value;
    const c = state.clients.find((x) => x.id === id);
    if (!c || !window.confirm(`Zakończyć abonament ${c.name} w Stripe? Klient zapłaci jeszcze za bieżący okres, potem płatności ustaną.`)) return;
    cancel.disabled = true;
    const r = await api('platnosc', { id, action: 'cancel' }).catch((err) => ({ ok: false, error: String(err) }));
    cancel.disabled = false;
    toast(r.ok ? 'Abonament kończy się z końcem opłaconego okresu. Stan zmieni się po chwili.' : 'Nie udało się: ' + (r.error || 'błąd'));
    return;
  }
  const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-copy-embed]');
  if (!b) return;
  await navigator.clipboard.writeText($('[data-embed-code]').textContent || '').then(() => toast('Kod skopiowany.'), () => toast('Zaznacz kod i skopiuj ręcznie.'));
});

form.addEventListener('submit', async (ev) => {
  const submitter = (ev as SubmitEvent).submitter as HTMLButtonElement | null;
  if (submitter?.value !== 'save') return;
  ev.preventDefault();
  const fd = new FormData(form);
  const body: Record<string, unknown> = Object.fromEntries(fd.entries());
  body.withWebsite = (form.elements.namedItem('withWebsite') as HTMLInputElement).checked;
  const save = $<HTMLButtonElement>('[data-cd-save]');
  save.disabled = true;
  const r = await api('klient', body).catch((err) => ({ ok: false, error: String(err) }));
  save.disabled = false;
  if (!r.ok) { const e = $('[data-cd-err]'); e.hidden = false; e.textContent = 'Nie zapisano: ' + (r.error || 'błąd'); return; }
  const prevC = state.clients.find((c) => c.id === (r.id || String(body.id)));
  const client: Client = { ...prevC, ...(body as any), id: r.id || String(body.id), monthly: Number(body.monthly) || 0, oneOff: Number(body.oneOff) || 0, inboxLink: r.inboxLink || prevC?.inboxLink || '', payLink: r.payLink || prevC?.payLink || '' };
  const i = state.clients.findIndex((c) => c.id === client.id);
  if (i >= 0) state.clients[i] = client; else state.clients.push(client);
  renderKpis();
  renderClients();
  if (!body.id) {
    // A new client: stay open on the edit view, so the form code is right there to copy.
    openClient(client);
    toast(r.saved ? 'Klient zapisany. Skopiuj kod formularza na jego stronę.' : 'Dodany tylko na podglądzie (przykładowe dane).');
  } else {
    dialog.close();
    toast(r.saved ? 'Klient zapisany w arkuszu.' : 'Zmienione tylko na podglądzie (przykładowe dane).');
  }
});

refresh();
// Every 5 minutes while the tab is open and visible.
setInterval(() => { if (document.visibilityState === 'visible' && !dialog.open) refresh(); }, 5 * 60 * 1000);

// ---------- ready answers (section "Odpowiedzi", rendered on the server from data/odpowiedzi.md) ----------
{
  const box = document.querySelector<HTMLElement>('[data-answers]');
  if (box) {
    let lang: 'pl' | 'en' = localStorage.getItem('pn-ans-lang') === 'en' ? 'en' : 'pl';
    const seg = box.querySelector<HTMLElement>('[data-ans-seg]')!;
    const q = box.querySelector<HTMLInputElement>('[data-ans-q]')!;
    const items = [...box.querySelectorAll<HTMLElement>('[data-ans]')];
    const groups = [...box.querySelectorAll<HTMLElement>('[data-ans-group]')];
    const none = box.querySelector<HTMLElement>('[data-ans-none]')!;
    const draw = () => {
      seg.classList.toggle('is-b', lang === 'en');
      seg.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const it of items) {
        const has = it.dataset[lang === 'pl' ? 'hasPl' : 'hasEn'] === '1';
        const match = words.every((w) => (it.dataset.search || '').includes(w));
        it.hidden = !has || !match;
        it.querySelectorAll<HTMLElement>('[data-l]').forEach((p) => { p.hidden = p.dataset.l !== lang; });
        if (!it.hidden) shown++;
      }
      groups.forEach((g) => { g.hidden = !g.querySelector('[data-ans]:not([hidden])'); });
      none.hidden = shown > 0;
    };
    seg.addEventListener('click', (ev) => {
      const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-lang]');
      if (!b) return;
      lang = b.dataset.lang === 'en' ? 'en' : 'pl';
      localStorage.setItem('pn-ans-lang', lang);
      draw();
    });
    q.addEventListener('input', draw);
    box.addEventListener('click', (ev) => {
      const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-ans-copy]');
      if (!b) return;
      const text = b.closest('[data-ans]')?.querySelector<HTMLElement>(`[data-l="${lang}"]`)?.textContent || '';
      navigator.clipboard.writeText(text).then(() => toast('Skopiowane. Uzupełnij to, co w nawiasach.'), () => toast('Nie udało się skopiować. Zaznacz tekst ręcznie.'));
    });
    draw();
  }
}
