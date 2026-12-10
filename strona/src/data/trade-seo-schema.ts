// Structured data for the "SEO for [trade]" pages (/seo-for-plumbers/, /roofing-seo/, /seo-for-electricians/ and their Polish pairs): WebPage,
// BreadcrumbList, Service with the three plans (without a website) as monthly offers, FAQPage.
import { BUSINESS, type Lang } from './business';
import { PLAN_IDS, planPrice } from './pricing';
import { CONTENT } from './content';
import { PSEO_EN, PSEO_PL } from './plumber-seo';
import { RSEO_EN, RSEO_PL } from './roofing-seo';
import { ESEO_EN, ESEO_PL } from './electrician-seo';

const PAGES = {
  plumberSeo: {
    words: { en: PSEO_EN, pl: PSEO_PL },
    name: { en: 'SEO for plumbers', pl: 'Pozycjonowanie lokalne dla hydraulików w UK' },
    audience: { en: 'UK plumbers and heating engineers', pl: 'Polscy hydraulicy w UK' },
  },
  roofingSeo: {
    words: { en: RSEO_EN, pl: RSEO_PL },
    name: { en: 'Roofing SEO', pl: 'Pozycjonowanie lokalne dla dekarzy w UK' },
    audience: { en: 'UK roofers and roofing contractors', pl: 'Polscy dekarze w UK' },
  },
  electricianSeo: {
    words: { en: ESEO_EN, pl: ESEO_PL },
    name: { en: 'SEO for electricians', pl: 'Pozycjonowanie lokalne dla elektryków w UK' },
    audience: { en: 'UK electricians and electrical contractors', pl: 'Polscy elektrycy w UK' },
  },
} as const;

export function tradeSeoSchema(key: keyof typeof PAGES, lang: Lang = 'en') {
  const B = BUSINESS;
  const T = PAGES[key];
  const W = T.words[lang];
  const site = B.siteUrl;
  const url = site + B.pages[key][lang];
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
        name: T.name[lang],
        serviceType: pl ? 'Pozycjonowanie lokalne: wizytówka Google, opinie i pozycje w Mapach' : 'Local SEO: Google Business Profile, reviews and Maps positions',
        description: W.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        audience: { '@type': 'BusinessAudience', audienceType: T.audience[lang] },
        offers: PLAN_IDS.map((id) => ({
          '@type': 'Offer', name: pl ? `Plan ${plans[id].name}, przy stronie, którą już masz` : `${plans[id].name} plan, for the website you already have`, price: planPrice(id, false), priceCurrency: 'GBP', url,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice(id, false), priceCurrency: 'GBP', unitCode: 'MON' },
        })),
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.map((f: { q: string; a: string }) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
