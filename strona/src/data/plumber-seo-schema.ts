// Structured data for /seo-for-plumbers/ and /pl/pozycjonowanie-lokalne-dla-hydraulikow/: WebPage, BreadcrumbList,
// Service with the three plans (without a website) as monthly offers, FAQPage.
import { BUSINESS, type Lang } from './business';
import { PLAN_IDS, planPrice } from './pricing';
import { CONTENT } from './content';
import { PSEO_EN, PSEO_PL } from './plumber-seo';

export function plumberSeoSchema(lang: Lang = 'en') {
  const B = BUSINESS;
  const W = lang === 'pl' ? PSEO_PL : PSEO_EN;
  const site = B.siteUrl;
  const url = site + B.pages.plumberSeo[lang];
  const plans = CONTENT[lang].prices.plans;
  const pl = lang === 'pl';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: W.meta.title, description: W.meta.description, inLanguage: pl ? 'pl' : 'en-GB', dateModified: new Date().toISOString().slice(0, 10), isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: W.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: W.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: pl ? 'Pozycjonowanie lokalne dla hydraulików w UK' : 'SEO for plumbers',
        serviceType: pl ? 'Pozycjonowanie lokalne: wizytówka Google, opinie i pozycje w Mapach' : 'Local SEO for plumbing and heating firms: Google Business Profile, reviews and Maps positions',
        description: W.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        audience: { '@type': 'BusinessAudience', audienceType: pl ? 'Polscy hydraulicy w UK' : 'UK plumbers and heating engineers' },
        offers: PLAN_IDS.map((id) => ({
          '@type': 'Offer', name: pl ? `Plan ${plans[id].name}, przy stronie, którą już masz` : `${plans[id].name} plan, for the website you already have`, price: planPrice(id, false), priceCurrency: 'GBP', url,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice(id, false), priceCurrency: 'GBP', unitCode: 'MON' },
        })),
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
