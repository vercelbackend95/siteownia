/**
 * Tradesbury: cold mailing B2B (pilot, decyzja Bartka 5.12.2026). Plan i zasady: strategia/11-cold-mailing.md
 *
 * Co robi:
 *  - pobierzFirmy: lista aktywnych spółek (Ltd, LLP) z Companies House po kodach SIC i miejscowościach
 *    (darmowe API, dane na licencji OGL). Tylko spółki: do sole traderów i zwykłych partnerships PECR wymaga zgody.
 *  - uzupelnijZeStron: dla wierszy z wpisaną stroną www szuka adresu e-mail na stronie (tylko w domenie firmy)
 *    i sprawdza stronę (HTTPS, wersja na telefon, rok w stopce, szybkość z PageSpeed). Z wyników proponuje „Hak”,
 *    czyli jedno prawdziwe zdanie o stronie tej firmy. Ty czytasz, poprawiasz i zaznaczasz „Zatwierdź”.
 *  - wyslijPartie (co 20 min w dni robocze 8:30–16:30 czasu UK): wysyła pierwszy mail tylko do zatwierdzonych wierszy
 *    i follow-upy w tym samym wątku (po 4 i po kolejnych 7 dniach), w limicie dziennym z rozgrzewaniem.
 *  - sprawdzOdpowiedzi (co godzinę): odpowiedź zatrzymuje sekwencję i wysyła Ci powiadomienie; „no / stop /
 *    unsubscribe / remove” albo zwrot (bounce) dopisuje adres i domenę do „Wypisani” na zawsze.
 *
 * Bezpieczniki: TRYB_TESTOWY = 'tak' (domyślnie) wysyła wszystko na Twój adres zamiast do firm. Nic nie idzie bez
 * zaznaczonego „Zatwierdź”. Adresy z darmowych skrzynek (gmail, hotmail, outlook, btinternet…) są pomijane, bo to
 * zwykle osoba prywatna, a nie spółka. Jedna firma = jedna domena = jedna sekwencja.
 *
 * Instalacja (ok. 15 min):
 *  1. Nowy arkusz Google na koncie, z którego wysyłasz (NIE na koncie z arkuszem zapytań). Rozszerzenia → Apps Script,
 *     wklej ten plik.
 *  2. Usługi (+) → dodaj „Gmail API” (identyfikator Gmail). Potrzebne do follow-upów w tym samym wątku.
 *  3. Ustawienia projektu → Właściwości skryptu:
 *       CH_KEY        klucz REST z developer.company-information.service.gov.uk (darmowy)
 *       NADAWCA       adres, z którego wysyłasz (np. bartek@tradesbury.uk albo nowy Gmail)
 *       NADAWCA_NAZWA Bartek Jasinski
 *       MOJ_EMAIL     gdzie wysyłać powiadomienia i maile w trybie testowym
 *       ADRES         adres do stopki (Business Names Act), np. "Bournemouth BH1 1AA"
 *       TRYB_TESTOWY  tak  (zmień na: nie, dopiero po Twojej decyzji)
 *       START         data pierwszej prawdziwej wysyłki, RRRR-MM-DD (liczy rozgrzewanie)
 *       LIMIT_MAX     20 (Workspace na domenie), 12 (Gmail)
 *       PSI_KEY       (opcjonalnie) klucz PageSpeed Insights API
 *  4. Uruchom raz `instaluj` i zaakceptuj uprawnienia.
 */

var T_FIRMY = 'Firmy', T_WYPISANI = 'Wypisani', T_SZABLONY = 'Szablony';
var KOL = ['Numer CH', 'Firma', 'Branża', 'Miejscowość', 'Kod', 'Imię', 'Strona www', 'E-mail', 'Skąd e-mail',
  'Hak', 'Wariant', 'Zatwierdź', 'Status', 'Wysłano', 'Ostatni mail', 'Wątek', 'Message-Id', 'Notatki'];
var STATUSY = ['Nowa', 'Brak e-maila', 'Do sprawdzenia', 'Wysłano', 'Follow-up 1', 'Follow-up 2', 'Koniec',
  'Odpowiedź', 'Wypisany', 'Odbity', 'Pominięta'];
var DNI_FU1 = 4, DNI_FU2 = 7;

// SIC → nazwa branży w mailu. Rozszerzaj ostrożnie: jedna branża na raz, żeby wiedzieć, co działa.
var SIC = {
  '43220': 'plumbing and heating', '43210': 'electrical', '43910': 'roofing', '43320': 'joinery',
  '43341': 'painting and decorating', '43330': 'flooring and tiling', '43390': 'building',
  '41202': 'building', '43290': 'installation', '81300': 'landscaping'
};
var MIEJSCOWOSCI = ['Bournemouth', 'Poole', 'Christchurch', 'Ferndown', 'Wimborne', 'Ringwood', 'New Milton'];
var DARMOWE = /@(gmail|googlemail|hotmail|outlook|live|yahoo|ymail|icloud|me|aol|btinternet|sky|talktalk|virginmedia|ntlworld|mail|protonmail)\./i;
var WYPIS = /\b(unsubscribe|remove me|take me off|stop|no thanks|not interested|don'?t email|do not email)\b|^\s*no\b/i;

function P_(k, d) { var v = PropertiesService.getScriptProperties().getProperty(k); return v === null || v === '' ? d : v; }
function arkusz_(n) { return SpreadsheetApp.getActive().getSheetByName(n); }

function instaluj() {
  var ss = SpreadsheetApp.getActive();
  var f = ss.getSheetByName(T_FIRMY) || ss.insertSheet(T_FIRMY);
  if (f.getLastRow() === 0) {
    f.appendRow(KOL); f.setFrozenRows(1);
    var n = 2000;
    f.getRange(2, KOL.indexOf('Zatwierdź') + 1, n).insertCheckboxes();
    f.getRange(2, KOL.indexOf('Status') + 1, n).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(STATUSY).build());
  }
  var w = ss.getSheetByName(T_WYPISANI) || ss.insertSheet(T_WYPISANI);
  if (w.getLastRow() === 0) w.appendRow(['E-mail', 'Domena', 'Data', 'Powód']);
  var s = ss.getSheetByName(T_SZABLONY) || ss.insertSheet(T_SZABLONY);
  if (s.getLastRow() === 0) {
    s.appendRow(['Wariant', 'Temat', 'Mail 1', 'Follow-up 1', 'Follow-up 2']);
    SZABLONY_STARTOWE.forEach(function (r) { s.appendRow(r); });
    s.setFrozenRows(1); s.getRange('B:E').setWrap(true);
  }
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('wyslijPartie').timeBased().everyMinutes(15).create();
  ScriptApp.newTrigger('sprawdzOdpowiedzi').timeBased().everyHours(1).create();
}

/* ---------- 1. Lista firm z Companies House ---------- */

function pobierzFirmy() {
  var key = P_('CH_KEY');
  if (!key) throw new Error('Brak CH_KEY we właściwościach skryptu.');
  var auth = { Authorization: 'Basic ' + Utilities.base64Encode(key + ':') };
  var f = arkusz_(T_FIRMY), dane = f.getDataRange().getValues();
  var znane = {}; dane.slice(1).forEach(function (r) { znane[String(r[0])] = 1; });
  var nowe = 0;
  Object.keys(SIC).forEach(function (sic) {
    MIEJSCOWOSCI.forEach(function (miasto) {
      var url = 'https://api.company-information.service.gov.uk/advanced-search/companies?company_status=active' +
        '&company_type=ltd&company_type=llp&size=200&sic_codes=' + sic + '&location=' + encodeURIComponent(miasto);
      var res = UrlFetchApp.fetch(url, { headers: auth, muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) return;
      (JSON.parse(res.getContentText()).items || []).forEach(function (c) {
        if (znane[c.company_number]) return;
        znane[c.company_number] = 1;
        var a = c.registered_office_address || {};
        f.appendRow([c.company_number, ladnaNazwa_(c.company_name), SIC[sic], a.locality || miasto,
          a.postal_code || '', imieDyrektora_(c.company_number, auth), '', '', '', '', '', false, 'Nowa']);
        nowe++;
        Utilities.sleep(250); // limit CH: 600 zapytań na 5 min
      });
    });
  });
  SpreadsheetApp.getActive().toast('Nowe firmy: ' + nowe + '. Wpisz stronę www przy tych, które chcesz sprawdzić.');
}

/** Imię, gdy firma ma jednego aktywnego dyrektora; inaczej puste (mail zacznie się od „Hi there”). */
function imieDyrektora_(nr, auth) {
  try {
    var r = UrlFetchApp.fetch('https://api.company-information.service.gov.uk/company/' + nr +
      '/officers?register_type=directors', { headers: auth, muteHttpExceptions: true });
    var akt = (JSON.parse(r.getContentText()).items || []).filter(function (o) { return !o.resigned_on && o.officer_role === 'director'; });
    if (akt.length !== 1) return '';
    var czesci = String(akt[0].name).split(','); // "SMITH, John Paul"
    var imie = (czesci[1] || '').trim().split(' ')[0];
    return imie ? imie.charAt(0) + imie.slice(1).toLowerCase() : '';
  } catch (e) { return ''; }
}

function ladnaNazwa_(n) {
  return String(n).toLowerCase().replace(/\b(limited|ltd\.?|llp)\b/g, '').replace(/\s+/g, ' ').trim()
    .replace(/\b\w/g, function (c) { return c.toUpperCase(); });
}

/* ---------- 2. E-mail i „hak” ze strony firmy ---------- */

function uzupelnijZeStron() {
  var f = arkusz_(T_FIRMY), d = f.getDataRange().getValues(), h = d[0];
  var c = function (n) { return h.indexOf(n); };
  var start = Date.now();
  for (var i = 1; i < d.length; i++) {
    if (Date.now() - start > 5 * 60 * 1000) break; // limit 6 min na uruchomienie; uruchom ponownie
    var r = d[i], www = String(r[c('Strona www')]).trim();
    if (!www || r[c('E-mail')] || r[c('Status')] !== 'Nowa') continue;
    if (!/^https?:\/\//.test(www)) www = 'http://' + www;
    var domena = www.replace(/^https?:\/\/(www\.)?/, '').split('/')[0].toLowerCase();
    var wynik = przejrzyjStrone_(www, domena);
    f.getRange(i + 1, c('E-mail') + 1, 1, 3).setValues([[wynik.email, wynik.skad, wynik.hak]]);
    f.getRange(i + 1, c('Status') + 1).setValue(wynik.email ? 'Do sprawdzenia' : 'Brak e-maila');
  }
}

function przejrzyjStrone_(www, domena) {
  var wynik = { email: '', skad: '', hak: '' };
  var https = 'https://' + domena, http = 'http://' + domena;
  var html = pobierz_(https), brakHttps = false, baza = https;
  if (!html) { html = pobierz_(http); baza = http; brakHttps = !!html; }
  if (!html) return wynik;
  var cel = domena.replace(/^www\./, '');
  var strony = [[baza, html], [baza + '/contact', null], [baza + '/contact-us', null]];
  for (var k = 0; k < strony.length && !wynik.email; k++) {
    var t = strony[k][1] || pobierz_(strony[k][0]);
    if (!t) continue;
    var znalezione = (t.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])
      .map(function (e) { return e.toLowerCase(); })
      .filter(function (e) { return e.split('@')[1].replace(/^www\./, '') === cel && !/\.(png|jpe?g|webp|svg|gif)$/.test(e); });
    // Najpierw adres ogólny firmy (nie jest daną osobową), potem imienny.
    znalezione.sort(function (a, b) { return ogolny_(b) - ogolny_(a); });
    if (znalezione.length) { wynik.email = znalezione[0]; wynik.skad = strony[k][0]; }
  }
  wynik.hak = hak_(baza, html, brakHttps);
  return wynik;
}

function pobierz_(u) {
  try {
    var r = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true });
    return r.getResponseCode() === 200 ? r.getContentText() : '';
  } catch (e) { return ''; }
}

function ogolny_(e) { return /^(info|enquiries|enquiry|office|hello|contact|admin|sales|mail|bookings)@/.test(e) ? 1 : 0; }

/** Jedno prawdziwe zdanie o stronie. Tylko z tego, co skrypt naprawdę sprawdził. Ty je czytasz przed zatwierdzeniem. */
function hak_(www, html, brakHttps) {
  if (!html) return '';
  if (!/name=["']viewport["']/i.test(html)) return "it doesn't resize for phones, so you have to pinch and zoom to read it";
  var rok = (html.match(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(20[01]\d|202[0-3])/i) || [])[1];
  if (rok) return 'the footer still says ' + rok + ', which can make people wonder if you\'re still trading';
  if (brakHttps) return 'Chrome shows it as "Not secure" next to the address';
  var psi = P_('PSI_KEY');
  try {
    var u = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&url=' + encodeURIComponent(www) + (psi ? '&key=' + psi : '');
    var j = JSON.parse(UrlFetchApp.fetch(u, { muteHttpExceptions: true }).getContentText());
    var lcp = j.lighthouseResult.audits['largest-contentful-paint'].numericValue / 1000;
    if (lcp >= 5) return 'it takes about ' + Math.round(lcp) + ' seconds to load on a phone';
  } catch (e) { /* bez PageSpeed: bez haka o szybkości */ }
  return '';
}

/* ---------- 3. Wysyłka ---------- */

function wyslijPartie() {
  var teraz = new Date(), tz = 'Europe/London';
  var dzien = Number(Utilities.formatDate(teraz, tz, 'u')), godz = Number(Utilities.formatDate(teraz, tz, 'H.mm').replace('.', '')) ;
  if (dzien > 5 || godz < 830 || godz > 1630) return;
  if (Math.random() < 0.35) return; // nieregularne odstępy, jak przy pisaniu ręcznym

  var lock = LockService.getScriptLock(); if (!lock.tryLock(1000)) return;
  try {
    var f = arkusz_(T_FIRMY), d = f.getDataRange().getValues(), h = d[0];
    var c = function (n) { return h.indexOf(n); };
    var dzis = Utilities.formatDate(teraz, tz, 'yyyy-MM-dd');
    var wyslaneDzis = d.slice(1).filter(function (r) { return r[c('Ostatni mail')] && Utilities.formatDate(new Date(r[c('Ostatni mail')]), tz, 'yyyy-MM-dd') === dzis; }).length;
    if (wyslaneDzis >= limitDzienny_()) return;
    var szablony = wczytajSzablony_(), wypisani = wczytajWypisanych_();

    for (var i = 1; i < d.length; i++) {
      var r = d[i], st = r[c('Status')], email = String(r[c('E-mail')]).trim().toLowerCase();
      if (!email) continue;
      var test = P_('TRYB_TESTOWY', 'tak') !== 'nie';
      if (!test && /TEST/.test(r[c('Notatki')])) continue; // wiersze z prób w trybie testowym nie dostają follow-upów
      var dom = email.split('@')[1];
      if (wypisani.emaile[email] || wypisani.domeny[dom]) { f.getRange(i + 1, c('Status') + 1).setValue('Wypisany'); continue; }
      var krok = null;
      if (st === 'Do sprawdzenia' && r[c('Zatwierdź')] === true) {
        if (DARMOWE.test(email)) { f.getRange(i + 1, c('Status') + 1).setValue('Pominięta'); continue; }
        if (domenaJuzWyslana_(d, c, i, dom)) { f.getRange(i + 1, c('Status') + 1).setValue('Pominięta'); continue; }
        krok = 1;
      } else if (st === 'Wysłano' && dniOd_(r[c('Ostatni mail')]) >= DNI_FU1) krok = 2;
      else if (st === 'Follow-up 1' && dniOd_(r[c('Ostatni mail')]) >= DNI_FU2) krok = 3;
      if (!krok) continue;

      var wariant = r[c('Wariant')] || losujWariant_(szablony, r[c('Hak')]);
      var sz = szablony[wariant]; if (!sz) continue;
      var tresc = wypelnij_(sz[krok], r, c);
      var temat = wypelnij_(sz.temat, r, c);
      var wynik = wyslij_(email, krok === 1 ? temat : 'Re: ' + temat, tresc, krok === 1 ? null : r[c('Wątek')], krok === 1 ? null : r[c('Message-Id')]);
      var nowy = { 1: 'Wysłano', 2: 'Follow-up 1', 3: 'Follow-up 2' }[krok];
      f.getRange(i + 1, c('Wariant') + 1).setValue(wariant);
      f.getRange(i + 1, c('Status') + 1).setValue(nowy);
      f.getRange(i + 1, c('Ostatni mail') + 1).setValue(teraz);
      if (test) f.getRange(i + 1, c('Notatki') + 1).setValue('TEST ' + (r[c('Notatki')] || ''));
      if (krok === 1) {
        f.getRange(i + 1, c('Wysłano') + 1).setValue(teraz);
        f.getRange(i + 1, c('Wątek') + 1, 1, 2).setValues([[wynik.threadId, wynik.messageId]]);
      }
      return; // jeden mail na uruchomienie
    }
    // Po follow-upie 2 i 7 dniach ciszy: koniec sekwencji.
    for (var j = 1; j < d.length; j++)
      if (d[j][c('Status')] === 'Follow-up 2' && dniOd_(d[j][c('Ostatni mail')]) >= DNI_FU2) f.getRange(j + 1, c('Status') + 1).setValue('Koniec');
  } finally { lock.releaseLock(); }
}

/** Rozgrzewanie: tydzień 1: 5/dzień, 2: 10, 3: 15, potem LIMIT_MAX. Follow-upy liczą się do limitu. */
function limitDzienny_() {
  var max = Number(P_('LIMIT_MAX', 12)), start = P_('START');
  if (!start) return 5;
  var tydz = Math.floor(dniOd_(new Date(start)) / 7);
  return Math.min(max, [5, 10, 15][tydz] || max);
}

function dniOd_(d) { return d ? (Date.now() - new Date(d).getTime()) / 86400000 : 0; }

function domenaJuzWyslana_(d, c, i, dom) {
  for (var k = 1; k < d.length; k++) {
    if (k === i) continue;
    var e = String(d[k][c('E-mail')]).toLowerCase();
    if (e.split('@')[1] === dom && ['Do sprawdzenia', 'Nowa', 'Brak e-maila', 'Pominięta'].indexOf(d[k][c('Status')]) < 0) return true;
  }
  return false;
}

function losujWariant_(sz, hak) {
  var w = Object.keys(sz).filter(function (k) { return !/PL/.test(k) && (hak || !/\{hak\}/.test(sz[k][1])); });
  return w[Math.floor(Math.random() * w.length)];
}

function wypelnij_(t, r, c) {
  var imie = String(r[c('Imię')] || '').trim();
  return String(t)
    .replace(/\{imie\}/g, imie || 'there')
    .replace(/\{firma\}/g, r[c('Firma')])
    .replace(/\{miasto\}/g, r[c('Miejscowość')] || 'Dorset')
    .replace(/\{branza\}/g, r[c('Branża')] || 'trades')
    .replace(/\{hak\}/g, r[c('Hak')] || '')
    .replace(/\{cena\}/g, '£49');  // Start ze stroną, ceny startowe (strona/src/data/pricing.ts). Zmień przy PRICE_STAGE.
}

function stopka_() {
  return '\n\nBartek\nTradesbury, websites for trades\ntradesbury.co.uk\n\n' +
    'Bartosz Jasinski, trading as Tradesbury, ' + P_('ADRES', 'Bournemouth') + '. ' +
    'I found this address on your website. If you\'d rather not hear from me, just reply "no" and I won\'t email again. ' +
    'Privacy: tradesbury.co.uk/en/privacy';
}

/** Wysyłka przez Gmail API: plain text, bez śledzenia otwarć, follow-up w tym samym wątku (In-Reply-To). */
function wyslij_(do_, temat, tresc, threadId, inReplyTo) {
  if (P_('TRYB_TESTOWY', 'tak') !== 'nie') { temat = '[TEST do: ' + do_ + '] ' + temat; do_ = P_('MOJ_EMAIL'); threadId = null; inReplyTo = null; }
  var nad = P_('NADAWCA'), nazwa = P_('NADAWCA_NAZWA', 'Bartek');
  var naglowki = ['From: ' + nazwa + ' <' + nad + '>', 'To: ' + do_,
    'Subject: =?UTF-8?B?' + Utilities.base64Encode(temat, Utilities.Charset.UTF_8) + '?=',
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];
  if (inReplyTo) naglowki.push('In-Reply-To: ' + inReplyTo, 'References: ' + inReplyTo);
  var raw = naglowki.join('\r\n') + '\r\n\r\n' + Utilities.base64Encode(tresc + stopka_(), Utilities.Charset.UTF_8);
  var zas = { raw: Utilities.base64EncodeWebSafe(raw) };
  if (threadId) zas.threadId = threadId;
  var m = Gmail.Users.Messages.send(zas, 'me');
  var meta = Gmail.Users.Messages.get('me', m.id, { format: 'metadata', metadataHeaders: ['Message-Id'] });
  var mid = (meta.payload.headers || []).filter(function (x) { return /^message-id$/i.test(x.name); })[0];
  return { threadId: m.threadId, messageId: mid ? mid.value : '' };
}

/* ---------- 4. Odpowiedzi, wypisy, zwroty ---------- */

function sprawdzOdpowiedzi() {
  var f = arkusz_(T_FIRMY), d = f.getDataRange().getValues(), h = d[0];
  var c = function (n) { return h.indexOf(n); };
  var nad = String(P_('NADAWCA')).toLowerCase();
  for (var i = 1; i < d.length; i++) {
    var st = d[i][c('Status')], th = d[i][c('Wątek')];
    if (!th || ['Wysłano', 'Follow-up 1', 'Follow-up 2', 'Koniec'].indexOf(st) < 0) continue;
    var w;
    try { w = Gmail.Users.Threads.get('me', th, { format: 'full' }); } catch (e) { continue; }
    var obce = (w.messages || []).filter(function (m) {
      var od = naglowek_(m, 'From').toLowerCase();
      return od.indexOf(nad) < 0;
    });
    if (!obce.length) continue;
    var ost = obce[obce.length - 1], od = naglowek_(ost, 'From'), tekst = ost.snippet || '';
    var email = String(d[i][c('E-mail')]).toLowerCase();
    if (/mailer-daemon|postmaster/i.test(od)) {
      f.getRange(i + 1, c('Status') + 1).setValue('Odbity'); dopiszWypisanego_(email, false, 'zwrot');
    } else if (WYPIS.test(tekst)) {
      f.getRange(i + 1, c('Status') + 1).setValue('Wypisany'); dopiszWypisanego_(email, true, 'prośba w odpowiedzi');
    } else {
      f.getRange(i + 1, c('Status') + 1).setValue('Odpowiedź');
      MailApp.sendEmail(P_('MOJ_EMAIL'), 'Odpowiedź z cold mailingu: ' + d[i][c('Firma')],
        od + ' napisał(a):\n\n' + tekst + '\n\nOdpowiedz w ciągu 24 godzin. Wiersz ' + (i + 1) + ' w arkuszu.');
    }
  }
}

function naglowek_(m, n) {
  var x = (m.payload.headers || []).filter(function (y) { return y.name.toLowerCase() === n.toLowerCase(); })[0];
  return x ? x.value : '';
}

/** Wypisanie obejmuje całą domenę firmy (prośba dotyczy firmy, nie jednego adresu). Zwrot tylko adres. */
function dopiszWypisanego_(email, calaDomena, powod) {
  arkusz_(T_WYPISANI).appendRow([email, calaDomena ? email.split('@')[1] : '', new Date(), powod]);
}

function wczytajWypisanych_() {
  var e = {}, dm = {};
  arkusz_(T_WYPISANI).getDataRange().getValues().slice(1).forEach(function (r) {
    if (r[0]) e[String(r[0]).toLowerCase()] = 1; if (r[1]) dm[String(r[1]).toLowerCase()] = 1;
  });
  return { emaile: e, domeny: dm };
}

function wczytajSzablony_() {
  var o = {};
  arkusz_(T_SZABLONY).getDataRange().getValues().slice(1).forEach(function (r) {
    if (r[0]) o[r[0]] = { temat: r[1], 1: r[2], 2: r[3], 3: r[4] };
  });
  return o;
}

/** Statystyki w pasku: ile wysłanych i odpowiedzi na wariant. */
function statystyki() {
  var d = arkusz_(T_FIRMY).getDataRange().getValues(), h = d[0], s = {};
  d.slice(1).forEach(function (r) {
    var w = r[h.indexOf('Wariant')], st = r[h.indexOf('Status')]; if (!w) return;
    s[w] = s[w] || { wyslane: 0, odp: 0, wypis: 0 }; s[w].wyslane++;
    if (st === 'Odpowiedź') s[w].odp++; if (st === 'Wypisany') s[w].wypis++;
  });
  var t = Object.keys(s).map(function (w) { return w + ': ' + s[w].wyslane + ' wysł., ' + s[w].odp + ' odp., ' + s[w].wypis + ' wypis.'; }).join(' | ');
  SpreadsheetApp.getActive().toast(t || 'Brak wysyłek', 'Cold mailing', 15);
}

/* Teksty startowe. Po instalacji edytujesz je w zakładce „Szablony”. Pełne uzasadnienie: strategia/11-cold-mailing.md */
var SZABLONY_STARTOWE = [
  ['A', 'website for {firma}',
    'Hi {imie},\n\nI had a look at the {firma} website on my phone and {hak}. I build websites for trades around {miasto}, and I\'d happily do you a new one where you pay nothing until it\'s been live for a month.\n\nWorth a look?',
    'Hi {imie},\n\nJust bumping this in case it got buried. If it helps, I can record a 2-minute video of what I\'d change on your current site, free and no strings. Shall I?',
    'Hi {imie},\n\nI won\'t keep chasing. If the website moves up the list later on, just reply here and I\'ll pick it up.\n\nAll the best with the winter jobs.'],
  ['B', 'quick one about {firma}',
    'Hi {imie},\n\nQuick one: when someone finds {firma} online at 9pm, can they send you a job request in under a minute? I build websites for {branza} businesses that catch those enquiries and drop them straight into your inbox, and the first month is on me.\n\nWant me to show you what that looks like?',
    'Hi {imie},\n\nFollowing up on this. No call needed, I can send a short screen recording showing how it would work for {firma}. Interested?',
    'Hi {imie},\n\nLast one from me. If you ever want a hand with the website or your Google listing, reply to this and I\'ll come back to you within a day.'],
  ['C', '{firma} on Google',
    'Hi {imie},\n\nI\'m Bartek, I run Tradesbury in Bournemouth and build websites and Google listings for local trades. I\'m taking on a few {branza} firms this month: I build the site, you pay nothing until it\'s been live a month, then it\'s {cena}/month with hosting and updates included (6-month minimum, no setup fee).\n\nWould that be useful for {firma}?',
    'Hi {imie},\n\nJust checking this reached you. Happy to answer anything by email, no calls needed.',
    'Hi {imie},\n\nI\'ll leave it here. If the timing\'s better in the new year, just reply and I\'ll pick it up.'],
  ['D', 'your website',
    'Hi {imie},\n\nI was on the {firma} website earlier and {hak}. It\'s usually a quick fix, and I\'d rather mention it than leave it, as it can quietly cost you enquiries.\n\nWant me to send over what I\'d change? It\'s free.',
    'Hi {imie},\n\nFollowing up in case you missed it. The free review still stands, and if you\'d like me to rebuild the site, the first month costs you nothing.',
    'Hi {imie},\n\nNo worries if now isn\'t the time. Reply whenever and I\'ll pick it up.'],
  ['PL', 'strona {firma}',
    'Cześć {imie},\n\nJestem Bartek, robię strony i wizytówki Google dla polskich fachowców w UK, sam, z Bournemouth. Mogę zrobić {firma} nową stronę po angielsku z polską podstroną, a za pierwszy miesiąc nic nie płacisz.\n\nWysłać Ci przykład?',
    'Cześć {imie},\n\nPodbijam, bo pewnie zginęło w skrzynce. Mogę nagrać 2-minutowy filmik, co bym zmienił na obecnej stronie, za darmo. Chcesz?',
    'Cześć {imie},\n\nWięcej nie piszę. Jakby strona wróciła na listę, odpisz tutaj, wrócę w ciągu doby.']
];
