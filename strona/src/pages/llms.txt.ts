// llms.txt: a plain summary for AI assistants, generated from pricing.ts and business.ts so it never drifts.
import type { APIRoute } from 'astro';
import { BUSINESS } from '../data/business';
import { PRICES, PLAN_IDS, ADDON_IDS, planPrice, fromMonthly, gbp, isIntro, START } from '../data/pricing';
import { CONTENT } from '../data/content';
import { XMAS, xmasOn } from '../data/wish-list';

export const GET: APIRoute = () => {
  const B = BUSINESS;
  const c = CONTENT.en;
  const site = B.siteUrl;
  const plans = PLAN_IDS.map((id) =>
    `- ${c.prices.plans[id].name}: ${gbp(planPrice(id, true))}/month with a website (${START.en.tag}, ${PRICES.minMonthsWithWebsite}-month minimum), or ${gbp(planPrice(id, false))}/month for an existing site (${PRICES.noticeDaysWithoutWebsite} days' notice). ${c.prices.plans[id].f.join('; ')}.`);
  const addons = ADDON_IDS.map((id) => `- ${c.addons.items[id].n}: ${gbp(PRICES.addons[id])}${c.addons.items[id].x ? ` (${c.addons.items[id].x})` : ''}`);
  const contact = [
    B.email && `- Email: ${B.email}`,
    B.whatsapp && `- WhatsApp: ${B.whatsapp}`,
    B.calcom && `- Book a 15-minute call: ${B.calcom}`,
    `- Enquiry form: ${site}${B.pages.contact.en}`,
  ].filter(Boolean);
  const text = [
    `# ${B.name}`,
    '',
    `> Websites, Google Business Profiles and enquiry systems for UK tradespeople and small businesses. Run by ${B.firstNameEn}, a web designer in ${B.locality}, ${B.region}, working alone as a sole trader. Help in English or Polish; client websites are in English. From ${gbp(fromMonthly)} a month or ${gbp(PRICES.website)} one-off. Not VAT registered.${isIntro ? ' Current prices are intro prices.' : ''}`,
    '',
    '## Pages',
    `- [Homepage (English)](${site}${B.pages.home.en})`,
    `- [Strona główna (Polski)](${site}${B.pages.home.pl})`,
    `- [Pricing: every plan, one-off price and add-on](${site}${B.pages.pricing.en})`,
    `- [Cennik (Polski)](${site}${B.pages.pricing.pl})`,
    `- [Pay monthly websites for UK trades: from ${gbp(fromMonthly)} a month, no VAT, the site is yours after ${PRICES.codeAfterPayments} payments; UK prices compared](${site}${B.pages.payMonthly.en})`,
    `- [Strona w abonamencie (Polski)](${site}${B.pages.payMonthly.pl})`,
    `- [Small business website design (UK): websites for small businesses, mostly trades and home services, with Google Business Profile and enquiry handling; UK small business website prices compared with sources (DIY, freelancer, studio, agency), pay monthly vs pay once, how many pages a small business needs; ${gbp(PRICES.website)} one-off or ${gbp(fromMonthly)} a month, no VAT, live in 7 days](${site}${B.pages.smallBusiness.en})`,
    `- [Strona internetowa dla małej firmy w UK (Polski): strona po angielsku z wizytówką Google dla polskich małych firm, obsługa po polsku, ceny rynkowe ze źródłem; ${gbp(PRICES.website)} jednorazowo albo ${gbp(fromMonthly)} miesięcznie](${site}${B.pages.smallBusiness.pl})`,
    `- [The Wish List, bespoke software development for small businesses (UK): one tool a small business is missing (a quote calculator, a photo quote form, bookings with a deposit, renewal reminders, a client progress page, pre-orders, a spreadsheet turned into a web app, a custom CRM), built at a fixed price agreed before work starts: small wish ${gbp(PRICES.wishes.small)} (about 5 working days), medium ${gbp(PRICES.wishes.medium)} (about 2 weeks), large from ${gbp(PRICES.wishes.large)} (3 to 6 weeks); half to start, the rest when it works; the client owns the code and data; works on any site (WordPress, Wix, Squarespace, Shopify); no VAT${xmasOn() ? `. Christmas offer: the first small wish is free for each business, sent by ${XMAS.en.date}, ${XMAS.places} places, built in January` : ''}](${site}${B.pages.wishList.en})`,
    `- [Oprogramowanie na zamówienie, Lista życzeń (Polski): jedna funkcja na zamówienie dla małej firmy za stałą cenę (małe życzenie ${gbp(PRICES.wishes.small)}, średnie ${gbp(PRICES.wishes.medium)}, duże od ${gbp(PRICES.wishes.large)}), obsługa po polsku${xmasOn() ? `; na święta pierwsze małe życzenie gratis do ${XMAS.pl.date}` : ''}](${site}${B.pages.wishList.pl})`,
    `- [Web design in Bournemouth: local web designer for trades and small firms in Bournemouth, Poole and Christchurch](${site}${B.pages.webDesignBournemouth.en})`,
    `- [Google Business Profile setup: verification, categories, services, photos, Bing and Apple, ${gbp(PRICES.googleListing)} one-off or included with every website](${site}${B.pages.gbp.en})`,
    `- [Local SEO services: Google Business Profile, reviews, Maps positions on 5 searches and a monthly report for UK trades, from ${gbp(PRICES.plans.start)} a month without a website, no promised rankings](${site}${B.pages.localSeo.en})`,
    `- [SEO for plumbers (UK): Google Business Profile categories for plumbing and heating, service area, reviews after each job, Maps positions on 5 plumbing searches and a monthly report; UK plumber SEO prices compared (published prices, linked); from ${gbp(PRICES.plans.start)} a month, no VAT, 30 days' notice](${site}${B.pages.plumberSeo.en})`,
    `- [Pozycjonowanie lokalne dla hydraulików w UK (Polski): wizytówka Google, opinie i pozycje w Mapach dla polskich hydraulików, raport po polsku, ceny brytyjskich firm porównane; od ${gbp(PRICES.plans.start)} miesięcznie](${site}${B.pages.plumberSeo.pl})`,
    `- [Roofing SEO (SEO for roofers, UK): Google Business Profile for roofing contractors, service area, reviews with photos, NFRC/CORC/TrustMark details, Maps positions on 5 roofing searches and a monthly report; UK roofing SEO prices compared (published prices, linked); from ${gbp(PRICES.plans.start)} a month, no VAT, 30 days' notice. The website itself is on Roofing website design](${site}${B.pages.roofingSeo.en})`,
    `- [Pozycjonowanie lokalne dla dekarzy w UK (Polski): wizytówka Google, opinie i pozycje w Mapach dla polskich dekarzy, raport po polsku, ceny brytyjskich firm porównane; od ${gbp(PRICES.plans.start)} miesięcznie](${site}${B.pages.roofingSeo.pl})`,
    `- [SEO for electricians (UK): Google Business Profile for electrical contractors, service area, reviews after each job, NICEIC/NAPIT details, pages for EICRs, fuse boards and EV chargers, Maps positions on 5 electrical searches and a monthly report; UK electrician SEO prices compared (published prices, linked); from ${gbp(PRICES.plans.start)} a month, no VAT, ${PRICES.noticeDaysWithoutWebsite} days' notice. The website itself is on Websites for electricians](${site}${B.pages.electricianSeo.en})`,
    `- [Pozycjonowanie lokalne dla elektryków w UK (Polski): wizytówka Google, opinie i pozycje w Mapach dla polskich elektryków (EICR, rozdzielnice, ładowarki EV), raport po polsku, ceny brytyjskich firm porównane; od ${gbp(PRICES.plans.start)} miesięcznie](${site}${B.pages.electricianSeo.pl})`,
    `- [Trade leads in the UK, what a lead really costs: Bark (£1.80 + VAT per credit, up to 5 firms per lead), Checkatrade (Approved £30/month, Growth with leads from £59/month), MyBuilder (shortlist fee typically £2–£35 + VAT) and Rated People (from £35 + VAT/month, leads average £15 + VAT, up to 3 firms per lead), prices as published and checked 10 December 2026, with a cost-per-won-job calculator and how to get roofing, electrical and plumbing leads from your own website and Google profile instead, from ${gbp(fromMonthly)} a month](${site}${B.pages.tradeLeads.en})`,
    `- [Zlecenia dla fachowców w UK (Polski): ile kosztują leady z Bark, Checkatrade, MyBuilder i Rated People, kalkulator kosztu wygranej roboty i jak zdobywać zlecenia z własnej strony i wizytówki Google](${site}${B.pages.tradeLeads.pl})`,
    `- [How much does a website cost in the UK: a 2026 price guide comparing DIY builders, freelancers, studios and agencies, with running costs and sources, plus a calculator for ${gbp(PRICES.website)} one-off or ${gbp(fromMonthly)} a month](${site}${B.pages.websiteCost.en})`,
    `- [How to get your business on Google for free (UK): add or claim a Google Business Profile, service areas and hiding a home address, verification (what to film), where a profile shows you and where a website is needed; a path-finder by situation; setup by Bart for ${gbp(PRICES.googleListing)} one-off](${site}${B.pages.getOnGoogle.en})`,
    `- [Google Business Profile suspended: how to fix it in the UK. Common causes with Google's own rules, suspended vs disabled vs unverified, step-by-step appeal, which UK documents to send (Companies House, HMRC, Gas Safe/NICEIC, utility bills), UK prices compared; reinstatement help for ${gbp(PRICES.addons.gbpRecovery)}, paid only if Google reinstates the profile](${site}${B.pages.gbpSuspended.en})`,
    `- [How to remove a Google review from your business (UK): what Google removes and what it leaves up (its own policy names), a checker by kind of review with the odds and a reply to copy, how to report and appeal once in the Reviews Management Tool, UK law on fake reviews (DMCC Act, CMA and Google undertakings 2025); free check of a review by Bart](${site}${B.pages.removeReview.en})`,
    `- [How much does Checkatrade cost (2026): Checkatrade’s published plans (Free £0, Approved £30 a month, Growth from £59 a month, sponsored listings from £100 a month), the 12-month auto-renewing contract in its own clauses (cancel by phone only, Direct Debit cancellation doesn’t end it, £250 + VAT application fee), cost per job calculator, is it worth it, and alternatives with public prices (MyBuilder, Bark, Rated People now part of Checkatrade Group, Google Business Profile, own website); sources dated](${site}${B.pages.checkatradeCost.en})`,
    `- [Free Google review link and QR code generator: paste the review link from a Business Profile or a Place ID, download the QR code as PNG or SVG, print review cards and copy a message for customers; runs in the browser, no sign-up](${site}${B.pages.reviewLink.en})`,
    `- [Zawieszona wizytówka Google (Polski): przyczyny, odwołanie i brytyjskie dokumenty, pomoc po polsku za ${gbp(PRICES.addons.gbpRecovery)} płatne tylko po przywróceniu](${site}${B.pages.gbpSuspended.pl})`,
    `- [Jak dodać firmę do Google w UK (Polski): profil firmy (dawniej Google Moja Firma), obszar działalności, weryfikacja, kroki dla Twojej sytuacji; założenie profilu za ${gbp(PRICES.googleListing)}](${site}${B.pages.getOnGoogle.pl})`,
    `- [Jak usunąć opinię Google o firmie w UK (Polski): które opinie Google usuwa, sprawdzian z szansami i odpowiedzią do skopiowania, zgłoszenie i jedno odwołanie, brytyjskie prawo o fałszywych opiniach; bezpłatne sprawdzenie opinii](${site}${B.pages.removeReview.pl})`,
    `- [Ile kosztuje Checkatrade (po polsku, dla firm w UK): plany i ceny, umowa na 12 miesięcy z automatycznym przedłużeniem, kalkulator kosztu zlecenia, czy warto i alternatywy z cenami](${site}${B.pages.checkatradeCost.pl})`,
    `- [Wizytówka Google (Polski)](${site}${B.pages.gbp.pl})`,
    `- [Tworzenie stron internetowych w UK (Polski): websites for Polish-run firms and trades in the UK, written in English, ${gbp(PRICES.website)} one-off with a Google Business Profile; po polsku: podstrona po polsku dla polskich klientów w cenie](${site}${B.pages.webDesign.pl})`,
    `- [Web design for tradesmen: websites, Google Business Profiles and enquiry handling for plumbers, builders, electricians and roofers](${site}${B.pages.tradesmen.en})`,
    `- [Websites for plumbers: plumbing website design with Google Business Profile and missed-call handling](${site}${B.pages.plumbers.en})`,
    `- [Websites for electricians: electrician website design with registrations, EICR and EV charger pages, Google Business Profile and missed-call handling](${site}${B.pages.electricians.en})`,
    `- [Construction website design: websites for small construction companies and builders, with projects and quote follow-ups](${site}${B.pages.construction.en})`,
    `- [Roofing website design: websites for UK roofers with repair, flat roof and fascia pages, photo quote forms and a Google Business Profile](${site}${B.pages.roofers.en})`,
    `- [Strona internetowa dla firmy budowlanej w UK (Polski): websites for Polish-run construction and renovation firms in the UK, written in English, with projects, quote follow-ups and a Google Business Profile; po polsku: podstrona po polsku dla polskich klientów w cenie](${site}${B.pages.constructionPl.pl})`,
    `- [Strona internetowa dla hydraulika w UK (Polski): websites for Polish plumbers in the UK, with emergency work up front, Gas Safe details and missed-call handling; po polsku: podstrona po polsku dla polskich klientów w cenie](${site}${B.pages.plumbersPl.pl})`,
    `- [Strona internetowa dla dekarza w UK (Polski): websites for Polish roofers in the UK, written in English, with repair, flat roof and fascia pages and photo quote forms; po polsku: podstrona po polsku dla polskich klientów w cenie](${site}${B.pages.roofersPl.pl})`,
    `- [Strona internetowa dla fachowca w UK (Polski): websites for Polish electricians, roofers, decorators and handymen in the UK, with help in Polish; po polsku: podstrona po polsku dla polskich klientów w cenie](${site}${B.pages.tradesmenPl.pl})`,
    `- [About: ${B.firstNameEn}, the one person behind ${B.name}, why the studio exists and how the work is done](${site}${B.pages.about.en})`,
    `- [O mnie (Polski)](${site}${B.pages.about.pl})`,
    `- [Contact: the enquiry form, reply within 24 hours](${site}${B.pages.contact.en})`,
    `- [Kontakt (Polski)](${site}${B.pages.contact.pl})`,
    `- [Privacy policy](${site}${B.pages.privacy.en})`,
    `- [Terms of business: scope, payments, ${PRICES.minMonthsWithWebsite}-month minimum with a website, ${PRICES.noticeDaysWithoutWebsite} days' notice without one, ownership, data processing](${site}${B.pages.terms.en})`,
    `- [Warunki współpracy (Polski)](${site}${B.pages.terms.pl})`,
    '',
    '## Monthly plans',
    ...plans,
    `- After ${PRICES.codeAfterPayments} payments the website belongs to the client and the plan drops by ${gbp(PRICES.withWebsiteExtra)} a month.`,
    '',
    '## One-off prices',
    `- Website, one-off: ${gbp(PRICES.website)} (Google Business Profile included)`,
    `- Google Business Profile only: ${gbp(PRICES.googleListing)}`,
    '- Moving an existing site from Wix, WordPress or Yell: the price of a new site',
    '',
    '## Add-ons',
    ...addons,
    '',
    '## Area',
    `- Based in: ${B.locality}, ${B.region}`,
    '- Online: anywhere in the UK',
    '',
    '## Contact',
    ...contact,
    '- Replies within 24 hours',
    '',
  ].join('\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
