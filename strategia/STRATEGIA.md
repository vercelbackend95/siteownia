# Siteownia: strategia główna

**Wersja 1.2, 3 grudnia 2026.** To jest nadrzędny dokument firmy: co robimy, jak zdobywamy klientów i co budujemy, w jakiej kolejności. Pozostałe pliki w `strategia/` to szczegółowe załączniki (lista na końcu). Gdy któryś z nich mówi coś innego, obowiązuje ten plik, w sprawie oferty i cen [09-katalog-uslug.md](09-katalog-uslug.md), a w sprawie budowy strony głównej [10-strona-glowna.md](10-strona-glowna.md).

Powstał z naszej strategii z 1–3 grudnia (research, dane z Porter Metrics) i z planu przygotowanego w ChatGPT (kopia: [archiwum/chatgpt-master-plan-2026-12-03.md](../archiwum/chatgpt-master-plan-2026-12-03.md)). Co z niego zostało, a co zmieniłem, opisuje rozdział 12.

**Zmiany w wersji 1.1:** pracujesz sam jako sole trader (bez wspólnika, bez podziału ról); spotkania z klientami w BCP potwierdzone; weryfikacja wizytówki bez naklejek z logo; harmonogram liczony od dnia D0 (domena i telefon), bo budowa idzie szybciej niż zakładałem.

**Zmiany w wersji 1.2:** ceny startowe niższe od docelowych (szybcy pierwsi klienci i opinie); kontakt przede wszystkim przez formularz i wiadomości, nie telefon, bo masz drugą pracę; na stronie głównej sekcja przykładowych projektów ma na razie karty zastępcze, a same przykładowe strony powstają później (etap 4); wizytówka Google jest w cenie strony, sama wizytówka kosztuje £99; Pro ma jawną cenę; instrukcja budowy strony głównej w osobnym pliku [10](10-strona-glowna.md).

---

## 1. Firma w jednym akapicie

**Siteownia Web Design** to jednoosobowe studio z Bournemouth, prowadzone przez Bartka jako sole trader. Małym firmom w UK, przede wszystkim fachowcom (hydraulikom, budowlańcom, elektrykom, dekarzom), daje trzy rzeczy w jednym miesięcznym abonamencie: **stronę, widoczność w Google i system, który łapie każde zapytanie** (od nieodebranego telefonu po prośbę o opinię). Obsługa po polsku albo po angielsku, strony klientów po angielsku. Kontakt przede wszystkim przez formularz i wiadomości (odpowiedź w 24 godziny), spotkania na miejscu w BCP (Bournemouth, Christchurch, Poole) po umówieniu, zdalnie w całym UK. Domena, wizytówka Google i strona należą do klienta.

- **Trzy filary:** Strona · Google · Zapytania.
- **Dwie grupy klientów, jedna marka:** polskie firmy w UK (obsługa po polsku) oraz brytyjscy fachowcy i małe firmy, także lokalnie w BCP.
- **Jeden kanał pozyskiwania:** SEO i GEO, czyli Google, Mapy Google, katalogi, YouTube i odpowiedzi AI. Bez reklam, telefonów i postów w grupach. Wyjątek od 5.12.2026: pilot krótkiego cold mailingu do spółek (Ltd, LLP), opisany w [11-cold-mailing.md](11-cold-mailing.md).

## 2. Cel i matematyka

| | |
|---|---|
| **Cel** | **£1,000+ przychodu miesięcznie w maju 2027**, w większości z abonamentów |
| Jak | 10–12 klientów w abonamencie (na cenach startowych średnio ok. £75, po przełączeniu cen £90+) + 1–2 usługi jednorazowe miesięcznie |
| Ile zapytań | ok. 6–8 miesięcznie od lutego, przy sprzedaży w 25–35% rozmów |
| Wąskie gardło | **popyt z Google**, nie czas budowy. Indeksacji, weryfikacji wizytówki i opinii nie przyspieszy szybsze budowanie |
| Najważniejszy wskaźnik po starcie | odejścia z abonamentu (cel: poniżej 2% miesięcznie) |

Dlatego cała strategia stoi na jednej zasadzie: **najpierw rzeczy, które zaczynają „dojrzewać” w Google, dopiero potem wszystko inne.** Każdy dzień między gotową stroną a kupnem domeny to dzień, w którym zegar Google jeszcze nie ruszył.

### Droga do £3,000 miesięcznie (policzone 5.12.2026)

Cel Bartka z 5.12 to **£3,000 miesięcznie**. Tabela wyżej (£1,000 w maju 2027) to pierwszy przystanek, nie meta. Ceny z `strona/src/data/pricing.ts`.

**Ile klientów:**

| Pozycja | Założenie | Kwota |
|---|---|---|
| Średni abonament | mieszanka 35% Start, 50% Wzrost, 15% Pro (ze stroną); pierwsi klienci na cenach startowych (£49 / £89 / £149, średnio ok. £84), kolejni na docelowych (£59 / £119 / £179, średnio ok. £107); po 12 opłatach −£20 | **ok. £95** |
| Abonamenty | **26 klientów** × £95 | £2,470 |
| Jednorazowe | ok. 3 nowe abonamenty × opłata startowa £99 + 1–2 sprzedaże jednorazowe miesięcznie (przywrócenie wizytówki £149, sama wizytówka £99, dodatki) | ok. £500 |
| **Razem** | | **ok. £3,000** |

**Ile zapytań i ruchu:**

| Etap lejka | Założenie | Miesięcznie |
|---|---|---|
| Nowi klienci | 26 klientów w ok. 12 miesięcy przy odejściach 2%/mies. | **ok. 3** |
| Zapytania | sprzedaż w 30% zapytań | **ok. 10** |
| Wejścia na strony ofertowe | 3% wejść kończy się zapytaniem (poradniki: 0.5–1%) | **ok. 300** ofertowych + ruch z poradników |
| Pozycje | średnio ok. 8% kliknięć z wyświetleń (miks pozycji 1–10, AI Overviews zabierają część) | top 5 na ok. połowie fraz ofertowych |

**Czy popyt wystarczy?** Frazy ofertowe, na które celujemy (pay monthly, branże, *local seo services*, Bournemouth i Poole, zawieszona wizytówka), to razem ok. **8,000 wyszukiwań miesięcznie w Google UK** (research, rozdz. 1–7). Przy 8% kliknięć to ok. 640 wejść i ok. 19 zapytań, czyli dwa razy tyle, ile trzeba. Popyt jest; ograniczeniem jest czas dojrzewania nowej domeny i liczba opinii.

**Skąd 10 zapytań (szacunek docelowy):**

| Źródło | Zapytania / mies. |
|---|---|
| Strony usług i branż EN (pay monthly, plumbers, construction, electricians, local SEO) | 4–5 |
| Wizytówka Google i Mapy (Bournemouth, Poole) + ChatGPT na pytania lokalne | 2–3 |
| Poradniki i narzędzia (koszt strony, zawieszona wizytówka, link do opinii) | 1–2 |
| Polskie strony | 1–2 |

**Kiedy (szacunek, przy D0 w grudniu 2026):**

| Koniec | Klienci w abonamencie | Przychód / mies. |
|---|---|---|
| maja 2027 | 10–12 | £1,000–£1,400 (tabela rozdz. 9) |
| września 2027 | 17–20 | £1,800–£2,300 |
| grudnia 2027 | 24–28 | **£2,600–£3,200** |

Realnie £3,000 to **koniec 2027**, nie wiosna. Szybciej da się tylko przez sprzedaże jednorazowe ogólnokrajowe (przywrócenie zawieszonej wizytówki: 1,300 wyszukiwań/mies., konkurencja bierze £250, my £149, bez spotkania) i przez wcześniejsze przejście na ceny docelowe. Dwa sezony do wykorzystania: *pay monthly* ma szczyt w styczniu i lutym (1,300/mies.), pytania o koszt strony w AI w grudniu–marcu (ok. 3,500/mies. na dwóch głównych frazach).

## 3. Zasady, których nie zmieniamy

1. **Pozyskujemy klientów przez SEO i GEO.** Katalogi, profile, opinie, YouTube i odpowiedzi dla dziennikarzy (Featured, Qwoted) to część SEO i GEO, nie osobny kanał sprzedaży. Jedyny wyjątek to pilot cold mailingu B2B (decyzja 3 w rozdz. 11): tylko spółki, tylko adresy firmowe ze stron firm, do 20 maili dziennie, z wypisaniem.
2. **Najpierw widoczność, potem zaplecze.** Kolejność każdego tygodnia: to, co przynosi zapytania (strony, wizytówka, profile, filmy, odpowiedzi na zapytania), potem cała reszta.
3. **Nie budujemy produktów.** Żadnego kreatora stron, własnego CRM, panelu klienta, systemu SMS ani platformy automatyzacji. Używamy gotowych narzędzi (Stripe, Cal.com, Tally, AWS SES i SMS, n8n lub Make, Google Sheets, Tradify, Jobber). Wewnętrzne zaplecze (szablon Astro, komponenty, checklisty) jest dozwolone, bo przyspiesza dostarczanie.
4. **Maksymalnie 1 dzień w tygodniu na infrastrukturę.** Każda godzina ponad to wymaga odpowiedzi na pytanie: „który klient za to zapłaci w tym miesiącu?”.
5. **Jakość ponad liczbę stron.** Jedna strona na usługę i intencję, bez kopii z podmienioną nazwą miasta lub branży. Każda nowa strona ma coś, czego nie wygeneruje szablon: dane, cenę, przykład, zdjęcie, film. Szybkie budowanie nie może zamienić się w masową publikację (Google karze ją jako *scaled content abuse*).
6. **Jawne ceny, bez VAT, w tytule i na stronie.** Jeden cennik w PL i EN, w jednym pliku danych.
7. **Własność po stronie klienta.** Domena, wizytówka i analityka od pierwszego dnia na koncie klienta; bez 12-miesięcznej pułapki.
8. **Strony klientów po angielsku.** Strona Siteowni po polsku (`/`) i po angielsku (`/en/`), pisana osobno, nie tłumaczona maszynowo.
9. **Uczciwy marketing.** Nie gwarantujemy pozycji w Google ani w Mapach, cytowań w AI, liczby zapytań, usunięcia opinii ani zachowania pozycji po migracji. Nie publikujemy zmyślonych opinii, klientów, wyników ani realizacji. Projekty demonstracyjne podpisujemy jako przykładowe.
10. **Zgodność z prawem UK:** UK GDPR i opłata ICO, PECR (SMS-y tylko transakcyjne), DMCC (opinie bez nagród i bez filtrowania), umowa B2B z klauzulą powierzenia danych.

**Pięć pytań przed każdym zadaniem** (z planu ChatGPT, zostają):

1. Czy to pomaga zdobyć widoczność albo zapytanie?
2. Czy pomaga dostarczyć i rozliczyć usługę?
3. Czy rozwiązuje problem, który już wystąpił?
4. Czy da się to zrobić gotowym narzędziem?
5. Czy to ważniejsze niż publikacja kolejnej strony albo płatny projekt?

## 4. Oferta (skrót)

Pełny zakres, ceny, dodatki i 54 usługi: [09-katalog-uslug.md](09-katalog-uslug.md). **Ceny startowe** obowiązują od startu; gdy będzie 5 klientów w abonamencie i 5 opinii Google, nowi klienci płacą ceny docelowe, a klienci ze startu zachowują swoje.

| | Start | **Wzrost** | Pro |
|---|---|---|---|
| Ze stroną, startowo (+ £49 na start, min. 6 mies.) | £49/mies. | **£89/mies.** | £149/mies. |
| Bez strony, startowo (30 dni wypowiedzenia) | £29/mies. | £69/mies. | £129/mies. |
| Docelowo ze stroną / bez strony (+ £99 na start) | £59 / £39 | £119 / £99 | £179 / £159 |
| Co dostaje klient | strona, hosting, SEO od podstaw, wizytówka Google, zestaw opinii, formularze z automatyczną odpowiedzią, pomiar, raport | + SMS po nieodebranym telefonie, skrzynka zapytań, przypomnienia i follow-upy, automatyczne prośby o opinię, prowadzenie wizytówki, 1 podstrona/mies. | + odbieranie telefonów przez AI (do 100 min/mies.), połączenie z programem do zleceń, porządki w katalogach |

Jednorazowo: Strona £495 (docelowo £695), **z wizytówką Google w cenie**. Sama wizytówka Google, bez strony: £99. Dodatki wybierane przez klienta (poczta firmowa, przywrócenie wizytówki, karty QR, formularz wyceny, płatności, rezerwacje). Po 12 opłatach strona jest klienta, a abonament spada o £20.

## 5. Silnik pozyskiwania klientów: SEO i GEO

Siedem źródeł zapytań, w kolejności, w jakiej zaczynają działać:

| # | Źródło | Kiedy daje efekt (szacunek) | Co robimy | Szczegóły |
|---|---|---|---|---|
| 1 | **Wizytówka Google (Mapy)**: profil obszaru usług z Bournemouth | 2–8 tygodni po weryfikacji, rośnie z opiniami | założenie w dniu D0, kategoria „Web designer”, opinie 1–2 tygodniowo, wpis co tydzień | [03-seo.md](03-seo.md) |
| 2 | **Polskie frazy** (KD 4–8, puste wyniki) | od kilku tygodni do 3 miesięcy | strona główna PL, cennik, wizytówka, tworzenie stron, poradniki | [03](03-seo.md), [08](08-mapa-fraz-seo.md) |
| 3 | **Strony usług i branż EN** (*pay monthly*, plumbers, construction, electricians, local SEO) | 2–6 miesięcy | jedna mocna strona na intencję, cena w tytule, przykład z branży | rozdział 7, [09](09-katalog-uslug.md) |
| 4 | **Poradniki i narzędzia** (koszt strony, Checkatrade, zawieszona wizytówka, link do opinii + QR) | 1–4 miesiące; dają linki i cytaty w AI | odpowiedź w pierwszym akapicie, liczby ze źródłem, data aktualizacji | [04-geo.md](04-geo.md) |
| 5 | **Profile i katalogi** (Bing Places, Apple, Clutch, Sortlist, Yell, polskie katalogi) | od razu jako sygnał zaufania; źródło dla ChatGPT i Copilota | identyczne dane firmy co do znaku | [03](03-seo.md), [04](04-geo.md) |
| 6 | **YouTube** (po polsku i po angielsku) | 1–3 miesiące; YouTube to 4. źródło w brytyjskich AI Overviews dla hydraulików | 2 filmy na start, potem 1 tygodniowo | [04](04-geo.md) |
| 7 | **Odpowiedzi AI** (ChatGPT, Gemini, Perplexity, Copilot, Claude) | 2–5 miesięcy | wszystko wyżej + porównania ofert + `llms.txt` + otwarte roboty AI + 20 promptów co tydzień | [04](04-geo.md) |

**Kluczowe dane z Portera** (Google UK, 3.12.2026; pełne tabele: [popyt-uslugi](../research/notatki/popyt-uslugi-2026-12-03.md)):

- *pay monthly website* 880/mies. (KD 10); *web design bournemouth* 720 (KD 22); *local seo services* 1,000 (KD 7); *website cost uk* 480 (KD 5).
- Branże: *website for plumbers* 390, *web design for construction companies* 390, *web design for tradesmen* 320, *seo for plumbers* 260, *website for electricians* 210.
- Wizytówka i opinie: *google business profile suspended* 1,300 (KD 7), *google review link* 1,600 (KD 5), *google review qr code* 1,000 (KD 8).
- Platformy z leadami: *checkatrade cost* 590, *checkatrade alternative* 210.
- Po polsku: *strony internetowe uk* 320.

### Kanały tylko internetowe poza samymi stronami (priorytet, 5.12.2026)

Wszystkie są przychodzące: klient znajduje Tradesbury sam. Żadnych telefonów, wizyt, zimnych wiadomości ani reklam.

| Priorytet | Kanał | Co konkretnie | Dlaczego | Koszt |
|---|---|---|---|---|
| **1** | **Darmowe narzędzia jako magnes** | generator linku do opinii Google + kod QR (już #7 w etapie 5); później kalkulator „ile kosztuje moja strona” wbudowany w `/en/website-cost-uk` i kalkulator „Checkatrade vs własna strona” | frazy narzędziowe mają duży popyt i niską trudność (*google review link* 1,600 KD 5, *google review qr code* 1,000 KD 8); narzędzie zbiera linki i cytaty w AI; użytkownik to fachowiec, czyli klient | 1 dzień na narzędzie |
| **2** | **Własne dane, które inni cytują** | „UK trades website prices 2026”: jawne ceny ok. 30 firm robiących strony dla fachowców, tabela, aktualizacja co kwartał | ChatGPT jako pierwsze źródło cytuje właśnie „survey” cen (5.12); dane zdobywają linki bez proszenia o nie | 1 dzień + 1 h na kwartał |
| **3** | **Katalogi i porównywarki agencji** | Clutch, Sortlist, DesignRush, GoodFirms, Bark (sam profil, bez kupowania leadów), Yell, FreeIndex, Trustpilot; identyczne dane firmy | AI czyta te profile (ChatGPT pobiera dane m.in. z katalogów i Binga); dają opinie poza Google | £0, 1 dzień |
| **4** | **Programy partnerskie programów dla fachowców** | Tradify (programy „Consultants & Implementers” i „Affiliates”, formularz online, nagroda za poleconego), katalog partnerów Jobbera (sekcja „Digital Marketing”), ServiceM8 | to wpis w katalogu, w którym fachowcy sami szukają pomocy; to nie sprzedaż bezpośrednia. Pasuje do planu Pro (połączenie z programem do zleceń) | £0, formularze |
| **5** | **YouTube** | krótkie nagrania ekranu: „wizytówka zawieszona: co zrobić”, „ile kosztuje strona w 2026”, „jak dodać link do opinii” | YouTube to 4. najczęściej cytowane źródło w brytyjskich AI Overviews dla fachowców; film osadzony na stronie wzmacnia obie | 2–3 h na film |
| **6** | **Odpowiedzi dla dziennikarzy** | Featured, Qwoted: 1–2 odpowiedzi tygodniowo na pytania o strony, Google, małe firmy | wzmianki o marce w mediach mają najsilniejszą korelację z cytowaniami w AI | 30 min tygodniowo |
| **7** | **Strony z danych zamiast masowych** | nowe branże i miasta tylko, gdy Search Console pokaże wyświetlenia (etap 8); każda z własnym przykładem i ceną | masowe strony „branża × miasto” Google karze (*scaled content abuse*); dane z 5.12 pokazują, że małe miasta mają 10–50 wyszukiwań | w ramach etapu 7–8 |
| 8 | Fora i Reddit (decyzja Bartka) | odpowiedzi na pytania o strony i Google na forach dla fachowców i małych firm, z podpisem, bez linków w treści | AI cytuje fora, ale w teście 5.12 ChatGPT nie zacytował żadnego; zasada 1 wyklucza posty w grupach, więc to tylko za zgodą | 1 h tygodniowo |
| 9 | Program poleceń klientów | miesiąc gratis za poleconego (etap 9) | najtańszy klient, ale dopiero od 5–10 zadowolonych klientów | £ za miesiąc abonamentu |

**Czego nie robimy mimo pokusy:** kupowanie leadów (Bark, Checkatrade), reklamy Google, zimne maile poza pilotem z [11-cold-mailing.md](11-cold-mailing.md) (żadnych do sole traderów, kupionych baz ani adresów ze skraperów), posty w grupach na Facebooku, kupowanie linków, masowe strony miast.

## 6. Praca w pojedynkę

Pracujesz sam, więc kolejność musi chronić to, co najważniejsze:

| Zasada | Dlaczego |
|---|---|
| **Formularz zamiast telefonu** | masz drugą pracę i często nie odbierzesz. Strona prowadzi do formularza i wiadomości, zapytanie zapisuje się od razu, klient dostaje automatyczne potwierdzenie, a nieodebrane połączenie wysyła SMS z linkiem do formularza |
| **Najpierw odpowiedź na zapytanie**, potem cokolwiek innego | oferta wysłana w 24 h ma dwa razy większą szansę; na stronie obiecujesz „odpowiadam w ciągu 24 godzin”, bo to dotrzymasz także w dniu drugiej pracy |
| **Pisanie i budowanie w osobnych blokach** | budowa idzie szybko, a wąskim gardłem będzie pisanie treści z danymi. Rano piszesz, po południu wdrażasz |
| **Claude Code jako pomocnik**, nie autor | szkice treści, kod, testy, przeglądy SEO; każda strona przechodzi Twoją redakcję i ma prawdziwe dane |
| **Gotowe narzędzia zamiast obsługi ręcznej** | automatyczne potwierdzenia, SMS po nieodebranym telefonie i przypomnienia z etapu 4 pracują, gdy jesteś na spotkaniu |
| **Limit klientów jednocześnie w budowie: 2** | przy jednej osobie z drugą pracą powyżej tego cierpi termin 7 dni i odpowiedzi na zapytania; kolejka z datą startu zamiast odmowy. Limit podniesiesz, gdy zobaczysz realny czas budowy |

---

## 7. Etapy: od dziś do skali

**D0** to dzień, w którym masz domenę `siteownia.co.uk` i brytyjski numer telefonu. Od niego liczymy harmonogram, bo od niego zależy wszystko w Google. Strony możesz budować przed D0, ale opublikować dopiero po nim. Etapy zachodzą na siebie, a każdy ma warunek ukończenia.

### Przegląd

| Etap | Nazwa | Start | Ile pracy (szac.) | Warunek ukończenia |
|---|---|---|---|---|
| 0 | Formalności | dziś → D0 | 1 dzień | sole trader w HMRC, domena, telefon, poczta, ICO |
| 1 | Fundament widoczności | D0 | 1 dzień | wizytówka zgłoszona, domena w Search Console i Bing, profile marki |
| 2 | Strona Siteowni v1 | budowa przed D0, publikacja D0+1 | 3–5 dni | strona główna PL/EN (z kartami zastępczymi przykładów), pozostałe strony z listy opublikowane i zgłoszone do indeksacji |
| 3 | Gotowość sprzedażowa | równolegle z 2 | 1 dzień | można przyjąć zapytanie, wysłać ofertę, podpisać umowę, przyjąć zaliczkę |
| 4 | Dowody i system zapytań na sobie | D0+2 | 2–3 dni | system zapytań działa na Twoim numerze i formularzu, 3–5 opinii, 2 filmy |
| 5 | Treści fazy 2 i katalogi | D0+3 | ok. 4 tygodnie | ok. 30 stron, 8–12 katalogów, pomiar AI, 2–4 filmy |
| 6 | Pierwsi klienci i dostarczanie | od pierwszego zapytania | 12–25 h na klienta | strona klienta 7 dni od treści, raport miesięczny wysłany |
| 7 | Skala treści i GEO | luty – marzec | stale | ok. 45 stron, 10+ opinii, porównania ofert, pierwsze wzmianki w AI |
| 8 | Optymalizacja na danych | od lutego, co miesiąc | 2 h/mies. | stały, comiesięczny cykl decyzji |
| 9 | Rozszerzenie oferty | po 10 klientach w abonamencie albo w maju | wg usługi | Pro z AI, integracje, decyzja o reklamach dla klientów |
| 10 | Skalowanie | 30–40 klientów w abonamencie | — | podwykonawcy, standaryzacja |

### Etap 0: Formalności (do D0)

**Cel:** móc legalnie sprzedawać i mieć wszystko, czego wymaga wizytówka Google.

1. [ ] Rejestracja sole tradera w HMRC (Self Assessment). Na fakturach i w stopce: „Siteownia Web Design is a trading name of [Imię Nazwisko]”.
2. [ ] Domeny: `siteownia.co.uk` (główna), przekierowania `siteownia.uk`, `sajtownia.co.uk`, `sajtownia.pl`; zabezpieczenie `siteownia.pl` i `.com` ([07](07-nazwa-marki.md)).
3. [ ] Brytyjski numer telefonu z WhatsApp Business: ten sam wszędzie, na zawsze.
4. [ ] Poczta na domenie (SPF, DKIM, DMARC).
5. [ ] Opłata ICO, Tier 1 (£52, albo £47 przy Direct Debit). Musi być opłacona przed uruchomieniem formularza.
6. [ ] Dowody do weryfikacji wideo wizytówki. **Bez naklejek z logo:** 1–2 wydrukowane dokumenty z nazwą „Siteownia Web Design” (faktura, oferta albo umowa z domowej drukarki) plus zalogowany panel domeny lub poczty na ekranie. Wizytówki papierowe opcjonalnie (ok. £15, przydadzą się na spotkaniach w BCP).
7. [ ] Konta `@siteownia`: Facebook, Instagram, YouTube, LinkedIn (firma i Ty).
8. [ ] Arkusz „Dane firmy”: nazwa, telefon, e-mail, obszar, godziny, opis 750 znaków PL i EN. Z niego kopiujesz do każdego profilu, żeby dane były identyczne co do znaku.
9. [x] Ceny: startowe przyjęte 3.12 ([09](09-katalog-uslug.md), rozdział 4).

**Nie teraz:** rejestracja znaku towarowego (wystarczy sprawdzenie w UK IPO), Ltd, ubezpieczenie PI (po pierwszym kliencie).

### Etap 1: Fundament widoczności (D0, 1 dzień)

**Cel:** uruchomić zegary, których nie da się przyspieszyć: weryfikację wizytówki i indeksację domeny.

1. [ ] Wizytówka Google: profil obszaru usług z Bournemouth, ukryty adres domowy, obszar BCP, Dorset, Southampton, New Forest; kategoria „Web designer”; nazwa „Siteownia Web Design”. Na stronie i w profilu piszesz, że spotykasz się z klientami na miejscu w BCP (to warunek Google dla profilu obszaru usług).
2. [ ] Weryfikacja wideo: ulica i okolica → wydruki z nazwą firmy i stanowisko pracy → zalogowany panel domeny lub poczty. Szczegóły w [03-seo.md](03-seo.md).
3. [ ] Search Console i Bing Webmaster Tools przez rekord DNS dla całej domeny, jeszcze przed publikacją strony.
4. [ ] Bing Places i Apple Business Connect (Bing to źródło dla ChatGPT i Copilota).
5. [ ] Profile społecznościowe uzupełnione tymi samymi danymi i linkiem do strony.
6. [ ] Lista dotychczasowych klientów (barberzy, krawcowa, inni). Prośba o opinię Google i zgodę na portfolio wysyłasz, gdy wizytówka jest zweryfikowana.

### Etap 2: Strona Siteowni v1 (budowa przed D0, publikacja D0+1)

**Cel:** strona, która od pierwszego dnia zamienia wejście z Google, Map i AI w rozmowę. Strona główna i strony z tabeli w indeksie przed szczytem *pay monthly* (styczeń–marzec).

Stan na 3.12: w `strona/` jest wcześniejsza koncepcja strony głównej (Astro, Vercel Pro) ze starą ofertą. **Pierwszy krok budowy: strona główna `/` i `/en/` (sekcja przykładów na razie z kartami zastępczymi) i polityka prywatności według [10-strona-glowna.md](10-strona-glowna.md).** Ten plik jest jedyną instrukcją dla Claude Code; wygląd wybiera Claude Code ze skillami projektowymi. Potem pozostałe strony z tabeli, każda dopiero, gdy ma prawdziwą treść.

**Strony (kolejność budowy):**

| # | PL | EN | Fraza / zadanie |
|---|---|---|---|
| 1 | `/` | `/en/` | strony internetowe uk 320 / web design for small business 720; trzy filary, 10 problemów, plany |
| 2 | `/cennik` | `/en/pricing` | jedyne źródło prawdy o cenach, dodatki, warunki |
| 3 | — | `/en/pay-monthly-website` | 880 (KD 10); szczyt w styczniu, musi być w indeksie przed świętami |
| 4 | — | `/en/web-design-bournemouth` | 720 (KD 22); strona docelowa wizytówki, spotkania na miejscu |
| 5 | `/wizytowka-google` | `/en/google-business-profile-setup` | sama wizytówka bez strony £99 (przy stronie w cenie); setup 140, optimisation 90 |
| 6 | `/tworzenie-stron-internetowych` | — | KD 4, brak polskiej konkurencji z UK |
| 7 | `/o-mnie` | `/en/about` | imię, nazwisko, historia, dlaczego to studio; zdjęcie dojdzie później; dane `Person` |
| 8 | `/kontakt` | `/en/contact` | formularz na pierwszym miejscu, WhatsApp (EN) / Messenger (PL), e-mail, Cal.com; telefon tylko jako tekst |
| 9 | `/polityka-prywatnosci`, `/warunki` | `/en/privacy`, `/en/terms` | prawo (polityka prywatności powstaje razem ze stroną główną, bo linkuje do niej formularz) |

**Technika:**

- [ ] `pricing.ts` z cenami startowymi i docelowymi (przełącznik `PRICE_STAGE`, wzór w [10](10-strona-glowna.md)); z tego jednego pliku czytają ceny, dane strukturalne `Offer` i `llms.txt`.
- [ ] Dane strukturalne: `ProfessionalService`, `Service` + `Offer`, `Person`, `BreadcrumbList`; bez `AggregateRating`.
- [ ] Sitemap z i18n; hreflang tylko dla par; `robots.txt` i `llms.txt` wg [04](04-geo.md); zapora Vercel nie blokuje botów AI.
- [ ] Formularz dwuetapowy (krok 1: 3 pola, zapisuje zapytanie; krok 2: szczegóły i „Skąd o mnie wiesz?”), ochrona przed spamem, powiadomienie na telefon, automatyczna odpowiedź do klienta ([10](10-strona-glowna.md), rozdział 6).
- [ ] Vercel Web Analytics (bez banera cookies) i zdarzenia: formularz (krok 1 i 2), WhatsApp/Messenger, Cal.com, przykłady.
- [ ] Core Web Vitals na telefonie: LCP < 2.0 s, INP < 200 ms, CLS < 0.1; elementem LCP jest tekst, ciężkie animacje ładują się po nim.
- [ ] WCAG 2.2 AA: kontrast, fokus, etykiety, klawiatura.
- [ ] Publikacja → sitemap w Search Console i Bing → IndexNow → ręczne zgłoszenie adresów z tabeli do indeksacji.

**Teksty:** pierwszy akapit każdej strony to gotowa odpowiedź dla AI (kto, gdzie, dla kogo, cena od, termin); cena w `<title>`; data „ostatnia aktualizacja”; angielski po korekcie.

**Minimalne CLAUDE.md** w `strona/`: zasady z rozdziału 3 i odnośnik do tego pliku. Rozbudowane reguły, skille i CI dodajemy, gdy coś zacznie się powtarzać.

### Etap 3: Gotowość sprzedażowa (równolegle z etapem 2, ok. 1 dzień)

**Cel:** pierwsze zapytanie z wizytówki może przyjść w ciągu 2–3 tygodni od D0. Wtedy wszystko musi być gotowe.

1. [ ] Cal.com: rozmowa 15 min (PL / EN) i spotkanie na miejscu w BCP, tylko w godzinach, kiedy naprawdę możesz (poza drugą pracą).
2. [ ] Szablon oferty (1 strona: problem, plan, cena, termin, co dalej), wysyłany w 24 h.
3. [ ] Warunki współpracy B2B: zakres, 2 rundy poprawek, termin dostarczenia treści, własność, wyjście z abonamentu, podwyżki maks. o CPI, klauzula powierzenia danych, informacja dla konsumentów o 14 dniach na odstąpienie.
4. [ ] Stripe: Payment Links (zaliczka, Wizytówka jednorazowo), Billing + Bacs Direct Debit dla abonamentów.
5. [ ] Brief klienta w Tally (PL i EN, maks. 15 minut): usługi, ceny, obszar, zdjęcia, opinie, dostępy.
6. [ ] Arkusz zapytań i klientów (Google Sheets): data, źródło, status, wartość, następny krok. To Twój CRM do 10. klienta.
7. [ ] Program do faktur zgodny z MTD (np. FreeAgent albo QuickBooks).
8. [ ] Checklisty: start projektu, publikacja (SEO, formularze, telefony, dostępność, szybkość), przekazanie (wideo 2–3 min, dostępy, instrukcja), prośba o opinię.
9. [ ] Gotowe odpowiedzi na 10 najczęstszych pytań (PL i EN).

### Etap 4: Dowody i system zapytań na sobie (od D0+2, 2–3 dni pracy)

**Cel:** pokazać, że działa, zanim ktoś zapyta. Bez dowodów strona nie zamienia ruchu w rozmowy.

1. [ ] **Trzy przykładowe strony branżowe** (hydraulik, budowlaniec, elektryk) pod `/examples/…`: fikcyjne firmy z wyraźną etykietą, telefony z puli Ofcom dla fikcji, `noindex`. Budujesz je na szablonie, który potem posłuży klientom. Gdy są gotowe, w `src/data/examples.ts` zmieniasz karty zastępcze na stronie głównej na prawdziwe (zrzut, wynik PageSpeed, link).
2. [ ] **System zapytań na Siteowni**, z gotowych narzędzi (AWS: SES i End User Messaging SMS, Google Sheets z Apps Script; Twilio odrzucone 4.12 jako za drogie, zob. `system-zapytan/README.md`):
   - SMS po nieodebranym telefonie na Twoim numerze;
   - automatyczne potwierdzenie formularza;
   - lista zapytań ze statusem;
   - przypomnienie o oddzwonieniu;
   - prośba o opinię po zakończonym projekcie.

   To ten sam szablon, który sprzedajesz w planie Wzrost. Używając go sam, masz demo do rozmów, pierwsze studium przypadku i obsługę telefonów, gdy jesteś w drugiej pracy. Limit: 2 dni pracy.
3. [ ] 2–3 dotychczasowe realizacje opisane w formacie „problem → co zrobiłem → liczby” (jeśli brak liczb: opis i link).
4. [ ] 3–5 opinii Google od dotychczasowych klientów (po weryfikacji wizytówki).
5. [ ] Pierwsze 2 filmy na YouTube: „Jak założyć i zweryfikować wizytówkę Google w UK” (PL) i „How much does a website cost in the UK” (EN).

### Etap 5: Treści fazy 2 i katalogi (od D0+3, ok. 4 tygodnie)

**Cel:** pokryć frazy z największym popytem i najniższą trudnością, zanim zacznie się szczyt *pay monthly*. Tempo: **do 1 strony dziennie**, każda z unikalną treścią i danymi. Szybciej nie, nawet jeśli budowa na to pozwala (zasada 5).

**Strony w kolejności publikacji:**

| # | URL | Frazy (Porter) |
|---|---|---|
| 1 | `/en/web-design-for-tradesmen` | 320 + klaster *trades website* 720 |
| 2 | `/en/website-for-plumbers` | 390 + 260 |
| 3 | `/en/construction-website-design` | 390 + 390 + 210 (przesunięte z kwietnia: dane pokazują wysoki popyt) |
| 4 | `/en/website-for-electricians` | 210 + 170 |
| 5 | `/en/local-seo-services` | 1,000 (KD 7), seo bournemouth 210 |
| 6 | `/en/website-cost-uk` (poradnik) | 480 (KD 5) + 720 + 210; **w AI ok. 1,800/mies. na dwóch głównych frazach, ponad dwa razy więcej niż w Google** (5.12): najważniejsza strona GEO |
| 7 | `/en/free-google-review-link-qr-code` (darmowe narzędzie, maks. 1 dzień) | 1,600 + 1,000 + 590 + 170 |
| 8 | `/en/google-business-profile-suspended` (usługa ogólnokrajowa £149 + poradnik) | 1,300 (KD 7); ChatGPT poleca tu firmy z ceną (5.12) |
| 9 | `/en/checkatrade-vs-own-website` (poradnik) | 590 + 210 + 210 + 170; w AI odpowiada sam Checkatrade, więc niżej |
| 10 | `/strony-dla-firm-budowlanych` | jedyna polska branża z mierzalnym popytem |
| 11 | `/poradniki/wizytowka-google-w-uk` | warianty po ok. 10 |
| 12 | `/poradniki/ile-kosztuje-strona-internetowa-w-uk` | cel: cytaty w AI |
| 13 | `/porownanie-firm-robiacych-strony-uk` | porównanie ofert PL (GEO) |

**Profile i katalogi:**

- [ ] Platformy agencji: Sortlist (#1 na „tworzenie stron internetowych uk”), Clutch, DesignRush, GoodFirms.
- [ ] Katalogi UK: Yell, FreeIndex, Thomson Local, Scoot, 192.com, Yelp, Hotfrog, Cylex, Bark (tylko profil), Trustpilot (profil).
- [ ] Polskie katalogi: polskiestrony.co.uk, londynek.net, mypolska.uk.

**GEO:** pomiar bazowy 20 promptów ([04](04-geo.md)), potem co tydzień; odpowiedzi na prośby dziennikarzy w Featured i Qwoted (1–2 tygodniowo).

**YouTube:** filmy 3–4.

**Warunek ukończenia:** ok. 30 stron w indeksie, 5–7 opinii, 8–12 katalogów, pierwsze zapytania.

### Etap 6: Pierwsi klienci i dostarczanie (od pierwszego zapytania)

**Cel:** każdy klient to przychód, opinia, realizacja i treść SEO.

1. [ ] Odpowiedź w 24 godziny, rozmowa albo spotkanie w BCP, oferta w 24 godziny od rozmowy.
2. [ ] Zaliczka (Stripe) albo Direct Debit; brief w Tally.
3. [ ] Strona na szablonie z etapu 2, z własnym kierunkiem wizualnym i tekstami dla tej firmy; gotowa 7 dni od otrzymania treści. Maksymalnie 2 klientów w budowie jednocześnie.
4. [ ] Wizytówka klienta (założenie, weryfikacja, optymalizacja), zestaw opinii.
5. [ ] Wzrost: system zapytań klienta z szablonu (przekierowanie warunkowe z jego numeru).
6. [ ] Checklisty publikacji i przekazania, wideo 2–3 min.
7. [ ] Prośba o opinię w dniu publikacji, przypomnienie po 7 dniach.
8. [ ] Zgoda na portfolio → studium przypadku z liczbami po 30–60 dniach → nowa strona lub film.
9. [ ] Raport miesięczny od pierwszego miesiąca (odejścia biorą się z „niewidzialnego” abonamentu).

### Etap 7: Skala treści i GEO (luty – marzec)

**Cel:** wejść na frazy drugiego rzędu, zdobyć 10+ opinii i pierwsze wzmianki w AI. Polski sezon zaczyna się w marcu.

**Luty:**

- [ ] `/en/seo-for-plumbers`, `/en/seo-for-electricians` (260 / 210, prawie bez linków w top 10).
- [ ] `/en/best-pay-monthly-websites-uk` (uczciwe porównanie EN, aktualizowane co miesiąc).
- [ ] `/en/business-email-setup` (720 + 590 + 320), `/en/website-maintenance` (480 + 140 + 90), `/en/website-redesign` (480 + 170).
- [ ] `/en/web-design-poole` i `/en/web-design-southampton` (320 / 480), **tylko** z realizacją albo prawdziwą treścią lokalną; spotkania na miejscu w BCP to dla Poole uczciwa podstawa.
- [ ] `/strony-internetowe-bournemouth`, `/strony-internetowe-londyn` (PL).

**Marzec:**

- [ ] `/en/roofing-website-design`, `/en/roofing-seo` (dane dla dekarzy są niepewne, więc najpierw sprawdzenie w Search Console).
- [ ] `/en/polish-web-design-agency-uk`.
- [ ] Poradnik „How to remove or answer a Google review” (1,600, KD 8).
- [ ] Polskie strony branżowe (dentyści, księgowi, fryzjerzy) zależnie od decyzji 1 z rozdziału 11.

**Stale:**

- [ ] YouTube: 1 film tygodniowo.
- [ ] Wizytówka: 1 wpis tygodniowo.
- [ ] Odpowiedź na każdą opinię w 48 godzin.
- [ ] Aktualizacja porównań co miesiąc.

**Warunek ukończenia (koniec marca):** ok. 45 stron, 12–14 opinii, wzmianka w co najmniej 1 silniku AI na polski prompt, 3–5 klientów w abonamencie.

### Etap 8: Optymalizacja na danych (od lutego, co miesiąc)

Pierwszy poniedziałek miesiąca, 2 godziny:

1. Search Console: frazy z wyświetleniami bez kliknięć → nowy tytuł i opis.
2. Frazy na pozycjach 8–20 → rozbudowa strony, linki wewnętrzne.
3. Frazy z wyświetleniami bez dedykowanej strony → kandydaci na nowe strony (dopiero wtedy nowe branże i miasta).
4. Strony bez wyświetleń po 90 dniach → poprawa, połączenie albo usunięcie.
5. Źródła zapytań z formularza i arkusza: które strony i branże dają klientów.
6. Pomiar AI: trend z 20 promptów, nowe cytowane źródła (kandydaci na profil).
7. Wizytówka: wyświetlenia, telefony, kliknięcia (UTM `gbp`).
8. Decyzje na następny miesiąc, zapisane w arkuszu.

### Etap 9: Rozszerzenie oferty (po 10 klientach w abonamencie albo w maju)

W tej kolejności, każda pozycja dopiero z procesem, ceną, checklistą i raportem:

1. [ ] Przegląd cen docelowych na danych (jeśli ponad 50% rozmów kończy się sprzedażą, ceny w górę).
2. [ ] **Pro:** asystent AI działa od pierwszego klienta Pro (koszt sprawdzony wcześniej, patrz [09](09-katalog-uslug.md), rozdział 10); strona `/en/ai-receptionist-for-tradesmen` (ai receptionist 1,300/mies.).
3. [ ] Połączenia z Tradify, Jobberem, ServiceM8 i programami księgowymi.
4. [ ] Program poleceń: miesiąc gratis za poleconego klienta.
5. [ ] Decyzja o reklamach dla klientów (Google Local Services Ads), tylko jako usługa, nigdy jako nasz kanał.
6. [ ] Małe sklepy (Shopify lub Stripe, do ok. 30 produktów).
7. [ ] Automatyzacje na zamówienie (Make, Zapier, n8n), zawsze z abonamentem utrzymania.

### Etap 10: Skalowanie (30–40 klientów w abonamencie)

- Podwykonawcy do tekstów i drobnych zmian; development i jakość zostają u Ciebie.
- Pomiar czasu i marży na każdym typie projektu; automatyzacja powtarzalnych kroków (onboarding, raporty, testy).
- Przegląd formy działalności (Ltd) przy wyraźnie wyższym zysku albo przy zatrudnieniu kogoś.
- Własne narzędzie (np. panel klienta, CRM) **tylko** gdy spełnione są wszystkie warunki z planu ChatGPT: płacący klienci, problem powtarza się regularnie, gotowe narzędzia nie wystarczają, koszt utrzymania jest policzony, budowa nie odbiera czasu sprzedaży, korzyść jest mierzalna.

---

## 8. Rytm pracy

| Kiedy | Co |
|---|---|
| Codziennie, po drugiej pracy | najpierw zapytania (odpowiedź w 24 godziny, zapis w arkuszu), potem pisanie treści |
| Poniedziałek | plan tygodnia: najpierw treść i widoczność, potem reszta |
| Dni wolne od drugiej pracy | publikacja stron (najpierw pisanie, potem wdrożenie i sprawdzenie) i spotkania w BCP |
| Raz w tygodniu | maks. 1 dzień infrastruktury; film YouTube; wpis w wizytówce |
| Niedziela | 5 liczb tygodnia w czacie ze „Szefem” (format niżej) |
| 1. poniedziałek miesiąca | etap 8: optymalizacja na danych |

**Raport tygodniowy:**

```
Tydzień: [daty]
1. Opublikowane strony: [łącznie] (+[nowe])
2. Search Console: wyświetlenia [x], kliknięcia [y] (PL / EN)
3. Zapytania: [liczba] (źródła z pola „Skąd o nas wiesz?”)
4. Nowi klienci: [liczba], klienci w abonamencie: [liczba], średni abonament: £[x]
5. Opinie Google: [liczba]
+ AI: wzmianki w [x]/20 promptach
Zrobione / Blokady / Plan na następny tydzień
```

## 9. Cele miesięczne (narastająco, przy D0 najpóźniej 10 grudnia)

| Koniec | Strony w indeksie | Opinie | Domeny linkujące | Zapytania/mies. | Klienci w abonamencie | Przychód/mies. |
|---|---|---|---|---|---|---|
| grudnia | 20 | 3–5 | 5–8 | 0–2 | 0 | £0–£99 |
| stycznia | 32 | 5–7 | 10–12 | 2–5 | 0–2 | £0–£600 |
| lutego | 40 | 10 | 15–20 | 4–7 | 2–4 | £200–£800 |
| marca | 45 | 12–14 | 20 | 5–8 | 4–6 | £400–£1,000 |
| kwietnia | 50 | 15–17 | 25 | 6–10 | 7–9 | £700–£1,200 |
| maja | 55 | 20 | 30 | 6–10 | 10–12 | **£1,000–£1,400** |

To szacunki. Szybka budowa przyspiesza liczbę stron i profili, ale nie indeksację ani opinie, dlatego cele dla klientów są ostrożne. Ceny startowe zwiększają szansę sprzedaży, ale obniżają przychód z klienta, więc celem jest 10–12 klientów zamiast 8–10. Każdy tydzień przesunięcia D0 przesuwa całą tabelę o tydzień. Najszybsza pierwsza sprzedaż przyjdzie najpewniej z Wizytówki Google (£129) albo z wizytówki Siteowni w Bournemouth.

## 10. Bramki decyzyjne

| Sytuacja | Reakcja |
|---|---|
| Wizytówka niezweryfikowana 3 tygodnie po D0 | ponowne wideo z większą liczbą dowodów; **nigdy** biuro wirtualne |
| 4 tygodnie po publikacji strony nie są w indeksie | Search Console (indeksowanie stron), linkowanie wewnętrzne, profile z linkiem, ręczne zgłoszenia |
| Koniec lutego: ponad 500 wyświetleń, 0 zapytań | problem strony, nie SEO: tytuły, pierwszy akapit, cena, CTA, dowody |
| Koniec lutego: poniżej 100 wyświetleń | problem indeksacji lub treści |
| Po 10 rozmowach mniej niż 20% sprzedaży | przegląd oferty i ceny; nagranie i analiza rozmów |
| Po 10 rozmowach ponad 50% sprzedaży | ceny za niskie: przełączenie na ceny docelowe wcześniej niż po 5 opiniach |
| *Pay monthly* ma wyświetlenia, ale brak zapytań | poprawa strony (tytuł, pierwszy akapit, formularz); cen startowych nie obniżamy dalej |
| Odejścia z abonamentów powyżej 4% miesięcznie | rozmowa z każdym odchodzącym; poprawa raportu |
| Więcej niż 2 klientów w budowie jednocześnie | kolejka z datą startu; termin 7 dni ważniejszy niż szybki start |
| 5 klientów w abonamencie i 5 opinii Google | nowi klienci płacą ceny docelowe (`PRICE_STAGE = 'regular'`), klienci ze startu zachowują swoje |
| Koniec marca: mniej niż 1 klient | pełny przegląd strategii na danych. **Nie budujemy nowego produktu** |
| Pomysł na narzędzie przed 10. klientem | zapisać na listę „po 10. kliencie” |
| Ogłoszona aktualizacja rdzenia Google | wstrzymujemy duże partie stron do końca wdrożenia |

## 11. Decyzje

| # | Decyzja | Stan |
|---|---|---|
| — | Forma działalności | ✅ **sole trader**, pracujesz sam (3.12) |
| — | Spotkania z klientami na miejscu w BCP | ✅ **tak** (3.12); piszemy to na stronie i w wizytówce |
| — | Weryfikacja wizytówki bez naklejek z logo | ✅ wydruki z nazwą firmy + panel na ekranie (3.12) |
| — | Ceny | ✅ **startowe** (Start £49, Wzrost £89, Pro £149 ze stroną; Strona £495 z wizytówką w cenie; sama wizytówka £99) do 5 klientów w abonamencie i 5 opinii; potem docelowe dla nowych klientów (3.12) |
| — | Kontakt | ✅ **formularz i wiadomości zamiast telefonu** (druga praca); odpowiedź w 24 godziny (3.12) |
| — | Przykładowe strony | ✅ na stronie głównej na razie karty zastępcze; same strony fikcyjnych firm powstają później, w etapie 4 (3.12) |
| — | Wizytówka Google | ✅ w cenie każdej strony; sama wizytówka bez strony £99, bez podwyżki w cenach docelowych (3.12) |
| 1 | **Polska podstrona na stronie klienta** dla polskich firm obsługujących też Polaków | ✅ **tak, w cenie** (4.12, Bartek): główna strona po angielsku, do tego podstrona po polsku z usługami, obszarem i formularzem, bez dopłaty. Piszemy o tym **tylko na polskich stronach Siteowni**, ani słowa w wersji angielskiej. Dane (Porter, 4.12): „polski hydraulik” ok. 50/mies., „polski hydraulik londyn” ok. 30 (CPC ok. $10), „polski elektryk londyn” ok. 10 (CPC ok. $25), „polski dentysta londyn” 590 |
| 3 | **Cold mailing B2B** | ✅ **pilot** (5.12, Bartek): krótkie maile „od Bartka” do spółek z branż budowlanych, lista z Companies House, adres ze strony firmy, skrypt w arkuszu Google z follow-upami, oferta „nic nie płacisz, dopóki strona nie działa miesiąc”. Plan, prawo i maile: [11-cold-mailing.md](11-cold-mailing.md). Otwarte: adres wysyłki (rekomendacja: Workspace i `bartek@tradesbury.uk`) |
| 2 | Strona dla polskiej organizacji społecznej | otwarta; wymaga jednej wiadomości, czyli szarej strefy reguły „tylko inbound”. Decyzja do lutego |

## 12. Co zmieniłem w planie z ChatGPT

Plan z ChatGPT jest solidny jako **lista zasad i katalog możliwości**. Jako **kolejność działań dla firmy, która ma zdobywać klientów tylko z SEO i GEO**, ma jednak kilka poważnych błędów.

| # | W planie ChatGPT | Problem | Co jest teraz |
|---|---|---|---|
| 1 | Wizytówka Google w etapie 8, z priorytetem P2, „jeśli firma się kwalifikuje” | to **najszybsze i główne** źródło zapytań; weryfikacja trwa tygodnie, więc odkładanie jej przesuwa pierwszego klienta. Firma kwalifikuje się jako profil obszaru usług, bo spotyka się z klientami w BCP | etap 1, dzień D0 |
| 2 | SEO dopiero w etapie 5, treści w 6, GEO w 7; wcześniej etapy narzędzi (Claude Code, CI, skille, system produkcji) | przy kanale „tylko SEO” zegar indeksacji startuje dopiero z publikacją; dwa etapy zaplecza przed treścią to tygodnie bez wyświetleń | strona i 16 stron w etapie 2, treści od D0+3; zaplecze minimalne |
| 3 | Pozycjonowanie: „agencja cyfrowa dla MŚP” z brandingiem, logo, grafikami, reklamami, e-commerce, portalami, aplikacjami | za szeroko dla SEO (rozmyta marka, konkurencja z dużymi agencjami) i dla jednej osoby; dane pokazują popyt w niszy fachowców | studio dla fachowców i małych firm: Strona · Google · Zapytania. Reszta jako „później” albo „nie robimy” |
| 4 | Pozyskiwanie zapytań dla klientów dopiero na 4. miejscu w etapie 11 | to główna wartość i powód abonamentu (Twoja decyzja z 3.12) | w planie Wzrost od startu; demo na Siteowni w etapie 4 |
| 5 | Strony usług: „Website Design”, „SEO Services”, „One Page Websites”, „GEO / AI Search Visibility” | ogólne frazy o wysokiej trudności albo bez popytu; GEO nie sprzedajemy osobno | strony z danych Portera: *pay monthly*, Bournemouth, *local seo services* (KD 7), plumbers, construction, electricians |
| 6 | 18 stron branżowych (w tym ślusarze, deratyzacja, przeprowadzki, motoryzacja, nieruchomości) | popyt ma 4–5 branż; reszta ma 10–70 wyszukiwań albo intencję katalogową; ryzyko *doorway pages* | 4 branże teraz, dekarze w marcu, kolejne tylko z danych Search Console |
| 7 | Adresy `/en/` i `/pl/` | sprzeczne z decyzją: PL w `/`, EN w `/en/` (strona już tak stoi) | bez zmian: `/` i `/en/` |
| 8 | Brak polskiej części oferty | polskie frazy mają najniższą trudność i puste Mapy; to najszybszy start | polska część w etapach 2, 5 i 7 |
| 9 | Brak cen, terminów, celów liczbowych, budżetu i bramek decyzyjnych | bez nich nie wiadomo, czy plan działa | rozdziały 2, 4, 9, 10, 13 |
| 10 | Brak YouTube, porównań ofert, konkretnych katalogów, Bing Places jako źródła dla ChatGPT | to najmocniejsze dźwignie GEO z naszego researchu | rozdział 5, etapy 1, 4, 5, 7 |
| 11 | Etap 1: pełne środowisko Claude Code (reguły, skille, subagenci, CI) przed czymkolwiek | to budowanie zaplecza przed sprzedażą | minimalne CLAUDE.md teraz, reszta gdy coś się powtarza |

**Co z planu ChatGPT przejąłem w całości:** zasady uczciwego marketingu, listę rzeczy, których nie budujemy, warunki powrotu do własnych narzędzi, pięć pytań przed zadaniem, standard jakości każdej strony klienta, zasady danych i prywatności, ostrożność przy migracjach i poczcie, rozróżnienie „SEO/GEO dla nas” i „SEO/GEO jako usługa”. Szczegółowy katalog możliwości (części I.1–I.13) zostaje w archiwum jako źródło pomysłów do etapu 9.

## 13. Budżet (pierwsze 3 miesiące, £500)

| Pozycja | Koszt |
|---|---|
| Domeny (6 szt., 1. rok) | ok. £60–£80 |
| Opłata ICO | £47–£52 |
| Hosting (Vercel Pro, już opłacony) | £0 dodatkowo |
| Dowody do weryfikacji wizytówki | £0 (wydruki); wizytówki papierowe opcjonalnie ok. £15 |
| AWS (maile SES i SMS-y w systemie zapytań) | poniżej £5/mies. (szacunek, sprawdzić w kalkulatorze AWS) |
| Pomiar AI (Porter Metrics) | ok. £45 za 3 mies. |
| Program do faktur | £0–£15/mies. |
| Ubezpieczenie PI | od ok. £91/rok, po pierwszym kliencie |
| **Razem** | **ok. £250–£320**, rezerwa ok. £180–£250 |

Nie wydajemy na reklamy, kupione linki, płatne katalogi, leady z Bark ani płatne narzędzia SEO.

## 14. Mapa dokumentów

| Plik | Rola |
|---|---|
| **STRATEGIA.md** | ten plik: strategia, etapy, cele, decyzje |
| [09-katalog-uslug.md](09-katalog-uslug.md) | oferta, ceny startowe i docelowe, 54 usługi |
| [10-strona-glowna.md](10-strona-glowna.md) | **jedyna instrukcja budowy strony głównej dla Claude Code** |
| [03-seo.md](03-seo.md) | jak robimy SEO: architektura, szablon strony, wizytówka i jej weryfikacja, katalogi, technika |
| [04-geo.md](04-geo.md) | jak robimy GEO: roboty AI, porównania, YouTube, 20 promptów, `llms.txt` |
| [01-model-biznesu.md](01-model-biznesu.md) | umowa, ścieżka klienta, stack, prawo UK (cennik zastąpiony przez 09) |
| [02-konkurencja-i-porter.md](02-konkurencja-i-porter.md) | konkurencja i pięć sił |
| [07-nazwa-marki.md](07-nazwa-marki.md) | nazwa i domeny |
| [08-mapa-fraz-seo.md](08-mapa-fraz-seo.md) | pierwsza mapa fraz |
| [11-cold-mailing.md](11-cold-mailing.md) | pilot cold mailingu B2B: prawo (PECR, GDPR), źródła kontaktów, dostarczalność, skrypt, maile, oferta |
| [12-rynek-polska.md](12-rynek-polska.md) | wejście na rynek w Polsce (tradesbury.pl): domena, strony do zbudowania, cennik PLN, plan i mierniki |
| [13-polska-prawo-i-platnosci.md](13-polska-prawo-i-platnosci.md) | Polska: VAT (import usług), faktury, JDG jako konsument, RODO, zakaz cold mailingu, BLIK |
| [14-propozycja-cen-start.md](14-propozycja-cen-start.md) | propozycja cen startowych UK i PL z 10.12 (do decyzji), VAT u klienta w PL |
| [archiwum/](../archiwum/) | rzeczy nieaktualne: plan 90 dni z 2.12, plik startowy z 2.12, wymagania strony z 2.12, plan ChatGPT, analiza nisz |
| [research/notatki/popyt-uslugi-2026-12-03.md](../research/notatki/popyt-uslugi-2026-12-03.md) | dane z Portera o popycie na usługi |
