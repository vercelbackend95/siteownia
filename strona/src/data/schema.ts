// Structured data for the homepage (brief: ProfessionalService, Offers, WebSite, Person when the full name is set).
// No AggregateRating, no reviews: there are none yet. Only filled business.ts fields are emitted.

import { BUSINESS, profileLinks, type Lang } from './business';
import { PRICES, PLAN_IDS, planPrice } from './pricing';
import { CONTENT } from './content';
import { PM_COPY, PM_MODIFIED } from './pay-monthly';
import { WB } from './bournemouth';
import { GB_COPY } from './gbp';
import { WD } from './tworzenie';
import { AB_COPY } from './about';
import { CT_COPY } from './contact';
import { hasSetup } from './pricing';

export function homeSchema(lang: Lang) {
  const B = BUSINESS;
  const c = CONTENT[lang];
  const site = B.siteUrl;
  const url = site + B.pages.home[lang];

  const monthly = (price: number) => ({
    '@type': 'UnitPriceSpecification', price, priceCurrency: 'GBP', unitText: lang === 'pl' ? 'miesięcznie' : 'per month',
  });
  const offers = [
    ...PLAN_IDS.map((id) => ({
      '@type': 'Offer',
      name: `${c.prices.plans[id].name} · ${lang === 'pl' ? 'plan ze stroną' : 'plan with a website'}`,
      price: planPrice(id, true), priceCurrency: 'GBP', priceSpecification: monthly(planPrice(id, true)),
    })),
    ...PLAN_IDS.map((id) => ({
      '@type': 'Offer',
      name: `${c.prices.plans[id].name} · ${lang === 'pl' ? 'plan bez strony' : 'plan without a website'}`,
      price: planPrice(id, false), priceCurrency: 'GBP', priceSpecification: monthly(planPrice(id, false)),
    })),
    { '@type': 'Offer', name: c.prices.once[0].s, price: PRICES.website, priceCurrency: 'GBP' },
    { '@type': 'Offer', name: c.prices.once[1].s, price: PRICES.googleListing, priceCurrency: 'GBP' },
  ];

  const business: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': site + '/#business',
    name: B.name,
    url,
    description: c.meta.description,
    address: { '@type': 'PostalAddress', addressLocality: B.locality, addressRegion: B.region, addressCountry: B.country },
    areaServed: B.areaServed.map((name) => ({ '@type': name === 'United Kingdom' ? 'Country' : 'Place', name })),
    priceRange: `£${PRICES.plans.start}–£${PRICES.website}`,
    knowsLanguage: ['en-GB', 'pl'],
    makesOffer: offers,
  };
  if (B.email) business.email = B.email;
  if (B.phone) business.telephone = B.phone;
  const sameAs = profileLinks().map((p) => p.url);
  if (sameAs.length) business.sameAs = sameAs;
  if (B.fullName) business.founder = { '@id': site + '/#person' };

  const graph: Record<string, unknown>[] = [
    business,
    { '@type': 'WebSite', '@id': site + '/#website', url: site + '/', name: B.name, inLanguage: ['pl-GB', 'en-GB'], publisher: { '@id': site + '/#business' } },
  ];
  if (B.fullName) {
    graph.push({ '@type': 'Person', '@id': site + '/#person', name: B.fullName, jobTitle: 'Web designer', worksFor: { '@id': site + '/#business' }, knowsLanguage: ['pl', 'en-GB'] });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** The pricing page: the business (by @id), one Service per plan with its two Offers, the one-off Offers and a BreadcrumbList. */
export function pricingSchema(lang: Lang, title: string, crumbs: { home: string; here: string }) {
  const B = BUSINESS;
  const c = CONTENT[lang];
  const site = B.siteUrl;
  const url = site + B.pages.pricing[lang];
  const per = lang === 'pl' ? 'miesięcznie' : 'per month';
  const offer = (name: string, price: number, monthly: boolean) => ({
    '@type': 'Offer', name, price, priceCurrency: 'GBP', url,
    ...(monthly ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'GBP', unitText: per } } : {}),
  });
  const services = PLAN_IDS.map((id) => ({
    '@type': 'Service',
    name: `${B.shortName} ${c.prices.plans[id].name}`,
    description: c.prices.plans[id].f.join('; '),
    provider: { '@id': site + '/#business' },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    offers: [
      offer(`${c.prices.plans[id].name} · ${lang === 'pl' ? 'plan ze stroną' : 'plan with a website'}`, planPrice(id, true), true),
      offer(`${c.prices.plans[id].name} · ${lang === 'pl' ? 'plan bez strony' : 'plan without a website'}`, planPrice(id, false), true),
    ],
  }));
  const once = {
    '@type': 'Service',
    name: c.prices.once[0].s,
    provider: { '@id': site + '/#business' },
    offers: [offer(c.prices.once[0].s, PRICES.website, false), offer(c.prices.once[1].s, PRICES.googleListing, false)],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: title, inLanguage: lang === 'pl' ? 'pl-GB' : 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: crumbs.here, item: url },
      ] },
      ...services,
      once,
    ],
  };
}

/** The pay monthly page (PL or EN): the page, its breadcrumb, one Service with an Offer per plan (with a website) plus the
 *  setup fee, and the page's FAQ. Prices from pricing.ts, words from pay-monthly.ts. */
export function payMonthlySchema(lang: Lang) {
  const B = BUSINESS;
  const c = CONTENT[lang];
  const PM = PM_COPY[lang];
  const isPl = lang === 'pl';
  const site = B.siteUrl;
  const url = site + B.pages.payMonthly[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: PM.meta.title, description: PM.meta.description, dateModified: PM_MODIFIED, inLanguage: isPl ? 'pl-GB' : 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: PM.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: PM.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: isPl ? 'Strona internetowa w abonamencie' : 'Pay monthly website',
        serviceType: isPl ? 'Projekt strony i hosting w abonamencie' : 'Website design and hosting on a monthly plan',
        description: PM.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: [
          ...PLAN_IDS.map((id) => ({
            '@type': 'Offer', name: `${c.prices.plans[id].name} · ${isPl ? 'plan ze stroną' : 'plan with a website'}`, price: planPrice(id, true), priceCurrency: 'GBP', url,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice(id, true), priceCurrency: 'GBP', unitText: isPl ? 'miesięcznie' : 'per month' },
          })),
          ...(hasSetup ? [{ '@type': 'Offer', name: isPl ? 'Opłata na start w planach ze stroną' : 'Setup fee on plans with a website', price: PRICES.setup, priceCurrency: 'GBP', url }] : []),
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: PM.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** /web-design-bournemouth/: the page, its breadcrumb, a web design Service for the local area with its Offers,
 *  and the page's FAQ. Prices from pricing.ts, words from bournemouth.ts. */
export function bournemouthSchema() {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.webDesignBournemouth.en;
  const from = planPrice('start', true);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: WB.meta.title, inLanguage: 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: WB.crumbs.home, item: site + B.pages.home.en },
        { '@type': 'ListItem', position: 2, name: WB.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: 'Web design in Bournemouth',
        serviceType: 'Website design, Google Business Profile setup and enquiry forms',
        description: WB.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: B.areaServed.map((name) => ({ '@type': name === 'United Kingdom' ? 'Country' : 'Place', name })),
        offers: [
          { '@type': 'Offer', name: 'Website, one-off', price: PRICES.website, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: 'Pay monthly website (Start plan)', price: from, priceCurrency: 'GBP', url,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: from, priceCurrency: 'GBP', unitText: 'per month' } },
          { '@type': 'Offer', name: 'Google Business Profile only', price: PRICES.googleListing, priceCurrency: 'GBP', url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: WB.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** /pl/wizytowka-google/ and /google-business-profile-setup/: the page, its breadcrumb, the Google Business Profile
 *  Service with its one-off Offer and the add-on for a suspended profile, and the page's FAQ. Words from gbp.ts. */
export function gbpSchema(lang: Lang) {
  const B = BUSINESS;
  const G = GB_COPY[lang];
  const isPl = lang === 'pl';
  const site = B.siteUrl;
  const url = site + B.pages.gbp[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: G.meta.title, inLanguage: isPl ? 'pl-GB' : 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: G.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: G.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: isPl ? 'Wizytówka Google: założenie i weryfikacja' : 'Google Business Profile setup',
        serviceType: isPl ? 'Założenie, weryfikacja i optymalizacja wizytówki Google' : 'Google Business Profile setup, verification and optimisation',
        description: G.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        offers: [
          { '@type': 'Offer', name: isPl ? 'Sama wizytówka Google' : 'Google Business Profile only', price: PRICES.googleListing, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: isPl ? 'Przywrócenie zawieszonej wizytówki' : 'Suspended profile recovery', price: PRICES.addons.gbpRecovery, priceCurrency: 'GBP', url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: G.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** /pl/tworzenie-stron-internetowych/ (Polish only): WebPage, BreadcrumbList, Service with its two offers, FAQPage. */
export function webDesignSchema() {
  const B = BUSINESS;
  const site = B.siteUrl;
  const url = site + B.pages.webDesign.pl;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: WD.meta.title, inLanguage: 'pl-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: WD.crumbs.home, item: site + B.pages.home.pl },
        { '@type': 'ListItem', position: 2, name: WD.crumbs.here, item: url },
      ] },
      {
        '@type': 'Service',
        name: 'Tworzenie stron internetowych dla firm w UK',
        serviceType: 'Projektowanie i tworzenie stron internetowych',
        description: WD.meta.description,
        provider: { '@id': site + '/#business' },
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        availableLanguage: ['pl', 'en'],
        offers: [
          { '@type': 'Offer', name: 'Strona internetowa jednorazowo, z wizytówką Google', price: PRICES.website, priceCurrency: 'GBP', url },
          { '@type': 'Offer', name: 'Strona w abonamencie (plan Start)', price: planPrice('start', true), priceCurrency: 'GBP', url: site + B.pages.payMonthly.pl,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: planPrice('start', true), priceCurrency: 'GBP', unitCode: 'MON' } },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: WD.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** /pl/o-mnie/ and /about/: an AboutPage about the business, its breadcrumb, the Person behind it (the full name once
 *  business.ts has it, the first name until then) and the page's FAQ. Words from about.ts. */
export function aboutSchema(lang: Lang) {
  const B = BUSINESS;
  const A = AB_COPY[lang];
  const site = B.siteUrl;
  const url = site + B.pages.about[lang];
  const person: Record<string, unknown> = {
    '@type': 'Person', '@id': site + '/#person', name: B.fullName || B.firstName, givenName: lang === 'pl' ? B.firstName : B.firstNameEn, alternateName: [B.firstName, B.firstNameEn],
    jobTitle: 'Web designer', worksFor: { '@id': site + '/#business' }, knowsLanguage: ['pl', 'en-GB'],
    homeLocation: { '@type': 'Place', name: `${B.locality}, ${B.region}`, address: { '@type': 'PostalAddress', addressLocality: B.locality, addressRegion: B.region, addressCountry: B.country } },
    url,
  };
  if (B.photo) person.image = site + B.photo;
  const sameAs = [B.profiles.linkedin].filter(Boolean);
  if (sameAs.length) person.sameAs = sameAs;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'AboutPage', '@id': url + '#page', url, name: A.meta.title, description: A.meta.description, inLanguage: lang === 'pl' ? 'pl-GB' : 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' }, mainEntity: { '@id': site + '/#person' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: A.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: A.crumbs.here, item: url },
      ] },
      person,
      { '@type': 'ProfessionalService', '@id': site + '/#business', name: B.name, url: site + B.pages.home[lang], founder: { '@id': site + '/#person' } },
      {
        '@type': 'FAQPage',
        mainEntity: A.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** /pl/kontakt/ and /contact/: a ContactPage about the business, its breadcrumb, the business with a ContactPoint
 *  (email and phone only once business.ts has them) and the page's FAQ. Words from contact.ts. */
export function contactSchema(lang: Lang) {
  const B = BUSINESS;
  const K = CT_COPY[lang];
  const site = B.siteUrl;
  const url = site + B.pages.contact[lang];
  const point: Record<string, unknown> = { '@type': 'ContactPoint', contactType: 'customer service', url, areaServed: 'GB', availableLanguage: ['en-GB', 'pl'] };
  if (B.email) point.email = B.email;
  if (B.phone) point.telephone = B.phone;
  const business: Record<string, unknown> = {
    '@type': 'ProfessionalService', '@id': site + '/#business', name: B.name, url: site + B.pages.home[lang],
    address: { '@type': 'PostalAddress', addressLocality: B.locality, addressRegion: B.region, addressCountry: B.country },
    contactPoint: point,
  };
  if (B.fullName) business.founder = { '@id': site + '/#person' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ContactPage', '@id': url + '#page', url, name: K.meta.title, description: K.meta.description, inLanguage: lang === 'pl' ? 'pl-GB' : 'en-GB', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#business' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: K.crumbs.home, item: site + B.pages.home[lang] },
        { '@type': 'ListItem', position: 2, name: K.crumbs.here, item: url },
      ] },
      business,
      {
        '@type': 'FAQPage',
        mainEntity: K.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** The example client sites: a WebPage by Tradesbury about an example, never a LocalBusiness (the firm is made up). */
export function exampleSchema(lang: Lang, o: { path: string; name: string; description: string; about: string }) {
  const site = BUSINESS.siteUrl;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': site + o.path,
    url: site + o.path,
    name: o.name,
    description: o.description,
    inLanguage: lang === 'pl' ? 'pl-GB' : 'en-GB',
    isPartOf: { '@type': 'WebSite', name: BUSINESS.name, url: site + '/' },
    publisher: { '@type': 'Organization', name: BUSINESS.name, url: site + '/' },
    about: { '@type': 'Thing', name: o.about },
    genre: lang === 'pl' ? 'Przykładowa strona' : 'Example website',
  };
}
