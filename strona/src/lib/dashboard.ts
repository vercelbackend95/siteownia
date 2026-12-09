// The numbers of one client's panel, report and AI analysis, built from stored days: the website counter, Search
// Console, enquiries from the sheet and the site's uptime. Pure functions (checked by `npm test`): the panel page,
// the report and the AI analyst all read the same model, so a number never differs between them.
import { daysBetween, summarise, type Day } from './metrics.ts';
import { summariseGsc, type GscItem } from './gsc.ts';

export const PERIODS = [7, 30, 90] as const;
export type PeriodLen = (typeof PERIODS)[number];

export type TileId = 'enquiries' | 'calls' | 'forms' | 'visits' | 'google' | 'maps' | 'ai' | 'uptime';
export const TILE_ORDER: TileId[] = ['enquiries', 'calls', 'forms', 'visits', 'google', 'maps', 'ai', 'uptime'];
/** Tiles that belong to the full report (plans Growth and Pro); Start sees them locked. */
export const FULL_ONLY: TileId[] = ['google', 'maps', 'ai'];

export type Tile = {
  id: TileId;
  value: number | null;
  prev: number | null;
  /** One value per day of the period, oldest first (null = no data that day). */
  series: (number | null)[];
  /** Secondary numbers shown under the main one. */
  sub: Record<string, number | null>;
  locked?: boolean;
  /** true when the source is not connected yet (the tile explains instead of showing 0). */
  missing?: boolean;
};

export type EnquiryLite = { date: string; source: string; status: string };

export type Model = {
  len: number; from: string; to: string; prevFrom: string; prevTo: string;
  tiles: Record<TileId, Tile>;
  lists: {
    sources: [string, number][]; ai: [string, number][]; pages: [string, number][]; landing: [string, number][];
    devices: [string, number][]; referrers: [string, number][]; ctas: [string, number][]; callPages: [string, number][];
    formPages: [string, number][]; enquirySources: [string, number][]; queries: GscItem[]; searchPages: GscItem[];
  };
  /** Search Console's newest day with data (it lags 2–3 days). */
  gscUntil: string | null;
};

export type Inputs = {
  today: string;
  counter: Day[]; counterConnected: boolean;
  gsc: Day[]; gscConnected: boolean;
  enquiries: EnquiryLite[];
  /** Uptime % over the last 30 days from the monitor, or null if unknown. */
  uptime: number | null;
  full: boolean;
};

const shift = (day: string, n: number) => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

/** Period of `len` full days ending yesterday, and the same length before it. */
export function periodRange(today: string, len: PeriodLen) {
  const to = shift(today, -1);
  const from = shift(to, -(len - 1));
  const prevTo = shift(from, -1);
  return { from, to, prevFrom: shift(prevTo, -(len - 1)), prevTo };
}

const inRange = (days: Day[], from: string, to: string) => days.filter((d) => d.day >= from && d.day <= to);

/** Where an enquiry came from, as the client reads it. */
export function enquirySource(src: string): string {
  if (src === 'missed-call') return 'missed-call';
  const path = src.replace(/^web\s*/, '').trim();
  return path ? `form ${path.startsWith('/') ? path : '/' + path}` : 'form';
}

function enquiryDays(list: EnquiryLite[], from: string, to: string) {
  const counts = new Map<string, number>();
  for (const e of list) {
    if (e.status === 'Spam') continue;
    const d = ukDate(e.date);
    if (d >= from && d <= to) counts.set(d, (counts.get(d) || 0) + 1);
  }
  return counts;
}

/** A sheet timestamp as a UK date (enquiries are stored in ISO UTC). */
export function ukDate(iso: string): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return iso.slice(0, 10);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(t));
}

export function buildModel(inp: Inputs, len: PeriodLen): Model {
  return buildRangeModel(inp, periodRange(inp.today, len));
}

/** The previous calendar month (for the monthly analysis), compared with the month before it. */
export function monthRange(today: string) {
  const [y, m] = today.split('-').map(Number);
  const first = (yy: number, mm: number) => new Date(Date.UTC(yy, mm - 1, 1)).toISOString().slice(0, 10);
  const from = first(y, m - 1), to = shift(first(y, m), -1);
  return { from, to, prevFrom: first(y, m - 2), prevTo: shift(from, -1) };
}

/** Same model for any range (the monthly analysis uses whole calendar months). */
export function buildRangeModel(inp: Inputs, r: { from: string; to: string; prevFrom: string; prevTo: string }): Model {
  const len = daysBetween(r.from, r.to).length;
  const days = daysBetween(r.from, r.to);
  const cur = summarise(inRange(inp.counter, r.from, r.to), r.from, r.to);
  const prev = summarise(inRange(inp.counter, r.prevFrom, r.prevTo), r.prevFrom, r.prevTo);
  const g = summariseGsc(inRange(inp.gsc, r.from, r.to), days);
  const gp = summariseGsc(inRange(inp.gsc, r.prevFrom, r.prevTo), daysBetween(r.prevFrom, r.prevTo));
  const gscUntil = inp.gsc.length ? inp.gsc.reduce((m, d) => (d.day > m ? d.day : m), '') : null;

  const eCur = enquiryDays(inp.enquiries, r.from, r.to);
  const ePrev = enquiryDays(inp.enquiries, r.prevFrom, r.prevTo);
  const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
  const t = cur.totals, p = prev.totals;
  const n = (o: Record<string, number>, k: string) => o[k] || 0;
  const grp = (s: typeof cur, k: keyof typeof cur.groups) => s.groups[k];
  const srcCount = (s: typeof cur, k: string) => grp(s, 'src').find(([x]) => x === k)?.[1] || 0;
  const noCounter = !inp.counterConnected;
  const noGsc = !inp.gscConnected;

  const tiles: Record<TileId, Tile> = {
    enquiries: { id: 'enquiries', value: sum(eCur), prev: sum(ePrev), series: days.map((d) => eCur.get(d) || 0), sub: { missed: inp.enquiries.filter((e) => e.source === 'missed-call' && ukDate(e.date) >= r.from && ukDate(e.date) <= r.to).length } },
    calls: { id: 'calls', value: n(t, 'tel') + n(t, 'whatsapp'), prev: n(p, 'tel') + n(p, 'whatsapp'), series: cur.daily.map((d) => d.tel + d.whatsapp), sub: { tel: n(t, 'tel'), whatsapp: n(t, 'whatsapp'), email: n(t, 'email') }, missing: noCounter },
    forms: { id: 'forms', value: n(t, 'form_submit'), prev: n(p, 'form_submit'), series: cur.daily.map((d) => d.form_submit), sub: { started: n(t, 'form_start'), cta: n(t, 'cta'), rate: n(t, 'form_start') ? Math.round((n(t, 'form_submit') / n(t, 'form_start')) * 100) : null }, missing: noCounter },
    visits: { id: 'visits', value: n(t, 'entry'), prev: n(p, 'entry'), series: cur.daily.map((d) => d.entry), sub: { unique: n(t, 'unique'), views: n(t, 'view'), mobile: n(t, 'view') ? Math.round(((grp(cur, 'dev').find(([k]) => k === 'mobile')?.[1] || 0) / n(t, 'view')) * 100) : null }, missing: noCounter },
    google: { id: 'google', value: g.clicks, prev: gp.clicks, series: g.daily.map((d) => (gscUntil && d.day > gscUntil ? null : d.clicks)), sub: { impressions: g.impressions, position: g.position ? Math.round(g.position * 10) / 10 : null, ctr: g.impressions ? Math.round(g.ctr * 1000) / 10 : null, visits: srcCount(cur, 'google') }, missing: noGsc },
    maps: { id: 'maps', value: srcCount(cur, 'maps'), prev: srcCount(prev, 'maps'), series: days.map(() => null), sub: {}, missing: noCounter },
    ai: { id: 'ai', value: srcCount(cur, 'ai'), prev: srcCount(prev, 'ai'), series: days.map(() => null), sub: Object.fromEntries(grp(cur, 'ai')), missing: noCounter },
    uptime: { id: 'uptime', value: inp.uptime, prev: null, series: [], sub: {} },
  };
  // Daily series for visits from Maps and AI need the per-day split, which the day items keep as src:* counters.
  const bySrc = (k: string) => days.map((d) => inp.counter.find((x) => x.day === d)?.counts[`src:${k}`] || 0);
  tiles.maps.series = bySrc('maps');
  tiles.ai.series = bySrc('ai');
  if (!inp.full) for (const id of FULL_ONLY) tiles[id].locked = true;

  const eSources = new Map<string, number>();
  for (const e of inp.enquiries) {
    const d = ukDate(e.date);
    if (e.status !== 'Spam' && d >= r.from && d <= r.to) eSources.set(enquirySource(e.source), (eSources.get(enquirySource(e.source)) || 0) + 1);
  }

  return {
    len, ...r, tiles, gscUntil,
    lists: {
      sources: grp(cur, 'src'), ai: grp(cur, 'ai'), pages: grp(cur, 'page').slice(0, 15), landing: grp(cur, 'land').slice(0, 15),
      devices: grp(cur, 'dev'), referrers: grp(cur, 'ref').slice(0, 10), ctas: grp(cur, 'cta').slice(0, 10),
      callPages: grp(cur, 'tel@').slice(0, 10), formPages: grp(cur, 'form_submit@').slice(0, 10),
      enquirySources: [...eSources].sort((a, b) => b[1] - a[1]),
      queries: g.queries, searchPages: g.pages,
    },
  };
}

export type Dashboard = { models: Record<PeriodLen, Model>; today: string };

export function buildDashboard(inp: Inputs): Dashboard {
  return { today: inp.today, models: { 7: buildModel(inp, 7), 30: buildModel(inp, 30), 90: buildModel(inp, 90) } };
}

/** The earliest day the dashboard needs: two 90-day periods before yesterday. */
export const neededFrom = (today: string) => periodRange(today, 90).prevFrom;

/** Change in % (rounded), or null when there is nothing to compare with. */
export function change(value: number | null, prev: number | null): number | null {
  if (value === null || prev === null || prev === 0) return null;
  return Math.round(((value - prev) / prev) * 100);
}
