// Structured data for /google-business-profile-suspended/: WebPage, BreadcrumbList, HowTo (the steps, citing Google's
// help), Service with the one-off offer (paid only on reinstatement), FAQPage.
import { BUSINESS } from './business';
import { PRICES } from './pricing';
import { EN } from './gbp-suspended';
import { PL } from './gbp-suspended-pl';
import type { Lang } from './business';

export function gbpSuspendedSchema(lang: Lang = 'en') {
  const GS: any = lang === 'pl' ? PL : EN;
  const SRC = GS.src;
  const inLanguage = lang === 'pl' ? 'pl-PL' : 'en-GB';
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.gbpSuspended[lang];
  const today = new Date().toISOString().slice(0, 10);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: GS.meta.title, description: GS.meta.description, inLanguage, dateModified: today, isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#howto' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: GS.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: GS.crumbs.here, item: url },
      ] },
      {
        '@type': 'HowTo', '@id': url + '#howto', name: GS.steps.h2, description: GS.hero.answer, inLanguage,
        step: GS.steps.items.map((s: any, i: number) => ({ '@type': 'HowToStep', position: i + 1, name: s.h, text: s.p })),
        citation: [SRC.fix, SRC.appeal, SRC.rules].map((s: any) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
      },
      {
        '@type': 'Service', name: lang === 'pl' ? 'Przywrócenie zawieszonej wizytówki Google' : 'Suspended Google Business Profile reinstatement', serviceType: 'Google Business Profile appeal',
        provider: { '@id': site + '/#business' }, areaServed: { '@type': 'Country', name: 'United Kingdom' },
        description: GS.service.pay,
        offers: { '@type': 'Offer', name: lang === 'pl' ? 'Przywrócenie wizytówki, płatne tylko po przywróceniu' : 'Suspended profile recovery, paid only if reinstated', price: PRICES.addons.gbpRecovery, priceCurrency: 'GBP', url },
      },
      { '@type': 'FAQPage', mainEntity: GS.faq.items.map((f: any) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
