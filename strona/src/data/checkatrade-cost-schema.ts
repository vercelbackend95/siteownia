// Structured data for /checkatrade-cost/ and its Polish pair: WebPage (with the sources as citations and Checkatrade
// as what the page is about), BreadcrumbList, Dataset-free price facts as an ItemList of the plans, and FAQPage.
// No Offer for Checkatrade's plans: they are not mine to offer.
import { BUSINESS, type Lang } from './business';
import { EN } from './checkatrade-cost';
import { PL } from './checkatrade-cost-pl';

export function checkatradeCostSchema(lang: Lang = 'en') {
  const W: any = lang === 'pl' ? PL : EN;
  const inLanguage = lang === 'pl' ? 'pl-PL' : 'en-GB';
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.checkatradeCost[lang];
  const today = new Date().toISOString().slice(0, 10);
  const checkatrade = { '@type': 'Organization', name: 'Checkatrade', url: 'https://www.checkatrade.com/' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: W.meta.title, description: W.meta.description, inLanguage, dateModified: today,
        isPartOf: { '@id': site + '/#website' }, publisher: { '@id': site + '/#business' }, about: checkatrade,
        mainEntity: { '@id': url + '#plans' },
        citation: Object.values(W.src).map((s: any) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: W.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: W.crumbs.here, item: url },
      ] },
      {
        '@type': 'ItemList', '@id': url + '#plans', name: W.plans.h2, description: W.hero.answer,
        itemListElement: W.plans.rows.map((r: any, i: number) => ({
          '@type': 'ListItem', position: i + 1, name: `Checkatrade ${r.k}: ${r.b}`, description: `${r.m} ${r.w}.`,
        })),
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.map((f: any) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
