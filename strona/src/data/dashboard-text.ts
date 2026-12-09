// Words of the client panel (/k/panel/) and of the owner's preview of it (/panel/klient/), in Polish and English.
// The client's language comes from the "lang" field of the client in the sheet.
import type { TileId } from '../lib/dashboard';

export type DashText = {
  title: string; periodLabel: string; periods: Record<7 | 30 | 90, string>; vsPrev: string; noPrev: string;
  tiles: Record<TileId, { name: string; hint: string; unit?: string }>;
  sub: Record<string, string>;
  locked: string; missing: Record<TileId, string>; sample: string; open: string; close: string;
  details: Record<string, string>;
  quoteTitle: string; quoteBy: string; points: string; tips: string; noQuote: string;
  tabs: { overview: string; inbox: string; reports: string };
  bad: string; err: string; until: string; day: string; sources: Record<string, string>; ai: Record<string, string>; devices: Record<string, string>;
};

const SOURCES_PL = { google: 'Google', maps: 'Wizytówka i Mapy Google', bing: 'Bing', ai: 'Asystenci AI', social: 'Media społecznościowe', email: 'E-mail', 'other-search': 'Inne wyszukiwarki', referral: 'Inne strony', direct: 'Wpisany adres lub zakładka' };
const SOURCES_EN = { google: 'Google search', maps: 'Google Maps & Business Profile', bing: 'Bing', ai: 'AI assistants', social: 'Social media', email: 'Email', 'other-search': 'Other search engines', referral: 'Other websites', direct: 'Typed in or bookmarked' };
const AI = { chatgpt: 'ChatGPT', perplexity: 'Perplexity', gemini: 'Gemini', copilot: 'Copilot', claude: 'Claude', deepseek: 'DeepSeek', 'other-ai': 'Other AI' };

export const DASH_TEXT: Record<'pl' | 'en', DashText> = {
  pl: {
    title: 'Twoja firma w liczbach', periodLabel: 'Okres', periods: { 7: '7 dni', 30: '30 dni', 90: '90 dni' }, vsPrev: 'wobec poprzednich', noPrev: 'brak danych do porównania',
    tiles: {
      enquiries: { name: 'Zapytania', hint: 'formularze i nieodebrane telefony' },
      calls: { name: 'Telefon i WhatsApp', hint: 'kliknięcia w Twój numer na stronie' },
      forms: { name: 'Wysłane formularze', hint: 'ze strony internetowej' },
      visits: { name: 'Wizyty na stronie', hint: 'wejścia ze wszystkich źródeł' },
      google: { name: 'Google', hint: 'kliknięcia w wynikach wyszukiwania' },
      maps: { name: 'Wizytówka i Mapy', hint: 'wejścia z wizytówki Google' },
      ai: { name: 'Polecenia z AI', hint: 'wejścia z ChatGPT, Perplexity i innych' },
      uptime: { name: 'Strona działa', hint: 'dostępność w ostatnich 30 dniach', unit: '%' },
    },
    sub: { missed: 'z nieodebranych', tel: 'telefon', whatsapp: 'WhatsApp', email: 'e-mail', started: 'rozpoczętych', cta: 'kliknięć w przyciski', rate: 'skuteczność', unique: 'unikalnych osób', views: 'odsłon', mobile: 'z telefonu', impressions: 'wyświetleń', position: 'średnia pozycja', ctr: 'CTR', visits: 'wizyt z Google' },
    locked: 'W planie Wzrost i Pro', sample: 'Przykładowe liczby. Prawdziwe pojawią się po podłączeniu bazy statystyk.', open: 'Szczegóły', close: 'Zamknij',
    missing: { enquiries: '', calls: 'Licznik jeszcze nie zbiera danych.', forms: 'Licznik jeszcze nie zbiera danych.', visits: 'Licznik jeszcze nie zbiera danych.', google: 'Search Console nie jest jeszcze podłączone.', maps: 'Licznik jeszcze nie zbiera danych.', ai: 'Licznik jeszcze nie zbiera danych.', uptime: 'Brak pomiaru.' },
    details: { daily: 'Dzień po dniu', sources: 'Skąd przyszli', landing: 'Pierwsza strona wizyty', pages: 'Najczęściej oglądane strony', devices: 'Urządzenia', referrers: 'Strony, które do Ciebie linkują', ctas: 'Kliknięte przyciski', callPages: 'Strony, z których dzwonią', formPages: 'Strony, z których wysyłają formularz', enquirySources: 'Skąd przyszły zapytania', queries: 'Frazy w Google', searchPages: 'Twoje strony w Google', ai: 'Który asystent', phrase: 'Fraza', page: 'Strona', clicks: 'Kliknięcia', impr: 'Wyświetlenia', pos: 'Pozycja', none: 'Jeszcze nic w tym okresie.', mapsNote: 'Liczą się wejścia z przycisku „Witryna” na wizytówce. Połączenia i trasy z wizytówki pojawią się po podłączeniu API Google Business Profile.', gscLag: 'Google podaje dane z opóźnieniem 2–3 dni.', uptimeNote: 'Sprawdzam stronę co godzinę. Każdą przerwę naprawiam bez Twojego udziału.', aiNote: 'Coraz więcej osób pyta ChatGPT albo Perplexity o fachowca. Każda wizyta stąd to polecenie od AI.' },
    quoteTitle: 'Analiza tygodnia', quoteBy: 'Napisane przez AI na podstawie Twoich liczb', points: 'Co się wydarzyło', tips: 'Co warto zrobić', noQuote: 'Pierwsza analiza pojawi się w poniedziałek.',
    tabs: { overview: 'Przegląd', inbox: 'Zapytania', reports: 'Raporty' },
    bad: 'Ten link nie działa. Poproś Bartka o nowy.', err: 'Nie udało się wczytać danych. Spróbuj za chwilę.', until: 'dane do', day: 'dzień',
    sources: SOURCES_PL, ai: AI, devices: { mobile: 'Telefon', desktop: 'Komputer' },
  },
  en: {
    title: 'Your business in numbers', periodLabel: 'Period', periods: { 7: '7 days', 30: '30 days', 90: '90 days' }, vsPrev: 'vs the previous', noPrev: 'nothing to compare yet',
    tiles: {
      enquiries: { name: 'Enquiries', hint: 'forms and missed calls' },
      calls: { name: 'Calls & WhatsApp', hint: 'taps on your number on the site' },
      forms: { name: 'Forms sent', hint: 'from your website' },
      visits: { name: 'Website visits', hint: 'from every source' },
      google: { name: 'Google search', hint: 'clicks in search results' },
      maps: { name: 'Google Maps', hint: 'visits from your Business Profile' },
      ai: { name: 'AI recommendations', hint: 'visits from ChatGPT, Perplexity and co.' },
      uptime: { name: 'Website uptime', hint: 'over the last 30 days', unit: '%' },
    },
    sub: { missed: 'from missed calls', tel: 'phone', whatsapp: 'WhatsApp', email: 'email', started: 'started', cta: 'button taps', rate: 'completion', unique: 'unique people', views: 'page views', mobile: 'on a phone', impressions: 'impressions', position: 'average position', ctr: 'CTR', visits: 'visits from Google' },
    locked: 'On the Growth and Pro plans', sample: 'Example numbers. Your real ones appear once the statistics database is connected.', open: 'Details', close: 'Close',
    missing: { enquiries: '', calls: 'The counter is not collecting yet.', forms: 'The counter is not collecting yet.', visits: 'The counter is not collecting yet.', google: 'Search Console is not connected yet.', maps: 'The counter is not collecting yet.', ai: 'The counter is not collecting yet.', uptime: 'Not measured yet.' },
    details: { daily: 'Day by day', sources: 'Where visitors came from', landing: 'First page of the visit', pages: 'Most viewed pages', devices: 'Devices', referrers: 'Websites linking to you', ctas: 'Buttons tapped', callPages: 'Pages people call from', formPages: 'Pages people send the form from', enquirySources: 'Where enquiries came from', queries: 'Searches on Google', searchPages: 'Your pages on Google', ai: 'Which assistant', phrase: 'Search', page: 'Page', clicks: 'Clicks', impr: 'Impressions', pos: 'Position', none: 'Nothing in this period yet.', mapsNote: 'Counts visits from the Website button on your Business Profile. Calls and directions from the profile arrive once the Google Business Profile API is connected.', gscLag: 'Google reports with a 2–3 day delay.', uptimeNote: 'I check your site every hour and fix any outage without you lifting a finger.', aiNote: 'More and more people ask ChatGPT or Perplexity to find a tradesperson. Every visit from here is a recommendation by AI.' },
    quoteTitle: 'This week', quoteBy: 'Written by AI from your numbers', points: 'What happened', tips: 'Worth doing', noQuote: 'Your first weekly analysis arrives on Monday.',
    tabs: { overview: 'Overview', inbox: 'Enquiries', reports: 'Reports' },
    bad: 'This link does not work. Ask Bart for a new one.', err: 'Could not load your numbers. Please try again in a minute.', until: 'data until', day: 'day',
    sources: SOURCES_EN, ai: AI, devices: { mobile: 'Phone', desktop: 'Computer' },
  },
};
