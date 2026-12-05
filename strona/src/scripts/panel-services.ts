// The panel's service table: one row per business (Tradesbury first, then every client), one column per service.
// Every cell is worked out here from what the panel already loads (sheet, monitoring, live checks, switched-on flags),
// so adding a service = one column below. States: ok (works), bad (broken), todo (to set up), off (not in the plan),
// wait (not checked yet). Colour is never the only signal: each state also has a word.

export type CellState = 'ok' | 'bad' | 'todo' | 'off' | 'wait';
export type Cell = { state: CellState; short: string; detail: string; checked?: string };
export type Row = { id: string; name: string; sub: string; own: boolean; cells: Cell[] };

type Client = { id: string; name: string; plan: string; status: string; site: string; withWebsite: boolean; monthly: number; oneOff?: number; notifyEmail: string; contact: string; reviewUrl?: string; inboxLink?: string; billing?: string; payments?: number; lastPaid?: string };
type Enquiry = { client?: string; date: string; status: string; review?: string };
type Monitored = { key: string; ok: boolean; note: string; checked: string; since: string; uptime: number | null; status: number };
type Probe = { label: string; url: string; status: number; ms: number; ok: boolean; error?: string };
export type Flags = { sheet: boolean; ses: boolean; notify: boolean; sms: boolean; ownReview: boolean; cron: boolean; stripe: string; stripeWebhook: boolean; whatsapp: boolean; indexable: boolean };

export type Ctx = {
  source: string; origin: string; flags: Flags | null; clients: Client[]; enquiries: Enquiry[]; monitoring: Monitored[];
  siteProbes: Probe[] | null; clientProbes: Map<string, Probe>; checkedAt: string; ownId: string;
};

export const COLUMNS = [
  { key: 'site', label: 'Strona', hint: 'Czy strona odpowiada teraz i jaka była dostępność przez 7 dni' },
  { key: 'domain', label: 'Domena', hint: 'Własna domena i bezpieczne połączenie' },
  { key: 'form', label: 'Formularz', hint: 'Czy formularz przyjmuje zapytania (sprawdzane co godzinę)' },
  { key: 'leads', label: 'Zapytania', hint: 'Ostatnie zapytanie i liczba z 30 dni' },
  { key: 'mail', label: 'Maile', hint: 'Powiadomienie o zapytaniu i potwierdzenie dla klienta (Amazon SES)' },
  { key: 'sms', label: 'SMS', hint: 'SMS po nieodebranym telefonie' },
  { key: 'whatsapp', label: 'WhatsApp', hint: 'Powiadomienie o zapytaniu na WhatsApp' },
  { key: 'reviews', label: 'Opinie', hint: 'Prośba o opinię po zakończonym zleceniu i jedno przypomnienie' },
  { key: 'inbox', label: 'Skrzynka', hint: 'Skrzynka zapytań klienta i poranna lista (Wzrost, Pro)' },
  { key: 'report', label: 'Raport', hint: 'Raport miesięczny 1. dnia miesiąca' },
  { key: 'pay', label: 'Płatności', hint: 'Polecenie zapłaty w Stripe' },
  { key: 'monitor', label: 'Monitoring', hint: 'Sprawdzanie co godzinę z alertem na maila' },
] as const;

export const STATE_WORD: Record<CellState, string> = { ok: 'działa', bad: 'problem', todo: 'do ustawienia', off: 'poza planem', wait: 'sprawdzam' };

const plural = (n: number, one: string, few: string, many: string) => (n === 1 ? one : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? few : many);
const C = (state: CellState, short: string, detail: string, checked?: string): Cell => ({ state, short, detail, checked });
const DAY = 864e5;
const ago = (iso: string) => {
  const d = Math.floor((Date.now() - +new Date(iso)) / DAY);
  return d <= 0 ? 'dziś' : d === 1 ? 'wczoraj' : `${d} dni temu`;
};
const hostOf = (url: string) => { try { return new URL(url).host; } catch { return ''; } };
const tempHost = (h: string) => /\.(vercel\.app|netlify\.app|pages\.dev|github\.io)$/.test(h) || h.startsWith('localhost');
const MONTHLY = ['Start', 'Wzrost', 'Pro'];
const GROWTH = ['Wzrost', 'Pro'];

function leadsCell(ctx: Ctx, id: string): Cell {
  if (!ctx.flags?.sheet) return C('todo', 'brak arkusza', 'Zapytania trafią do panelu po podłączeniu arkusza (LEAD_WEBHOOK_URL, system-zapytan/README.md, krok 1).');
  const mine = ctx.enquiries.filter((e) => (e.client || ctx.ownId) === id && e.status !== 'Spam' && e.status !== 'Test');
  const month = mine.filter((e) => +new Date(e.date) >= Date.now() - 30 * DAY).length;
  if (!mine.length) return C('ok', 'brak jeszcze', 'Formularz działa, ale nie było jeszcze żadnego zapytania.');
  const last = mine.reduce((a, b) => (+new Date(a.date) > +new Date(b.date) ? a : b));
  return C('ok', `${month} / 30 dni`, `Ostatnie zapytanie: ${ago(last.date)}. W ostatnich 30 dniach: ${month}.`);
}

function monitorCell(ctx: Ctx, key: string, what: string): Cell {
  if (!ctx.flags?.cron) return C('todo', 'wyłączony', 'Monitoring co godzinę ruszy po ustawieniu CRON_SECRET na Vercelu (system-zapytan/README.md, „Monitoring”).');
  const m = ctx.monitoring.find((x) => x.key === key);
  if (!m) return C('wait', 'czeka', `${what}: jeszcze nie było sprawdzenia. Pierwsze w ciągu godziny.`);
  return m.ok
    ? C('ok', m.uptime != null ? `${m.uptime}% / 7 dni` : 'co godzinę', `Sprawdzane co godzinę, alert mailem po 2 błędach z rzędu. Ostatnio: ${ago(m.checked)}.`, m.checked)
    : C('bad', 'alarm', `Ostatnie sprawdzenie nie przeszło (${m.note || 'kod ' + m.status}). Nie działa od ${ago(m.since)}.`, m.checked);
}

function ownRow(ctx: Ctx): Row {
  const f = ctx.flags;
  const p = ctx.siteProbes;
  const pages = p?.filter((x) => !/^\/api\//.test(new URL(x.url).pathname)) || [];
  const down = pages.filter((x) => !x.ok);
  const api = p?.find((x) => /\/api\/lead/.test(x.url));
  const test = ctx.monitoring.find((x) => x.key === 'form-test');
  const host = hostOf(ctx.origin);
  const site = !p ? C('wait', 'sprawdzam', 'Otwieram każdą podstronę…')
    : down.length ? C('bad', `${down.length} nie działa`, `Nie działa: ${down.map((x) => x.label).join(', ')}.`, ctx.checkedAt)
    : C('ok', `${pages.length}/${pages.length}`, `Wszystkie podstrony odpowiadają (${pages.length}).`, ctx.checkedAt);
  const domain = tempHost(host)
    ? C('todo', 'przed D0', `Strona działa pod adresem tymczasowym ${host} z HTTPS. Własna domena po zakupie (etap 0).${f?.indexable ? '' : ' Do D0 strona ma noindex.'}`)
    : ctx.origin.startsWith('https:') ? C('ok', host, `Własna domena z HTTPS.${f?.indexable ? '' : ' Uwaga: strona ma jeszcze noindex (business.ts).'}`) : C('bad', 'bez HTTPS', 'Strona nie działa przez HTTPS.');
  const form = !f?.sheet ? C('todo', 'tylko log', 'Bez arkusza zapytania lądują tylko w logach Vercela. Podłącz LEAD_WEBHOOK_URL.')
    : api && !api.ok ? C('bad', 'API nie działa', `/api/lead odpowiada kodem ${api.status || api.error}.`, ctx.checkedAt)
    : test && !test.ok ? C('bad', 'test nie przeszedł', `Ostatni test formularza: ${test.note}. ${ago(test.checked)}.`, test.checked)
    : C('ok', test ? `test ${ago(test.checked)}` : 'działa', test ? `API odpowiada, cotygodniowy test przeszedł ${ago(test.checked)}.` : 'API odpowiada. Cotygodniowy test (poniedziałek 7:00) ruszy z monitoringiem.', test?.checked);
  return {
    id: ctx.ownId, name: 'Tradesbury', sub: 'Twoja strona', own: true,
    cells: [
      site, domain, form, leadsCell(ctx, ctx.ownId),
      f?.ses && f.notify ? C('ok', 'SES', 'Powiadomienie do Ciebie i potwierdzenie dla klienta idą przez Amazon SES.') : C('todo', 'po domenie', 'Maile przez Amazon SES ruszą po kupnie domeny (README, krok 2). Do tego czasu zapytania są w arkuszu i w panelu.'),
      f?.sms ? C('ok', 'działa', 'SMS po nieodebranym telefonie jest włączony.') : C('todo', 'po numerze UK', 'Wymaga numeru UK i AWS End User Messaging (README, krok 3).'),
      C('todo', 'konto Meta', 'Powiadomienia WhatsApp: krok 5b, po założeniu konta Meta (WhatsApp Cloud API).'),
      f?.ownReview ? C('ok', 'działa', 'Prośba o opinię po statusie „Zakończone”.') : C('todo', 'link + SES', 'Potrzebny link do opinii Google (data/zapytania.ts), SES i LEAD_INTERNAL_KEY.'),
      C('off', 'panel', 'Twoją skrzynką jest ten panel i poranny mail z arkusza.'),
      f?.sheet ? C('ok', 'codziennie 7:00', 'Poranny mail z arkusza z listą osób do odezwania się.') : C('todo', 'brak arkusza', 'Poranny raport wysyła arkusz po podłączeniu.'),
      f?.stripe && f.stripeWebhook ? C('ok', f.stripe === 'live' ? 'na żywo' : 'test', `Stripe podłączony (${f.stripe === 'live' ? 'tryb na żywo' : 'tryb testowy'}).`) : f?.stripe ? C('bad', 'brak webhooka', 'Jest klucz Stripe, ale brak STRIPE_WEBHOOK_SECRET: stany płatności nie będą się zmieniać.') : C('todo', 'konto Stripe', 'Konto Stripe, Bacs, klucz i webhook (klienci/README.md, „Płatności”).'),
      f?.cron ? (test ? C('ok', 'co godzinę', `Monitoring działa. Ostatnie sprawdzenie: ${ago(test.checked)}.`, test.checked) : C('ok', 'co godzinę', 'CRON_SECRET jest ustawiony. Sprawdź w Vercel → Cron Jobs, że zadania są na liście.')) : C('todo', 'CRON_SECRET', 'Ustaw CRON_SECRET na Vercelu (min. 16 znaków).'),
    ],
  };
}

function clientRow(ctx: Ctx, c: Client): Row {
  const f = ctx.flags;
  const monthly = MONTHLY.includes(c.plan) && c.monthly > 0;
  const growth = GROWTH.includes(c.plan) && monthly;
  const host = hostOf(c.site);
  const probe = ctx.clientProbes.get(c.id);
  const mon = ctx.monitoring.find((x) => x.key === `site:${c.id}`);
  const offPlan = (what: string) => C('off', '—', `${what} nie jest w planie ${c.plan}.`);
  const site = !c.site ? (c.plan === 'Wizytówka' ? C('off', 'bez strony', 'Klient ma tylko wizytówkę Google.') : C('todo', 'brak adresu', 'Wpisz adres strony w oknie klienta.'))
    : ctx.source === 'sample' ? C('wait', 'przykład', 'Przykładowe dane: strony nie sprawdzam.')
    : !probe ? C('wait', 'sprawdzam', 'Otwieram stronę…')
    : probe.ok ? C('ok', mon?.uptime != null ? `${mon.uptime}% / 7 dni` : `${probe.ms} ms`, `Odpowiada w ${probe.ms} ms.${mon?.uptime != null ? ` Dostępność z 7 dni: ${mon.uptime}%.` : ''}`, ctx.checkedAt)
    : C('bad', 'nie działa', `Strona nie odpowiada (${probe.error || 'kod ' + probe.status}).`, ctx.checkedAt);
  const domain = !c.site ? C('off', '—', 'Klient nie ma strony.')
    : !c.site.startsWith('https:') ? C('bad', 'bez HTTPS', `${host} nie używa HTTPS. Popraw adres albo certyfikat.`)
    : tempHost(host) ? C('todo', 'adres tymczasowy', `${host} to adres tymczasowy. Podłącz domenę klienta.`)
    : probe && !probe.ok && /certificate|SSL|TLS/i.test(probe.error || '') ? C('bad', 'certyfikat', probe.error || '')
    : C('ok', host, `Własna domena z HTTPS: ${host}.`);
  const form = !c.site ? C('off', '—', 'Bez strony nie ma formularza.') : monitorCell(ctx, `form:${c.id}`, 'Formularz');
  const leads = !c.site ? C('off', '—', 'Bez strony nie ma zapytań z formularza.') : leadsCell(ctx, c.id);
  const mail = !c.site ? C('off', '—', 'Bez strony nie ma powiadomień.')
    : !c.notifyEmail ? C('todo', 'brak e-maila', 'Wpisz „E-mail do zapytań” w oknie klienta.')
    : f?.ses ? C('ok', 'SES', `Zapytania idą na ${c.notifyEmail}, a osoba z formularza dostaje potwierdzenie.`)
    : C('todo', 'po SES', `Maile na ${c.notifyEmail} ruszą po włączeniu Amazon SES. Do tego czasu zapytania są w panelu.`);
  const sms = !growth ? offPlan('SMS po nieodebranym') : C('todo', 'krok 5b', 'SMS po nieodebranym dla klientów: krok 5b (konto AWS, numer Amazon Connect na klienta).');
  const whatsapp = !monthly ? offPlan('WhatsApp') : C('todo', 'krok 5b', 'Powiadomienia WhatsApp: krok 5b, po założeniu konta Meta.');
  const sent = ctx.enquiries.filter((e) => e.client === c.id && e.review && +new Date(e.date) >= Date.now() - 90 * DAY).length;
  const reviews = !monthly ? offPlan('Automatyczne prośby o opinię')
    : !c.reviewUrl ? C('todo', 'brak linku', 'Wpisz „Link do opinii Google” w oknie klienta.')
    : f?.ses ? C('ok', sent ? `${sent} / 90 dni` : 'gotowe', `Status „Job done” wysyła prośbę i jedno przypomnienie po 5 dniach.${sent ? ` Wysłane w 90 dni: ${sent}.` : ''}`)
    : C('todo', 'po SES', 'Link jest. Prośby ruszą po włączeniu Amazon SES.');
  const inbox = !growth ? offPlan('Skrzynka zapytań')
    : c.inboxLink ? C('ok', 'link wysłany?', 'Link do skrzynki jest gotowy (okno klienta → Kopiuj link). Rano klient dostaje listę z arkusza.')
    : C('todo', 'brak linku', 'Zapisz klienta jeszcze raz: link powstaje przy zapisie (wymaga PANEL_PASSWORD).');
  const report = !monthly ? offPlan('Raport miesięczny')
    : !(c.notifyEmail || /@/.test(c.contact)) ? C('todo', 'brak e-maila', 'Raport idzie na „E-mail do zapytań” albo kontakt z adresem e-mail.')
    : f?.cron ? C('ok', '1. dnia', `Raport ${c.plan === 'Start' ? 'podstawowy' : 'pełny'} 1. dnia miesiąca. Podgląd: przycisk „Raport” przy kliencie.`)
    : C('todo', 'CRON_SECRET', 'Raport wysyła Vercel Cron: ustaw CRON_SECRET.');
  const billed = c.monthly > 0 || (c.oneOff || 0) > 0;
  const b = c.billing || '';
  const pay = !f?.stripe ? C('todo', 'konto Stripe', 'Płatności ruszą po podłączeniu Stripe (klienci/README.md, „Płatności”).')
    : !b ? (billed ? C('todo', 'wyślij link', 'Polecenie zapłaty nie jest ustawione. Okno klienta → Kopiuj link do płatności.') : C('off', '—', 'Brak opłat do pobrania.'))
    : /Zaległa/.test(b) ? C('bad', 'zaległa', 'Ostatnia płatność nie przeszła. Stripe ponawia sam; jeśli polecenie anulowano, wyślij link jeszcze raz.')
    : /Anulowane/.test(b) ? C('off', 'anulowane', 'Abonament w Stripe jest zakończony.')
    : /Kończy się/.test(b) ? C('todo', b.replace('Kończy się', 'do').trim(), `Abonament ${b.toLowerCase()}.`)
    : /Opłacone/.test(b) ? C('ok', c.payments ? `${c.payments} ${plural(c.payments, 'opłata', 'opłaty', 'opłat')}` : 'opłacone', `Ostatnia płatność ${c.lastPaid ? ago(c.lastPaid) : 'przeszła'}.`)
    : C('wait', b.toLowerCase(), `Stan w Stripe: ${b}.`);
  const monitor = !c.site ? C('off', '—', 'Bez strony nie ma czego monitorować.') : monitorCell(ctx, `site:${c.id}`, 'Strona');
  return { id: c.id, name: c.name, sub: [c.plan, c.status].filter(Boolean).join(' · '), own: false, cells: [site, domain, form, leads, mail, sms, whatsapp, reviews, inbox, report, pay, monitor] };
}

export function buildRows(ctx: Ctx): Row[] {
  const clients = ctx.clients.filter((c) => c.status !== 'Odszedł').sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  return [ownRow(ctx), ...clients.map((c) => clientRow(ctx, c))];
}
