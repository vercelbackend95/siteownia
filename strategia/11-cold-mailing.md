# Cold mailing B2B: pilot (5.12.2026)

**Decyzja Bartka z 5.12.2026:** obok SEO i GEO próbujemy krótkiego, automatycznego cold mailingu do firm. To **pilot** z jasnym końcem (rozdz. 9), nie zmiana całej strategii. Skrypt: [operacje/cold-mailing/Code.gs](../operacje/cold-mailing/Code.gs).

Zasada w jednym zdaniu: **piszemy tylko do spółek (Ltd, LLP), tylko na adres w domenie firmy znaleziony na jej stronie, 5–20 maili dziennie, każdy wiersz zatwierdzasz sam, a „no” wypisuje firmę na zawsze.**

---

## 1. Prawo: co wolno, a czego nie (UK PECR i UK GDPR)

| Odbiorca | Czy wolno bez zgody? | Co robimy |
|---|---|---|
| **Spółka**: Ltd, LLP (*corporate subscriber*) | **tak**, jeśli podajesz, kim jesteś, i adres do wypisania | to jest nasza lista |
| **Sole trader** albo zwykła *partnership* (Anglia, Walia) | **nie**: PECR traktuje ich jak osoby prywatne, potrzebna wcześniejsza zgoda | **nie piszemy**. Lista z Companies House z definicji ich nie zawiera |
| Prywatny adres dyrektora spółki (gmail, hotmail, btinternet…) | ryzykowne: to raczej jego skrzynka, nie spółki | skrypt pomija darmowe skrzynki |

Źródło: [ICO: Business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/).

**Mów wprost: większość fachowców to sole traderzy, więc do większości nie wolno nam pisać.** Cold mailing obejmie mniejszą część rynku: firmy już zarejestrowane jako spółki, zwykle większe (często budowlanka, instalatorzy, firmy elektryczne). To akurat lepsi klienci na plan Wzrost i Pro.

**Co musi mieć każdy mail (skrypt dokleja stopkę sam):**

1. Kim jesteś: „Bartosz Jasinski, trading as Tradesbury” i adres. Sole trader działający pod nazwą firmy musi podać w korespondencji swoje imię i nazwisko oraz adres w UK (Business Names, Companies Act 2006 cz. 41). Może to być adres domowy albo adres do korespondencji (ok. £30–60/rok), **nie** ten sam co w wizytówce Google, bo wizytówka ma adres ukryty.
2. Prosty sposób na wypisanie: „odpisz *no*”. Skrypt wpisuje wtedy całą domenę firmy do zakładki „Wypisani” i nigdy więcej do niej nie pisze.
3. Skąd masz adres i gdzie jest polityka prywatności (UK GDPR art. 14, gdy adres jest imienny, np. john@firma.co.uk).

**UK GDPR.** Adres ogólny (info@, office@) nie jest daną osobową. Imienny jest, więc potrzebna podstawa prawna: **uzasadniony interes** (*legitimate interest*). Krótka ocena (LIA) do trzymania w dokumentach:

> Cel: zaoferować spółce z branży budowlanej usługę związaną z jej działalnością (strona, wizytówka Google). Konieczność: adres jest publicznie podany przez firmę na jej stronie do kontaktów w sprawach firmy; nie da się zaproponować usługi bez jednej wiadomości. Wyważenie: jedna wiadomość i najwyżej dwa przypomnienia, tylko w sprawach firmy, w godzinach pracy, wypisanie jednym słowem i na zawsze, brak śledzenia otwarć, dane (nazwa firmy, adres e-mail, imię dyrektora z Companies House) usuwane 12 miesięcy po ostatnim kontakcie, poza listą wypisanych.

**Przed pierwszym prawdziwym mailem musi być zrobione:**

- [ ] **Opłata ICO** (już w etapie 0; bez niej nie przetwarzamy danych do marketingu).
- [ ] Dopisek w polityce prywatności `/en/privacy` (PL i EN): „Kontakt z firmami: adresy firmowe ze stron internetowych spółek i imiona dyrektorów z Companies House, podstawa: uzasadniony interes, wypisanie: odpowiedź *no*, przechowywanie 12 miesięcy”.
- [ ] Adres do stopki (`ADRES` w skrypcie).
- [ ] Strona `tradesbury.co.uk` publiczna: odbiorca na pewno ją sprawdzi.

**Ryzyko, powiedziane wprost.** Przy 20 mailach dziennie do spółek z wypisaniem ryzyko kary z ICO jest małe: ICO karze zwykle za masowe kampanie i skargi. Ustawa Data (Use and Access) Act 2025 podniosła jednak maksymalne kary za PECR do poziomu UK GDPR, a naruszeniem jest już samo wysłanie maila (także takiego, który nie dotarł). Realne ryzyko na co dzień jest inne: **skargi na spam psują reputację adresu i domeny**, a zirytowany fachowiec może napisać o tym publicznie. Dlatego mało, osobiście, z prawdziwym powodem w treści i z natychmiastowym wypisaniem.

## 2. Skąd brać kontakty (legalnie i w większości automatycznie)

| Źródło | Co daje | Ocena |
|---|---|---|
| **Companies House API** (darmowe, licencja OGL) | aktywne Ltd i LLP po kodzie SIC i miejscowości, adres siedziby, imię dyrektora | **główne źródło.** Skrypt: `pobierzFirmy` |
| **Strona www firmy** | adres e-mail podany przez firmę do kontaktu, a przy okazji powód do napisania (stara, wolna, bez HTTPS) | **jedyne źródło adresów.** Skrypt: `uzupelnijZeStron` |
| Mapy Google (ręcznie) | czy firma ma stronę, jej adres, oceny | tylko do ręcznego sprawdzenia; **nie** budujemy listy z Map (warunki Google zabraniają kopiowania i przechowywania danych z Map) |
| Skrapery Map (Apify itp.), Checkatrade, Facebook, kupione bazy | dużo adresów | **nie**: łamią warunki serwisów, mieszają sole traderów ze spółkami, często prywatne skrzynki |

Kody SIC w skrypcie: 43220 hydraulika i ogrzewanie, 43210 elektryka, 43910 dachy, 43320 stolarka, 43341 malowanie, 43330 podłogi i płytki, 43390 i 41202 budowlanka, 43290 instalacje, 81300 ogrody. Miejscowości na start: Bournemouth, Poole, Christchurch, Ferndown, Wimborne, Ringwood, New Milton. Potem Southampton i reszta Dorset i Hampshire.

**Jeden ręczny krok (ok. 30 s na firmę):** Companies House nie podaje strony www. Wpisujesz ją w kolumnę „Strona www” (wyszukiwanie nazwy firmy). Przy okazji odsiewasz firmy, które mają świetną stronę. Firmy bez strony nie mają zwykle publicznego maila, więc w cold mailingu ich nie ma.

## 3. Z jakiego adresu wysyłać: Gmail czy domena

| | Nowy Gmail (£0) | **Workspace na domenie (£5.90–£7/mies.)** |
|---|---|---|
| Regulamin | Gmail zabrania „unsolicited commercial email”; konto może zostać wyłączone | dozwolone w ramach prawa, bez ryzyka utraty prywatnego konta |
| Wiarygodność u odbiorcy | `bartek.tradesbury@gmail.com` w mailu do spółki wygląda na naciągacza | `bartek@tradesbury.uk` wygląda jak firma, którą jesteś |
| Limit | 500 dziennie w Gmailu, 100 przez skrypt; rozsądnie **do 12** | 1,500 przez skrypt; rozsądnie **do 20–25** |
| Ochrona głównej domeny | nie dotyczy | wysyłka z **tradesbury.uk** (masz ją już, dziś robi tylko przekierowanie), więc ewentualne skargi nie psują `tradesbury.co.uk`, na której stoi poczta i strona |
| Później | trzeba przejść na domenę i rozgrzewać od nowa | ta sama skrzynka zostaje pocztą firmową (punkt z etapu 0) |

**Rekomendacja: Workspace teraz, nie po pierwszym kliencie.** Kosztuje mniej niż jeden miesiąc planu Start, a rozgrzewanie domeny i tak trwa 2–3 tygodnie, czyli tyle, ile zajmie opłata ICO, publikacja strony i budowa listy. Główny adres `bartek@tradesbury.co.uk`, domena `tradesbury.uk` dodana jako domena aliasowa, wysyłka cold mailingu z `bartek@tradesbury.uk`, odpowiedzi trafiają do tej samej skrzynki.

**Jeśli jednak Gmail:** tylko **nowe, osobne konto**, nigdy `vercelbackend95` (na nim stoi arkusz zapytań i cały system zapytań; jego blokada wyłączyłaby formularze). `LIMIT_MAX` = 12.

Ceny: [Google Workspace UK](https://workspace.google.com/intl/en_uk/pricing?region=GB) (Business Starter £5.90 przy umowie rocznej), [Gmail programme policies](https://google.co.uk/intl/en_uk/gmail/about/policy), [limity Apps Script](https://developers.google.com/apps-script/guides/services/quotas).

## 4. Dostarczalność (żeby maile trafiały do skrzynki, nie do spamu)

1. **Domena wysyłkowa:** SPF, DKIM (włączony w panelu Workspace) i DMARC `p=none` z raportami, na `tradesbury.uk` w Cloudflare.
2. **Rozgrzewanie** (skrypt liczy sam od daty `START`): tydzień 1: 5 maili dziennie, tydzień 2: 10, tydzień 3: 15, potem `LIMIT_MAX`. Follow-upy liczą się do limitu. Przez pierwsze dni pisz z tej skrzynki też zwykłe maile do znajomych, którzy odpiszą.
3. **Treść:** sam tekst, bez obrazków, załączników, śledzenia otwarć i linków w treści (jedyny link to adres strony w stopce). Krótko. Temat małymi literami, jak od człowieka.
4. **Rytm:** dni robocze 8:30–16:30 czasu UK, jeden mail na raz w nieregularnych odstępach.
5. **Progi alarmowe:** zwroty powyżej 3% albo choć jedna skarga na spam = stop na tydzień i przegląd listy. Google odrzuca nadawców ze skargami powyżej 0.3%; celujemy w zero.

## 5. Narzędzie: Apps Script w arkuszu Google

Wybór: **własny skrypt w arkuszu** ([Code.gs](../operacje/cold-mailing/Code.gs)), bo arkusze i Apps Script już masz, kosztuje £0, a płatne narzędzia do cold mailingu (Instantly, Lemlist, Smartlead) zaczynają się od ok. $30–60 miesięcznie i są zrobione pod tysiące maili, a nie 20 dziennie. To kilkaset linii w arkuszu, nie platforma, więc zasada 3 („nie budujemy produktów”) zostaje.

**Jak to działa na co dzień:**

```
Companies House ──pobierzFirmy──▶ Firmy (status: Nowa)
Ty: wpisujesz stronę www (30 s/firmę)
uzupelnijZeStron ──▶ e-mail z domeny firmy + „Hak” (status: Do sprawdzenia)
Ty: czytasz hak, poprawiasz, zaznaczasz „Zatwierdź”        ← nic nie wychodzi bez tego
wyslijPartie (co 15 min, dni robocze) ──▶ mail 1 ─4 dni─▶ follow-up 1 ─7 dni─▶ follow-up 2 ─7 dni─▶ Koniec
sprawdzOdpowiedzi (co godzinę): odpowiedź = stop + mail do Ciebie; „no” lub zwrot = Wypisani na zawsze
```

- **Follow-upy idą w tym samym wątku** (jak „Re:” od człowieka), a każda odpowiedź zatrzymuje sekwencję.
- **Tryb testowy** jest domyślnie włączony: wszystko trafia do Ciebie z dopiskiem „[TEST do: …]”. Na prawdziwą wysyłkę przełączasz sam (`TRYB_TESTOWY` = `nie`).
- **Twój czas:** ok. 20–30 minut dziennie (strony www i zatwierdzanie) plus odpowiedzi w 24 godziny.
- Instalacja krok po kroku jest na początku pliku `Code.gs`. Przy wysyłce z domeny dodaj `bartek@tradesbury.uk` jako „Wyślij jako” w ustawieniach Gmaila; przy Workspace z aliasem domeny dzieje się to samo.

## 6. Maile (po angielsku, w tonie Bartka)

Zasady: 2–3 zdania, pierwsza osoba, jeden konkretny powód (hak), jedno pytanie na końcu, odpowiedź mailem (bez „zadzwoń”, bez spotkań). Hak to **jedno prawdziwe zdanie o stronie tej firmy**, które skrypt sprawdził (brak wersji na telefon, stary rok w stopce, brak HTTPS, ładowanie ≥5 s na telefonie). Zanim zatwierdzisz, sprawdź go na telefonie. Nie wysyłamy zdania, które nie jest prawdą.

Stopka (dokleja skrypt):

```
Bartek
Tradesbury, websites for trades
tradesbury.co.uk

Bartosz Jasinski, trading as Tradesbury, [adres]. I found this address on your website. If you'd rather not hear from me, just reply "no" and I won't email again. Privacy: tradesbury.co.uk/en/privacy
```

**A: hak + oferta** · temat: `website for {firma}`
> Hi {imie},
>
> I had a look at the {firma} website on my phone and {hak}. I build websites for trades around {miasto}, and I'd happily do you a new one where you pay nothing until it's been live for a month.
>
> Worth a look?

**B: bez haka, o utraconych zapytaniach** · temat: `quick one about {firma}`
> Hi {imie},
>
> Quick one: when someone finds {firma} online at 9pm, can they send you a job request in under a minute? I build websites for {branza} businesses that catch those enquiries and drop them straight into your inbox, and the first month is on me.
>
> Want me to show you what that looks like?

**C: konkretna oferta z ceną** · temat: `{firma} on Google`
> Hi {imie},
>
> I'm Bartek, I run Tradesbury in Bournemouth and build websites and Google listings for local trades. I'm taking on a few {branza} firms this month: I build the site, you pay nothing until it's been live a month, then it's £49/month with hosting and updates included (6-month minimum, no setup fee).
>
> Would that be useful for {firma}?

**D: darmowa rada zamiast oferty** · temat: `your website`
> Hi {imie},
>
> I was on the {firma} website earlier and {hak}. It's usually a quick fix, and I'd rather mention it than leave it, as it can quietly cost you enquiries.
>
> Want me to send over what I'd change? It's free.

**PL: dla polskich spółek** (gdy dyrektor jest Polakiem; wybierasz ręcznie, wpisując „PL” w kolumnę „Wariant”) · temat: `strona {firma}`
> Cześć {imie},
>
> Jestem Bartek, robię strony i wizytówki Google dla polskich fachowców w UK, sam, z Bournemouth. Mogę zrobić {firma} nową stronę po angielsku z polską podstroną, a za pierwszy miesiąc nic nie płacisz.
>
> Wysłać Ci przykład?

**Follow-up 1** (po 4 dniach, ten sam wątek), np. dla A:
> Hi {imie},
>
> Just bumping this in case it got buried. If it helps, I can record a 2-minute video of what I'd change on your current site, free and no strings. Shall I?

**Follow-up 2** (po kolejnych 7 dniach, ostatni), np. dla A:
> Hi {imie},
>
> I won't keep chasing. If the website moves up the list later on, just reply here and I'll pick it up.
>
> All the best with the winter jobs.

Każdy wariant ma swoje dwa follow-upy w zakładce „Szablony” (edytujesz je w arkuszu). Skrypt losuje A–D (bez haka tylko B i C) i zapisuje wariant, a funkcja `statystyki` pokazuje odpowiedzi na wariant. Po ok. 100 mailach na wariant zostawiamy dwa najlepsze. „Winter jobs” zmienić od marca.

**Odpowiedź na „tak”:** filmik z ekranu 2 min (Loom albo nagrywanie ekranu) z tym, co bym zmienił, i link do `/en/pay-monthly-website`. Dalej jak przy zwykłym zapytaniu (`operacje/checklisty.md`, gotowe odpowiedzi w panelu).

## 7. Oferta „pierwszy miesiąc za darmo”: ocena

Ceny startowe z `strona/src/data/pricing.ts`: Start ze stroną £49/mies. + £49 na start, minimum 6 miesięcy; strona jednorazowo £495.

| | „Strona za darmo” (jak w pomyśle) | **„Nic nie płacisz, dopóki strona nie działa miesiąc”** (rekomendacja) |
|---|---|---|
| Co klient słyszy | darmowa rzecz, czyli mało warta; słowo *free* w zimnym mailu podnosi ryzyko spamu | ryzyko jest po mojej stronie: najpierw efekt, potem płacisz |
| Co oddajesz | stronę wartą £495 | £49 (pierwszy miesiąc) + £49 (opłata startowa) = **£98** i ok. 1 dzień pracy |
| Co zostaje | klient bez zobowiązania może odejść po miesiącu | minimum 6 miesięcy jak w `/en/terms`, czyli co najmniej **5 × £49 = £245**, a średnio ok. 18 miesięcy, czyli ok. £850 |
| Zgodność z prawem (DMCC) | „free” musi być naprawdę za darmo, bez ukrytych opłat | uczciwe, jeśli w ofercie z ceną padają: minimum 6 miesięcy i brak opłaty startowej (wariant C to mówi) |

**Rekomendacja:** oferta na plan Start albo Wzrost ze stroną: **bez opłaty startowej, pierwszy miesiąc od publikacji gratis, polecenie zapłaty (Bacs) ustawione od razu, dalej zwykłe minimum 6 miesięcy.** Ważna tylko dla firm z cold mailingu i tylko dla tylu, ilu zbudujesz (limit 2 w budowie jednocześnie), więc „a few firms this month” jest prawdą. W mailu 1 oferta jest krótko albo wcale (B, D), szczegóły dopiero w rozmowie. Do zrobienia przed startem: jedno zdanie o promocji w `/warunki` i `/en/terms` (pkt o opłatach) i obsługa w panelu (Stripe: opłata startowa £0, pierwsza płatność za miesiąc).

## 8. Czego się spodziewać (szacunek, nie obietnica)

Przy 20 mailach dziennie po rozgrzaniu: ok. 400 firm miesięcznie (z follow-upami ok. 130–150 nowych firm, bo limit obejmuje też przypomnienia). Typowo w niszowym B2B z dobrym powodem w treści odpisuje 3–8%, z tego ok. jedna trzecia jest zainteresowana. To ok. **4–10 rozmów i 1–2 klientów miesięcznie**. Przy drodze do £3,000 (ok. 3 nowych klientów miesięcznie, STRATEGIA rozdz. 2) to może przyspieszyć pierwszy rok, zanim SEO dojrzeje. Pula spółek z tych branż w BCP to kilkaset, więc lokalna lista skończy się po 2–3 miesiącach; potem Hampshire i reszta UK (praca jest zdalna).

## 9. Kolejność i warunki końca pilota

1. Teraz: decyzja o adresie (Workspace czy Gmail), klucz Companies House, arkusz i skrypt w trybie testowym, `pobierzFirmy`.
2. Po D0: strona publiczna, opłata ICO, dopisek w polityce prywatności i warunkach, DNS dla `tradesbury.uk`, start rozgrzewania (`START`).
3. Po 4 tygodniach (ok. 300 maili): przegląd. **Kończymy pilota**, gdy jest choć jedna skarga do ICO albo poważna skarga publiczna, zwroty powyżej 3%, albo po 600 mailach 0 rozmów. Rozszerzamy limit do 25–30, gdy odpowiedzi ≥3% i zero skarg.
