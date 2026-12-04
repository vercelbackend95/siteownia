// Example projects (brief 5.11). For now three placeholders: the example sites are built later, separately.
// When one is ready, set status to 'live' and fill url, image and pageSpeed: the card turns into a card with a
// screenshot, a PageSpeed score and a link, and its label changes. The section layout stays the same.

import type { Lang } from './business';

export interface Example {
  trade: Record<Lang, string>;
  status: 'placeholder' | 'live';
  title: Record<Lang, string>;
  line: Record<Lang, string>;
  url?: string;
  image?: string;
  pageSpeed?: number;
}

export const EXAMPLES: Example[] = [
  {
    trade: { pl: 'Hydraulik', en: 'Plumber' },
    status: 'placeholder',
    title: { pl: 'Hydraulik z Poole', en: 'A plumber in Poole' },
    line: { pl: 'Strona hydraulika z Poole: usługi z cenami, obszar działania i formularz wyceny.', en: 'Services with prices, the area covered and a quote form.' },
  },
  {
    trade: { pl: 'Budowlaniec', en: 'Builder' },
    status: 'placeholder',
    title: { pl: 'Budowlaniec z Bournemouth', en: 'A builder in Bournemouth' },
    line: { pl: 'Strona budowlańca z Bournemouth: wykonane prace, usługi i prośba o oddzwonienie.', en: 'Past projects, services and a call-back form.' },
  },
  {
    trade: { pl: 'Elektryk', en: 'Electrician' },
    status: 'placeholder',
    title: { pl: 'Elektryk z Christchurch', en: 'An electrician in Christchurch' },
    line: { pl: 'Strona elektryka z Christchurch: wezwania, obszar działania i formularz rezerwacji.', en: 'Call-outs, the area covered and a booking form.' },
  },
];

export const EXAMPLE_LABEL = {
  placeholder: { pl: 'Przykładowy projekt w przygotowaniu', en: 'Example site in progress' },
  live: { pl: 'Przykładowy projekt: fikcyjna firma', en: 'Example project: fictional business' },
} as const;
