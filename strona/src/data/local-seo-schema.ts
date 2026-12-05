// Structured data for /en/local-seo-services/: WebPage, BreadcrumbList, Service with the three plans (without a
// website) as monthly offers, FAQPage.
import { BUSINESS } from './business';
import { PLAN_IDS, planPrice } from './pricing';
import { CONTENT } from './content';
import { LS } from './local-seo';

export function localSeoSchema() {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.localSeo.en;
  const plans = CONTENT.en.prices.plans;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: LS.meta.title, description: LS.meta.description, inLanguage: 'en-GB', dateModified: new Date().toISOString().slice(0, 10), isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: LS.crumbs.home, item: site + B.pages.home.en },
        { '@type': 'ListItem', position: 2, name: LS.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: 'Local SEO services',
        serviceType: 'Local SEO: Google Business Profile management, reviews and Maps positions',
        description: LS.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        audience: { '@type': 'BusinessAudience', audienceType: 'UK trades and small businesses' },
        offers: PLAN_IDS.map((id) => ({
          '@type': 'Offer', name: `${plans[id].name} plan, for the website you already have`, price: planPrice(id, false), priceCurrency: 'GBP', url,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice(id, false), priceCurrency: 'GBP', unitCode: 'MON' },
        })),
      },
      { '@type': 'FAQPage', mainEntity: LS.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
