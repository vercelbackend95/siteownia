// Structured data for /trade-leads/ and /pl/zlecenia-dla-fachowcow/: WebPage, BreadcrumbList, Article (the price guide,
// citing the platform pages it reads), Service with the plans with a website as monthly offers, FAQPage.
import { BUSINESS, type Lang } from './business';
import { PLAN_IDS, planPrice, PRICES } from './pricing';
import { CONTENT } from './content';
import { TL_EN, TL_PL, SRC } from './trade-leads';

export function tradeLeadsSchema(lang: Lang = 'en') {
  const B = BUSINESS;
  const W = lang === 'pl' ? TL_PL : TL_EN;
  const pl = lang === 'pl';
  const site = B.siteUrl;
  const url = site + B.pages.tradeLeads[lang];
  const today = new Date().toISOString().slice(0, 10);
  const plans = CONTENT[lang].prices.plans;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: W.meta.title, description: W.meta.description, inLanguage: pl ? 'pl' : 'en-GB', dateModified: today, isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#guide' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: W.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: W.crumbs.here, item: url },
      ] },
      {
        '@type': 'Article', '@id': url + '#guide', headline: W.hero.h1.join(' '), description: W.meta.description, inLanguage: pl ? 'pl' : 'en-GB',
        dateModified: today, author: { '@id': site + '/#business' }, publisher: { '@id': site + '/#business' }, mainEntityOfPage: url,
        abstract: W.hero.answer,
        about: ['Bark', 'Checkatrade', 'MyBuilder', 'Rated People'].map((name) => ({ '@type': 'Organization', name })),
        citation: Object.values(SRC).map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
      },
      {
        '@type': 'Service',
        name: pl ? 'Własna strona i wizytówka Google dla fachowców w UK' : 'Own website and Google Business Profile for UK trades',
        serviceType: pl ? 'Strona internetowa, wizytówka Google i obsługa zapytań' : 'Website, Google Business Profile and enquiry handling',
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: [
          { '@type': 'Offer', name: pl ? 'Strona jednorazowo, do 5 podstron' : 'Website, one-off, up to 5 pages', price: PRICES.website, priceCurrency: 'GBP', url },
          ...PLAN_IDS.map((id) => ({
            '@type': 'Offer', name: pl ? `Plan ${plans[id].name} ze stroną` : `${plans[id].name} plan with a website`, price: planPrice(id, true), priceCurrency: 'GBP', url,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice(id, true), priceCurrency: 'GBP', unitCode: 'MON' },
          })),
        ],
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
