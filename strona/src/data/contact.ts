// Every word on /kontakt/ and /en/contact/ (a page pair, hreflang). PL and EN written separately.
// The form comes first (strategia: "formularz na pierwszym miejscu"); WhatsApp (EN) / Messenger (PL), email and
// Cal.com show only once business.ts has them; the phone only as plain text, never a button. No in-person meetings.
import type { Lang } from './business';

const pl = {
  meta: {
    title: 'Kontakt: napisz do Siteowni, odpowiedź w 24 godziny | Siteownia',
    description: 'Napisz, czego potrzebujesz: strona, wizytówka Google albo bezpłatna diagnoza. Zapytanie zapisuje się od razu, a odpowiadam w ciągu 24 godzin. Bournemouth, zdalnie w całej UK, po polsku i po angielsku.',
    ogLocale: 'pl_PL',
  },
  cta: 'Wyślij zapytanie',
  formTitle: 'Twoje zapytanie',
  formTag: 'Zapisane od razu po wysłaniu',
  crumbLabel: 'Ścieżka',
  crumbs: { home: 'Strona główna', here: 'Kontakt' },

  hero: {
    pre: 'Kontakt · odpowiedź w 24 godziny',
    h1: ['Napisz,', 'czego', 'potrzebujesz.'],
    mark: 2,
    answer: 'Wystarczą imię i telefon albo e-mail. Zapytanie zapisuje się od razu po wysłaniu, a ja odpisuję w ciągu 24 godzin, po polsku albo po angielsku.',
    facts: ['Odpowiedź w ciągu 24 godzin', 'Po polsku albo po angielsku', 'Bez zobowiązań'],
  },

  after: {
    eyebrow: 'Co dalej',
    before: 'Twoja wiadomość nie czeka na to, aż odbiorę telefon.',
    strong: 'Zapisuje się od razu,',
    after: 'a odpowiedź dostajesz w ciągu doby.',
    steps: [
      { h: 'Zapisane od razu', p: 'Po kliknięciu „Wyślij” zapytanie trafia do mnie i od razu widzisz potwierdzenie na stronie.' },
      { h: 'Odpowiedź w 24 godziny', p: 'Odpisuję na telefon albo e-mail podany w formularzu. Z wyceną, diagnozą albo odpowiedzią na pytanie.' },
      { h: 'Dalej na piśmie', p: 'Jeśli chcesz działać dalej, ustalamy wszystko w wiadomościach. Nic nie ginie, a Ty masz historię ustaleń.' },
    ],
  },

  details: {
    eyebrow: 'Dane firmy',
    h2: 'Gdzie mnie znaleźć',
    lead: 'Pracuję w Bournemouth, a z firmami w całej UK zdalnie. Wolę wiadomości od telefonu, bo wtedy żadne zapytanie nie ginie.',
    nameK: 'Firma', ownerK: 'Prowadzi', placeK: 'Miejsce', place: 'Bournemouth, Dorset', areaK: 'Obszar', area: 'Bournemouth, Poole, Christchurch, Southampton i New Forest, a zdalnie cała UK',
    langK: 'Języki', langs: 'polski, angielski', replyK: 'Odpowiedź', reply: 'w ciągu 24 godzin',
    emailK: 'E-mail', phoneK: 'Telefon', phoneNote: 'najlepiej SMS albo wiadomość',
    channelsH: 'Inne sposoby kontaktu',
  },

  faq: {
    eyebrow: 'Pytania',
    h2: 'Zanim napiszesz',
    lead: 'Krótko o tym, jak odpowiadam na zapytania.',
    items: [
      { q: 'Jak szybko odpowiadasz?', a: 'W ciągu 24 godzin. Zwykle szybciej, ale tyle obiecuję i tego się trzymam.' },
      { q: 'Czy mogę zadzwonić?', a: 'Wolę wiadomości, bo w ciągu dnia często nie mogę odebrać, a zapisane zapytanie nie zginie. Jeśli wolisz rozmowę, napisz w formularzu, a umówimy się na telefon.' },
      { q: 'Co napisać w wiadomości?', a: 'Wystarczy, czego potrzebujesz, imię i telefon albo e-mail. Jeśli dodasz branżę, miasto i adres obecnej strony, odpowiem od razu konkretniej.' },
      { q: 'Czy bezpłatna diagnoza do czegoś mnie zobowiązuje?', a: 'Nie. Nagrywam 10 minut i przygotowuję jedną stronę: Twoja wizytówka, pozycja w Mapach, 3 konkurentów i 3 rzeczy do zrobienia najpierw. Co z tym zrobisz, zależy od Ciebie.' },
      { q: 'W jakim języku mogę napisać?', a: 'Po polsku albo po angielsku, jak Ci wygodniej. W tym samym języku odpowiem.' },
    ],
  },

  links: { about: 'O mnie', pricing: 'Cennik', payMonthly: 'Strona w abonamencie', gbp: 'Wizytówka Google', webDesign: 'Tworzenie stron internetowych' },
  footerDesc: 'Strony internetowe, wizytówki Google i obsługa zapytań dla fachowców i małych firm w UK.',
};

type Contact = typeof pl;

const en: Contact = {
  meta: {
    title: 'Contact: message Siteownia, reply within 24 hours | Siteownia',
    description: 'Tell me what you need: a website, a Google Business Profile or a free check-up. Your enquiry is saved as soon as you send it and I reply within 24 hours. Bournemouth, online across the UK.',
    ogLocale: 'en_GB',
  },
  cta: 'Send an enquiry',
  formTitle: 'Your enquiry',
  formTag: 'Saved as soon as you send it',
  crumbLabel: 'Breadcrumb',
  crumbs: { home: 'Home', here: 'Contact' },

  hero: {
    pre: 'Contact · reply within 24 hours',
    h1: ['Tell', 'me', 'what', 'you', 'need.'],
    mark: 4,
    answer: "Your name and a phone number or email are enough. Your enquiry is saved the moment you send it, and I reply within 24 hours.",
    facts: ['A reply within 24 hours', 'In English or Polish', 'No obligation'],
  },

  after: {
    eyebrow: 'What happens next',
    before: "Your message doesn't wait for me to pick up the phone.",
    strong: "It's saved straight away,",
    after: 'and you get a reply within a day.',
    steps: [
      { h: 'Saved straight away', p: 'Press “Send” and the enquiry reaches me, and you see a confirmation on the page at once.' },
      { h: 'A reply within 24 hours', p: 'I reply where you asked: by text or email. With a quote, a check-up or an answer to your question.' },
      { h: 'Then in writing', p: 'If you want to go ahead, we agree everything in messages. Nothing gets lost, and you keep a record of what we agreed.' },
    ],
  },

  details: {
    eyebrow: 'Business details',
    h2: 'Where to find me',
    lead: "I'm based in Bournemouth and work online with businesses across the UK. I prefer messages to calls, so no enquiry gets lost.",
    nameK: 'Business', ownerK: 'Run by', placeK: 'Based in', place: 'Bournemouth, Dorset', areaK: 'Area', area: 'Bournemouth, Poole, Christchurch, Southampton and the New Forest, and online across the UK',
    langK: 'Languages', langs: 'English, Polish', replyK: 'Reply', reply: 'within 24 hours',
    emailK: 'Email', phoneK: 'Phone', phoneNote: 'a text or message works best',
    channelsH: 'Other ways to reach me',
  },

  faq: {
    eyebrow: 'FAQ',
    h2: 'Before you write',
    lead: 'A few words on how I handle enquiries.',
    items: [
      { q: 'How quickly do you reply?', a: "Within 24 hours. Often sooner, but that's what I promise and what I stick to." },
      { q: 'Can I call you?', a: "I prefer messages, because I often can't pick up during the day and a written enquiry never gets lost. If you'd rather talk, say so in the form and we'll book a call." },
      { q: 'What should I write?', a: "What you need, your name and a phone number or email are enough. Add your trade, town and current website and my first reply can be more specific." },
      { q: 'Does the free check-up commit me to anything?', a: "No. I record a 10-minute video and prepare one page: your Google profile, where you sit in Maps, 3 competitors and the 3 things to fix first. What you do with it is up to you." },
      { q: 'Can I write in Polish?', a: "Yes. Write in English or Polish, whichever is easier, and I'll reply in the same language." },
    ],
  },

  links: { about: 'About me', pricing: 'Pricing', payMonthly: 'Pay monthly website', gbp: 'Google Business Profile setup', webDesign: 'Web design in Bournemouth' },
  footerDesc: 'Websites, Google Business Profiles and enquiry systems for UK trades and small businesses.',
};

export const CT_COPY: Record<Lang, Contact> = { pl, en };
