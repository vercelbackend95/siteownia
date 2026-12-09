// Google Search Console data as the reports keep it: one stored item per client and day ("gsc#yyyy-mm-dd") with the
// day's totals and its top queries and pages. Pure functions (no network), checked by `npm test`.

/** A row of searchAnalytics.query: keys in the order of the requested dimensions. */
export type GscRow = { keys: string[]; clicks: number; impressions: number; ctr?: number; position: number };

export const TOP_QUERIES = 50;
export const TOP_PAGES = 30;

/** A query or page as an attribute-name suffix: one line, at most 80 characters. */
const clip = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, 80);

/** A page URL from Search Console as a path ("https://x.co.uk/a/?q" → "/a/"). */
export function pagePath(url: string): string {
  try { return new URL(url).pathname || '/'; } catch { return clip(url); }
}

/**
 * Builds the stored counts per day from three answers: totals by date, (date, query) and (date, page).
 * Position is kept as position × impressions ("w"), so any range can be averaged correctly later.
 */
export function gscDays(totals: GscRow[], queries: GscRow[], pages: GscRow[]): Map<string, Record<string, number>> {
  const days = new Map<string, Record<string, number>>();
  const day = (d: string) => { let c = days.get(d); if (!c) { c = {}; days.set(d, c); } return c; };
  for (const r of totals) {
    const c = day(r.keys[0]);
    c.clicks = r.clicks; c.impr = r.impressions; c.posw = round(r.position * r.impressions);
  }
  const top = (rows: GscRow[], n: number, prefix: 'q' | 'p', key: (s: string) => string) => {
    const byDay = new Map<string, GscRow[]>();
    for (const r of rows) { const l = byDay.get(r.keys[0]) || []; l.push(r); byDay.set(r.keys[0], l); }
    for (const [d, list] of byDay) {
      const c = day(d);
      list.sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks).slice(0, n).forEach((r) => {
        const k = key(r.keys[1]);
        if (!k) return;
        c[`${prefix}c:${k}`] = (c[`${prefix}c:${k}`] || 0) + r.clicks;
        c[`${prefix}i:${k}`] = (c[`${prefix}i:${k}`] || 0) + r.impressions;
        c[`${prefix}w:${k}`] = round((c[`${prefix}w:${k}`] || 0) + r.position * r.impressions);
      });
    }
  };
  top(queries, TOP_QUERIES, 'q', clip);
  top(pages, TOP_PAGES, 'p', (u) => clip(pagePath(u)));
  return days;
}

const round = (n: number) => Math.round(n * 100) / 100;

export type GscItem = { key: string; clicks: number; impressions: number; ctr: number; position: number };
export type GscSummary = {
  clicks: number; impressions: number; ctr: number; position: number | null;
  daily: { day: string; clicks: number; impressions: number; position: number | null }[];
  queries: GscItem[]; pages: GscItem[];
};

/** Adds up stored days (from loadDays with the "gsc#" prefix, sk without it) for a range. */
export function summariseGsc(days: { day: string; counts: Record<string, number> }[], allDays: string[]): GscSummary {
  const by = new Map(days.map((d) => [d.day, d.counts]));
  let clicks = 0, impr = 0, posw = 0;
  const q = new Map<string, [number, number, number]>();
  const p = new Map<string, [number, number, number]>();
  for (const d of days) {
    clicks += d.counts.clicks || 0; impr += d.counts.impr || 0; posw += d.counts.posw || 0;
    for (const [k, v] of Object.entries(d.counts)) {
      const m = /^([qp])([ciw]):(.*)$/.exec(k);
      if (!m) continue;
      const map = m[1] === 'q' ? q : p;
      const t = map.get(m[3]) || [0, 0, 0];
      t['ciw'.indexOf(m[2])] += v;
      map.set(m[3], t);
    }
  }
  const list = (map: Map<string, [number, number, number]>, n: number): GscItem[] => [...map]
    .map(([key, [c, i, w]]) => ({ key, clicks: c, impressions: i, ctr: i ? c / i : 0, position: i ? round(w / i) : 0 }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, n);
  return {
    clicks, impressions: impr, ctr: impr ? clicks / impr : 0, position: impr ? round(posw / impr) : null,
    daily: allDays.map((day) => {
      const c = by.get(day);
      const i = c?.impr || 0;
      return { day, clicks: c?.clicks || 0, impressions: i, position: i ? round((c?.posw || 0) / i) : null };
    }),
    queries: list(q, 25),
    pages: list(p, 15),
  };
}

/** Which Search Console property belongs to a site: a domain property first, then the URL prefix (https, with or without www). */
export function pickProperty(site: string, available: string[]): string | null {
  let host: string;
  try { host = new URL(site.startsWith('http') ? site : `https://${site}`).hostname.toLowerCase().replace(/^www\./, ''); } catch { return null; }
  const want = [`sc-domain:${host}`, `https://${host}/`, `https://www.${host}/`, `http://${host}/`, `http://www.${host}/`];
  for (const w of want) if (available.includes(w)) return w;
  return null;
}

/** The last `n` days ending `lagDays` before today (UK date), oldest first. */
export function recentRange(today: string, n: number, lagDays = 0): { from: string; to: string } {
  const end = new Date(today + 'T12:00:00Z');
  end.setUTCDate(end.getUTCDate() - lagDays);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (n - 1));
  return { from: start.toISOString().slice(0, 10), to: end.toISOString().slice(0, 10) };
}
