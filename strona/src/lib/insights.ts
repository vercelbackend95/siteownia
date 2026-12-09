// The short analysis on top of the panel and in the reports: a quote, what happened, what is worth doing.
// The AI analyst (lib/analyst.ts) writes it; this file holds its shape and the plain fallback written by code, used
// when there is no AI text yet (or the AI's text failed the number check). The fallback states facts only.
import { change, type Model } from './dashboard.ts';

export type Insight = {
  kind: 'week' | 'month';
  from: string; to: string; lang: 'pl' | 'en';
  quote: string; points: string[]; tips: string[];
  by: 'ai' | 'template';
  model?: string; createdAt: string;
};

const fmtDate = (d: string, lang: 'pl' | 'en') => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const rangeLabel = (from: string, to: string, lang: 'pl' | 'en') => `${fmtDate(from, lang)} – ${fmtDate(to, lang)}`;

function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const t = n % 10, h = n % 100;
  return t >= 2 && t <= 4 && (h < 12 || h > 14) ? few : many;
}

/** Facts-only analysis from the numbers, in the client's language. */
export function templateInsight(m: Model, lang: 'pl' | 'en', kind: 'week' | 'month' = 'week'): Insight {
  const t = m.tiles;
  const enq = t.enquiries.value || 0;
  const dEnq = change(t.enquiries.value, t.enquiries.prev);
  const visits = t.visits.value || 0;
  const calls = t.calls.value || 0;
  const pl = lang === 'pl';
  const top = m.lists.sources[0];
  const srcName = (k: string) => (pl
    ? ({ google: 'z Google', maps: 'z wizytówki Google', ai: 'od asystentów AI', direct: 'bezpośrednio', social: 'z mediów społecznościowych', bing: 'z Binga', referral: 'z innych stron', email: 'z e-maili', 'other-search': 'z innych wyszukiwarek' } as Record<string, string>)[k]
    : ({ google: 'from Google', maps: 'from your Google profile', ai: 'from AI assistants', direct: 'directly', social: 'from social media', bing: 'from Bing', referral: 'from other websites', email: 'from emails', 'other-search': 'from other search engines' } as Record<string, string>)[k]) || k;

  let quote: string;
  if (pl) {
    quote = enq
      ? `${enq} ${plural(enq, 'nowe zapytanie', 'nowe zapytania', 'nowych zapytań')} w tym okresie${dEnq !== null && dEnq > 0 ? `, o ${dEnq}% więcej niż wcześniej` : ''}.`
      : visits ? `${visits} ${plural(visits, 'wizyta', 'wizyty', 'wizyt')} na stronie. Każda to szansa na kolejne zlecenie.` : 'Spokojny okres na stronie. Dobry moment, żeby poprosić klientów o opinie.';
  } else {
    quote = enq
      ? `${enq} new ${enq === 1 ? 'enquiry' : 'enquiries'} this period${dEnq !== null && dEnq > 0 ? `, up ${dEnq}% on the one before` : ''}.`
      : visits ? `${visits} ${visits === 1 ? 'visit' : 'visits'} to your website. Every one is a chance of the next job.` : 'A quiet spell on the website. A good moment to ask happy customers for reviews.';
  }
  const points: string[] = [];
  if (visits) points.push(pl ? `${visits} ${plural(visits, 'wizyta', 'wizyty', 'wizyt')} na stronie${top ? `, najwięcej ${srcName(top[0])} (${top[1]})` : ''}.` : `${visits} website ${visits === 1 ? 'visit' : 'visits'}${top ? `, most of them ${srcName(top[0])} (${top[1]})` : ''}.`);
  if (calls) points.push(pl ? `${calls} ${plural(calls, 'kliknięcie', 'kliknięcia', 'kliknięć')} w telefon lub WhatsApp.` : `${calls} ${calls === 1 ? 'tap' : 'taps'} on your phone number or WhatsApp.`);
  if (!t.google.locked && t.google.value) points.push(pl ? `${t.google.value} ${plural(t.google.value, 'kliknięcie', 'kliknięcia', 'kliknięć')} z wyników Google${t.google.sub.position ? `, średnia pozycja ${String(t.google.sub.position).replace('.', ',')}` : ''}.` : `${t.google.value} ${t.google.value === 1 ? 'click' : 'clicks'} from Google search${t.google.sub.position ? `, average position ${t.google.sub.position}` : ''}.`);
  if (!t.ai.locked && t.ai.value) points.push(pl ? `${t.ai.value} ${plural(t.ai.value, 'wizyta', 'wizyty', 'wizyt')} z poleceń asystentów AI.` : `${t.ai.value} ${t.ai.value === 1 ? 'visit' : 'visits'} recommended by AI assistants.`);
  return { kind, from: m.from, to: m.to, lang, quote, points: points.slice(0, 3), tips: [], by: 'template', createdAt: new Date().toISOString() };
}
