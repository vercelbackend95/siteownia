/**
 * Siteownia: lista zapytań w arkuszu Google (część systemu zapytań, zob. system-zapytan/README.md).
 *
 * Co robi:
 *  - doPost: strona (/api/lead, /api/missed-call) wysyła tu każde zapytanie; skrypt dopisuje wiersz albo
 *    uzupełnia istniejący (krok 2 formularza ma to samo Id). Gdy zapytanie niesie „notify” (strona bez SES),
 *    od razu wysyła z Twojego Gmaila powiadomienie na podany adres (LEAD_NOTIFY_TO albo ENQUIRY.notifyTo). Dla nieodebranych połączeń odpowiada, czy wolno
 *    wysłać SMS (nie częściej niż raz na 12 godzin na numer).
 *  - codziennyRaport: rano wysyła Ci maila z listą osób, do których trzeba się odezwać dziś (albo już po terminie).
 *  - poEdycji: gdy zmienisz status na „Zakończone”, prosi klienta o opinię Google (strona wysyła maila przez SES).
 *  - panel (strona /panel/): czyta zapytania i klientów, zmienia status, termin i notatki, dodaje klientów
 *    (akcje panel-list, panel-update, panel-client; ten sam klucz SHEET_KEY).
 *  - formularze na stronach klientów (/api/k/lead): akcja client-config podaje dane klienta, a zapytanie
 *    trafia tu z jego id w kolumnie „Klient”. Poranny raport obejmuje tylko moje zapytania.
 *  - monitoring (/api/cron/monitor co godzinę): zakładka „Monitoring” trzyma stan każdej strony i formularza,
 *    „Awarie” to dziennik zmian; mail do Ciebie, gdy coś przestaje działać (2 błędy z rzędu) i gdy wraca.
 *  - skrzynka klienta (/k/skrzynka/, Wzrost i Pro): akcja inbox-list i panel-update z id klienta; rano klient dostaje
 *    listę osób do odezwania się, a 5 dni po prośbie o opinię idzie jedno przypomnienie.
 *  - raport miesięczny: zakładka „Zdarzenia” liczy wyświetlenia i kliknięcia na stronach klientów (form.js),
 *    akcja report-data podaje liczby za miesiąc, send-mail wysyła maila z Twojego Gmaila, dopóki nie ma SES.
 *
 * Jeden arkusz dla wszystkich klientów Siteowni: każde zapytanie ma kolumnę „Klient” (siteownia = moje własne),
 * a zakładka „Klienci” to rejestr klientów. Później te same dane przejdą do bazy (DynamoDB) bez zmian w panelu.
 *
 * Instalacja: wklej ten plik w Rozszerzenia → Apps Script, uzupełnij USTAWIENIA w Właściwościach skryptu
 * i uruchom raz funkcję `instaluj`. Szczegóły w README.
 */

var ARKUSZ = 'Zapytania';
var KOLUMNY = ['Data', 'Status', 'Następny kontakt', 'Imię', 'Kontakt', 'Typ kontaktu', 'Potrzeba', 'Firma',
  'Miejscowość', 'Obecna strona', 'Skąd wie', 'Plany', 'Dodatki', 'Wiadomość', 'Źródło', 'Język', 'Notatki',
  'Prośba o opinię', 'Id', 'Klient'];
var STATUSY = ['Nowe', 'Oddzwonić', 'Oferta wysłana', 'Wygrane', 'W realizacji', 'Zakończone', 'Przegrane', 'Spam', 'Test'];
var KLIENCI = 'Klienci';
var KOLUMNY_KLIENTOW = ['Id', 'Firma', 'Osoba', 'Kontakt', 'Strona', 'Plan', 'Ze stroną', 'Miesięcznie £', 'Jednorazowo £',
  'Od', 'Status', 'Wizytówka Google', 'Notatki', 'Zmieniono', 'E-mail do zapytań', 'Język', 'Link do opinii', 'Link do skrzynki',
  'Płatność', 'Opłaty', 'Ostatnia opłata', 'Stripe klient', 'Stripe subskrypcja'];
// Kolumny płatności zapisuje tylko webhook Stripe (/api/stripe/webhook); zapis klienta z panelu ich nie rusza.
var KOLUMNY_PLATNOSCI = ['Płatność', 'Opłaty', 'Ostatnia opłata', 'Stripe klient', 'Stripe subskrypcja'];
var PLATNOSCI = 'Płatności';
var KOLUMNY_PLATNOSCI_LOG = ['Data', 'Klient', 'Rodzaj', 'Kwota £', 'Id w Stripe', 'Uwagi'];
var ZDARZENIA = 'Zdarzenia';
var KOLUMNY_ZDARZEN = ['Dzień', 'Klient', 'Typ', 'Liczba'];
var MOJ_KLIENT = 'siteownia';
var MONITORING = 'Monitoring';
var KOLUMNY_MONITORINGU = ['Klucz', 'Nazwa', 'Adres', 'Stan', 'Kod', 'Czas ms', 'Uwagi', 'Sprawdzono', 'Stan od',
  'Błędy z rzędu', 'Sprawdzeń 7 dni', 'OK 7 dni', 'Licznik od', 'Alert wysłany'];
var AWARIE = 'Awarie';
var AKTYWNE = ['Nowe', 'Oddzwonić', 'Oferta wysłana'];
var POTRZEBY = { website: 'strona', gbp: 'wizytówka Google', enquiries: 'system zapytań', checkup: 'bezpłatna diagnoza', other: 'inne' };
var PRZERWA_SMS_GODZ = 12;

/* Właściwości skryptu (Ustawienia projektu → Właściwości skryptu):
 *   SHEET_KEY     dowolny długi ciąg; ten sam dopisujesz do LEAD_WEBHOOK_URL jako ?key=...
 *   SITE_URL      np. https://siteownia.co.uk (bez ukośnika na końcu)
 *   INTERNAL_KEY  ta sama wartość co LEAD_INTERNAL_KEY na Vercelu
 *   OWNER_EMAIL   gdzie ma przychodzić poranny raport (domyślnie Twój Gmail)
 */
function wlasciwosc_(nazwa) {
  return PropertiesService.getScriptProperties().getProperty(nazwa) || '';
}

function zakladka_(nazwa, kolumny) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(nazwa);
  if (!sh) sh = ss.insertSheet(nazwa);
  if (sh.getLastRow() === 0) {
    sh.appendRow(kolumny);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, kolumny.length).setFontWeight('bold');
  } else if (sh.getLastColumn() < kolumny.length) {
    // Starszy arkusz bez nowych kolumn (np. „Klient”): dopisz nagłówki na końcu.
    sh.getRange(1, 1, 1, kolumny.length).setValues([kolumny]).setFontWeight('bold');
  }
  return sh;
}

function arkusz_() { return zakladka_(ARKUSZ, KOLUMNY); }
function klienci_() { return zakladka_(KLIENCI, KOLUMNY_KLIENTOW); }

function kol_(nazwa) { return KOLUMNY.indexOf(nazwa) + 1; }

function odpowiedz_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Strona wysyła tu zapytania (POST JSON). */
function doPost(e) {
  var klucz = wlasciwosc_('SHEET_KEY');
  if (!klucz || !e || !e.parameter || e.parameter.key !== klucz) return odpowiedz_({ ok: false, error: 'unauthorized' });
  var lead;
  try { lead = JSON.parse(e.postData.contents); } catch (err) { return odpowiedz_({ ok: false, error: 'bad_json' }); }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (lead.action === 'panel-list') return odpowiedz_(panelLista_());
    if (lead.action === 'panel-update') return odpowiedz_(panelZmiana_(lead));
    if (lead.action === 'panel-client') return odpowiedz_(panelKlient_(lead.client || {}));
    if (lead.action === 'client-config') return odpowiedz_(konfiguracjaKlienta_(lead.id));
    if (lead.action === 'monitor-save') return odpowiedz_(zapiszMonitoring_(lead.results || []));
    if (lead.action === 'event') return odpowiedz_(zdarzenie_(lead));
    if (lead.action === 'inbox-list') return odpowiedz_(skrzynka_(lead.client));
    if (lead.action === 'report-data') return odpowiedz_(daneRaportu_(lead.client, lead.from, lead.to));
    if (lead.action === 'send-mail') return odpowiedz_(wyslijMail_(lead));
    if (lead.action === 'billing-client') return odpowiedz_(klientPelny_(lead.client));
    if (lead.action === 'billing-update') return odpowiedz_(platnosc_(lead));
    var sh = arkusz_();
    if (lead.step === 'missed-call') return odpowiedz_(nieodebrany_(sh, lead));
    if (lead.step === '2') {
      var wiersz = znajdzId_(sh, lead.id);
      if (wiersz) { uzupelnij_(sh, wiersz, lead); return odpowiedz_({ ok: true, row: wiersz, mailed: powiadom_(lead) }); }
    }
    // Test formularza z panelu: osobny status, bez terminu, nie trafia do raportu.
    if (lead.source === 'panel-test') sh.appendRow(wierszZ_(lead, 'Test', ''));
    else sh.appendRow(wierszZ_(lead, 'Nowe', jutro_()));
    return odpowiedz_({ ok: true, row: sh.getLastRow(), mailed: powiadom_(lead) });
  } finally {
    lock.releaseLock();
  }
}

function wierszZ_(lead, status, nastepny) {
  var w = {};
  w['Data'] = new Date(lead.receivedAt || Date.now());
  w['Status'] = status;
  w['Następny kontakt'] = nastepny;
  w['Imię'] = lead.name || '';
  w['Kontakt'] = lead.contact || '';
  w['Typ kontaktu'] = lead.contactKind === 'email' ? 'e-mail' : 'telefon';
  w['Potrzeba'] = POTRZEBY[lead.need] || lead.need || '';
  w['Firma'] = lead.business || '';
  w['Miejscowość'] = lead.town || '';
  w['Obecna strona'] = lead.site || '';
  w['Skąd wie'] = lead.heard || '';
  w['Plany'] = (lead.plans || []).join(', ');
  w['Dodatki'] = (lead.addons || []).join(', ');
  w['Wiadomość'] = lead.message || '';
  w['Źródło'] = lead.source || '';
  w['Język'] = lead.lang || '';
  w['Id'] = lead.id || '';
  w['Klient'] = lead.client || MOJ_KLIENT;
  // Apostrof: arkusz nie zamieni numeru telefonu ani tekstu zaczynającego się od = w formułę.
  return KOLUMNY.map(function (k) {
    var v = w[k] === undefined ? '' : w[k];
    return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
  });
}

function znajdzId_(sh, id) {
  if (!id || sh.getLastRow() < 2) return 0;
  var ids = sh.getRange(2, kol_('Id'), sh.getLastRow() - 1, 1).getValues();
  for (var i = ids.length - 1; i >= 0; i--) if (ids[i][0] === id) return i + 2;
  return 0;
}

/** Krok 2 formularza: dopisuje szczegóły, nie nadpisuje tego, co już jest, a wiadomość dokleja. */
function uzupelnij_(sh, wiersz, lead) {
  var nowe = wierszZ_(lead, '', '');
  var zakres = sh.getRange(wiersz, 1, 1, KOLUMNY.length);
  var stare = zakres.getValues()[0];
  var nie = ['Data', 'Status', 'Następny kontakt', 'Notatki', 'Prośba o opinię', 'Id'];
  for (var i = 0; i < KOLUMNY.length; i++) {
    if (nie.indexOf(KOLUMNY[i]) >= 0 || nowe[i] === '') continue;
    if (KOLUMNY[i] === 'Wiadomość' && stare[i] && stare[i] !== nowe[i]) stare[i] = stare[i] + '\n' + nowe[i];
    else stare[i] = nowe[i];
  }
  zakres.setValues([stare]);
}

/** Nieodebrany telefon: wiersz na liście (albo dopisek do ostatniego) i decyzja, czy wysłać SMS. */
function nieodebrany_(sh, lead) {
  var teraz = Date.now();
  var ostatni = sh.getLastRow();
  if (ostatni >= 2) {
    var dane = sh.getRange(2, 1, ostatni - 1, KOLUMNY.length).getValues();
    for (var i = dane.length - 1; i >= 0; i--) {
      var r = dane[i];
      var kiedy = r[kol_('Data') - 1];
      if (!(kiedy instanceof Date) || teraz - kiedy.getTime() > PRZERWA_SMS_GODZ * 3600 * 1000) break;
      if (String(r[kol_('Kontakt') - 1]).replace(/^'/, '') === lead.contact && r[kol_('Źródło') - 1] === 'missed-call') {
        var komorka = sh.getRange(i + 2, kol_('Notatki'));
        komorka.setValue((komorka.getValue() ? komorka.getValue() + '\n' : '') + 'Kolejny nieodebrany: ' + new Date().toLocaleString('pl-PL'));
        return { ok: true, sendSms: false };
      }
    }
  }
  sh.appendRow(wierszZ_(lead, 'Oddzwonić', new Date()));
  return { ok: true, sendSms: true };
}

function jutro_() {
  var d = new Date();
  d.setDate(d.getDate() + 1);
  return d;
}

/** Codziennie rano: mój raport, listy „do odezwania się” dla klientów (Wzrost, Pro) i przypomnienia o opinii. */
function codziennyRaport() {
  raportMoj_();
  try { raportyKlientow_(); } catch (err) { console.error('raporty klientów: ' + err); }
  try { przypomnieniaOOpinie_(); } catch (err) { console.error('przypomnienia o opinii: ' + err); }
}

function raportMoj_() {
  var sh = arkusz_();
  if (sh.getLastRow() < 2) return;
  var dane = sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues();
  var koniecDnia = new Date();
  koniecDnia.setHours(23, 59, 59, 999);
  var lista = [];
  dane.forEach(function (r) {
    // Raport jest mój: zapytania ze stron klientów trafiają do klientów, nie do mnie.
    var klient = r[kol_('Klient') - 1];
    if (klient && klient !== MOJ_KLIENT) return;
    var status = r[kol_('Status') - 1];
    var termin = r[kol_('Następny kontakt') - 1];
    if (AKTYWNE.indexOf(status) < 0) return;
    if (termin instanceof Date && termin > koniecDnia) return;
    var spoznione = termin instanceof Date && termin < new Date(new Date().setHours(0, 0, 0, 0));
    lista.push((spoznione ? '[po terminie] ' : '') + status + ': ' + (r[kol_('Imię') - 1] || '(bez imienia)') + ', ' +
      String(r[kol_('Kontakt') - 1]).replace(/^'/, '') + (r[kol_('Firma') - 1] ? ' (' + r[kol_('Firma') - 1] + ')' : '') +
      (r[kol_('Potrzeba') - 1] ? ', ' + r[kol_('Potrzeba') - 1] : ''));
  });
  if (!lista.length) return;
  var do_ = wlasciwosc_('OWNER_EMAIL') || Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(do_, 'Dziś do odezwania się: ' + lista.length,
    lista.join('\n') + '\n\nPo rozmowie zmień status albo przesuń „Następny kontakt”.\n' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
}

/** Zmiana statusu na „Zakończone” → prośba o opinię (raz na klienta, tylko gdy kontakt to e-mail). */
function poEdycji(e) {
  if (!e || !e.range) return;
  var sh = e.range.getSheet();
  if (sh.getName() !== ARKUSZ || e.range.getColumn() !== kol_('Status') || e.range.getRow() < 2) return;
  if (e.value !== 'Zakończone') return;
  poprosOOpinie_(sh, e.range.getRow());
}

/** Raz na klienta: mail z prośbą o opinię (przez stronę i SES). Zwraca, co wpisało do kolumny „Prośba o opinię”. */
function poprosOOpinie_(sh, wiersz) {
  var komorkaOpinii = sh.getRange(wiersz, kol_('Prośba o opinię'));
  if (komorkaOpinii.getValue()) return String(komorkaOpinii.getValue());
  var odp0 = wyslijProsbe_(sh, wiersz, false);
  komorkaOpinii.setValue(odp0);
  return odp0;
}

function dzis_() { return Utilities.formatDate(new Date(), 'Europe/London', 'dd.MM.yyyy'); }

/** Wywołuje /api/review dla wiersza (prośba albo jedno przypomnienie). Zwraca tekst do kolumny „Prośba o opinię”. */
function wyslijProsbe_(sh, wiersz, przypomnienie) {
  var r = sh.getRange(wiersz, 1, 1, KOLUMNY.length).getValues()[0];
  var kontakt = String(r[kol_('Kontakt') - 1]).replace(/^'/, '');
  if (r[kol_('Typ kontaktu') - 1] !== 'e-mail') return 'brak maila: wyślij link do opinii sam';
  var odp = UrlFetchApp.fetch(wlasciwosc_('SITE_URL') + '/api/review', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-siteownia-key': wlasciwosc_('INTERNAL_KEY') },
    payload: JSON.stringify({ email: kontakt, name: r[kol_('Imię') - 1], lang: r[kol_('Język') - 1],
      client: tekst_(r[kol_('Klient') - 1]) || MOJ_KLIENT, reminder: !!przypomnienie }),
    muteHttpExceptions: true,
  });
  return odp.getResponseCode() === 200
    ? (przypomnienie ? 'przypomnienie ' : 'wysłana ') + dzis_()
    : 'błąd ' + odp.getResponseCode() + ': ' + odp.getContentText().slice(0, 80);
}

/** Jedno przypomnienie 5 dni po prośbie o opinię (status nadal „Zakończone”). Bez nagród i bez filtrowania (DMCC). */
function przypomnieniaOOpinie_() {
  var sh = arkusz_();
  if (sh.getLastRow() < 2) return;
  var dane = sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues();
  var teraz = new Date();
  dane.forEach(function (r, i) {
    if (r[kol_('Status') - 1] !== 'Zakończone') return;
    var op = String(r[kol_('Prośba o opinię') - 1] || '');
    var m = op.match(/^wysłana (\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!m) return;
    var kiedy = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    if (teraz - kiedy < 5 * 864e5) return;
    var wynik = wyslijProsbe_(sh, i + 2, true);
    sh.getRange(i + 2, kol_('Prośba o opinię')).setValue(op + ', ' + wynik);
  });
}

/** Klienci z planem Wzrost i Pro: rano lista ich zapytań do odezwania się, z linkiem do skrzynki. */
function raportyKlientow_() {
  var klienci = panelLista_().clients.filter(function (c) {
    return c.status === 'Aktywny' && (c.plan === 'Wzrost' || c.plan === 'Pro') && c.notifyEmail;
  });
  if (!klienci.length) return;
  var sh = arkusz_();
  var dane = sh.getLastRow() >= 2 ? sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues() : [];
  var koniecDnia = new Date(); koniecDnia.setHours(23, 59, 59, 999);
  var poczatekDnia = new Date(); poczatekDnia.setHours(0, 0, 0, 0);
  var link = function (k) {
    var kl = klienci_();
    var w = kl.getRange(2, 1, kl.getLastRow() - 1, KOLUMNY_KLIENTOW.length).getValues();
    for (var i = 0; i < w.length; i++) if (w[i][0] === k) return tekst_(w[i][KOLUMNY_KLIENTOW.indexOf('Link do skrzynki')]);
    return '';
  };
  klienci.forEach(function (c) {
    var pl = c.lang === 'pl';
    var lista = [];
    dane.forEach(function (r) {
      if (tekst_(r[kol_('Klient') - 1]) !== c.id || AKTYWNE.indexOf(r[kol_('Status') - 1]) < 0) return;
      var termin = r[kol_('Następny kontakt') - 1];
      if (termin instanceof Date && termin > koniecDnia) return;
      var po = termin instanceof Date && termin < poczatekDnia;
      var status = r[kol_('Status') - 1];
      var etykieta = pl ? status : ({ 'Nowe': 'New', 'Oddzwonić': 'Call back', 'Oferta wysłana': 'Follow up your quote' })[status];
      lista.push((po ? (pl ? '[po terminie] ' : '[overdue] ') : '') + etykieta + ': ' + (tekst_(r[kol_('Imię') - 1]) || '-') + ', ' +
        tekst_(r[kol_('Kontakt') - 1]) + (r[kol_('Potrzeba') - 1] ? ' (' + r[kol_('Potrzeba') - 1] + ')' : ''));
    });
    if (!lista.length) return;
    var l = link(c.id);
    MailApp.sendEmail(c.notifyEmail,
      (pl ? 'Dziś do odezwania się: ' : 'To get back to today: ') + lista.length,
      lista.join('\n') + '\n\n' + (pl ? 'Po rozmowie zmień status albo przesuń termin w swojej skrzynce:' : 'After each call, update the status or move the date in your inbox:') +
      '\n' + (l || wlasciwosc_('SITE_URL')) + '\n\nSiteownia', { name: 'Siteownia' });
  });
}

/** Skrzynka klienta (/k/skrzynka/): jego zapytania, najnowsze najpierw, bez spamu i testów. */
function skrzynka_(klient) {
  if (!klient) return { ok: false, error: 'invalid' };
  var wszystkie = panelLista_();
  var c = wszystkie.clients.filter(function (x) { return x.id === klient; })[0];
  if (!c) return { ok: false, error: 'not_found' };
  var lista = wszystkie.enquiries.filter(function (e) { return e.client === klient && e.status !== 'Spam' && e.status !== 'Test'; })
    .sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 200)
    .map(function (e) { return { id: e.id, date: e.date, status: e.status, next: e.next, name: e.name, contact: e.contact, contactKind: e.contactKind,
      need: e.need, town: e.town, message: e.message, source: e.source, notes: e.notes, review: e.review }; });
  return { ok: true, client: { id: c.id, name: c.name, lang: c.lang, plan: c.plan, status: c.status }, enquiries: lista };
}

/* ---------- Panel (/panel/ na stronie) ---------- */

function iso_(v) { return v instanceof Date ? v.toISOString() : (v ? String(v) : ''); }
function tekst_(v) { return String(v === undefined || v === null ? '' : v).replace(/^'/, ''); }

/** Wiersz zakładki „Klienci” jako obiekt dla panelu. */
function klientZWiersza_(r) {
  var g = function (k) { return r[KOLUMNY_KLIENTOW.indexOf(k)]; };
  var dzien = function (v) { return v instanceof Date ? Utilities.formatDate(v, 'Europe/London', 'yyyy-MM-dd') : tekst_(v); };
  return {
    id: tekst_(g('Id')), name: tekst_(g('Firma')), person: tekst_(g('Osoba')), contact: tekst_(g('Kontakt')), site: tekst_(g('Strona')),
    plan: tekst_(g('Plan')), withWebsite: g('Ze stroną') === true || g('Ze stroną') === 'tak', monthly: Number(g('Miesięcznie £')) || 0,
    oneOff: Number(g('Jednorazowo £')) || 0, since: g('Od') instanceof Date ? Utilities.formatDate(g('Od'), 'Europe/London', 'yyyy-MM-dd') : tekst_(g('Od')),
    status: tekst_(g('Status')), gbp: tekst_(g('Wizytówka Google')), notes: tekst_(g('Notatki')),
    notifyEmail: tekst_(g('E-mail do zapytań')), lang: tekst_(g('Język')) || 'en',
    reviewUrl: tekst_(g('Link do opinii')), inboxLink: tekst_(g('Link do skrzynki')),
    billing: tekst_(g('Płatność')), payments: Number(g('Opłaty')) || 0, lastPaid: dzien(g('Ostatnia opłata')),
    stripeCustomer: tekst_(g('Stripe klient')), stripeSubscription: tekst_(g('Stripe subskrypcja')),
  };
}

/** Wszystkie zapytania i klienci jako JSON dla panelu. */
function panelLista_() {
  var sh = arkusz_();
  var zapytania = [];
  if (sh.getLastRow() >= 2) {
    var dane = sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues();
    dane.forEach(function (r, i) {
      var g = function (k) { return r[kol_(k) - 1]; };
      zapytania.push({
        id: tekst_(g('Id')) || 'r' + (i + 2), client: tekst_(g('Klient')) || MOJ_KLIENT,
        date: iso_(g('Data')), status: tekst_(g('Status')), next: iso_(g('Następny kontakt')),
        name: tekst_(g('Imię')), contact: tekst_(g('Kontakt')), contactKind: tekst_(g('Typ kontaktu')), need: tekst_(g('Potrzeba')),
        business: tekst_(g('Firma')), town: tekst_(g('Miejscowość')), site: tekst_(g('Obecna strona')), heard: tekst_(g('Skąd wie')),
        plans: tekst_(g('Plany')), addons: tekst_(g('Dodatki')), message: tekst_(g('Wiadomość')), source: tekst_(g('Źródło')),
        lang: tekst_(g('Język')), notes: tekst_(g('Notatki')), review: tekst_(g('Prośba o opinię')),
      });
    });
  }
  var kl = klienci_();
  var klienci = [];
  if (kl.getLastRow() >= 2) {
    kl.getRange(2, 1, kl.getLastRow() - 1, KOLUMNY_KLIENTOW.length).getValues().forEach(function (r) {
      if (r[0] || r[1]) klienci.push(klientZWiersza_(r));
    });
  }
  return { ok: true, enquiries: zapytania, clients: klienci, monitoring: monitoringLista_() };
}

/** Zmiana jednego zapytania z panelu: status, następny kontakt (rrrr-mm-dd), notatka. */
function panelZmiana_(z) {
  var sh = arkusz_();
  var wiersz = /^r\d+$/.test(String(z.id)) ? Number(String(z.id).slice(1)) : znajdzId_(sh, z.id);
  if (!wiersz || wiersz < 2 || wiersz > sh.getLastRow()) return { ok: false, error: 'not_found' };
  // Skrzynka klienta zmienia tylko jego zapytania.
  if (z.client && (tekst_(sh.getRange(wiersz, kol_('Klient')).getValue()) || MOJ_KLIENT) !== z.client) return { ok: false, error: 'not_found' };
  // Oferta wysłana bez terminu: follow-up za 3 dni.
  if (z.status === 'Oferta wysłana' && z.next === undefined) {
    var za3 = new Date(); za3.setDate(za3.getDate() + 3);
    z.next = Utilities.formatDate(za3, 'Europe/London', 'yyyy-MM-dd');
  }
  var wynik = { ok: true };
  if (z.next !== undefined) {
    var p = String(z.next).split('-');
    sh.getRange(wiersz, kol_('Następny kontakt')).setValue(z.next ? new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])) : '');
  }
  if (z.note) {
    var n = sh.getRange(wiersz, kol_('Notatki'));
    n.setValue((n.getValue() ? n.getValue() + '\n' : '') + new Date().toLocaleDateString('pl-PL') + ': ' + String(z.note).slice(0, 1000));
  }
  if (z.status && STATUSY.indexOf(z.status) >= 0) {
    var s = sh.getRange(wiersz, kol_('Status'));
    var bylo = s.getValue();
    s.setValue(z.status);
    // Zmiana ze skryptu nie uruchamia wyzwalacza poEdycji, więc prośbę o opinię wysyłamy tutaj.
    if (z.status === 'Zakończone' && bylo !== 'Zakończone') wynik.review = poprosOOpinie_(sh, wiersz);
  }
  return wynik;
}

/* ---------- Monitoring ---------- */

function monitoring_() { return zakladka_(MONITORING, KOLUMNY_MONITORINGU); }
function km_(nazwa) { return KOLUMNY_MONITORINGU.indexOf(nazwa); }

/** Wyniki jednego sprawdzenia: aktualizuje stan, liczniki tygodnia, dziennik awarii i wysyła mail przy zmianie. */
function zapiszMonitoring_(wyniki) {
  var sh = monitoring_();
  var teraz = new Date();
  var dane = sh.getLastRow() >= 2 ? sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY_MONITORINGU.length).getValues() : [];
  var indeks = {};
  dane.forEach(function (r, i) { indeks[r[0]] = i; });
  var padly = [], wrocily = [];
  wyniki.forEach(function (w) {
    var i = indeks[w.key];
    var r = i === undefined ? KOLUMNY_MONITORINGU.map(function () { return ''; }) : dane[i];
    var stan = w.ok ? 'OK' : 'BŁĄD';
    if (r[km_('Stan')] !== stan) r[km_('Stan od')] = teraz;
    var od = r[km_('Licznik od')];
    if (!(od instanceof Date) || teraz - od > 7 * 864e5) { r[km_('Licznik od')] = teraz; r[km_('Sprawdzeń 7 dni')] = 0; r[km_('OK 7 dni')] = 0; }
    r[km_('Sprawdzeń 7 dni')] = Number(r[km_('Sprawdzeń 7 dni')] || 0) + 1;
    if (w.ok) r[km_('OK 7 dni')] = Number(r[km_('OK 7 dni')] || 0) + 1;
    r[km_('Błędy z rzędu')] = w.ok ? 0 : Number(r[km_('Błędy z rzędu')] || 0) + 1;
    r[km_('Klucz')] = w.key; r[km_('Nazwa')] = w.label; r[km_('Adres')] = w.url; r[km_('Stan')] = stan;
    r[km_('Kod')] = w.status; r[km_('Czas ms')] = w.ms; r[km_('Uwagi')] = String(w.note || '').slice(0, 300); r[km_('Sprawdzono')] = teraz;
    // Test formularza idzie raz w tygodniu, więc alarmuje od razu; strony po 2 błędach z rzędu.
    var prog = String(w.key).indexOf('form-test') === 0 ? 1 : 2;
    if (!w.ok && r[km_('Błędy z rzędu')] >= prog && !r[km_('Alert wysłany')]) { r[km_('Alert wysłany')] = 'tak'; padly.push(w); }
    if (w.ok && r[km_('Alert wysłany')]) { r[km_('Alert wysłany')] = ''; wrocily.push(w); }
    if (i === undefined) { dane.push(r); indeks[w.key] = dane.length - 1; } else dane[i] = r;
  });
  if (dane.length) sh.getRange(2, 1, dane.length, KOLUMNY_MONITORINGU.length).setValues(dane);
  if (padly.length || wrocily.length) {
    var aw = zakladka_(AWARIE, ['Data', 'Zdarzenie', 'Nazwa', 'Adres', 'Uwagi']);
    padly.forEach(function (w) { aw.appendRow([teraz, 'nie działa', w.label, w.url, w.note || '']); });
    wrocily.forEach(function (w) { aw.appendRow([teraz, 'znowu działa', w.label, w.url, '']); });
    var linie = padly.map(function (w) { return 'NIE DZIAŁA: ' + w.label + ' (' + w.url + '): ' + (w.note || 'kod ' + w.status); })
      .concat(wrocily.map(function (w) { return 'Znowu działa: ' + w.label + ' (' + w.url + ')'; }));
    var do_ = wlasciwosc_('OWNER_EMAIL') || Session.getEffectiveUser().getEmail();
    MailApp.sendEmail(do_, (padly.length ? 'Awaria: ' + padly[0].label + (padly.length > 1 ? ' i ' + (padly.length - 1) + ' więcej' : '') : 'Znowu działa: ' + wrocily[0].label),
      linie.join('\n') + '\n\nPanel: ' + wlasciwosc_('SITE_URL') + '/panel/');
  }
  return { ok: true, alerts: padly.length + wrocily.length };
}

function monitoringLista_() {
  var sh = monitoring_();
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY_MONITORINGU.length).getValues().map(function (r) {
    var spr = Number(r[km_('Sprawdzeń 7 dni')]) || 0;
    return {
      key: tekst_(r[km_('Klucz')]), label: tekst_(r[km_('Nazwa')]), url: tekst_(r[km_('Adres')]), ok: r[km_('Stan')] === 'OK',
      status: Number(r[km_('Kod')]) || 0, ms: Number(r[km_('Czas ms')]) || 0, note: tekst_(r[km_('Uwagi')]),
      checked: iso_(r[km_('Sprawdzono')]), since: iso_(r[km_('Stan od')]),
      uptime: spr ? Math.round((Number(r[km_('OK 7 dni')]) || 0) / spr * 1000) / 10 : null,
    };
  });
}

/* ---------- Statystyki stron klientów i raport miesięczny ---------- */

/** Jedno zdarzenie ze strony klienta (wyświetlenie, kliknięcie w telefon, WhatsApp, e-mail): +1 w wierszu dnia. */
function zdarzenie_(z) {
  var typy = ['view', 'tel', 'whatsapp', 'email'];
  if (!z.client || typy.indexOf(z.type) < 0) return { ok: false, error: 'invalid' };
  var sh = zakladka_(ZDARZENIA, KOLUMNY_ZDARZEN);
  var dzien = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd');
  var ostatni = sh.getLastRow();
  // Dzisiejsze wiersze są na końcu: wystarczy przejrzeć ostatnie 300.
  var od = Math.max(2, ostatni - 299);
  if (ostatni >= 2) {
    var dane = sh.getRange(od, 1, ostatni - od + 1, 4).getValues();
    for (var i = dane.length - 1; i >= 0; i--) {
      var d = dane[i][0] instanceof Date ? Utilities.formatDate(dane[i][0], 'Europe/London', 'yyyy-MM-dd') : String(dane[i][0]);
      if (d < dzien) break;
      if (d === dzien && dane[i][1] === z.client && dane[i][2] === z.type) {
        sh.getRange(od + i, 4).setValue(Number(dane[i][3] || 0) + 1);
        return { ok: true };
      }
    }
  }
  sh.appendRow([dzien, z.client, z.type, 1]);
  return { ok: true };
}

/** Liczby do raportu klienta za okres [from, to) (rrrr-mm-dd): zdarzenia, zapytania, awarie, prośby o opinię. */
function daneRaportu_(klient, from, to) {
  var wynik = { ok: true, events: { view: 0, tel: 0, whatsapp: 0, email: 0 }, enquiries: [], incidents: 0, reviews: 0 };
  var dzien_ = function (v) { return v instanceof Date ? Utilities.formatDate(v, 'Europe/London', 'yyyy-MM-dd') : String(v || ''); };
  var ev = zakladka_(ZDARZENIA, KOLUMNY_ZDARZEN);
  if (ev.getLastRow() >= 2) ev.getRange(2, 1, ev.getLastRow() - 1, 4).getValues().forEach(function (r) {
    var d = dzien_(r[0]);
    if (r[1] === klient && d >= from && d < to && wynik.events[r[2]] !== undefined) wynik.events[r[2]] += Number(r[3]) || 0;
  });
  var sh = arkusz_();
  if (sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues().forEach(function (r) {
    if (tekst_(r[kol_('Klient') - 1]) !== klient) return;
    var d = dzien_(r[kol_('Data') - 1]);
    var status = r[kol_('Status') - 1];
    if (d < from || d >= to || status === 'Spam' || status === 'Test') return;
    wynik.enquiries.push({ date: d, source: tekst_(r[kol_('Źródło') - 1]), status: tekst_(status), kind: tekst_(r[kol_('Typ kontaktu') - 1]) });
    if (String(r[kol_('Prośba o opinię') - 1]).indexOf('wysłana') === 0) wynik.reviews++;
  });
  var aw = zakladka_(AWARIE, ['Data', 'Zdarzenie', 'Nazwa', 'Adres', 'Uwagi']);
  var klienci = panelLista_().clients.filter(function (c) { return c.id === klient; });
  if (klienci.length && aw.getLastRow() >= 2) aw.getRange(2, 1, aw.getLastRow() - 1, 4).getValues().forEach(function (r) {
    var d = dzien_(r[0]);
    if (r[1] === 'nie działa' && r[3] === klienci[0].site && d >= from && d < to) wynik.incidents++;
  });
  return wynik;
}

/** Powiadomienie o nowym zapytaniu (lead.notify ze strony: to, subject, text, replyTo), z Twojego Gmaila.
 *  Błąd maila nie psuje zapisu wiersza: zapytanie i tak jest w arkuszu. */
function powiadom_(lead) {
  var n = lead.notify;
  if (!n || !n.to || !n.subject || lead.source === 'panel-test') return false;
  try {
    var opcje = { name: n.fromName || 'Tradesbury: zapytania' };
    if (n.replyTo) opcje.replyTo = n.replyTo;
    MailApp.sendEmail(n.to, n.subject, n.text || '', opcje);
    return true;
  } catch (err) {
    console.error('Powiadomienie nie wyszło: ' + err);
    return false;
  }
}

/** Mail z Twojego Gmaila (MailApp), gdy SES jeszcze nie działa. Limit Google: ok. 100 maili dziennie.
 *  to: 'owner' oznacza Ciebie (OWNER_EMAIL, a bez niej Twój Gmail). */
function wyslijMail_(m) {
  if (m.to === 'owner') m.to = wlasciwosc_('OWNER_EMAIL') || Session.getEffectiveUser().getEmail();
  if (!m.to || !m.subject) return { ok: false, error: 'invalid' };
  var opcje = { name: m.fromName || 'Siteownia' };
  if (m.html) opcje.htmlBody = m.html;
  if (m.replyTo) opcje.replyTo = m.replyTo;
  MailApp.sendEmail(m.to, m.subject, m.text || '', opcje);
  return { ok: true };
}

/** Dane klienta dla wspólnego formularza (/api/k/lead): nazwa, strona, status, gdzie wysłać zapytanie. */
function konfiguracjaKlienta_(id) {
  var sh = klienci_();
  if (!id || sh.getLastRow() < 2) return { ok: false, error: 'not_found' };
  var dane = sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY_KLIENTOW.length).getValues();
  for (var i = 0; i < dane.length; i++) {
    var r = dane[i];
    var g = function (k) { return tekst_(r[KOLUMNY_KLIENTOW.indexOf(k)]); };
    if (g('Id') === id) return { ok: true, client: { id: id, name: g('Firma'), site: g('Strona'), status: g('Status'), notifyEmail: g('E-mail do zapytań'),
      reviewUrl: g('Link do opinii'), lang: g('Język') || 'en', plan: g('Plan') } };
  }
  return { ok: false, error: 'not_found' };
}

/** Dodanie (bez id) albo zmiana klienta w zakładce „Klienci”. */
function panelKlient_(k) {
  var sh = klienci_();
  var id = k.id || Utilities.getUuid();
  var wiersz = 0;
  if (k.id && sh.getLastRow() >= 2) {
    var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) if (ids[i][0] === k.id) { wiersz = i + 2; break; }
  }
  var w = {
    'Id': id, 'Firma': k.name || '', 'Osoba': k.person || '', 'Kontakt': k.contact || '', 'Strona': k.site || '', 'Plan': k.plan || '',
    'Ze stroną': k.withWebsite ? 'tak' : 'nie', 'Miesięcznie £': Number(k.monthly) || 0, 'Jednorazowo £': Number(k.oneOff) || 0,
    'Od': k.since || '', 'Status': k.status || '', 'Wizytówka Google': k.gbp || '', 'Notatki': k.notes || '', 'Zmieniono': new Date(),
    'E-mail do zapytań': k.notifyEmail || '', 'Język': k.lang === 'pl' ? 'pl' : 'en',
    'Link do opinii': k.reviewUrl || '', 'Link do skrzynki': k.inboxLink || '',
  };
  // Płatności zostają takie, jak zapisał je Stripe.
  var stare = wiersz ? sh.getRange(wiersz, 1, 1, KOLUMNY_KLIENTOW.length).getValues()[0] : [];
  KOLUMNY_PLATNOSCI.forEach(function (c) { w[c] = wiersz ? stare[KOLUMNY_KLIENTOW.indexOf(c)] : ''; });
  var wartosci = KOLUMNY_KLIENTOW.map(function (c) {
    var v = w[c];
    return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
  });
  if (wiersz) sh.getRange(wiersz, 1, 1, wartosci.length).setValues([wartosci]);
  else sh.appendRow(wartosci);
  return { ok: true, id: id };
}

/* ---------- Płatności (Stripe) ---------- */

function wierszKlienta_(sh, id) {
  if (!id || sh.getLastRow() < 2) return 0;
  var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (tekst_(ids[i][0]) === id) return i + 2;
  return 0;
}

/** Jeden klient ze wszystkimi kolumnami (strona płatności, webhook Stripe). */
function klientPelny_(id) {
  var sh = klienci_();
  var w = wierszKlienta_(sh, id);
  if (!w) return { ok: false, error: 'not_found' };
  return { ok: true, client: klientZWiersza_(sh.getRange(w, 1, 1, KOLUMNY_KLIENTOW.length).getValues()[0]) };
}

/** Zapis z webhooka Stripe: stan płatności, id w Stripe, jedna płatność w zakładce „Płatności” (każde id tylko raz),
 *  po przejęciu strony: „Ze stroną” = nie i nowa kwota. Odpowiada liczbą opłat abonamentu klienta. */
function platnosc_(z) {
  var sh = klienci_();
  var w = wierszKlienta_(sh, z.client);
  if (!w) return { ok: false, error: 'not_found' };
  var kol = function (n) { return KOLUMNY_KLIENTOW.indexOf(n) + 1; };
  var log = zakladka_(PLATNOSCI, KOLUMNY_PLATNOSCI_LOG);
  var wpisy = log.getLastRow() >= 2 ? log.getRange(2, 1, log.getLastRow() - 1, KOLUMNY_PLATNOSCI_LOG.length).getValues() : [];
  var powtorka = false;
  if (z.payment && z.payment.id) {
    powtorka = wpisy.some(function (r) { return tekst_(r[4]) === z.payment.id; });
    if (!powtorka) {
      var wpis = [new Date(), z.client, z.payment.kind || '', Number(z.payment.amount) || 0, z.payment.id, String(z.payment.note || '').slice(0, 300)];
      log.appendRow(wpis);
      wpisy.push(wpis);
      if (z.payment.kind === 'opłata' || z.payment.kind === 'jednorazowa') sh.getRange(w, kol('Ostatnia opłata')).setValue(new Date());
    }
  }
  var oplaty = wpisy.filter(function (r) { return tekst_(r[1]) === z.client && r[2] === 'opłata'; }).length;
  sh.getRange(w, kol('Opłaty')).setValue(oplaty);
  if (z.status && !(powtorka && z.payment)) sh.getRange(w, kol('Płatność')).setValue(String(z.status).slice(0, 60));
  if (z.customer) sh.getRange(w, kol('Stripe klient')).setValue(String(z.customer));
  if (z.subscription) sh.getRange(w, kol('Stripe subskrypcja')).setValue(String(z.subscription));
  if (z.withWebsite === false) sh.getRange(w, kol('Ze stroną')).setValue('nie');
  if (typeof z.monthly === 'number') sh.getRange(w, kol('Miesięcznie £')).setValue(z.monthly);
  sh.getRange(w, kol('Zmieniono')).setValue(new Date());
  return { ok: true, payments: oplaty, duplicate: powtorka };
}

/** Uruchom raz: nagłówki, lista statusów, wyzwalacze (raport o 7:00 i reakcja na zmianę statusu). */
function instaluj() {
  klienci_();
  monitoring_();
  var sh = arkusz_();
  var regula = SpreadsheetApp.newDataValidation().requireValueInList(STATUSY, true).build();
  sh.getRange(2, kol_('Status'), 1000, 1).setDataValidation(regula);
  sh.getRange(2, kol_('Data'), 1000, 1).setNumberFormat('dd.mm.yyyy hh:mm');
  sh.getRange(2, kol_('Następny kontakt'), 1000, 1).setNumberFormat('dd.mm.yyyy');
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('codziennyRaport').timeBased().everyDays(1).atHour(7).inTimezone('Europe/London').create();
  ScriptApp.newTrigger('poEdycji').forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet()).onEdit().create();
}
