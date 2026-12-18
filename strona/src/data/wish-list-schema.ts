// Structured data for /bespoke-software-development/ and /pl/oprogramowanie-na-zamowienie/: WebPage, BreadcrumbList,
// Service with one Offer per wish size (pricing.ts) plus the Christmas wish while it runs, and FAQPage.
import { BUSINESS, type Lang } from './business';
import { PRICES } from './pricing';
import { WL_EN, WL_PL, XMAS, xmasOn } from './wish-list';

export function wishListSchema(lang: Lang = 'en') {
  const B = BUSINESS;
  const W = lang === 'pl' ? WL_PL : WL_EN;
  const pl = lang === 'pl';
  const site = B.siteUrl;
  const url = site + B.pages.wishList[lang];
  const today = new Date().toISOString().slice(0, 10);
  const name = (k: 'small' | 'medium' | 'large') => (pl ? `Życzenie ${W.sizes.sizeName[k].toLowerCase()}` : `${W.sizes.sizeName[k]} wish`);
  const offers: Record<string, unknown>[] = [
    { '@type': 'Offer', name: name('small'), description: W.sizes.rows[0].fits, price: PRICES.wishes.small, priceCurrency: 'GBP', url },
    { '@type': 'Offer', name: name('medium'), description: W.sizes.rows[1].fits, price: PRICES.wishes.medium, priceCurrency: 'GBP', url },
    {
      '@type': 'Offer', name: name('large'), description: W.sizes.rows[2].fits, url,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: PRICES.wishes.large, priceCurrency: 'GBP' },
    },
  ];
  if (xmasOn()) {
    offers.push({
      '@type': 'Offer', name: pl ? 'Świąteczne życzenie: pierwsze małe życzenie gratis' : 'Christmas wish: your first small wish free',
      price: 0, priceCurrency: 'GBP', validThrough: XMAS.until, url,
      inventoryLevel: { '@type': 'QuantitativeValue', value: XMAS.places },
    });
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: W.meta.title, description: W.meta.description, inLanguage: pl ? 'pl' : 'en-GB', dateModified: today, isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': url + '#service' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: W.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: W.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service', '@id': url + '#service',
        name: pl ? 'Lista życzeń: oprogramowanie na zamówienie dla małych firm' : 'The Wish List: bespoke software for small businesses',
        serviceType: pl ? 'Oprogramowanie na zamówienie' : 'Bespoke software development',
        description: W.hero.answer,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        audience: { '@type': 'BusinessAudience', name: pl ? 'Małe firmy i fachowcy w UK' : 'Small businesses and trades in the UK' },
        offers,
      },
      { '@type': 'FAQPage', mainEntity: W.faq.items.filter((_, i) => xmasOn() || i !== 2).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
