# 03. Strategia SEO: Google i Mapy w dwóch językach

Stan na 2026-12-03 (dane z 1–3 grudnia). Wolumeny, KD i wyniki wyszukiwania pochodzą z Porter Metrics (DataForSEO), lokalizacja United Kingdom, pobrane 1–2 grudnia 2026. Wolumeny to przedziały Google Ads („10” oznacza zwykle 0–10 wyszukiwań). Polskie frazy pochodzą z angielskiej bazy UK, bo DataForSEO Labs nie obsługuje języka „pl” dla UK, więc część polskiego długiego ogona jest niewidoczna. Szczegóły i źródła: raport oraz `research/notatki/seo_strategia.md`. Wcześniejsza mapa fraz: [08-mapa-fraz-seo.md](08-mapa-fraz-seo.md).

## Pięć zasad

1. **Jedna domena UK, polski w katalogu głównym, angielski w `/en/`.** Jedna wizytówka, jeden profil linków i opinii.
2. **Jedna strona na jedną usługę i intencję.** Wg Whitespark osobna strona dla każdej usługi to czynnik #1 lokalnego rankingu organicznego. Żadnej kanibalizacji.
3. **Żadnej fabryki podstron.** Google wprost zalicza do doorway abuse strony kierowane na kolejne miasta, które prowadzą do jednej oferty, a do scaled content abuse masowe strony z AI bez wartości. Strona miasta powstaje tylko z treścią, której nie wygeneruje szablon.
4. **Wizytówka Google to główne źródło zapytań**, a dla zapytań typu „near me” także główne źródło cytatów AI.
5. **Każda strona działa też jako źródło dla AI**: odpowiedź na początku, cena, liczby, data aktualizacji (szczegóły w [04-geo.md](04-geo.md)).

## Architektura domeny

- **Domena:** `.co.uk` (preferowana, bo Brytyjczycy jej ufają) albo `.uk`. Jeden ccTLD to dla Google najsilniejszy sygnał kraju.
- **Struktura:** `/` = PL, `/en/` = EN. Angielska część **nie jest tłumaczeniem** polskiej: PL celuje w „polską firmę w UK”, EN w fachowców i małe firmy.
- **hreflang** `pl-GB` ↔ `en-GB` + `x-default` → wersja EN **tylko** na stronach z prawdziwym odpowiednikiem (strona główna, cennik, kontakt, wizytówka Google, o mnie). Bez wzajemnych odnośników Google ignoruje tagi.
- **Bez automatycznych przekierowań** po IP lub języku przeglądarki. Jest tylko widoczny przełącznik języka na stronach, które mają odpowiednik.
- Google rozpoznaje język z treści, nie z atrybutu `lang`, więc każda strona jest w 100% w jednym języku (z wyjątkiem nazw własnych).

## Mapa stron: frazy i dane

**Kolejność i terminy publikacji ustala [STRATEGIA.md](STRATEGIA.md)** (etap 2: strony startowe, etap 5: treści fazy 2, etap 7: luty i marzec). Ta tabela zbiera frazy i dane do każdej strony. Nie ma tu dat, żeby nie było dwóch harmonogramów. Sezonowość: PL ma szczyt w marcu–sierpniu, EN *pay monthly* w styczniu–marcu.

| URL | Fraza główna | Popyt / KD (Porter, 1–3.12.2026) | Uwagi |
|---|---|---|---|
| `/` | strony internetowe uk | 320; realnie niska trudność (ok. 2.5 domeny linkującej w top 10) | top 10 niestabilne (Reddit, Wikipedia, posty z FB); specyfikacja: [10](10-strona-glowna.md) |
| `/en/` | web design for small business, small business website design | 720 + 720; KD 19–22 | największy klaster komercyjny EN |
| `/tworzenie-stron-internetowych` | tworzenie stron internetowych uk | 50; **KD 4** | w top 10 brak polskiej strony usługowej z UK |
| `/cennik`, `/en/pricing` | ile kosztuje strona internetowa, strona internetowa cena | 10 + warianty | wszystkie wyniki z Polski, ceny w PLN |
| `/wizytowka-google`, `/en/google-business-profile-setup` | wizytówka google, google moja firma; GBP setup / optimisation | 40 + 50 (KD 4); 140 + 90 | PL: tylko blogi z Polski, brak kontekstu UK |
| `/o-mnie`, `/en/about` | (marka, autor) | – | encja `Person` |
| `/kontakt`, `/en/contact` | (dane firmy) | – | spójność z wizytówką |
| `/en/pay-monthly-website` | pay monthly website (+ design, uk) | 880 + 260 + 90; KD 6–13 | musi być w indeksie przed styczniem |
| `/en/web-design-bournemouth` | web design / web designer / website design bournemouth | 720; KD 22 | Twoje miasto, więc to nie jest strona „doorway”: spotkania na miejscu, lokalne realizacje; strona docelowa wizytówki dla EN |
| `/en/web-design-for-tradesmen` | web design for tradesmen | 320; średnio 1.9 domeny linkującej w top 10 | |
| `/en/website-for-plumbers` | website for plumbers, plumbing website design | 390 + 260 | |
| `/en/construction-website-design` | web design for construction companies, construction website design | 390 + 390 + 210 | |
| `/en/website-for-electricians` | website for electricians, electrician website design | 210 + 170 | wpis z 2017 r. na #4 |
| `/en/local-seo-services` | local seo services, seo bournemouth | 1,000 (KD 7), 210 (KD 9) | |
| `/en/website-cost-uk` | website cost uk, how much does a website cost | 480 (KD 5) + 720 (KD 20) | cel: cytowania w AI Overviews |
| `/en/seo-for-plumbers`, `/en/seo-for-electricians` | seo for plumbers / electricians | 260 / 210; średnio 0.8 i 0 domen linkujących | |
| `/en/web-design-poole`, `/en/web-design-southampton` | web design poole / southampton | 320 / 480; KD 22 | **tylko** z realizacją albo prawdziwą treścią lokalną |
| `/en/roofing-website-design` | roofing website design | 90 (dane dla dekarzy niepewne) | najpierw sprawdzenie w Search Console |
| `/en/best-pay-monthly-websites-uk`, `/porownanie-firm-robiacych-strony-uk` | (GEO) porównania ofert EN i PL | – | patrz [04-geo.md](04-geo.md) |
| `/strony-dla-firm-budowlanych` | strona internetowa dla firmy budowlanej (+ warianty) | po ok. 10 | jedyna branża PL z mierzalnym popytem |
| `/poradniki/wizytowka-google-w-uk` | jak założyć wizytówkę google (UK, weryfikacja wideo) | ok. 30 wariantów po ~10 | |
| `/poradniki/ile-kosztuje-strona-internetowa-w-uk` | ile kosztuje strona internetowa (w £) | warianty po 10 | cel: cytowania AI |
| `/strony-internetowe-bournemouth`, `/strony-internetowe-londyn` | strony internetowe bournemouth / londyn | po ok. 10; 20 + 10 | w polskich Mapach w Bournemouth 1 wynik |
| `/en/polish-web-design-agency-uk` | Polish web design agency UK | 0 w Google | ChatGPT sam wysyła tę frazę w zapytaniach pomocniczych |
| strony dla dentystów, księgowych, fryzjerów (PL) | argument: „polski dentysta londyn” 590, „polska księgowa uk” 170, „polski fryzjer londyn” 110 | popyt klientów naszego klienta | zależy od decyzji o polskiej sekcji na stronie klienta (STRATEGIA, rozdział 11) |

Kolejne branże i miasta dodajemy tylko na danych z Search Console. Pomysły odłożone: kalkulator podatku UK po polsku (50/mies., KD 5, magnes na linki, maks. 2 dni), `/pozycjonowanie-stron-uk` (90, KD 8, inny klient). „website for roofers” i „website for landscapers” omijamy, bo Google pokazuje tam katalogi dla właścicieli domów.

**Frazy do omijania:** „website for tradesmen” i „tradesman website” (KD 63–91, intencja katalogowa: Checkatrade), „web design [duże miasto]”, np. Londyn czy Manchester (KD 50–88; wyjątek to Bournemouth i Poole z KD 22, bo tam mieszkasz i działa wizytówka), „seo uk” (480, poza zasięgiem).

## Szablon strony usługowej

Każda strona usługi, branży i miasta ma ten sam szkielet. Ten format działa i w Google, i w AI:

1. **H1 = pytanie lub fraza** („Strony internetowe w UK z wizytówką Google i obsługą zapytań”).
2. **Pierwszy akapit = odpowiedź i przedstawienie firmy:** kto, gdzie, dla kogo, **cena od**, termin. 2–3 zdania, w pierwszej osobie („robię”, nie „robimy”).
3. Cena i co zawiera (tabela lub lista).
4. Jak to działa (3–5 kroków).
5. **Realizacja z liczbami** (przed i po) oraz cytat klienta z imieniem, branżą i miastem. Dopóki ich nie ma: przykładowa strona podpisana jako przykładowa.
6. Konkretne liczby z rynku ze źródłem (np. „41% hydraulików z wizytówką Google nie ma działającej strony”).
7. FAQ (3–6 pytań). Wyniki rozszerzone FAQ zniknęły z Google 7 maja 2026, ale treść dalej pomaga w AI i w long tailu.
8. CTA: formularz (najpierw), WhatsApp / Messenger, rozmowa 15 min. Bez przycisku „Zadzwoń”.
9. **„Ostatnia aktualizacja: [data]”** i autor (Person).

**Tytuł** (`<title>`): fraza + cena + marka, np. `Strony internetowe w UK od £49/mies. | Siteownia Web Design` i `Pay Monthly Website for Tradespeople, from £49/month | Siteownia`. Cena zawsze z `pricing.ts`. W odpowiedziach AI wygrywały strony z ceną w tytule.

**Tekst:** pisany przez człowieka. Polski piszesz sam, angielski przechodzi korektę. Bez tłumaczenia maszynowego (błąd STRONY123) i bez literówek (błąd WebIQ).

## Wizytówka Google: plan działania

Wizytówka daje zapytania **w promieniu Twojej lokalizacji**. Ogólnokrajowy polski popyt zdobywamy przez wyniki organiczne i AI, nie przez Mapy.

**Czynniki rankingu w Mapach** (Whitespark 2026, ankieta 47 ekspertów): 1. główna kategoria, 2. odległość, 3. słowa kluczowe w nazwie firmy, 4. adres w mieście szukającego, 5. otwarte w momencie szukania, 6. wysoka ocena, 7. adres widoczny (nie SAB), 8. dodatkowe kategorie, 9. liczba opinii z tekstem, 10. pinezka na mapie.

**Bournemouth w liczbach (Porter Metrics, 2.12.2026):**

- Angielskie Mapy, „web design”: 20 firm, prawie wszystkie w biurach przy Oxford Road i Lansdowne. Opinie: edirect 87, Ben Web Design 54, UNBXD 50 (ocena 3.8), Envisage Digital 40, Real Agency 25, reszta 0–22. Kilka profili ma 0 opinii, a „Spaced - Web Design” (#5) nie jest nawet przejęty przez właściciela.
- Trzy firmy z „Web Design” w nazwie są w top 20, w tym jedna z 0 opinii na #5. To potwierdza czynnik #3 (słowa w nazwie).
- Polskie Mapy, „strony internetowe”: 1 wynik.
- Wizytówka SAB z domu przegrywa odległością z klastrem przy Oxford Road, gdy ktoś szuka z centrum. Wygrywa nazwą, kategorią, opiniami i godzinami. Realny cel: top 10 w Mapach na „web design” w Bournemouth przy ok. 20 opiniach (szacunek).
- Obszar usług w profilu: Bournemouth, Poole, Christchurch, Ferndown, Wimborne, Ringwood, Southampton, New Forest (Google pozwala do ok. 2 godzin jazdy).

**Konfiguracja:**

- [ ] **Nazwa = prawdziwa nazwa marki**, ta sama na stronie, fakturach i materiałach. Opisowe słowo w nazwie pomaga (czynnik #3) tylko wtedy, gdy jest częścią prawdziwej nazwy. Dopisywanie słów kluczowych do nazwy w profilu jest zakazane i grozi zawieszeniem.
- [ ] **Profil obszaru usług (SAB) z ukrytym adresem domowym**, obszar do ok. 2 godzin jazdy (wytyczne Google). Pokazanie adresu przez SAB ma u Whitespark wysoki wynik ryzyka zawieszenia. **Nigdy biuro wirtualne.**
- [ ] **Kategoria główna:** „Web designer” (sprawdzić dokładną nazwę w panelu). Dodatkowe kategorie pokrewne, np. usługi marketingu internetowego, jeśli są dostępne.
- [ ] **Godziny:** prawdziwe. Masz drugą pracę, więc wpisz godziny, w których odpowiadasz na wiadomości i możesz się spotkać. „Otwarte teraz” to czynnik #5, ale nieprawdziwe godziny szkodzą bardziej.
- [ ] **Opis:** pierwsze zdanie po angielsku, drugie po polsku („Obsługa w języku polskim”), cena od, obszar, spotkania na miejscu w BCP po umówieniu.
- [ ] **Usługi z cenami** z [09](09-katalog-uslug.md): plany Start, Wzrost i Pro, Strona jednorazowo (z wizytówką w cenie), sama wizytówka Google £99 (ceny startowe; po przełączeniu cen zmień je także tutaj).
- [ ] **Link do strony z UTM:** `/?utm_source=google&utm_medium=organic&utm_campaign=gbp`, żeby w analityce odróżnić wizytówkę od wyników organicznych.
- [ ] **Telefon:** brytyjski numer, identyczny wszędzie (NAP). Nieodebrane połączenia dostają SMS z linkiem do formularza (system z etapu 4). Główny przycisk w profilu to strona i wiadomości, nie telefon.
- [ ] **Zdjęcia:** prawdziwe (Ty przy pracy, spotkanie z klientem w BCP, zrzuty realizacji; Twoje zdjęcie dojdzie później). Nowe zdjęcia co miesiąc.
- [ ] **Wpisy:** 1 tygodniowo (nowa realizacja, poradnik, porada).

**Weryfikacja wideo** (dla SAB, nagranie na żywo, jedno ujęcie bez cięć). Google chce zobaczyć trzy rzeczy:

1. **Gdzie jesteś:** ulica, tabliczka z nazwą ulicy, okolica.
2. **Że firma istnieje:** coś z nazwą „Siteownia Web Design”. **Naklejki z logo nie są potrzebne.** Wystarczą wydruki z domowej drukarki: faktura, umowa albo oferta z nazwą firmy, plus Twoje narzędzia pracy (laptop, biurko).
3. **Że nią zarządzasz:** na ekranie zalogowany panel domeny `siteownia.co.uk`, strona na żywo, konto Stripe albo poczta firmowa z nazwą firmy.

Wizytówki papierowe są opcjonalne (ok. £15, przydają się na spotkaniach w BCP), ale nie są warunkiem. Wymagania Google bywają zmieniane; jeśli weryfikacja zostanie odrzucona, nagrywamy ponownie z większą liczbą dowodów. **Nigdy biuro wirtualne.**

**Opinie:**

| Cel | Termin | Skąd |
|---|---|---|
| 3–5 | koniec grudnia | dotychczasowi klienci (strony barberów, krawcowej) |
| 10 | koniec lutego | Sterling Sky odnotował wzrost pozycji po przekroczeniu 10 (mała próba) |
| 20 | koniec maja | 47% konsumentów w USA nie wybierze firmy z mniej niż 20 opiniami (BrightLocal; liczba niepotwierdzona w oryginale) |

Zasady: 1–2 opinie tygodniowo, równomiernie. Tylko prawdziwi klienci, **zero nagród** (ustawa DMCC, kary do 10% obrotu). Na każdą opinię odpowiadasz w ciągu 48 godzin, w języku opinii. Polskie opinie są w porządku: to dowód dla polskich klientów.

W niszy próg jest niski: polskie pakiety lokalne mają wizytówki z 4, 34 i 88 opiniami, a angielski pakiet dla „web design for tradesmen” z 0–3.

## Katalogi i linki

**Cel na 3 miesiące: 10–20 wartościowych domen linkujących, a nie 140.**

Kolejność (dane NAP identyczne co do znaku):

1. **Platformy:** Google Business Profile, **Bing Places** (źródło dla ChatGPT i Copilota), **Apple Business Connect**.
2. **Katalogi UK (8–12):** Yell (nofollow, ale ważna cytacja), FreeIndex, Thomson Local, Scoot, 192.com, Yelp, Hotfrog, Cylex, Bark (tylko profil).
3. **Platformy agencji:** **Sortlist** (#1 na „tworzenie stron internetowych uk”!), Clutch, DesignRush, GoodFirms.
4. **Polskie katalogi:** polskiestrony.co.uk (nofollow, ale cytowany przez ChatGPT), londynek.net (cytowany przez ChatGPT), mypolska.uk, Oferteo.
5. **Realizacje u klientów:** stopka z `rel="nofollow"` albo link ze strony „O nas” klienta do naszego studium przypadku.
6. **Społeczność polska:** strona dla polskiej szkoły sobotniej, parafii, radia lub klubu (DiSpace ma w ten sposób dofollow z polskieradioscotland.co.uk i polskaszkolainverness.co.uk). ⚠️ Wymaga jednej wiadomości do organizacji. **Twoja decyzja**, czy to mieści się w regule „tylko inbound”.
7. **Magnes na linki:** darmowe narzędzie „link do opinii Google + kod QR” (etap 5) i ewentualnie kalkulator podatku po polsku (odłożony).
8. **Prośby dziennikarzy:** Featured, Qwoted (odpowiadamy na zapytania, nie wysyłamy zimnych pitchy).
9. **YouTube:** kanał studia (szczegóły w [04-geo.md](04-geo.md)).

**Nie robimy:** linków dofollow w stopkach klientów, kupionych artykułów, katalogów „dofollow za opłatą”, wymiany linków, dokładnych anchorów w artykułach gościnnych.

## Technika (Astro, Vercel Pro)

- [ ] Statyczny HTML, **zero JS na stronach treści** poza tym, co niezbędne (np. przełącznik menu).
- [ ] Core Web Vitals z zapasem: LCP < 2.0 s, INP < 200 ms, CLS < 0.1 (progi Google to 2.5 s / 200 ms / 0.1).
- [ ] Obrazy w AVIF lub WebP z wymiarami; `alt` w języku strony.
- [ ] Sitemap z i18n (`@astrojs/sitemap`), zgłoszona w Search Console i Bing Webmaster Tools.
- [ ] Kanoniczny URL na każdej stronie; jedna wersja domeny (bez lub z `www`) i jeden format końcowego `/`.
- [ ] Strona 404 zwraca kod 404.
- [ ] **Dane strukturalne:**
  - `ProfessionalService` na stronie głównej, z `areaServed`, `priceRange`, `sameAs` (wizytówka, Clutch, Sortlist, LinkedIn, YouTube).
  - `Service` + `Offer` z ceną w GBP na stronach usług.
  - `Person` dla założyciela.
  - `BreadcrumbList`.
  - `Article` z `datePublished` i `dateModified` na poradnikach.
  - **Bez `AggregateRating`** na własnej stronie, bo opinie o sobie samym nie dają gwiazdek.
- [ ] **IndexNow** dla Binga i partnerów (skrypt po buildzie na Vercel, wysyła zmienione URL-e). Google go nie używa.
- [ ] **`/llms.txt`** generowany z tych samych danych co sitemap i cennik (wzór w [04-geo.md](04-geo.md), działanie 8).
- [ ] `robots.txt` i zapora Vercel (reguły botów AI): patrz [04-geo.md](04-geo.md).
- [ ] Linkowanie wewnętrzne: każda strona usługi linkuje do cennika, realizacji i kontaktu; każdy poradnik do właściwej usługi.
- [ ] Większych partii stron nie publikujemy w trakcie ogłoszonej aktualizacji rdzenia Google (2026: marzec, maj, listopad).

## Harmonogram efektów (szacunek)

Ahrefs: tylko 1.74% nowych stron trafia do top 10 w ciągu roku. To jednak średnia zdominowana przez trudne frazy. W tej niszy 7-tygodniowe wideo jest #5 na frazę z KD 4, a na frazy miejskie nie ma trafnej strony.

| Termin | Oczekiwany efekt |
|---|---|
| tygodnie | długi ogon i frazy miejskie PL |
| 1–3 mies. | top 10 na „tworzenie stron internetowych uk” (KD 4); polskie Mapy w Bournemouth po weryfikacji i ok. 10 opiniach |
| 3–6 mies. | top 3 na „strony internetowe uk”; top 10 na pierwsze frazy EN o niskiej trudności (seo for plumbers, pay monthly website, small business web design KD 3); top 10 w Mapach na „web design” w Bournemouth przy ok. 20 opiniach |
| 6–12 mies. | stabilny ruch EN; „web design for small business” |

## Mierniki SEO (co tydzień)

1. Opublikowane strony (łącznie i w tym tygodniu).
2. Search Console: wyświetlenia i kliknięcia, osobno PL (`/`) i EN (`/en/`).
3. Pozycje 10 fraz głównych (5 PL, 5 EN).
4. Wizytówka: wyświetlenia, kliknięcia w stronę (UTM `gbp`), połączenia i wiadomości.
5. Liczba opinii.

Raz w miesiącu: liczba domen linkujących, strony z wyświetleniami bez kliknięć (do poprawy tytułu) i frazy, na które pojawiają się wyświetlenia bez dedykowanej strony (kandydaci na nowe podstrony).
