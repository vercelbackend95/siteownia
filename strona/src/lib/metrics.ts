// What a counter hit means: which source a visit came from, which page, which device, which day. Pure functions
// (no Astro, no network), so `npm test` checks them directly. Used by /api/k/event and later by the panel.

/** Events the tracker (public/k/t.js) may send. view = page view; the rest are taps and form steps. */
export const EVENTS = ['view', 'tel', 'whatsapp', 'email', 'cta', 'form_start', 'form_submit'] as const;
export type EventType = (typeof EVENTS)[number];
export const isEvent = (t: string): t is EventType => (EVENTS as readonly string[]).includes(t);

/** Where a visit came from. `maps` = the Google Business Profile (its website link carries ?utm_source=gbp). */
export type Source = 'google' | 'maps' | 'bing' | 'ai' | 'social' | 'email' | 'other-search' | 'referral' | 'direct';

/** AI assistants by the host they link from (or the utm_source they add, e.g. ChatGPT adds utm_source=chatgpt.com). */
const AI: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/^gemini\.google\.com$|^bard\.google\.com$/, 'gemini'],
  [/(^|\.)copilot\.microsoft\.com$|^copilot\.cloud\.microsoft$/, 'copilot'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/(^|\.)deepseek\.com$/, 'deepseek'],
  [/(^|\.)you\.com$|(^|\.)phind\.com$|(^|\.)meta\.ai$|(^|\.)grok\.com$|(^|\.)mistral\.ai$/, 'other-ai'],
];

const SOCIAL = /(^|\.)(facebook\.com|fb\.com|instagram\.com|linkedin\.com|lnkd\.in|t\.co|x\.com|twitter\.com|tiktok\.com|youtube\.com|pinterest\.[a-z.]+|reddit\.com|nextdoor\.(com|co\.uk)|whatsapp\.com)$/;
const MAIL = /(^|\.)(mail\.google\.com|outlook\.(live|office)\.com|mail\.yahoo\.com)$/;
const OTHER_SEARCH = /(^|\.)(duckduckgo\.com|yahoo\.com|ecosia\.org|yandex\.[a-z]+|baidu\.com|search\.brave\.com|startpage\.com|qwant\.com)$/;

const hostOf = (url: string) => {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; }
};

/** The AI assistant behind a host or utm_source, or '' if it is not one. */
export function aiName(hostOrUtm: string): string {
  const h = hostOrUtm.toLowerCase().replace(/^www\./, '');
  for (const [re, name] of AI) if (re.test(h)) return name;
  return '';
}

export type Entry = { source: Source; ai?: string; refHost?: string };

/**
 * Classifies a visit's first page view. `referrer` = document.referrer, `utm` = utm_source of the landing URL,
 * `siteHost` = the site's own host. Returns null for a page view inside the same visit (internal referrer).
 */
export function classify(referrer: string, utm: string, siteHost: string): Entry | null {
  const ref = hostOf(referrer);
  const self = siteHost.toLowerCase().replace(/^www\./, '');
  if (ref && self && (ref === self || ref.endsWith('.' + self))) return null;
  const u = utm.toLowerCase().trim();
  if (u) {
    if (u === 'gbp' || u === 'google-business-profile' || u === 'gmb' || u === 'google_maps') return { source: 'maps' };
    const ai = aiName(u);
    if (ai) return { source: 'ai', ai };
    if (/^(facebook|fb|instagram|ig|linkedin|tiktok|x|twitter|nextdoor|youtube)$/.test(u)) return { source: 'social' };
    if (/^(email|newsletter|mail)$/.test(u)) return { source: 'email' };
  }
  if (!ref) return { source: 'direct' };
  const ai = aiName(ref);
  if (ai) return { source: 'ai', ai, refHost: ref };
  if (/^maps\.google\.[a-z.]+$/.test(ref)) return { source: 'maps', refHost: ref };
  if (/^google\.[a-z.]+$/.test(ref) || (/\.google\.[a-z.]+$/.test(ref) && !ref.startsWith('mail.'))) return { source: 'google', refHost: ref };
  if (/(^|\.)bing\.com$/.test(ref)) return { source: 'bing', refHost: ref };
  if (OTHER_SEARCH.test(ref)) return { source: 'other-search', refHost: ref };
  if (SOCIAL.test(ref)) return { source: 'social', refHost: ref };
  if (MAIL.test(ref)) return { source: 'email', refHost: ref };
  return { source: 'referral', refHost: ref };
}

/** A page path as counted: no query or hash, lower case, trailing slash, at most 100 characters. */
export function cleanPath(p: string): string {
  let path = String(p || '/').split(/[?#]/)[0].trim().toLowerCase();
  if (!path.startsWith('/')) path = '/' + path;
  path = path.replace(/\/{2,}/g, '/').replace(/[^a-z0-9/._~%-]/g, '');
  if (!/\.[a-z0-9]{1,5}$/.test(path) && !path.endsWith('/')) path += '/';
  return path.slice(0, 100) || '/';
}

/** Phone or computer, from the user agent (tablets count as phones: same screen habits). */
export const device = (ua: string): 'mobile' | 'desktop' => (/mobi|android|iphone|ipad|ipod|tablet/i.test(ua) ? 'mobile' : 'desktop');

/** Crawlers, link previews and headless browsers: never counted. */
export const isBot = (ua: string) => !ua || /bot|crawl|spider|slurp|preview|lighthouse|headless|phantom|python|curl|wget|httpclient|monitor|uptime|facebookexternalhit|embedly|whatsapp\/|bingpreview|google-inspectiontool/i.test(ua);

/** Today's date (yyyy-mm-dd) in the UK, where every client is: a visit at 00:30 BST counts for the new day. */
export function ukDay(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/**
 * The counters one hit adds to its client's day (attribute name → +1). One DynamoDB item per client and day holds
 * them all, so a page view costs one write and a month of data is 30 items.
 */
export function countersFor(hit: { type: EventType; path: string; entry: Entry | null; device: 'mobile' | 'desktop'; label?: string }): string[] {
  const out = [`ev:${hit.type}`];
  if (hit.type === 'view') {
    out.push(`page:${hit.path}`, `dev:${hit.device}`);
    if (hit.entry) {
      out.push('ev:entry', `src:${hit.entry.source}`, `land:${hit.path}`);
      if (hit.entry.ai) out.push(`ai:${hit.entry.ai}`);
      if (hit.entry.refHost && (hit.entry.source === 'referral' || hit.entry.source === 'social')) out.push(`ref:${hit.entry.refHost.slice(0, 60)}`);
    }
  } else {
    // Which page the tap or form step happened on: "where do calls come from".
    out.push(`${hit.type}@:${hit.path}`);
    if (hit.label) out.push(`cta:${hit.label}`);
  }
  return out;
}

/** A CTA label as counted: short, lower case, letters, digits and dashes only. */
export const cleanLabel = (s: string) => String(s || '').toLowerCase().replace(/[^a-z0-9ąćęłńóśźż -]/g, '').trim().replace(/\s+/g, '-').slice(0, 40);

export type Day = { day: string; counts: Record<string, number> };

export type Summary = {
  from: string; to: string; days: number;
  totals: Record<string, number>;
  /** Per day, the main events (for charts), every day of the range present, zeros included. */
  daily: { day: string; view: number; entry: number; unique: number; tel: number; whatsapp: number; email: number; cta: number; form_start: number; form_submit: number }[];
  /** Grouped counters, largest first: sources, AI assistants, pages, landing pages, devices, referrers, CTAs, where taps happen. */
  groups: Record<'src' | 'ai' | 'page' | 'land' | 'dev' | 'ref' | 'cta' | 'tel@' | 'form_submit@', [string, number][]>;
};

/** Every date from `from` to `to` inclusive (yyyy-mm-dd). */
export function daysBetween(from: string, to: string): string[] {
  const out: string[] = [];
  const d = new Date(from + 'T12:00:00Z');
  const end = new Date(to + 'T12:00:00Z');
  for (let i = 0; d <= end && i < 1000; i++) { out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
  return out;
}

/** Adds up stored days into what the panel and the reports show. */
export function summarise(days: Day[], from: string, to: string): Summary {
  const totals: Record<string, number> = {};
  const byDay = new Map(days.map((d) => [d.day, d.counts]));
  for (const d of days) for (const [k, n] of Object.entries(d.counts)) totals[k] = (totals[k] || 0) + n;
  const n = (c: Record<string, number> | undefined, k: string) => (c && c[k]) || 0;
  const daily = daysBetween(from, to).map((day) => {
    const c = byDay.get(day);
    return { day, view: n(c, 'ev:view'), entry: n(c, 'ev:entry'), unique: n(c, 'ev:unique'), tel: n(c, 'ev:tel'), whatsapp: n(c, 'ev:whatsapp'), email: n(c, 'ev:email'), cta: n(c, 'ev:cta'), form_start: n(c, 'ev:form_start'), form_submit: n(c, 'ev:form_submit') };
  });
  const group = (prefix: string) => Object.entries(totals)
    .filter(([k]) => k.startsWith(prefix + ':'))
    .map(([k, v]) => [k.slice(prefix.length + 1), v] as [string, number])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const groups = { src: group('src'), ai: group('ai'), page: group('page'), land: group('land'), dev: group('dev'), ref: group('ref'), cta: group('cta'), 'tel@': group('tel@'), 'form_submit@': group('form_submit@') };
  const ev: Record<string, number> = {};
  for (const [k, v] of Object.entries(totals)) if (k.startsWith('ev:')) ev[k.slice(3)] = v;
  return { from, to, days: daily.length, totals: ev, daily, groups };
}
