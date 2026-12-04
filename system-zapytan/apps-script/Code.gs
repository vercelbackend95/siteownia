/**
 * Siteownia: lista zapytań w arkuszu Google (część systemu zapytań, zob. system-zapytan/README.md).
 *
 * Co robi:
 *  - doPost: strona (/api/lead, /api/missed-call) wysyła tu każde zapytanie; skrypt dopisuje wiersz albo
 *    uzupełnia istniejący (krok 2 formularza ma to samo Id). Dla nieodebranych połączeń odpowiada, czy wolno
 *    wysłać SMS (nie częściej niż raz na 12 godzin na numer).
 *  - codziennyRaport: rano wysyła Ci maila z listą osób, do których trzeba się odezwać dziś (albo już po terminie).
 *  - poEdycji: gdy zmienisz status na „Zakończone”, prosi klienta o opinię Google (strona wysyła maila przez SES).
 *
 * Instalacja: wklej ten plik w Rozszerzenia → Apps Script, uzupełnij USTAWIENIA w Właściwościach skryptu
 * i uruchom raz funkcję `instaluj`. Szczegóły w README.
 */

var ARKUSZ = 'Zapytania';
var KOLUMNY = ['Data', 'Status', 'Następny kontakt', 'Imię', 'Kontakt', 'Typ kontaktu', 'Potrzeba', 'Firma',
  'Miejscowość', 'Obecna strona', 'Skąd wie', 'Plany', 'Dodatki', 'Wiadomość', 'Źródło', 'Język', 'Notatki',
  'Prośba o opinię', 'Id'];
var STATUSY = ['Nowe', 'Oddzwonić', 'Oferta wysłana', 'Wygrane', 'W realizacji', 'Zakończone', 'Przegrane', 'Spam'];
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

function arkusz_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(ARKUSZ);
  if (!sh) sh = ss.insertSheet(ARKUSZ);
  if (sh.getLastRow() === 0) {
    sh.appendRow(KOLUMNY);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, KOLUMNY.length).setFontWeight('bold');
  }
  return sh;
}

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
    var sh = arkusz_();
    if (lead.step === 'missed-call') return odpowiedz_(nieodebrany_(sh, lead));
    if (lead.step === '2') {
      var wiersz = znajdzId_(sh, lead.id);
      if (wiersz) { uzupelnij_(sh, wiersz, lead); return odpowiedz_({ ok: true, row: wiersz }); }
    }
    sh.appendRow(wierszZ_(lead, 'Nowe', jutro_()));
    return odpowiedz_({ ok: true, row: sh.getLastRow() });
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

/** Codziennie rano: kto czeka na odpowiedź. */
function codziennyRaport() {
  var sh = arkusz_();
  if (sh.getLastRow() < 2) return;
  var dane = sh.getRange(2, 1, sh.getLastRow() - 1, KOLUMNY.length).getValues();
  var koniecDnia = new Date();
  koniecDnia.setHours(23, 59, 59, 999);
  var lista = [];
  dane.forEach(function (r) {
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
  var wiersz = e.range.getRow();
  var komorkaOpinii = sh.getRange(wiersz, kol_('Prośba o opinię'));
  if (komorkaOpinii.getValue()) return;
  var r = sh.getRange(wiersz, 1, 1, KOLUMNY.length).getValues()[0];
  var kontakt = String(r[kol_('Kontakt') - 1]).replace(/^'/, '');
  if (r[kol_('Typ kontaktu') - 1] !== 'e-mail') {
    komorkaOpinii.setValue('brak maila: wyślij link do opinii sam');
    return;
  }
  var odp = UrlFetchApp.fetch(wlasciwosc_('SITE_URL') + '/api/review', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-siteownia-key': wlasciwosc_('INTERNAL_KEY') },
    payload: JSON.stringify({ email: kontakt, name: r[kol_('Imię') - 1], lang: r[kol_('Język') - 1] }),
    muteHttpExceptions: true,
  });
  komorkaOpinii.setValue(odp.getResponseCode() === 200
    ? 'wysłana ' + new Date().toLocaleDateString('pl-PL')
    : 'błąd ' + odp.getResponseCode() + ': ' + odp.getContentText().slice(0, 80));
}

/** Uruchom raz: nagłówki, lista statusów, wyzwalacze (raport o 7:00 i reakcja na zmianę statusu). */
function instaluj() {
  var sh = arkusz_();
  var regula = SpreadsheetApp.newDataValidation().requireValueInList(STATUSY, true).build();
  sh.getRange(2, kol_('Status'), 1000, 1).setDataValidation(regula);
  sh.getRange(2, kol_('Data'), 1000, 1).setNumberFormat('dd.mm.yyyy hh:mm');
  sh.getRange(2, kol_('Następny kontakt'), 1000, 1).setNumberFormat('dd.mm.yyyy');
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('codziennyRaport').timeBased().everyDays(1).atHour(7).inTimezone('Europe/London').create();
  ScriptApp.newTrigger('poEdycji').forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet()).onEdit().create();
}
