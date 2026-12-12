// Structured data for the trade pages (English and Polish): WebPage, BreadcrumbList, Service with its offers, FAQPage.
// Kept out of schema.ts so these pages touch as few shared files as possible.
import { BUSINESS, type Lang } from './business';
import { PRICES, planPrice } from './pricing';
import type { TradeCopy } from './tradesmen';

type PageKey = keyof typeof BUSINESS.pages;

export function tradeSchema(d: TradeCopy, page: PageKey, service: { name: string; type: string; audience: string }, lang: Lang = 'en') {
  const B = BUSINESS;
  const site = B.siteUrl;
  const pl = lang === 'pl';
  const url = site + (B.pages[page] as Partial<Record<Lang, string>>)[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: d.meta.title, description: d.meta.description, inLanguage: pl ? 'pl-GB' : 'en-GB', dateModified: new Date().toISOString().slice(0, 10), isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: d.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: d.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: service.name,
        serviceType: service.type,
        description: d.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        audience: { '@type': 'BusinessAudience', audienceType: service.audience },
        offers: [
          { '@type': 'Offer', name: pl ? 'Strona jednorazowo, z wizytówką Google' : 'Website, one-off, with Google Business Profile', price: PRICES.website, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: pl ? 'Plan Start ze stroną' : 'Start plan with a website', price: planPrice('start', true), priceCurrency: 'GBP', url: site + B.pages.pricing[lang],
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice('start', true), priceCurrency: 'GBP', unitCode: 'MON' } },
        ],
      },
      { '@type': 'FAQPage', mainEntity: [...(d.guide?.answers ?? []), ...d.faq.items].map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
