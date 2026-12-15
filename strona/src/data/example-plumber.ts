// The example client site: "Ferrule Plumbing & Heating", a made-up one-person plumbing and heating firm in
// Bournemouth and Poole, built to show what a Tradesbury site does for a trade (15.12.2026).
// EN at /examples/plumber-website/, PL (the same firm, for Polish-speaking customers in the UK) at
// /pl/przyklady/strona-hydraulika/. Trade picked on Porter data (UK, 15.12.2026): "plumber near me" 90,500/mo,
// "emergency plumber" 9,900 (CPC £22), "plumber bournemouth" 590, "plumber poole" 390; on Tradesbury's side
// "website for plumbers" 390 + "plumber website design" 260 + "seo for plumbers" 260, the largest trade cluster.
// "Ferrule" searched 15.12.2026: no plumbing firm of that name in the UK.
// Everything about Ferrule is sample data: prices, slots, reviews and the person are invented for the demo,
// and the page says so (the demo bar, the review tag, the form's sent note, the assistant's footer).
import { planPrice, gbp } from './pricing';
import type { Lang } from './business';

export type ProblemId = 'leak' | 'boiler' | 'hotwater' | 'drain' | 'tap' | 'bathroom';
export type IconId = 'drop' | 'flame' | 'gauge' | 'shield' | 'drain' | 'tap' | 'boiler' | 'bath' | 'clock' | 'star' | 'pin' | 'card';

export interface ExampleCopy {
  meta: { title: string; description: string; ogLocale: string };
  demo: { text: string; link: string; href: string };
  firm: { name: string; short: string; owner: string };
  nav: { services: string; how: string; reviews: string; areas: string; faq: string; cta: string; menu: string; close: string };
  hero: {
    kicker: string; h1: string; h1Top: string; h1Big: string[]; h1Em: string; eta: string; etaArea: string; emergency: string;
    lead: string; ask: string; cta: string; second: string;
    stats: { n: string; to?: number; dec?: number; pre?: string; suf?: string; k: string; sample?: boolean }[];
    trust: { rating: string; ratingNote: string; gas: string; guarantee: string };
    slot: { label: string; today: string; tomorrow: string; area: string };
    alt: string;
  };
  problems: Record<ProblemId, string>;
  marquee: string[];
  services: { h2: string; lead: string; book: string; items: { id: ProblemId; icon: IconId; name: string; note: string; price: string }[] };
  how: {
    h2: string; lead: string;
    steps: { title: string; text: string }[];
    sms: { from: string; you: string; youText: string; reply: string; replyText: string; book: string; time: string; done: string };
  };
  story: { h2: string; lead: string; chapters: { title: string; text: string; alt: string; img: string }[] };
  reviews: {
    h2: string; lead: string; tag: string; score: string; count: string; all: string;
    bars: number[];
    items: { name: string; area: string; job: string; when: string; text: string }[];
    ask: { title: string; text: string };
  };
  promise: { before: string; strong: string; after: string };
  areas: { h2: string; lead: string; head: [string, string, string]; rows: [string, string, string][]; note: string; van: string };
  faq: { h2: string; lead: string; items: { q: string; a: string }[] };
  close: { kicker: string; h2: string; lead: string; cta: string; hours: string };
  footer: { about: string; hours: string; hoursText: string[]; areas: string; areasText: string; built: string; builtLink: string; builtHref: string; privacy: string };
  form: {
    title: string; steps: [string, string, string];
    q1: string; photo: string; photoNote: string; photoAdded: string;
    q2: string; when: { id: string; label: string; note: string }[]; area: string; areaPick: string; areaList: string[];
    q3: string; name: string; phone: string; phoneHint: string; notes: string; notesHint: string;
    next: string; back: string; send: string; close: string;
    errProblem: string; errWhen: string; errArea: string; errName: string; errPhone: string;
    sentTitle: string; sentText: string; sentDemo: string; sentLink: string; sentHref: string;
  };
  chat: {
    open: string; title: string; status: string; close: string; hello: string; typing: string;
    foot: string; footLink: string; footHref: string; restart: string;
    starters: { id: string; q: string }[];
    answers: Record<string, { a: string; chips?: { id: string; label: string }[]; cta?: { label: string; problem: ProblemId } }>;
  };
  bar: { quote: string; ask: string };
}

const pro = (lang: Lang) => (lang === 'pl' ? `${gbp(planPrice('pro', true))}/mies.` : `${gbp(planPrice('pro', true))} a month`);
const start = (lang: Lang) => (lang === 'pl' ? `${gbp(planPrice('start', true))}/mies.` : `${gbp(planPrice('start', true))} a month`);

const IMG = { arrive: 'arrive', check: 'check', fix: 'fix', done: 'done' };

export const EXAMPLE_PLUMBER: Record<Lang, ExampleCopy> = {
  en: {
    meta: {
      title: 'Plumber website example: a site that wins jobs | Tradesbury',
      description: `A working example of a plumber's website: fixed-price quotes in three taps, Google reviews, live slots and an assistant. Built by Tradesbury, from ${start('en')}.`,
      ogLocale: 'en_GB',
    },
    demo: { text: 'Example website built by Tradesbury. Ferrule is a made-up plumber, so nothing here is sent.', link: 'Get one for your trade', href: '/website-for-plumbers/' },
    firm: { name: 'Ferrule Plumbing & Heating', short: 'Ferrule', owner: 'Dan' },
    nav: { services: 'Services', how: 'How it works', reviews: 'Reviews', areas: 'Areas', faq: 'Questions', cta: 'Get a fixed price', menu: 'Menu', close: 'Close menu' },
    hero: {
      kicker: 'Gas Safe plumber, on the road today',
      h1: 'Plumber and heating engineer in Bournemouth and Poole',
      h1Top: 'Plumber & heating engineer · Bournemouth & Poole',
      h1Big: ['Leaks.', 'Boilers.', 'Drains.'], h1Em: 'Fixed today.',
      eta: 'Dan is 23 min from', etaArea: 'Winton', emergency: 'Water pouring? Get help now',
      stats: [
        { n: '4.9', to: 4.9, dec: 1, k: 'on Google, 128 reviews', sample: true },
        { n: '38 min', to: 38, suf: ' min', k: 'average emergency arrival' },
        { n: '£0', to: 0, pre: '£', k: 'call-out fee, ever' },
        { n: '12 months', to: 12, suf: ' mo', k: 'guarantee on every job' },
      ],
      lead: 'Leaks, boilers, blocked drains and new bathrooms. Tell me what’s wrong, get a fixed price by text within 30 minutes, then pick a time that suits you.',
      ask: 'What needs fixing?',
      cta: 'Get a fixed price',
      second: 'See prices',
      trust: { rating: '4.9', ratingNote: '128 Google reviews', gas: 'Gas Safe registered', guarantee: '12-month guarantee' },
      slot: { label: 'Next free slot', today: 'Today', tomorrow: 'Tomorrow', area: 'Winton, Bournemouth' },
      alt: 'A plumber kneeling at an open kitchen cabinet, tightening a fitting on copper pipe',
    },
    problems: { leak: 'Leak', boiler: 'Boiler', hotwater: 'No hot water', drain: 'Blocked drain', tap: 'Tap or toilet', bathroom: 'New bathroom' },
    marquee: ['Burst pipes', 'Boiler repairs', 'Blocked drains', 'Gas safety certificates', 'New bathrooms', 'Leaking taps', 'Radiators', 'Power flushing'],
    services: {
      h2: 'Services and prices',
      lead: 'Every price includes travel inside my area and the first hour. You get the full price by text before I start, and it doesn’t change.',
      book: 'Get a price',
      items: [
        { id: 'leak', icon: 'drop', name: 'Emergency leaks', note: 'Within 60 minutes, 7am to 10pm', price: 'from £95' },
        { id: 'boiler', icon: 'flame', name: 'Boiler repair', note: 'Most makes fixed on the first visit', price: 'from £110' },
        { id: 'boiler', icon: 'gauge', name: 'Boiler service', note: 'About 45 minutes, record the same day', price: '£89' },
        { id: 'boiler', icon: 'shield', name: 'Landlord gas certificate', note: 'CP12, emailed the same day', price: '£65' },
        { id: 'drain', icon: 'drain', name: 'Blocked sinks and drains', note: 'Sinks, toilets and outside gullies', price: 'from £85' },
        { id: 'tap', icon: 'tap', name: 'Taps, toilets and showers', note: 'Dripping, running or not flushing', price: 'from £75' },
        { id: 'hotwater', icon: 'boiler', name: 'New combi boiler', note: 'Fitted in a day, 10-year warranty', price: 'from £2,350' },
        { id: 'bathroom', icon: 'bath', name: 'Bathrooms fitted', note: 'Strip-out to tiles, one person start to finish', price: 'from £4,800' },
      ],
    },
    how: {
      h2: 'A fixed price before I pick up a spanner',
      lead: 'No call-out fee and no hourly meter running in your kitchen. Three steps, most of them from your sofa.',
      steps: [
        { title: 'Tell me what’s wrong', text: 'Pick the problem, add a photo if you can, and say when suits you. It takes about a minute.' },
        { title: 'Get the price by text', text: 'I reply within 30 minutes, 7am to 8pm, with one price that includes parts and labour.' },
        { title: 'Pick a time and pay after', text: 'Reply YES with the slot you want. You pay by card or bank transfer once it works.' },
      ],
      sms: {
        from: 'Ferrule', you: 'You', youText: 'Kitchen tap dripping all night, photo attached', reply: 'Dan, Ferrule',
        replyText: 'Thanks Sarah. New mixer tap fitted, parts included: £145 fixed. Free Thu 9:00 or Fri 13:30. Reply with the time.',
        book: 'Thu 9:00 please', time: '08:42', done: 'Booked: Thursday 9:00. I’ll text when I set off.',
      },
    },
    story: {
      h2: 'A job from the door to done',
      lead: 'What a visit looks like, from the shoe covers on the step to the guarantee in your inbox.',
      chapters: [
        { title: 'On time, covers on', text: 'You get a text when I set off. Shoe covers and dust sheets go down before anything else.', alt: 'A plumber pulling a blue shoe cover over his boot on a front doorstep', img: IMG.arrive },
        { title: 'Checked, not guessed', text: 'Pressure, flue gas and flow are measured, so you know what was wrong and why.', alt: 'Gloved hands holding a gas analyser probe at an open combi boiler', img: IMG.check },
        { title: 'Fixed with proper parts', text: 'Copper and brass from the van, not a temporary bodge. Most repairs finish on the first visit.', alt: 'Hands tightening a brass fitting on new copper pipe under a floorboard', img: IMG.fix },
        { title: 'Left clean, guaranteed', text: 'The room is left as I found it, and the 12-month guarantee lands in your inbox that evening.', alt: 'A finished bathroom with a walk-in shower and a folded dust sheet by the door', img: IMG.done },
      ],
    },
    reviews: {
      h2: 'Reviews from Google',
      lead: 'After every job you get a text with a one-tap link to review. Every review is answered, the good and the bad.',
      tag: 'Sample reviews',
      score: '4.9', count: '128 reviews', all: 'Read all reviews',
      bars: [92, 5, 2, 1, 0],
      items: [
        { name: 'Sarah M.', area: 'Winton', job: 'Kitchen tap', when: '2 weeks ago', text: 'Sent a photo at 8, had a fixed price by half past and the tap was done on Thursday morning. Exactly the price he said.' },
        { name: 'Tom R.', area: 'Parkstone', job: 'Boiler repair', when: '1 month ago', text: 'Boiler died on a Sunday. Dan came the same afternoon, found the fault in ten minutes and had the heating back on by four.' },
        { name: 'Hannah K.', area: 'Southbourne', job: 'Bathroom', when: '2 months ago', text: 'Full bathroom in eight working days. Dust sheets everywhere, texts every evening with what was next. Would book again.' },
        { name: 'James L.', area: 'Christchurch', job: 'Gas certificate', when: '3 months ago', text: 'Three rental flats certified in one morning, certificates emailed before lunch. Easiest landlord job of the year.' },
      ],
      ask: { title: 'Finished job? Leave a review', text: 'Scan the card I leave on the boiler, or tap the link in my text.' },
    },
    promise: { before: 'You see the price before I start, you pick the time, and you only pay', strong: 'when the water runs again', after: '.' },
    areas: {
      h2: 'Areas I cover',
      lead: 'I live in Bournemouth, so most of these are under half an hour from the van.',
      head: ['Area', 'Usual arrival', 'Emergency'],
      rows: [
        ['Bournemouth', 'same day', '45 min'],
        ['Poole', 'same day', '60 min'],
        ['Christchurch', 'same day', '60 min'],
        ['Ferndown', 'next day', '75 min'],
        ['Wimborne', 'next day', '75 min'],
        ['Highcliffe', 'next day', '75 min'],
      ],
      note: 'Further out? Ask anyway, I’ll say straight away if I can’t make it.',
      van: 'Dan’s van',
    },
    faq: {
      h2: 'Questions before you book',
      lead: 'The answers people ask for most, with my real prices.',
      items: [
        { q: 'How much does a plumber cost in Bournemouth?', a: 'Most small repairs here come to £75 to £150 with parts. My first hour is £75 in the day and £95 for an emergency, travel included, and you get one fixed price by text before I start.' },
        { q: 'Do you charge a call-out fee?', a: 'No. Travel inside Bournemouth, Poole and Christchurch is part of the first hour, so the price you’re quoted is the price you pay.' },
        { q: 'Are you Gas Safe registered?', a: 'Yes. My Gas Safe ID card is on me at every visit, and you can check the number on the Gas Safe Register website before I arrive.' },
        { q: 'Can you come out for an emergency tonight?', a: 'Leaks, no heating and no hot water are emergencies. I take them from 7am to 10pm every day and usually arrive within 60 minutes.' },
        { q: 'What guarantee do I get?', a: 'Twelve months on my work. New boilers carry the maker’s warranty of up to 10 years, registered for you on the day.' },
        { q: 'How do I pay?', a: 'By card on my reader or by bank transfer once the job works. No deposit for repairs; bathrooms and new boilers take a third up front for parts.' },
      ],
    },
    close: { kicker: 'Water back where it belongs', h2: 'Get a fixed price for your job', lead: 'Pick the problem and I’ll text you a price within 30 minutes, 7am to 8pm, every day.', cta: 'Get a fixed price', hours: 'Usually replies in 12 minutes' },
    footer: {
      about: 'One Gas Safe plumber and heating engineer in Bournemouth, covering Poole and Christchurch.',
      hours: 'Hours', hoursText: ['Repairs: 8am to 6pm, Monday to Saturday', 'Emergencies: 7am to 10pm, every day'],
      areas: 'Areas', areasText: 'Bournemouth, Poole, Christchurch, Ferndown, Wimborne and Highcliffe',
      built: `Example website built by Tradesbury. Sites like this for plumbers from ${start('en')}.`, builtLink: 'See websites for plumbers', builtHref: '/website-for-plumbers/',
      privacy: 'Privacy',
    },
    form: {
      title: 'Get a fixed price', steps: ['Problem', 'When and where', 'Your details'],
      q1: 'What needs fixing?', photo: 'Add a photo', photoNote: 'A photo of the problem gets a firmer price.', photoAdded: 'Photo added',
      q2: 'When do you need me?',
      when: [
        { id: 'now', label: 'Emergency, now', note: 'Within 60 minutes' },
        { id: 'today', label: 'Today', note: 'Before 6pm' },
        { id: 'week', label: 'This week', note: 'Pick a day by text' },
        { id: 'flex', label: 'I’m flexible', note: 'Cheapest slot' },
      ],
      area: 'Area', areaPick: 'Choose your area', areaList: ['Bournemouth', 'Poole', 'Christchurch', 'Ferndown', 'Wimborne', 'Highcliffe', 'Somewhere else'],
      q3: 'Where do I text the price?', name: 'Your name', phone: 'Mobile number', phoneHint: 'Only for this job. No marketing.', notes: 'Anything else (optional)', notesHint: 'Parking, access, the boiler make',
      next: 'Next', back: 'Back', send: 'Send my request', close: 'Close',
      errProblem: 'Pick what needs fixing.', errWhen: 'Pick when you need me.', errArea: 'Choose your area.', errName: 'Write your name.', errPhone: 'Write a mobile number, so I can text the price.',
      sentTitle: 'Request sent to Dan',
      sentText: 'On a real Tradesbury site this lands on the plumber’s phone in seconds, goes into their enquiry sheet, and you get a text that it arrived.',
      sentDemo: 'This is an example, so nothing was sent anywhere.', sentLink: 'Get this for your business', sentHref: '/website-for-plumbers/',
    },
    chat: {
      open: 'Ask a question', title: 'Ferrule assistant', status: 'Replies instantly', close: 'Close the assistant',
      hello: 'Hi, I answer for Dan while he’s on a job. I can give prices, tell you what’s urgent and find a slot. What’s going on?',
      typing: 'typing',
      foot: `Demo with set answers. A real AI assistant comes with the Tradesbury Pro plan, ${pro('en')}.`, footLink: 'See plans', footHref: '/pricing/',
      restart: 'Ask something else',
      starters: [
        { id: 'code', q: 'My boiler shows an error code' },
        { id: 'leak', q: 'Water coming through the ceiling' },
        { id: 'service', q: 'How much is a boiler service?' },
        { id: 'tomorrow', q: 'Can you come tomorrow?' },
      ],
      answers: {
        code: { a: 'Look at the pressure gauge first. Below 1 bar is the most common cause: top it up to about 1.5 with the filling loop under the boiler. If the code comes back, Dan can look today. Boiler repairs start at £110, first hour and travel included.', cta: { label: 'Book a boiler repair', problem: 'boiler' } },
        leak: { a: 'Turn the water off at the stopcock, usually under the kitchen sink, and switch off any lights near the leak. That counts as an emergency: Dan can be with you within 60 minutes in Bournemouth, from £95.', cta: { label: 'Book an emergency visit', problem: 'leak' } },
        service: { a: 'A boiler service is £89 and takes about 45 minutes. You get the service record by email the same day. With a landlord gas certificate it’s £129 for both.', cta: { label: 'Book a boiler service', problem: 'boiler' } },
        tomorrow: { a: 'Tomorrow Dan has 9:00 and 13:30 free. Which suits you better?', chips: [{ id: 'slot9', label: '9:00' }, { id: 'slot13', label: '13:30' }] },
        slot9: { a: '9:00 tomorrow is held for you for 15 minutes. Leave your name and number and Dan confirms by text.', cta: { label: 'Hold 9:00 tomorrow', problem: 'tap' } },
        slot13: { a: '13:30 tomorrow is held for you for 15 minutes. Leave your name and number and Dan confirms by text.', cta: { label: 'Hold 13:30 tomorrow', problem: 'tap' } },
      },
    },
    bar: { quote: 'Get a fixed price', ask: 'Ask a question' },
  },

  pl: {
    meta: {
      title: 'Przykładowa strona hydraulika, która zdobywa zlecenia | Tradesbury',
      description: `Działający przykład strony hydraulika: wycena w trzech kliknięciach, opinie z Google, wolne terminy i asystent. Zrobi ją Tradesbury, od ${start('pl')}.`,
      ogLocale: 'pl_PL',
    },
    demo: { text: 'Przykładowa strona zrobiona przez Tradesbury. Ferrule to zmyślony hydraulik, więc nic stąd nie jest wysyłane.', link: 'Zamów taką dla swojej firmy', href: '/pl/strony-dla-hydraulikow/' },
    firm: { name: 'Ferrule Plumbing & Heating', short: 'Ferrule', owner: 'Daniel' },
    nav: { services: 'Usługi', how: 'Jak działam', reviews: 'Opinie', areas: 'Dojazd', faq: 'Pytania', cta: 'Poproś o wycenę', menu: 'Menu', close: 'Zamknij menu' },
    hero: {
      kicker: 'Hydraulik z Gas Safe, dziś w trasie',
      h1: 'Polski hydraulik i serwis kotłów w Bournemouth i Poole',
      h1Top: 'Polski hydraulik i serwis kotłów · Bournemouth i Poole',
      h1Big: ['Przecieki.', 'Kotły.', 'Odpływy.'], h1Em: 'Naprawione dziś.',
      eta: 'Daniel jest 23 min od', etaArea: 'Winton', emergency: 'Leje się woda? Pomoc teraz',
      stats: [
        { n: '4,9', to: 4.9, dec: 1, k: 'w Google, 128 opinii', sample: true },
        { n: '38 min', to: 38, suf: ' min', k: 'średni czas dojazdu do awarii' },
        { n: '£0', to: 0, pre: '£', k: 'za dojazd, zawsze' },
        { n: '12 mies.', to: 12, suf: ' mies.', k: 'gwarancji na każdą pracę' },
      ],
      lead: 'Przecieki, kotły, zatkane odpływy i nowe łazienki. Napisz, co się dzieje, w 30 minut dostaniesz SMS-em stałą cenę i wybierzesz termin.',
      ask: 'Co trzeba naprawić?',
      cta: 'Poproś o wycenę',
      second: 'Zobacz ceny',
      trust: { rating: '4,9', ratingNote: '128 opinii w Google', gas: 'Rejestracja Gas Safe', guarantee: '12 miesięcy gwarancji' },
      slot: { label: 'Najbliższy wolny termin', today: 'Dziś', tomorrow: 'Jutro', area: 'Winton, Bournemouth' },
      alt: 'Hydraulik klęczy przy otwartej szafce kuchennej i dokręca złączkę na miedzianej rurze',
    },
    problems: { leak: 'Przeciek', boiler: 'Kocioł', hotwater: 'Brak ciepłej wody', drain: 'Zatkany odpływ', tap: 'Kran lub WC', bathroom: 'Nowa łazienka' },
    marquee: ['Pęknięte rury', 'Naprawy kotłów', 'Zatkane odpływy', 'Certyfikaty gazowe', 'Nowe łazienki', 'Cieknące krany', 'Grzejniki', 'Płukanie instalacji'],
    services: {
      h2: 'Usługi i ceny',
      lead: 'Każda cena obejmuje dojazd w moim rejonie i pierwszą godzinę. Pełną cenę dostajesz SMS-em, zanim zacznę, i ona się nie zmienia.',
      book: 'Wyceń',
      items: [
        { id: 'leak', icon: 'drop', name: 'Pilne przecieki', note: 'Do 60 minut, od 7:00 do 22:00', price: 'od £95' },
        { id: 'boiler', icon: 'flame', name: 'Naprawa kotła', note: 'Większość marek przy pierwszej wizycie', price: 'od £110' },
        { id: 'boiler', icon: 'gauge', name: 'Przegląd kotła', note: 'Około 45 minut, protokół tego samego dnia', price: '£89' },
        { id: 'boiler', icon: 'shield', name: 'Certyfikat gazowy dla landlorda', note: 'CP12, mailem tego samego dnia', price: '£65' },
        { id: 'drain', icon: 'drain', name: 'Zatkane zlewy i odpływy', note: 'Zlewy, toalety i studzienki na zewnątrz', price: 'od £85' },
        { id: 'tap', icon: 'tap', name: 'Krany, toalety i prysznice', note: 'Kapie, cieknie albo nie spłukuje', price: 'od £75' },
        { id: 'hotwater', icon: 'boiler', name: 'Nowy kocioł combi', note: 'Montaż w jeden dzień, 10 lat gwarancji', price: 'od £2,350' },
        { id: 'bathroom', icon: 'bath', name: 'Łazienki pod klucz', note: 'Od skucia do fug, jedna osoba od początku do końca', price: 'od £4,800' },
      ],
    },
    how: {
      h2: 'Stała cena, zanim wezmę klucz do ręki',
      lead: 'Bez opłaty za dojazd i bez licznika godzin w Twojej kuchni. Trzy kroki, większość z kanapy.',
      steps: [
        { title: 'Napisz, co się dzieje', text: 'Wybierz problem, dodaj zdjęcie, jeśli możesz, i napisz, kiedy Ci pasuje. To zajmuje minutę.' },
        { title: 'Dostań cenę SMS-em', text: 'Odpisuję w 30 minut, od 7:00 do 20:00, jedną ceną z częściami i robocizną.' },
        { title: 'Wybierz termin, płać po', text: 'Odpisz TAK z godziną, która Ci pasuje. Płacisz kartą albo przelewem, kiedy wszystko działa.' },
      ],
      sms: {
        from: 'Ferrule', you: 'Ty', youText: 'Kran w kuchni kapie całą noc, wysyłam zdjęcie', reply: 'Daniel, Ferrule',
        replyText: 'Dzięki, Kasia. Nowa bateria z montażem i częściami: £145, cena stała. Wolne czw. 9:00 albo pt. 13:30. Odpisz z godziną.',
        book: 'Czwartek 9:00 poproszę', time: '08:42', done: 'Zarezerwowane: czwartek 9:00. Napiszę, kiedy wyjadę.',
      },
    },
    story: {
      h2: 'Zlecenie od progu do końca',
      lead: 'Jak wygląda wizyta, od ochraniaczy na buty przy drzwiach po gwarancję w skrzynce.',
      chapters: [
        { title: 'Na czas, w ochraniaczach', text: 'Dostajesz SMS, kiedy wyjeżdżam. Najpierw ochraniacze na buty i folia, potem praca.', alt: 'Hydraulik zakłada niebieski ochraniacz na but przy drzwiach domu', img: IMG.arrive },
        { title: 'Zmierzone, nie zgadywane', text: 'Mierzę ciśnienie, spaliny i przepływ, więc wiesz, co było nie tak i dlaczego.', alt: 'Dłonie w rękawicach trzymają sondę analizatora spalin przy otwartym kotle', img: IMG.check },
        { title: 'Naprawione porządnie', text: 'Miedź i mosiądz z busa, bez prowizorki. Większość napraw kończę przy pierwszej wizycie.', alt: 'Dłonie dokręcają mosiężną złączkę na nowej rurze miedzianej pod podłogą', img: IMG.fix },
        { title: 'Posprzątane, z gwarancją', text: 'Zostawiam pokój tak, jak go zastałem, a 12-miesięczna gwarancja przychodzi mailem tego samego wieczoru.', alt: 'Gotowa łazienka z prysznicem i złożoną folią ochronną przy drzwiach', img: IMG.done },
      ],
    },
    reviews: {
      h2: 'Opinie z Google',
      lead: 'Po każdym zleceniu dostajesz SMS z linkiem do opinii na jedno kliknięcie. Odpowiadam na każdą, dobrą i złą.',
      tag: 'Przykładowe opinie',
      score: '4,9', count: '128 opinii', all: 'Zobacz wszystkie opinie',
      bars: [92, 5, 2, 1, 0],
      items: [
        { name: 'Kasia M.', area: 'Winton', job: 'Bateria w kuchni', when: '2 tygodnie temu', text: 'Zdjęcie wysłałam o 8, o wpół do dziewiątej miałam cenę, a w czwartek rano kran był wymieniony. Dokładnie za tyle, ile napisał.' },
        { name: 'Tomek R.', area: 'Parkstone', job: 'Naprawa kotła', when: 'miesiąc temu', text: 'Kocioł padł w niedzielę. Daniel przyjechał po południu, znalazł usterkę w dziesięć minut i o czwartej grzało.' },
        { name: 'Agnieszka K.', area: 'Southbourne', job: 'Łazienka', when: '2 miesiące temu', text: 'Cała łazienka w osiem dni roboczych. Wszędzie folia, co wieczór SMS, co dalej. Zamówię jeszcze raz.' },
        { name: 'Marek L.', area: 'Christchurch', job: 'Certyfikat gazowy', when: '3 miesiące temu', text: 'Trzy wynajmowane mieszkania z certyfikatem w jedno przedpołudnie, dokumenty mailem przed obiadem.' },
      ],
      ask: { title: 'Po zleceniu? Zostaw opinię', text: 'Zeskanuj kartkę, którą zostawiam przy kotle, albo kliknij link w SMS-ie.' },
    },
    promise: { before: 'Znasz cenę, zanim zacznę, sam wybierasz termin i płacisz dopiero wtedy,', strong: 'kiedy woda znowu leci', after: '.' },
    areas: {
      h2: 'Gdzie dojeżdżam',
      lead: 'Mieszkam w Bournemouth, więc do większości tych miejsc mam mniej niż pół godziny.',
      head: ['Rejon', 'Zwykle przyjeżdżam', 'Pilne'],
      rows: [
        ['Bournemouth', 'tego samego dnia', '45 min'],
        ['Poole', 'tego samego dnia', '60 min'],
        ['Christchurch', 'tego samego dnia', '60 min'],
        ['Ferndown', 'następnego dnia', '75 min'],
        ['Wimborne', 'następnego dnia', '75 min'],
        ['Highcliffe', 'następnego dnia', '75 min'],
      ],
      note: 'Dalej? Zapytaj, od razu powiem, jeśli nie dam rady.',
      van: 'Bus Daniela',
    },
    faq: {
      h2: 'Pytania przed rezerwacją',
      lead: 'Najczęstsze pytania, z moimi prawdziwymi cenami.',
      items: [
        { q: 'Ile kosztuje hydraulik w Bournemouth?', a: 'Większość drobnych napraw to £75 do £150 z częściami. Pierwsza godzina kosztuje £75 w dzień i £95 przy awarii, z dojazdem, a stałą cenę dostajesz SMS-em, zanim zacznę.' },
        { q: 'Czy płacę za dojazd?', a: 'Nie. Dojazd w Bournemouth, Poole i Christchurch jest w pierwszej godzinie, więc płacisz tyle, ile było w wycenie.' },
        { q: 'Czy masz rejestrację Gas Safe?', a: 'Tak. Legitymację Gas Safe mam przy sobie na każdej wizycie, a numer sprawdzisz na stronie Gas Safe Register, zanim przyjadę.' },
        { q: 'Przyjedziesz dziś wieczorem do awarii?', a: 'Przeciek, brak ogrzewania i brak ciepłej wody to awarie. Przyjmuję je codziennie od 7:00 do 22:00 i zwykle jestem w 60 minut.' },
        { q: 'Jaką dostaję gwarancję?', a: 'Dwanaście miesięcy na moją pracę. Nowe kotły mają gwarancję producenta do 10 lat, rejestruję ją za Ciebie w dniu montażu.' },
        { q: 'Jak się płaci?', a: 'Kartą na terminalu albo przelewem, kiedy wszystko działa. Przy naprawach bez zaliczki; łazienki i nowe kotły to jedna trzecia z góry na części.' },
      ],
    },
    close: { kicker: 'Woda tam, gdzie powinna być', h2: 'Poproś o stałą cenę za swoje zlecenie', lead: 'Wybierz problem, a w 30 minut odpiszę z ceną, od 7:00 do 20:00, codziennie.', cta: 'Poproś o wycenę', hours: 'Zwykle odpisuję w 12 minut' },
    footer: {
      about: 'Jeden hydraulik i serwisant kotłów z Gas Safe w Bournemouth, z dojazdem do Poole i Christchurch.',
      hours: 'Godziny', hoursText: ['Naprawy: 8:00–18:00, od poniedziałku do soboty', 'Awarie: 7:00–22:00, codziennie'],
      areas: 'Dojazd', areasText: 'Bournemouth, Poole, Christchurch, Ferndown, Wimborne i Highcliffe',
      built: `Przykładowa strona zrobiona przez Tradesbury. Takie strony dla hydraulików od ${start('pl')}.`, builtLink: 'Zobacz strony dla hydraulików', builtHref: '/pl/strony-dla-hydraulikow/',
      privacy: 'Prywatność',
    },
    form: {
      title: 'Poproś o stałą cenę', steps: ['Problem', 'Kiedy i gdzie', 'Kontakt'],
      q1: 'Co trzeba naprawić?', photo: 'Dodaj zdjęcie', photoNote: 'Ze zdjęciem wycena jest dokładniejsza.', photoAdded: 'Zdjęcie dodane',
      q2: 'Kiedy mam przyjechać?',
      when: [
        { id: 'now', label: 'Awaria, teraz', note: 'Do 60 minut' },
        { id: 'today', label: 'Dziś', note: 'Przed 18:00' },
        { id: 'week', label: 'W tym tygodniu', note: 'Dzień ustalimy SMS-em' },
        { id: 'flex', label: 'Obojętnie kiedy', note: 'Najtańszy termin' },
      ],
      area: 'Rejon', areaPick: 'Wybierz rejon', areaList: ['Bournemouth', 'Poole', 'Christchurch', 'Ferndown', 'Wimborne', 'Highcliffe', 'Gdzie indziej'],
      q3: 'Gdzie wysłać cenę?', name: 'Imię', phone: 'Numer komórki', phoneHint: 'Tylko do tego zlecenia. Bez reklam.', notes: 'Coś jeszcze (opcjonalnie)', notesHint: 'Parking, dostęp, marka kotła',
      next: 'Dalej', back: 'Wstecz', send: 'Wyślij prośbę', close: 'Zamknij',
      errProblem: 'Wybierz, co trzeba naprawić.', errWhen: 'Wybierz, kiedy mam przyjechać.', errArea: 'Wybierz rejon.', errName: 'Wpisz imię.', errPhone: 'Wpisz numer komórki, żebym mógł wysłać cenę.',
      sentTitle: 'Prośba wysłana do Daniela',
      sentText: 'Na prawdziwej stronie od Tradesbury zgłoszenie w kilka sekund trafia na telefon hydraulika i do jego arkusza zapytań, a klient dostaje SMS, że doszło.',
      sentDemo: 'To przykład, więc nic nie zostało wysłane.', sentLink: 'Zamów taką stronę', sentHref: '/pl/strony-dla-hydraulikow/',
    },
    chat: {
      open: 'Zadaj pytanie', title: 'Asystent Ferrule', status: 'Odpowiada od razu', close: 'Zamknij asystenta',
      hello: 'Cześć, odpowiadam za Daniela, kiedy jest na zleceniu. Podam ceny, powiem, co jest pilne, i znajdę termin. Co się dzieje?',
      typing: 'pisze',
      foot: `Wersja demo z gotowymi odpowiedziami. Prawdziwy asystent AI jest w planie Pro od Tradesbury, ${pro('pl')}.`, footLink: 'Zobacz plany', footHref: '/pl/cennik/',
      restart: 'Zapytaj o coś innego',
      starters: [
        { id: 'code', q: 'Kocioł pokazuje kod błędu' },
        { id: 'leak', q: 'Woda cieknie z sufitu' },
        { id: 'service', q: 'Ile kosztuje przegląd kotła?' },
        { id: 'tomorrow', q: 'Dasz radę jutro?' },
      ],
      answers: {
        code: { a: 'Najpierw spójrz na manometr. Poniżej 1 bara to najczęstsza przyczyna: dopuść wodę zaworem pod kotłem do około 1,5. Jeśli kod wróci, Daniel może przyjechać dziś. Naprawa kotła od £110, z pierwszą godziną i dojazdem.', cta: { label: 'Zamów naprawę kotła', problem: 'boiler' } },
        leak: { a: 'Zakręć wodę głównym zaworem, zwykle pod zlewem w kuchni, i wyłącz światło przy przecieku. To awaria: Daniel może być u Ciebie w 60 minut w Bournemouth, od £95.', cta: { label: 'Zamów pilny przyjazd', problem: 'leak' } },
        service: { a: 'Przegląd kotła kosztuje £89 i trwa około 45 minut. Protokół dostajesz mailem tego samego dnia. Razem z certyfikatem gazowym dla landlorda: £129.', cta: { label: 'Zamów przegląd kotła', problem: 'boiler' } },
        tomorrow: { a: 'Jutro Daniel ma wolne 9:00 i 13:30. Która godzina Ci pasuje?', chips: [{ id: 'slot9', label: '9:00' }, { id: 'slot13', label: '13:30' }] },
        slot9: { a: 'Trzymam dla Ciebie jutro 9:00 przez 15 minut. Zostaw imię i numer, a Daniel potwierdzi SMS-em.', cta: { label: 'Zarezerwuj jutro 9:00', problem: 'tap' } },
        slot13: { a: 'Trzymam dla Ciebie jutro 13:30 przez 15 minut. Zostaw imię i numer, a Daniel potwierdzi SMS-em.', cta: { label: 'Zarezerwuj jutro 13:30', problem: 'tap' } },
      },
    },
    bar: { quote: 'Poproś o wycenę', ask: 'Zadaj pytanie' },
  },
};

export const PROBLEM_IDS: ProblemId[] = ['leak', 'boiler', 'hotwater', 'drain', 'tap', 'bathroom'];
