// Structured data for /how-to-get-your-business-on-google/ and its Polish pair: WebPage, BreadcrumbList, HowTo (add and verify,
// citing Google's help) and FAQPage. Service with the setup Offer.
import { BUSINESS, type Lang } from './business';
import { PRICES } from './pricing';
import { EN } from './get-on-google';
import { PL } from './get-on-google-pl';

export function getOnGoogleSchema(lang: Lang = 'en') {
  const W: any = lang === 'pl' ? PL : EN;
  const SRC = W.src;
  const inLanguage = lang === 'pl' ? 'pl-PL' : 'en-GB';
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.getOnGoogle[lang];
  const today = new Date().toISOString().slice(0, 10);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: W.meta.title, description: W.meta.description, inLanguage, dateModified: today, isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#howto' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: W.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: W.crumbs.here, item: url },
      ] },
      {
        '@type': 'HowTo', '@id': url + '#howto', name: W.steps.h2, description: W.hero.answer, inLanguage,
        step: W.steps.items.map((s: any, i: number) => ({ '@type': 'HowToStep', position: i + 1, name: s.h, text: s.p })),
        citation: [SRC.add, SRC.verify, SRC.area].map((s: any) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
      },
      {
        '@type': 'Service', name: lang === 'pl' ? 'Założenie Profilu Firmy w Google' : 'Google Business Profile setup', serviceType: 'Google Business Profile setup',
        provider: { '@id': site + '/#business' }, areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: { '@type': 'Offer', price: PRICES.googleListing, priceCurrency: 'GBP', url },
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.map((f: any) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
