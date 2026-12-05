// Structured data for /en/free-google-review-link-qr-code/: WebPage, BreadcrumbList, WebApplication (free, runs in
// the browser), HowTo for finding the link in a Business Profile, FAQPage.
import { BUSINESS } from './business';
import { RL, SRC } from './review-link';

export function reviewLinkSchema() {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.reviewLink.en;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: RL.meta.title, description: RL.meta.description, inLanguage: 'en-GB', dateModified: new Date().toISOString().slice(0, 10), isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#tool' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: RL.crumbs.home, item: site + B.pages.home.en },
        { '@type': 'ListItem', position: 2, name: RL.crumbs.here, item: url },
      ] },
      {
        '@type': 'WebApplication', '@id': url + '#tool', name: 'Google review link and QR code generator', url,
        applicationCategory: 'BusinessApplication', operatingSystem: 'Any (runs in the browser)', browserRequirements: 'Requires JavaScript',
        description: RL.meta.description, isAccessibleForFree: true, provider: { '@id': site + '/#business' },
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'GBP' },
        featureList: ['QR code from a Google review link or Place ID', 'PNG and SVG download', 'Printable review cards', 'Message templates for WhatsApp, text and email'],
      },
      {
        '@type': 'HowTo', name: RL.how.h2, description: RL.how.lead,
        step: RL.how.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.h, text: s.p })),
        citation: { '@type': 'CreativeWork', name: SRC.link.name, url: SRC.link.url },
      },
      { '@type': 'FAQPage', mainEntity: RL.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
