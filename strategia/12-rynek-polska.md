# 12. Wejście na rynek w Polsce (tradesbury.pl)

Stan na 2026-12-09. Plan wejścia z usługami Tradesbury do **firm w Polsce** (nie do Polaków w UK, ich obsługuje `/pl/` na tradesbury.co.uk). Dane źródłowe, tabele fraz, konkurencji i rejestratorów: [research/notatki/rynek-pl-2026-12-09.md](../research/notatki/rynek-pl-2026-12-09.md). Prawo, podatki i płatności jako checklista: [13-polska-prawo-i-platnosci.md](13-polska-prawo-i-platnosci.md).

Zasady z [STRATEGIA.md](STRATEGIA.md) obowiązują bez zmian: pracuję sam (pierwsza osoba liczby pojedynczej), klienci tylko z SEO i GEO, bez telefonów i wizyt, kontakt przez formularz, ceny bez przekreśleń.

## 1. Werdykt w pięciu zdaniach

1. **Warto.** Popyt na frazy zakupowe jest kilka razy większy niż po polsku w UK (np. „ile kosztuje strona internetowa” 1 000/mies., „strona internetowa cena” 880, „strony internetowe dla firm” 590), a wyniki Google są rozdrobnione: freelancerzy i małe studia, KD 5–14 na głównych frazach zakupowych.
2. **Rynek ma już model abonamentowy** (strona.io, solidivo, hejbobr, xqx, mzsoft: 99–299 zł netto/mies., 0 zł na start), więc nie trzeba go tłumaczyć. Trzeba się odróżnić: w Polsce nikt z cytowanych przez ChatGPT nie daje w jednej cenie strony, wizytówki Google i systemu zapytań (SMS po nieodebranym, prośby o opinie, raport).
3. **Ceny w złotówkach ustalamy od rynku polskiego, nie z przeliczenia funtów.** £89 to ok. 475 zł, a rynek kotwiczy na 99–299 zł. Proponowany cennik w rozdziale 5.
4. **Największe ryzyko nie jest marketingowe, tylko podatkowe:** fachowiec zwolniony z VAT, który kupi usługę od firmy z UK, sam rozlicza VAT 23% (import usług) i musi zarejestrować się do VAT-UE. Przed pierwszą fakturą dla klienta z Polski: jedna konsultacja z doradcą podatkowym (rozdział 2 w pliku 13).
5. **Cold mailing z UK nie przenosi się do Polski.** Art. 398 Prawa komunikacji elektronicznej wymaga uprzedniej zgody także od firm. W Polsce zostaje czyste SEO i GEO.

## 2. Domena i architektura

### Gdzie kupić domenę

**Rekomendacja: OVHcloud** (`tradesbury.pl`): rejestracja ok. 17 zł netto, **odnowienie 58,99 zł netto (ok. 73 zł brutto)**, najtańsze odnowienie wśród dużych, stabilnych rejestratorów (hostgrade.pl, 23.11.2026). Hostido i Hostline są o kilka złotych tańsze, ale to mniejsze firmy. Unikać home.pl, cyber_Folks i zenbox: rejestracja za 1–10 zł, ale odnowienie ok. 220 zł brutto, czyli trzy razy drożej co roku.

- **Cloudflare nie sprzedaje .pl.** Po zakupie w OVH można przepiąć serwery nazw na Cloudflare (darmowy plan), żeby trzymać DNS wszystkich domen w jednym miejscu, tak jak `.co.uk`.
- **Wolne 9.12.2026:** `tradesbury.pl`, `tradesbury.com.pl`, `tradesbury.net.pl`. Kup **`tradesbury.pl`** (główna). `.com.pl` za ok. 30–100 zł/rok tylko jako ochronę marki, z 301 na `.pl`; to nie jest konieczne.
- Rejestracja na Twoje imię i nazwisko jako osoba fizyczna (NASK nie wymaga polskiego adresu). Dane osoby fizycznej NASK ukrywa w WHOIS.

### Marka

Zostaje **Tradesbury**: jedna marka, jedno logo, jedna strona na dwa kraje, a angielska nazwa dla polskiego fachowca brzmi jak „firma z zagranicy”, co w tej branży nie szkodzi. Podtytuł po polsku zawsze obok nazwy: **„Tradesbury: strony internetowe dla fachowców”**. W polskich zdaniach nazwy nie odmieniamy (tak jak dotąd). Na stronie: „Bartek, Polak, prowadzę Tradesbury z Bournemouth; pracuję online z firmami w całej Polsce”.

### Jak to zbudować w repo

- Ten sam projekt Astro w `strona/`, nowe drzewo stron dla rynku PL (np. `src/pages/pl-pl/…`) i przepisanie w `vercel.json` po hoście: `tradesbury.pl/*` → `/pl-pl/*`. Wspólne klocki (`SiteHeader`, `.btn-*`, `.seg`, `.opt`), osobne dane: `pricing-pl.ts`, `business-pl.ts`, `nav-pl.ts`.
- Osobna mapa witryny i osobny `llms.txt` dla `tradesbury.pl`. Kanoniczne adresy zawsze na `tradesbury.pl`.
- **hreflang:** `/pl/` na .co.uk dostaje `pl-GB`, `tradesbury.pl` dostaje `pl-PL`, angielski root `en-GB`, `x-default` na .co.uk. Dzięki temu Google nie pomyli dwóch polskich wersji (Polacy w UK i firmy w Polsce mają inne potrzeby i inną treść, więc to nie są duplikaty).
- Formularz: ten sam `/api/lead` z `market: 'pl'`, pole NIP (wymagane, patrz plik 13), osobny arkusz albo zakładka „PL” w arkuszu zapytań, potwierdzenie mailem po polsku z `kontakt@tradesbury.pl` (SES: dodać domenę .pl).
- Search Console: nowa usługa domenowa `sc-domain:tradesbury.pl` (rekord TXT), Bing Webmaster Tools + IndexNow (ten sam mechanizm co teraz). Bing ma w Polsce mały udział, ale z jego indeksu korzysta ChatGPT.

## 3. Komu sprzedajemy w Polsce

**Klient:** firmy usługowe działające lokalnie, przede wszystkim **firmy budowlane i remontowe, instalatorzy (hydraulika, elektryka, fotowoltaika, pompy ciepła), dekarze, firmy wykończeniowe**. Kolejność według dwóch kryteriów: (1) zwykle są czynnymi podatnikami VAT, więc import usług jest dla nich neutralny (plik 13), (2) mają wysoką wartość zlecenia, więc jedno zapytanie miesięcznie zwraca abonament.

**Komu nie celujemy na start:** jednoosobowi fachowcy zwolnieni z VAT, którzy pracują głównie dla klientów prywatnych. Dla nich zakup od firmy z UK oznacza VAT 23% i rejestrację do VAT-UE. Mogą kupić, ale strona musi to uczciwie powiedzieć. Jeśli okaże się, że to większość zapytań, zmieniamy sposób fakturowania (plik 13, rozdział 2, warianty B i C).

**Bez wizytówki Tradesbury w Polsce:** wizytówka Google wymaga adresu w zasięgu ok. 2 godzin jazdy od obszaru działania, a ja jestem w Bournemouth. Adresu wirtualnego nie używamy (to łamie zasady Google). Tradesbury w Polsce nie pojawi się w Mapach, więc ruch musi przyjść z wyników organicznych, z AI i z linków. Wizytówki **klientów** zakładam i prowadzę zdalnie normalnie, bo oni mają adres w Polsce.

## 4. Strony warte zbudowania (kolejność według danych)

Każda strona: konkretna cena z `pricing-pl.ts`, tabela, FAQ z danymi strukturalnymi, data aktualizacji, formularz. Wolumeny: Google Polska, Porter 9.12.2026; „AI” = zapytania w asystentach AI.

| # | Adres (propozycja) | Fraza główna | Poboczne | Popyt | Dlaczego |
|---|---|---|---|---|---|
| 1 | `/` | strony internetowe dla firm (590, KD 5) | strona internetowa dla firmy (480, KD 27), strona www dla firmy (260) | ~1 300 | intencja zakupowa, KD bardzo niskie; strona główna = oferta |
| 2 | `/cennik/` | strona internetowa cena (880, KD 9) | strony internetowe cennik (390, KD 8), cennik stron internetowych (170), strona wizytówka cena (110) | ~1 550 | ludzie z gotówką w ręku; konkurencja pokazuje ceny, więc my też |
| 3 | `/ile-kosztuje-strona-internetowa/` | ile kosztuje strona internetowa (1 000, KD 9, AI 19) | koszt strony internetowej (390, KD 14), tania strona internetowa (720, KD 5), ile kosztuje strona wizytówka | ~2 100 | **główna strona GEO**, jak `/website-cost-uk/` w UK: tabela widełek (kreator, freelancer, agencja, abonament), koszt 3 lat, checklista ChatGPT; to ją cytuje AI |
| 4 | `/strona-internetowa-w-abonamencie/` | strona internetowa w abonamencie (70) | strona www w abonamencie, abonament na stronę, tania strona internetowa | ~100 (+ GEO) | mała fraza, ale to dokładnie nasz model; ChatGPT pytany o abonament cytuje konkretne firmy z cenami |
| 5 | `/wizytowka-google/` | pozycjonowanie wizytówki google (1 000, commercial) | profil firmy w google (880, KD 13), wizytówka google cena (140), optymalizacja wizytówki google (140), google moja firma (18 100, nawigacyjna) | ~2 200 | usługa sprzedawana osobno i w każdym planie; w tekście używać też starej nazwy „Google Moja Firma”, bo wciąż ma 18 tys. wyszukiwań |
| 6 | `/jak-zalozyc-wizytowke-google/` | jak założyć wizytówkę google (390, KD 4) | jak dodać firmę do google (210, KD 2), weryfikacja wizytówki google (90), jak dodać firmę do map google (30) | ~720 | poradnik z drogą do zakupu („zrobię to za Ciebie za X zł”), jak `/how-to-get-your-business-on-google/` |
| 7 | `/ile-kosztuje-pozycjonowanie-lokalne/` | ile kosztuje pozycjonowanie (480, **AI 77**) | pozycjonowanie lokalne (720, commercial), seo lokalne (260), pozycjonowanie lokalne google (70) | ~1 500 | **najwyższy popyt w AI** z całej listy; strona z ceną pozycjonowania lokalnego dla małej firmy |
| 8 | `/jak-usunac-opinie-google/` | jak usunąć opinię z google (720) | jak usunąć opinię google (210), link do opinii google (210), jak dodać opinię w google (140) | ~1 280 | ten sam schemat co w UK (zbudowany 8.12); droga do zakupu: zestaw opinii w planie Wzrost |
| 9 | `/ile-kosztuje-utrzymanie-strony/` | ile kosztuje utrzymanie strony internetowej (210, AI 5, rośnie +55% kw/kw) | koszt utrzymania strony internetowej (110) | ~320 | argument za abonamentem: „domena + hosting + opieka” vs jedna kwota |
| 10–12 | `/strony-dla-firm-budowlanych/`, `/strony-dla-hydraulikow/`, `/strony-dla-elektrykow/` | strona internetowa dla firmy budowlanej (90) | reszta branż ~0 | ~90 | **dla AI, nie dla Google:** ChatGPT cytuje `strona.io/dla-branz/hydraulik` i `solidivo.pl/dla-hydraulika/`; bez tych stron nie wejdziemy do odpowiedzi „strona dla hydraulika” |
| 13 | `/o-mnie/`, `/kontakt/`, `/warunki/`, `/polityka-prywatnosci/` | – | – | – | zaufanie (E-E-A-T), wymagania prawne PL (plik 13), Stripe |

**Do decyzji później (nie budować bez Twojej zgody):**

- `/fixly-oferteo-dla-wykonawcow/` (fixly dla wykonawców 590, KD 18; oferteo dla wykonawców 390; fixly opinie 1 600; „zlecenia budowlane” 1 900 i rośnie w AI). To odpowiednik „checkatrade” z UK, który 8.12 odrzuciłeś jako informacyjny. Różnica: tu wpisują to sami wykonawcy, którzy płacą za zlecenia, czyli dokładnie nasz klient („własne zapytania zamiast kupowanych”). Proponuję wrócić do tego po stronach 1–9.
- Strony miast („strony internetowe kraków/wrocław/poznań…” 590–880): KD 27–76, a wyniki to głównie Mapy i lokalne agencje. Bez adresu w Polsce nie mamy szans; odpuszczamy.
- Darmowe narzędzie „link do opinii Google + kod QR” po polsku (link do opinii google 210, opinie google 12 100): magnes na linki, jak planowany w UK.

## 5. Cennik w złotówkach (zdecydowany 10.12, wariant A)

**10.12: Bartek wybrał 129 / 229 / 399 zł ze stroną, 79 / 179 / 349 zł bez strony, 0 zł na start, rok = 10 rat, strona 1 790 zł, wizytówka 290 zł. Szczegóły w [14-propozycja-cen-start.md](14-propozycja-cen-start.md), ceny w kodzie: `strona/src/data/pricing-pl.ts`.** Poniżej wersja z 9.12 dla historii.

Zasady jak w UK: ceny końcowe (nie jestem płatnikiem VAT), SEO od podstaw i wizytówka Google w każdym planie, strona przechodzi na klienta po 12 opłatach, bez przekreślonych cen. Różnica wobec UK: **0 zł na start**, bo tak robi cały rynek, w zamian minimum 6 miesięcy przy planach ze stroną.

| | Start | **Wzrost** | Pro |
|---|---:|---:|---:|
| Ze stroną | **149 zł/mies.** | **249 zł/mies.** | **449 zł/mies.** |
| Bez strony | 99 zł/mies. | 199 zł/mies. | 399 zł/mies. |
| Opłata startowa | 0 zł | 0 zł | 0 zł |
| Minimum | 6 mies. ze stroną, 30 dni bez strony | jak obok | jak obok |

| Usługa jednorazowa | Cena |
|---|---:|
| Strona do 5 podstron, na własność od razu | 1 990 zł |
| Wizytówka Google: założenie, weryfikacja, optymalizacja | 390 zł |
| Przywrócenie zawieszonej wizytówki (płatne tylko po sukcesie) | 690 zł |
| Dodatkowa podstrona | 290 zł |

**Uzasadnienie:** Start 149 zł jest w środku rynku (99–199 zł), a zawiera wizytówkę, za którą solidivo bierze osobno 300 zł + 50 zł/mies. Wzrost 249 zł to niżej niż „firmowe” plany konkurencji (299 zł), a ma system zapytań, którego oni nie mają. Pro 449 zł mieści asystenta AI (koszt minut sprawdzamy jak w UK). Strona jednorazowa 1 990 zł to dolna połowa widełek freelancerów (1 500–3 500 zł), czyli uczciwie, ale nie najtaniej.

**Wpływ na cel £3,000:** 1 klient w planie Wzrost w PL ≈ £47/mies., w UK £89. Polski klient jest wart mniej niż połowę brytyjskiego, ale łatwiej go zdobyć (rozmowa po polsku, słabsza konkurencja w SEO, model znany). Realny cel na 2027: **15 klientów w PL ≈ 3 700 zł ≈ £700/mies.**, czyli ok. jednej czwartej celu, bez spowalniania UK.

## 6. Plan wejścia

### Etap 0: przed pierwszą stroną (Ty, ok. 2 godziny + konsultacja)

- [ ] Kupić `tradesbury.pl` w OVHcloud (opcjonalnie `tradesbury.com.pl`), serwery nazw przepiąć na Cloudflare
- [ ] Polski numer telefonu (tylko jako dana kontaktowa i do weryfikacji kont; bez przycisku „Zadzwoń”)
- [ ] Konsultacja z doradcą podatkowym PL (i księgowym w UK): wybór wariantu fakturowania A/B/C z pliku 13
- [ ] Decyzja o cenniku PLN (rozdział 5)

### Etap 1: fundament tradesbury.pl (Claude, ok. tydzień)

- [ ] Architektura w repo (rozdział 2), `pricing-pl.ts`, `business-pl.ts`, menu PL
- [ ] Strony: `/`, `/cennik/`, `/kontakt/`, `/o-mnie/`, `/warunki/` (prawo polskie, 14 dni dla JDG-konsumenta), `/polityka-prywatnosci/` (RODO)
- [ ] `llms.txt` PL, dane strukturalne (`ProfessionalService` z `areaServed: PL`, bez adresu w Polsce), mapa witryny, hreflang `pl-PL` / `pl-GB` / `en-GB`
- [ ] Search Console + Bing Webmaster + IndexNow dla `tradesbury.pl`

### Etap 2: strony GEO i usługowe (tygodnie 2–6, maks. 2 strony tygodniowo)

- [ ] `/ile-kosztuje-strona-internetowa/` (najważniejsza)
- [ ] `/wizytowka-google/`
- [ ] `/strona-internetowa-w-abonamencie/`
- [ ] `/jak-zalozyc-wizytowke-google/`
- [ ] `/ile-kosztuje-pozycjonowanie-lokalne/`
- [ ] 3 strony branżowe (budowlane, hydraulicy, elektrycy)

### Etap 3: zaufanie i linki (miesiące 2–3)

- [ ] `/jak-usunac-opinie-google/`, `/ile-kosztuje-utrzymanie-strony/`
- [ ] Wpisy Tradesbury w katalogach, które przyjmują firmę bez polskiego adresu (sprawdzić warunki): Clutch, DesignRush, GoodFirms, profile społecznościowe; Panorama Firm i pkt.pl tylko jeśli przyjmą firmę z UK
- [ ] Pierwsze realizacje w PL jako studia przypadków (zdjęcia, liczby zapytań z raportu)
- [ ] Test ChatGPT co miesiąc na 5 pytań PL (skrypt jak w `04-geo.md`)

### Etap 4: optymalizacja (od miesiąca 3)

- [ ] Strony 1–9 w Search Console: frazy z pozycji 5–20 → poprawki tytułów i treści
- [ ] Decyzja o stronie Fixly/Oferteo i narzędziu „link do opinii”
- [ ] Przegląd wariantu fakturowania po 5 klientach (ilu było zwolnionych z VAT)

## 7. Mierniki

| Miernik | 3 miesiące | 6 miesięcy | 12 miesięcy |
|---|---:|---:|---:|
| Strony zaindeksowane | 12 | 15 | 20 |
| Frazy z listy w top 10 | 3 | 8 | 15 |
| Cytowania w ChatGPT (5 pytań testowych) | 0–1 | 2 | 3+ |
| Zapytania z formularza PL / mies. | 2 | 5 | 10 |
| Klienci w abonamencie PL | 1 | 5 | 15 |

## 8. Czego nie robimy

- Cold mailingu w Polsce (art. 398 PKE: zgoda wymagana także od firm; kara do 3% przychodu).
- Telefonów, wizyt, spotkań, ogłoszeń na OLX i płatnych leadów (Oferteo, Fixly) dla Tradesbury.
- Fałszywego polskiego adresu dla wizytówki Tradesbury.
- Tłumaczenia stron z `/pl/` (Polacy w UK) na rynek PL: osobny research fraz w Porterze (lokalizacja Polska) i osobny tekst, bo inna sytuacja klienta (języki, ceny, prawo).
