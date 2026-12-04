// Structured data for the English trade pages: WebPage, BreadcrumbList, Service with its offers, FAQPage.
// Kept out of schema.ts so these pages touch as few shared files as possible.
import { BUSINESS } from './business';
import { PRICES, planPrice } from './pricing';
import type { TradeCopy } from './tradesmen';

export function tradeSchema(d: TradeCopy, page: 'tradesmen' | 'plumbers' | 'construction', service: { name: string; type: string; audience: string }) {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages[page].en;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: d.meta.title, description: d.meta.description, inLanguage: 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: d.crumbs.home, item: site + B.pages.home.en },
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
          { '@type': 'Offer', name: 'Website, one-off, with Google Business Profile', price: PRICES.website, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: 'Start plan with a website', price: planPrice('start', true), priceCurrency: 'GBP', url: site + B.pages.pricing.en,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice('start', true), priceCurrency: 'GBP', unitCode: 'MON' } },
        ],
      },
      { '@type': 'FAQPage', mainEntity: d.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
