// Structured data for /en/website-cost-uk/: WebPage, BreadcrumbList, Article (the price guide, citing its two
// sources), Offer for the one-off website and the cheapest plan with a website, FAQPage.
import { BUSINESS } from './business';
import { PRICES, planPrice } from './pricing';
import { WC, SRC } from './website-cost';

export function websiteCostSchema() {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.websiteCost.en;
  const today = new Date().toISOString().slice(0, 10);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: WC.meta.title, description: WC.meta.description, inLanguage: 'en-GB', dateModified: today, isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#guide' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: WC.crumbs.home, item: site + B.pages.home.en },
        { '@type': 'ListItem', position: 2, name: WC.crumbs.here, item: url },
      ] },
      {
        '@type': 'Article', '@id': url + '#guide', headline: WC.hero.h1.join(' '), description: WC.meta.description, inLanguage: 'en-GB',
        dateModified: today, author: { '@id': site + '/#business' }, publisher: { '@id': site + '/#business' }, mainEntityOfPage: url,
        abstract: WC.hero.answer,
        citation: Object.values(SRC).map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
      },
      {
        '@type': 'Service', name: 'Website design for UK trades and small businesses', provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: [
          { '@type': 'Offer', name: 'Website, one-off, up to 5 pages', price: PRICES.website, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: 'Start plan with a website', price: planPrice('start', true), priceCurrency: 'GBP', url,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice('start', true), priceCurrency: 'GBP', unitCode: 'MON' } },
        ],
      },
      { '@type': 'FAQPage', mainEntity: WC.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
