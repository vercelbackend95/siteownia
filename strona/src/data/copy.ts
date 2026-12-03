// All page words, EN and PL. Prices come from ./pricing.ts, never typed here twice.
import { PRICES, firstSixMonths, gbp } from './pricing';

export type Locale = 'en' | 'pl';

export interface Trade {
  id: string;
  photo: string;      // file stem in /assets/img
  pos: string;        // object-position for the mock's photo
  w: number; h: number;
  name: string;       // the business name shown until the visitor types one
  ink: string;        // the mock site's own colour
  accent: string;
  en: TradeWords; pl: TradeWords;
}
export interface TradeWords {
  label: string; sub: string; h: string; p: string; services: [string, string, string];
  call: string; nav: [string, string, string]; alt: string;
}

export const TRADES: Trade[] = [
  {
    id: 'plumber', photo: 'photo-f78447316', pos: '74% 46%', w: 1280, h: 992,
    name: 'Plumbing & Heating', ink: '#16324f', accent: '#2f78c4',
    en: { label: 'Plumber', sub: 'Boilers, leaks, bathrooms', h: 'Plumber in Poole and Bournemouth',
      p: 'Boiler services, leak repairs and new bathrooms across Poole and Bournemouth.',
      services: ['Boiler service', 'Leak repairs', 'Bathrooms'], call: 'Call now', nav: ['Services', 'Areas', 'Contact'],
      alt: 'A plumber kneeling at an open kitchen cupboard, working on the pipes under the sink' },
    pl: { label: 'Hydraulik', sub: 'Kotły, przecieki, łazienki', h: 'Hydraulik w Poole i Bournemouth',
      p: 'Serwis kotłów, naprawa przecieków i nowe łazienki w Poole i Bournemouth.',
      services: ['Serwis kotła', 'Przecieki', 'Łazienki'], call: 'Zadzwoń', nav: ['Usługi', 'Obszar', 'Kontakt'],
      alt: 'Hydraulik klęczy przy otwartej szafce kuchennej i naprawia rury pod zlewem' },
  },
  {
    id: 'electrician', photo: 'photo-f92665549', pos: '62% 40%', w: 1280, h: 853,
    name: 'Electrical Services', ink: '#1c1b19', accent: '#c98a00',
    en: { label: 'Electrician', sub: 'Rewires, fuse boards, EICR', h: 'Electrician in Bournemouth',
      p: 'Rewires, fuse boards and safety certificates for homes and landlords.',
      services: ['Rewires', 'Fuse boards', 'EICR checks'], call: 'Call now', nav: ['Services', 'Areas', 'Contact'],
      alt: 'An electrician in a hard hat working on cables from a raised work platform' },
    pl: { label: 'Elektryk', sub: 'Instalacje, rozdzielnice, EICR', h: 'Elektryk w Bournemouth',
      p: 'Wymiana instalacji, rozdzielnice i certyfikaty bezpieczeństwa dla domów i wynajmujących.',
      services: ['Instalacje', 'Rozdzielnice', 'Przeglądy EICR'], call: 'Zadzwoń', nav: ['Usługi', 'Obszar', 'Kontakt'],
      alt: 'Elektryk w kasku pracuje przy kablach z podnośnika' },
  },
  {
    id: 'builder', photo: 'photo-f157559250', pos: '50% 55%', w: 1280, h: 853,
    name: 'Building & Brickwork', ink: '#4a1f12', accent: '#a5462a',
    en: { label: 'Builder', sub: 'Extensions, brickwork, repairs', h: 'Builder in Christchurch',
      p: 'Extensions, brickwork and repairs, with a written quote before work starts.',
      services: ['Extensions', 'Brickwork', 'Repairs'], call: 'Call now', nav: ['Services', 'Areas', 'Contact'],
      alt: 'A red brick wall with a band of decorative brickwork' },
    pl: { label: 'Firma budowlana', sub: 'Rozbudowy, murowanie, remonty', h: 'Firma budowlana w Christchurch',
      p: 'Rozbudowy, murowanie i remonty, z pisemną wyceną przed rozpoczęciem prac.',
      services: ['Rozbudowy', 'Murowanie', 'Remonty'], call: 'Zadzwoń', nav: ['Usługi', 'Obszar', 'Kontakt'],
      alt: 'Ceglany mur z pasem ozdobnego murowania' },
  },
  {
    id: 'barber', photo: 'photo-f116285951', pos: '50% 40%', w: 1280, h: 853,
    name: 'Barbershop', ink: '#26201c', accent: '#b07a3c',
    en: { label: 'Barber', sub: 'Cuts, fades, beard trims', h: 'Barber in Boscombe',
      p: 'Cuts, skin fades and beard trims. Walk in or book online.',
      services: ['Haircut', 'Skin fade', 'Beard trim'], call: 'Book online', nav: ['Prices', 'Book', 'Find us'],
      alt: 'A barber combing and trimming a client’s hair, seen from behind' },
    pl: { label: 'Barber', sub: 'Strzyżenie, fade, broda', h: 'Barber w Boscombe',
      p: 'Strzyżenie, skin fade i broda. Wpadnij bez zapisu albo zarezerwuj online.',
      services: ['Strzyżenie', 'Skin fade', 'Broda'], call: 'Zarezerwuj', nav: ['Cennik', 'Rezerwacja', 'Dojazd'],
      alt: 'Barber czesze i podcina włosy klienta, widok od tyłu' },
  },
];

const P = PRICES;

export const COPY = {
  en: {
    lang: 'en-GB',
    path: '/en/',
    other: { label: 'Polski', href: '/', lang: 'pl' },
    title: 'Siteownia: websites for small firms in Bournemouth',
    description: `Websites in English and Polish for tradespeople and small businesses, live seven days after your content arrives. From ${gbp(P.website)} or ${gbp(P.payMonthly)} a month, no VAT added.`,
    ogDescription: `Websites in English and Polish for small firms, from ${gbp(P.website)} or ${gbp(P.payMonthly)} a month.`,
    skip: 'Skip to content',
    menu: 'Menu',
    navLabel: 'Main',
    main: 'Book a 15-minute call',
    nav: { websites: 'Websites', process: 'Process', prices: 'Prices', questions: 'Questions' },
    mega: {
      col1: 'Your site',
      site: [
        { t: 'Preview', s: 'Your trade in two languages', href: '#preview' },
        { t: 'Google and Maps', s: 'Found where customers look', href: '#found' },
        { t: 'Ownership', s: 'Your domain, in your name', href: '#own' },
      ],
      col2: 'Prices',
      prices: [
        { t: 'Pay monthly', s: `${gbp(P.payMonthlyStart)} to start, ${gbp(P.payMonthly)} a month` },
        { t: 'Website', s: `${gbp(P.website)}, paid once` },
        { t: 'Google listing', s: `${gbp(P.googleListing)}, set up or fixed` },
      ],
      card: { t: 'English and Polish', s: `Both languages for ${gbp(P.bilingual)} more` },
      toggles: { title: 'Languages', count: '3 of 3 on', rows: [
        ['English pages', 'For searches in English'],
        ['Polish pages', 'For searches in Polish'],
        ['Google listing in both', 'Services written twice'],
      ] },
    },
    hero: {
      h1: 'Websites for small Bournemouth firms',
      lead: `Sites in English and Polish that bring calls from Google. Live seven days after your content arrives, from ${gbp(P.website)}.`,
      second: 'See prices',
      alt: 'A plumber’s website taken apart into its parts: the page in English and in Polish, its Google search result, its Google Maps listing and its monthly report',
    },
    preview: {
      h2: 'Your website, in English and Polish',
      p: 'Type your business name and pick a trade. Every site starts from this layout, with the Polish version one tap away.',
      link: 'See what it costs',
      frame: 'A live preview of a small-business website, switchable between English and Polish, beside a list of trades',
      list: 'Preview', name: 'Business name', trade: 'Trade', language: 'Language',
      langs: { en: 'English', pl: 'Polski' },
      pause: 'Pause the language switch', play: 'Play the language switch',
      tabs: 'Trades',
    },
    process: {
      h2: 'How your site gets built',
      steps: [
        { t: 'A 15-minute call, in English or Polish', p: 'We talk about your trade, your area and the jobs you want more of. A fixed quote follows within a day.' },
        { t: 'Your content in 15 minutes', p: 'A short form in either language, and photos straight from your phone. I write the page text from your answers.' },
        { t: 'Your website, live 7 days later', p: 'The site goes up on your own domain, with your Google listing set up and checked.' },
      ],
      cal: { month: 'December', year: '2026', range: 'Dec 8 – 16', m: 'Dec', dow: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
        ev: [['8', '15-minute call', 'Tue 10:30, in Polish'], ['9', 'Content form sent', 'Answers and six photos'], ['16', 'Site goes live', 'On your own domain']] },
      checks: { title: 'Your content', count: '3 of 5', items: ['Services and prices', 'Towns you cover', 'Six photos from your phone', 'Opening hours', 'Anything to leave out'] },
      notes: [
        ['Your site is live', 'now', 'Opens on phones and laptops'],
        ['Google listing verified', '2h', 'Shown on Google Maps in Poole'],
        ['Six pages read by Google', '1d', 'English and Polish versions'],
      ],
    },
    found: {
      h2: 'Found on Google, Maps and in AI answers.',
      h2b: 'Built so search engines can read every page.',
      cards: [
        { t: 'A website page for every town you cover', p: 'Each service gets its own page with your town in its title, so a search for a plumber in Poole can find you.' },
        { t: 'Sets up your Google Maps listing', p: 'Categories, services, photos and opening hours, done for you and included with every website.' },
        { t: 'A website ChatGPT and Gemini can quote', p: 'Plain prices, the towns you cover and structured data give AI assistants facts they can quote.' },
        { t: 'A monthly report on your website and listing', p: 'Calls from Maps, the searches that found you and what changed, on one page you can read in a minute.' },
      ],
      search: { q: 'plumber poole', group: 'Top results', rows: [
        ['<b>Plumber</b> in <b>Poole</b> and Bournemouth', 'Site'],
        ['Plumbing &amp; Heating, <b>Poole</b>', 'Maps'],
        ['Boiler service in <b>Poole</b>, with prices', 'Page'],
      ], q2: 'hydraulik poole', rows2: [
        ['<b>Hydraulik</b> w <b>Poole</b> i Bournemouth', 'Site'],
        ['Plumbing &amp; Heating, <b>Poole</b>', 'Maps'],
        ['Serwis kotła w <b>Poole</b>, ceny', 'Page'],
      ], move: 'to move', open: 'to open' },
      maps: { name: 'Plumbing & Heating', cat: 'Plumber in Poole', open: 'Open', closes: 'Closes 18:00',
        actions: ['Call', 'Directions', 'Website'], rows: [['Services', 'Boiler service, leak repairs, bathrooms'], ['Areas', 'Poole, Bournemouth, Christchurch'], ['Languages', 'English, Polish']] },
      chat: { title: 'ChatGPT', q: 'Who can service a boiler in Poole this week?',
        a: '<b>Plumbing &amp; Heating</b> lists boiler servicing in Poole, Bournemouth and Christchurch, with prices on its site. It takes calls in English and Polish.',
        src1: 'Its website', src2: 'Google Maps', thanks: 'Thanks, calling them now', input: 'Ask anything' },
      stat: { label: 'Calls from Google Maps', range: 'November', num: '38', from: 29, delta: '9', sub: 'vs October', axis: ['Nov 1', 'Nov 15', 'Nov 30'] },
    },
    own: {
      h2: 'Your domain, website code and Google listing, in your name',
      p: 'Many pay-monthly deals keep the domain in their own name and charge to hand over the files. Here the parts that matter are yours from day one.',
      rows: [
        ['Domain', 'Registered to you on day one'],
        ['Google listing and analytics', 'On your own account; I get manager access'],
        ['Website code', `Yours once paid, or after ${P.codeAfterPayments} monthly payments`],
      ],
      diagram: { alt: 'Your business in the middle, with its domain, Google listing, analytics and website code all registered to it.',
        center: 'Your business', spokes: ['Domain', 'Google listing', 'Analytics', 'Website code'] },
      figures: [
        ['7 days', 'from your content to a live site'],
        ['15 min', 'of your time to fill in the content'],
        ['£0', 'to take your files if you leave'],
        ['30 days', 'notice after the first six months'],
      ],
    },
    prices: {
      h2: 'Prices.',
      h2b: 'Final, with no VAT added.',
      order: ['website', 'monthly', 'listing'],
      featured: 'monthly',
      plans: {
        website: { name: 'Website', who: 'Paid once, yours to keep', price: gbp(P.website), unit: 'one-off',
          bill: 'Half to start, half before it goes live.', btn: 'Get a website',
          list: ['Up to five pages', 'Page text written for you', 'Google Maps listing set up', 'Live seven days after your content arrives', 'Domain and code in your name', `Polish version: ${gbp(P.bilingual)} more`] },
        monthly: { name: 'Pay monthly', who: 'A site with care included', price: gbp(P.payMonthly), unit: '/month',
          bill: `${gbp(P.payMonthlyStart)} to start, ${P.payMonthlyMin} months minimum: ${gbp(firstSixMonths)} for the first six.`, btn: 'Start pay monthly',
          list: ['Everything in Website', 'Hosting, backups and updates', 'Up to 30 minutes of changes a month', 'Changes by WhatsApp or Messenger', 'A report every month', `Code yours after ${P.codeAfterPayments} payments`] },
        listing: { name: 'Google listing', who: 'Your business on Google Maps', price: gbp(P.googleListing), unit: 'one-off',
          bill: 'A new listing, or the one you have put right.', btn: 'Get a Google listing',
          list: ['Categories, services and prices', 'Photos and opening hours', 'Help with video verification', 'Bing and Apple Maps too', 'A link that asks for reviews'] },
      },
    },
    call: {
      h2: 'A call first, in English or Polish',
      p: 'Tell me your trade and the best way to reach you. After the 15-minute call you get a fixed quote within a day.',
      name: 'Name', contact: 'Phone or email', trade: 'Your trade', source: 'Where you found Siteownia',
      sources: ['Google search', 'Google Maps', 'ChatGPT or another AI assistant', 'YouTube', 'A friend', 'Somewhere else'],
      choose: 'Choose one (optional)',
      err: { name: 'Write your name.', contact: 'Write a phone number or an email address.', trade: 'Write your trade, like plumber or barber.' },
      reply: 'I reply within two hours on working days.',
      submit: 'Request a call',
      sent: 'Your call request is in. I reply within two hours on working days.',
      // the written quote that follows the call (a sample for the plumber of the preview)
      quote: { label: 'Quote, Plumbing & Heating, Poole', title: 'Website, fixed price',
        lines: [['The website costs ', gbp(P.website), ', half to start and half before it goes live.'],
          ['It goes live ', '7 days', ' after your content arrives, on a domain in your name.'],
          ['Up to five pages, page text written for you and your Google Maps listing set up.']],
        notes: [{ kind: 'Fixed', msg: 'The price you pay. No VAT is added.', where: 'Sent within a day of the call' },
          { kind: 'Date', msg: 'The start date is agreed on the call.', where: 'Content form sent the same day' }] },
    },
    faq: {
      h2: 'Questions', sub: 'What owners ask before the first call.', link: 'Ask on a call',
      items: [
        ['Do I need technical skills for a website?', 'No. You fill in a short form and send photos from your phone. I build the site and show it to you before it goes live.'],
        ['Can you promise first place on Google?', 'No, and nobody honest can. I build every page so Google and AI assistants can read it, and set up your Maps listing. With care or pay monthly, the monthly report shows what changed.'],
        ['What does care cost after a one-off site?', `${gbp(P.care)} a month for hosting, backups, up to 30 minutes of changes and the monthly report. The first month is free.`],
        ['How do I pay for my website?', 'By card, Apple Pay or Google Pay through a payment link. Pay monthly runs on Direct Debit.', ['visa', 'mastercard', 'apple-pay', 'google-pay']],
        ['Do you only work in Bournemouth?', 'I meet clients in Bournemouth, Poole and Christchurch. Polish-speaking firms anywhere in the UK work with me by phone and video call.'],
        ['Who builds my website?', 'I do. Siteownia is one person: the same person takes your call, builds the site and sends the report.'],
      ],
    },
    close: { h2: 'Get a fixed quote for your website', line: 'In English or Polish, at a time that suits you.' },
    footer: {
      lede: 'Websites and Google listings for small firms, from Bournemouth.',
      cols: [
        { h: 'Websites', links: [['Preview', '#preview'], ['Google and Maps', '#found'], ['Ownership', '#own']] },
        { h: 'Process', links: [['How it works', '#process']] },
        { h: 'Prices', links: [['Pay monthly', '#prices'], ['Website', '#prices'], ['Google listing', '#prices']] },
        { h: 'Questions', links: [['Questions', '#faq'], ['Contact', '#contact']] },
      ],
      legal: 'Siteownia Web Design',
    },
    pause: 'Pause', play: 'Play',
  },

  pl: {
    lang: 'pl',
    path: '/',
    other: { label: 'English', href: '/en/', lang: 'en-GB' },
    title: 'Siteownia: strony internetowe dla polskich firm w UK',
    description: `Strony po polsku i po angielsku dla polskich firm w Wielkiej Brytanii. Gotowe siedem dni po otrzymaniu treści, od ${gbp(P.website)} albo ${gbp(P.payMonthly)} miesięcznie, bez doliczania VAT.`,
    ogDescription: `Strony po polsku i po angielsku dla polskich firm w UK, od ${gbp(P.website)} albo ${gbp(P.payMonthly)} miesięcznie.`,
    skip: 'Przejdź do treści',
    menu: 'Menu',
    navLabel: 'Główne',
    main: 'Umów 15-minutową rozmowę',
    nav: { websites: 'Strony', process: 'Proces', prices: 'Cennik', questions: 'Pytania' },
    mega: {
      col1: 'Twoja strona',
      site: [
        { t: 'Podgląd', s: 'Twoja branża w dwóch językach', href: '#preview' },
        { t: 'Google i Mapy', s: 'Tam, gdzie szukają klienci', href: '#found' },
        { t: 'Własność', s: 'Domena zapisana na Ciebie', href: '#own' },
      ],
      col2: 'Cennik',
      prices: [
        { t: 'Strona', s: `${gbp(P.website)}, płatne raz` },
        { t: 'Abonament', s: `${gbp(P.payMonthlyStart)} na start, ${gbp(P.payMonthly)} co miesiąc` },
        { t: 'Wizytówka Google', s: `${gbp(P.googleListing)}, nowa lub poprawiona` },
      ],
      card: { t: 'Polski i angielski', s: `Dwa języki za ${gbp(P.bilingual)} więcej` },
      toggles: { title: 'Języki', count: '3 z 3 włączone', rows: [
        ['Strony po polsku', 'Dla szukających po polsku'],
        ['Strony po angielsku', 'Dla szukających po angielsku'],
        ['Wizytówka w obu językach', 'Usługi opisane dwa razy'],
      ] },
    },
    hero: {
      h1: 'Strony internetowe dla polskich firm',
      lead: `Strony po polsku i po angielsku, które przynoszą telefony z Google. Gotowe siedem dni po otrzymaniu treści, od ${gbp(P.website)}.`,
      second: 'Zobacz cennik',
      alt: 'Strona hydraulika rozłożona na części: wersja polska i angielska, wynik w Google, wizytówka w Mapach Google i raport miesięczny',
    },
    preview: {
      h2: 'Twoja strona po polsku i po angielsku',
      p: 'Wpisz nazwę firmy i wybierz branżę. Każda strona zaczyna się od tego układu, a wersja angielska jest jedno kliknięcie dalej.',
      link: 'Zobacz, ile to kosztuje',
      frame: 'Podgląd strony małej firmy, przełączany między polskim a angielskim, obok listy branż',
      list: 'Podgląd', name: 'Nazwa firmy', trade: 'Branża', language: 'Język',
      langs: { en: 'English', pl: 'Polski' },
      pause: 'Zatrzymaj zmianę języka', play: 'Wznów zmianę języka',
      tabs: 'Branże',
    },
    process: {
      h2: 'Jak powstaje Twoja strona',
      steps: [
        { t: '15-minutowa rozmowa, po polsku', p: 'Rozmawiamy o Twojej branży, okolicy i zleceniach, których chcesz więcej. Stałą wycenę dostajesz w ciągu doby.' },
        { t: 'Treści w 15 minut', p: 'Krótki formularz po polsku i zdjęcia prosto z telefonu. Teksty na stronę piszę na podstawie Twoich odpowiedzi.' },
        { t: 'Strona działa 7 dni później', p: 'Strona startuje na Twojej domenie, z założoną i sprawdzoną wizytówką Google.' },
      ],
      cal: { month: 'Grudzień', year: '2026', range: '8–16 gru', m: 'gru', dow: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'],
        ev: [['8', 'Rozmowa 15 min', 'Wt 10:30, po polsku'], ['9', 'Formularz z treściami', 'Odpowiedzi i sześć zdjęć'], ['16', 'Strona działa', 'Na Twojej domenie']] },
      checks: { title: 'Twoje treści', count: '3 z 5', items: ['Usługi i ceny', 'Miasta, w których pracujesz', 'Sześć zdjęć z telefonu', 'Godziny otwarcia', 'Czego nie pokazywać'] },
      notes: [
        ['Strona działa', 'teraz', 'Otwiera się na telefonie i laptopie'],
        ['Wizytówka Google zweryfikowana', '2 godz.', 'Widoczna w Mapach Google w Poole'],
        ['Google przeczytał sześć stron', '1 dzień', 'Wersja polska i angielska'],
      ],
    },
    found: {
      h2: 'Widoczna w Google, w Mapach i w odpowiedziach AI.',
      h2b: 'Zbudowana tak, żeby wyszukiwarki przeczytały każdą podstronę.',
      cards: [
        { t: 'Podstrona dla każdego miasta, w którym pracujesz', p: 'Każda usługa ma swoją podstronę z nazwą miasta w tytule, więc wpisanie „hydraulik Poole” prowadzi do Ciebie.' },
        { t: 'Zakłada wizytówkę w Mapach Google', p: 'Kategorie, usługi, zdjęcia i godziny otwarcia: robię to za Ciebie, w cenie każdej strony.' },
        { t: 'Strona, którą ChatGPT i Gemini mogą zacytować', p: 'Jasne ceny, lista miast i dane strukturalne dają asystentom AI fakty, które mogą zacytować.' },
        { t: 'Miesięczny raport o stronie i wizytówce', p: 'Telefony z Map, wyszukiwania, które Cię znalazły, i co się zmieniło. Jedna strona, minuta czytania.' },
      ],
      search: { q: 'hydraulik poole', group: 'Najlepsze wyniki', rows: [
        ['<b>Hydraulik</b> w <b>Poole</b> i Bournemouth', 'Strona'],
        ['Plumbing &amp; Heating, <b>Poole</b>', 'Mapy'],
        ['Serwis kotła w <b>Poole</b>, ceny', 'Podstrona'],
      ], q2: 'plumber poole', rows2: [
        ['<b>Plumber</b> in <b>Poole</b> and Bournemouth', 'Strona'],
        ['Plumbing &amp; Heating, <b>Poole</b>', 'Mapy'],
        ['Boiler service in <b>Poole</b>, with prices', 'Podstrona'],
      ], move: 'wybór', open: 'otwórz' },
      maps: { name: 'Plumbing & Heating', cat: 'Hydraulik w Poole', open: 'Otwarte', closes: 'Do 18:00',
        actions: ['Zadzwoń', 'Trasa', 'Strona'], rows: [['Usługi', 'Serwis kotła, przecieki, łazienki'], ['Obszar', 'Poole, Bournemouth, Christchurch'], ['Języki', 'polski, angielski']] },
      chat: { title: 'ChatGPT', q: 'Kto zrobi serwis kotła w Poole w tym tygodniu?',
        a: '<b>Plumbing &amp; Heating</b> robi serwis kotłów w Poole, Bournemouth i Christchurch, z cenami na swojej stronie. Rozmawia po polsku i po angielsku.',
        src1: 'Strona firmy', src2: 'Mapy Google', thanks: 'Dzięki, dzwonię', input: 'Zapytaj o cokolwiek' },
      stat: { label: 'Telefony z Map Google', range: 'Listopad', num: '38', from: 29, delta: '9', sub: 'wobec października', axis: ['1 lis', '15 lis', '30 lis'] },
    },
    own: {
      h2: 'Domena, kod strony i wizytówka Google na Ciebie',
      p: 'Wiele ofert w abonamencie trzyma domenę na siebie i każe płacić za wydanie plików. Tutaj to, co ważne, jest Twoje od pierwszego dnia.',
      rows: [
        ['Domena', 'Zarejestrowana na Ciebie od pierwszego dnia'],
        ['Wizytówka Google i analityka', 'Na Twoim koncie; ja mam dostęp menedżera'],
        ['Kod strony', `Twój po opłaceniu albo po ${P.codeAfterPayments} ratach abonamentu`],
      ],
      diagram: { alt: 'Twoja firma w środku, a domena, wizytówka Google, analityka i kod strony zapisane na nią.',
        center: 'Twoja firma', spokes: ['Domena', 'Wizytówka Google', 'Analityka', 'Kod strony'] },
      figures: [
        ['7 dni', 'od treści do działającej strony'],
        ['15 min', 'Twojego czasu na treści'],
        ['£0', 'za wydanie plików, gdy odchodzisz'],
        ['30 dni', 'wypowiedzenia po pierwszym półroczu'],
      ],
    },
    prices: {
      h2: 'Cennik.',
      h2b: 'Ceny końcowe, bez doliczania VAT.',
      order: ['monthly', 'website', 'listing'],
      featured: 'website',
      plans: {
        website: { name: 'Strona', who: 'Płacisz raz, strona jest Twoja', price: gbp(P.website), unit: 'jednorazowo',
          bill: 'Połowa na start, połowa przed publikacją.', btn: 'Zamów stronę',
          list: ['Do pięciu podstron', 'Teksty piszę za Ciebie', 'Wizytówka w Mapach Google', 'Gotowa siedem dni po otrzymaniu treści', 'Domena i kod na Ciebie', `Wersja angielska: ${gbp(P.bilingual)} więcej`] },
        monthly: { name: 'Abonament', who: 'Strona z opieką w cenie', price: gbp(P.payMonthly), unit: '/mies.',
          bill: `${gbp(P.payMonthlyStart)} na start, minimum ${P.payMonthlyMin} miesięcy: ${gbp(firstSixMonths)} za pierwsze pół roku.`, btn: 'Wybierz abonament',
          list: ['Wszystko z pakietu Strona', 'Hosting, kopie i aktualizacje', 'Do 30 minut zmian miesięcznie', 'Zmiany przez WhatsApp lub Messenger', 'Raport co miesiąc', `Kod Twój po ${P.codeAfterPayments} ratach`] },
        listing: { name: 'Wizytówka Google', who: 'Twoja firma w Mapach Google', price: gbp(P.googleListing), unit: 'jednorazowo',
          bill: 'Nowa wizytówka albo poprawiona obecna.', btn: 'Zamów wizytówkę',
          list: ['Kategorie, usługi i ceny', 'Zdjęcia i godziny otwarcia', 'Pomoc przy weryfikacji wideo', 'Także Bing i Apple Maps', 'Link z prośbą o opinię'] },
      },
    },
    call: {
      h2: 'Najpierw rozmowa, po polsku',
      p: 'Napisz, czym się zajmujesz i jak się z Tobą skontaktować. Po 15-minutowej rozmowie dostajesz stałą wycenę w ciągu doby.',
      name: 'Imię', contact: 'Telefon lub e-mail', trade: 'Branża', source: 'Skąd o nas wiesz',
      sources: ['Wyszukiwarka Google', 'Mapy Google', 'ChatGPT lub inny asystent AI', 'YouTube', 'Polecenie znajomego', 'Inne'],
      choose: 'Wybierz (nieobowiązkowe)',
      err: { name: 'Wpisz swoje imię.', contact: 'Wpisz numer telefonu albo adres e-mail.', trade: 'Wpisz branżę, np. hydraulik albo fryzjer.' },
      reply: 'Odpowiadam w ciągu 2 godzin w dni robocze.',
      submit: 'Poproś o rozmowę',
      sent: 'Prośba o rozmowę dotarła. Odpowiadam w ciągu 2 godzin w dni robocze.',
      quote: { label: 'Wycena, Plumbing & Heating, Poole', title: 'Strona, stała cena',
        lines: [['Strona kosztuje ', gbp(P.website), ', połowa na start, połowa przed publikacją.'],
          ['Działa ', '7 dni', ' po otrzymaniu treści, na domenie zapisanej na Ciebie.'],
          ['Do pięciu podstron, teksty napisane za Ciebie i założona wizytówka w Mapach Google.']],
        notes: [{ kind: 'Stała', msg: 'Tyle płacisz. Bez doliczania VAT.', where: 'Wysłana w ciągu doby od rozmowy' },
          { kind: 'Termin', msg: 'Datę startu ustalamy w rozmowie.', where: 'Formularz treści tego samego dnia' }] },
    },
    faq: {
      h2: 'Pytania', sub: 'O to właściciele pytają przed pierwszą rozmową.', link: 'Zapytaj w rozmowie',
      items: [
        ['Czy do strony muszę znać się na technice?', 'Nie. Wypełniasz krótki formularz i wysyłasz zdjęcia z telefonu. Ja buduję stronę i pokazuję Ci ją przed publikacją.'],
        ['Czy gwarantujesz pierwsze miejsce w Google?', 'Nie, i nikt uczciwy tego nie obieca. Każdą podstronę buduję tak, żeby Google i asystenci AI mogli ją przeczytać, i zakładam wizytówkę w Mapach. Przy opiece albo abonamencie miesięczny raport pokazuje, co się zmieniło.'],
        ['Ile kosztuje opieka po stronie jednorazowej?', `${gbp(P.care)} miesięcznie: hosting, kopie, do 30 minut zmian i raport miesięczny. Pierwszy miesiąc gratis.`],
        ['Jak płacę za stronę?', 'Kartą, Apple Pay albo Google Pay przez link do płatności. Abonament idzie przez polecenie zapłaty (Direct Debit).', ['visa', 'mastercard', 'apple-pay', 'google-pay']],
        ['Czy pracujesz tylko w Bournemouth?', 'Spotykam się z klientami w Bournemouth, Poole i Christchurch. Polskie firmy z całej Wielkiej Brytanii obsługuję przez telefon i wideo.'],
        ['Kto buduje moją stronę?', 'Ja. Siteownia to jedna osoba: ta sama odbiera telefon, buduje stronę i wysyła raport.'],
      ],
    },
    close: { h2: 'Stała wycena Twojej strony', line: 'Po polsku albo po angielsku, w porze, która Ci pasuje.' },
    footer: {
      lede: 'Strony internetowe i wizytówki Google dla małych firm, z Bournemouth.',
      cols: [
        { h: 'Strony', links: [['Podgląd', '#preview'], ['Google i Mapy', '#found'], ['Własność', '#own']] },
        { h: 'Proces', links: [['Jak pracuję', '#process']] },
        { h: 'Cennik', links: [['Strona', '#prices'], ['Abonament', '#prices'], ['Wizytówka Google', '#prices']] },
        { h: 'Pytania', links: [['Pytania', '#faq'], ['Kontakt', '#contact']] },
      ],
      legal: 'Siteownia Web Design',
    },
    pause: 'Pauza', play: 'Odtwórz',
  },
} as const;

export type Copy = (typeof COPY)[Locale];
