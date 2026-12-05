# Dziennik budowy Siteowni

Tu odhaczamy, co zrobione, a co nie: Ty i Claude, w tym samym pliku. Plan i uzasadnienia są w [strategia/STRATEGIA.md](strategia/STRATEGIA.md) (rozdział 7), tutaj tylko stan.

**Jak odhaczać:** `[ ]` nie zrobione, `[~]` w toku, `[x]` zrobione. Przy odhaczeniu dopisz datę i kto: `[x] … (5.12, Bartek)` albo `(5.12, Claude)`. Każdą sesję pracy zapisz jedną linijką w „Wpisach” na dole.

**D0** (domena + brytyjski numer) = ____ . Do D0 można budować, publikować dopiero po nim.

---

## ▶ Następna budowa w kolejce

1. **`/en/website-cost-uk`** (etap 5). (#3–#9 oraz pierwsze 5 stron etapu 5 zbudowane 4–5.12, czekają na Twój przegląd. Bez domeny budujemy na zapas z umiarem.)

**Blokuje publikację (Twoje, nie kod):** etap 0, przede wszystkim domena i numer telefonu → D0, oraz opłata ICO przed uruchomieniem formularza.

---

## Etap 0: Formalności (Bartek, do D0)

- [ ] Sole trader w HMRC (Self Assessment)
- [ ] Domena `siteownia.co.uk` + przekierowania (`siteownia.uk`, `sajtownia.co.uk`, `sajtownia.pl`), zabezpieczone `.pl` i `.com`
- [ ] Brytyjski numer + WhatsApp Business
- [ ] Poczta na domenie (SPF, DKIM, DMARC)
- [ ] Opłata ICO Tier 1
- [ ] Wydruki z nazwą firmy do weryfikacji wizytówki
- [ ] Konta `@siteownia`: Facebook, Instagram, YouTube, LinkedIn
- [ ] Arkusz „Dane firmy” (PL i EN, opis 750 znaków)
- [x] Ceny startowe (3.12)

## Etap 1: Fundament widoczności (D0)

- [ ] Wizytówka Google (obszar usług BCP, ukryty adres)
- [ ] Weryfikacja wideo wizytówki
- [ ] Search Console + Bing Webmaster (rekord DNS)
- [ ] Bing Places + Apple Business Connect
- [ ] Profile społecznościowe uzupełnione
- [ ] Lista dotychczasowych klientów do próśb o opinię

## Etap 2: Strona Siteowni v1 (budowa teraz, publikacja D0+1)

**Strony:**

- [~] 1. `/` + `/en/` (strona główna) — zbudowana 3.12; otwarte: wysokości sekcji (bramka jakości), test na telefonie
- [~] 2. `/cennik` + `/en/pricing` — zbudowana 4.12 (Claude): kalkulator wyceny, porównanie planów z filtrem, dodatki do wyceny, formularz z wyceną; otwarte: Twój przegląd, test na telefonie, bramka jakości skilla nieuruchomiona
- [~] 3. `/en/pay-monthly-website` — zbudowana 4.12 (Claude) z projektu na canvasie (https://claude.ai/artifact/CQmDpuM8dCGxWEEYkvU3UH): GSAP + ScrollTrigger + SplitText, suwak „pierwszy rok”, przełącznik planów, formularz do /api/lead (source: pay-monthly), JSON-LD z FAQPage, link w stopkach EN i w llms.txt; sprawdzona w przeglądarce (desktop + telefon); otwarte: Twój przegląd, test na prawdziwym telefonie
- [~] 4. `/en/web-design-bournemouth` — zbudowana 4.12 (Claude): mapa zatoki w three.js w hero (kropki Poole–Southampton, limonkowa fala z Bournemouth, kropki unoszą się pod kursorem), demo „Twoja wizytówka w lokalnym wyszukiwaniu” (branża, miasto, przed/po), przypięty poziomy tor „co dostajesz”, akapit podświetlany przewijaniem, ceny z pricing.ts, 4 kroki, FAQ (FAQPage), formularz do /api/lead (source: bournemouth); tylko EN, bez pary PL; link w stopkach EN i w llms.txt; sprawdzona w przeglądarce (1440 + telefon); otwarte: Twój przegląd, test na prawdziwym telefonie, bramka jakości skilla nieuruchomiona
- [~] 5. `/wizytowka-google` + `/en/google-business-profile-setup` — zbudowana 4.12 (Claude): pole pinezek w three.js w hero (Twoja limonkowa pinezka spada, karta wizytówki idzie za nią, pinezki unoszą się pod kursorem), test „Sprawdź swoją wizytówkę” (8 przełączników, telefon z podglądem, wynik %, lista braków przechodzi do formularza), 6 kroków w kartach nakładanych przy przewijaniu, weryfikacja wideo w przypiętym wizjerze (3 ujęcia, scrub), 10 czynników Whitespark 2026 z filtrem Flip, ceny £99 / £495 / od £49/mies. z pricing.ts + dodatki, FAQ (FAQPage), formularz do /api/lead (source: gbp); PL i EN z hreflang; link w stopkach i w llms.txt; sprawdzona w przeglądarce (1440, 768, telefon); otwarte: Twój przegląd (zwłaszcza wagi testu), test na prawdziwym telefonie, bramka jakości skilla nieuruchomiona
- [~] 6. `/tworzenie-stron-internetowych` — zbudowana 4.12 (Claude): stos 5 warstw strony w three.js w hero (Układ, Projekt, Teksty, Google, Zapytania; przy przewijaniu składają się w gotową stronę, warstwa pod kursorem się unosi; na tablecie i telefonie stos nad tekstem), przypięta sekcja „Pięć etapów” (makieta strony elektryka składa się etap po etapie), podgląd strony dla 4 branż z przełącznikiem telefon/komputer (Flip), „Rozmawiamy po polsku, strona mówi po angielsku” (polski opis → angielski tekst), co dostajesz za £495 + przeniesienie strony z Wix/WordPress/Yell, ceny z pricing.ts, FAQ (FAQPage), formularz do /api/lead (source: web-design); tylko PL, bez pary EN; link w stopkach PL i w llms.txt; sprawdzona w headless Chrome (1440, 1024, 768, 390); otwarte: Twój przegląd, test na prawdziwym telefonie, bramka jakości skilla nieuruchomiona
- [~] 7. `/o-mnie` + `/en/about` — zbudowana 4.12 (Claude): hero z wizytówką „Bartek” (zdjęcie wskoczy samo po ustawieniu `photo` w `business.ts`), „Dlaczego Siteownia” (word-highlight + 5 zasad z cenami z pricing.ts), „Jak pracuję” (4 karty), „Skąd nazwa” (Site + ownia), FAQ (FAQPage), formularz do /api/lead (source: about); PL i EN z hreflang; schema AboutPage + Person; link w stopkach wszystkich stron, w sekcji „O mnie” na stronie głównej i w llms.txt; sprawdzona w headless Chrome (1440, 390), bez błędów w konsoli; „Moja historia” dopisana z Twoich danych, `fullName` = Bartosz Jasiński; otwarte: Twój przegląd tekstu historii, bramka jakości skilla nieuruchomiona
- [~] 8. `/kontakt` + `/en/contact` — zbudowana 4.12 (Claude): formularz dwuetapowy na pierwszym ekranie (ten sam co na stronie głównej, source: contact-page), obietnice obok, „Co dalej” (word-highlight + 3 kroki), dane firmy (nazwa, prowadzący, Bournemouth, obszar, języki, czas odpowiedzi; e-mail i telefon jako tekst pojawią się same po wpisaniu w `business.ts`), kanały WhatsApp (EN) / Messenger (PL) / e-mail / Cal.com tylko gdy są ustawione, FAQ (FAQPage); PL i EN z hreflang; schema ContactPage + ContactPoint; link w stopkach, „Enquiry form” w llms.txt prowadzi tu; sprawdzona w headless Chrome (1440, 390), bez błędów w konsoli; otwarte: Twój przegląd, wysyłka formularza do sprawdzenia na Vercelu
- [~] 9. Prawo: polityka prywatności PL/EN zrobiona (3.12); `/warunki` + `/en/terms` zbudowane 4.12 (Claude): hero z kartą „W skrócie” (6 mies. / 30 dni / 12 opłat / 2 rundy / 0 VAT, liczby z pricing.ts), zdanie „Nie trzymam nikogo umową…” (word-highlight), 16 punktów z przypiętym spisem treści (zakres, terminy i poprawki, płatności, ceny startowe i CPI, minimum i wypowiedzenie, własność, hosting, czego nie obiecuję, Twoja część, powierzenie danych UK GDPR + PECR + DMCC, podpis nofollow, odpowiedzialność, konsumenci 14 dni, prawo Anglii i Walii), data obowiązywania w `TERMS_UPDATED` (`data/terms.ts`); PL i EN z hreflang; schema WebPage + BreadcrumbList; link w stopkach wszystkich stron, „Pełne warunki współpracy” w sekcji „Bez haczyków” na stronie głównej i w llms.txt; sprawdzona w headless Chrome (1440, 390), bez błędów w konsoli; punkty spoza strategii potwierdzone przez Bartka 4.12 (wpis cd. 11); otwarte: przegląd prawnika przed pierwszym klientem

**Technika:**

- [x] `pricing.ts` z przełącznikiem `PRICE_STAGE` (3.12)
- [~] Dane strukturalne: `ProfessionalService` i `Person` są; `Service` + `Offer` + `BreadcrumbList` na cenniku (4.12); brakuje na kolejnych podstronach
- [x] Sitemap z i18n, `robots.txt`, `llms.txt` (3.12)
- [~] Formularz dwuetapowy + `/api/lead` (3.12); 4.12 (Claude) podpięty system zapytań: arkusz, powiadomienie i potwierdzenie przez Amazon SES; czeka na konfigurację (zob. `system-zapytan/README.md`)
- [ ] Vercel Web Analytics włączone + zdarzenia (teraz wyłączone w `astro.config.mjs`)
- [ ] Core Web Vitals na telefonie zmierzone (LCP < 2 s, INP < 200 ms, CLS < 0.1)
- [ ] WCAG 2.2 AA sprawdzone
- [x] Minimalny `strona/CLAUDE.md` (4.12, Claude)
- [ ] Publikacja na Vercel → sitemap w Search Console i Bing → IndexNow → ręczne zgłoszenie adresów

## Etap 3: Gotowość sprzedażowa (równolegle z 2)

- [ ] Cal.com (15 min PL/EN, spotkanie w BCP)
- [ ] Szablon oferty
- [~] Warunki współpracy B2B: tekst na `/warunki` + `/en/terms` (4.12, Claude); punkty potwierdzone 4.12; dołączyć do szablonu oferty
- [~] Stripe: Bacs Direct Debit w kodzie (link do płatności przy kliencie, webhook, stan w panelu; 4.12, Claude). Zostaje po Twojej stronie: konto Stripe, włączenie Bacs, klucz i webhook (klienci/README.md, „Płatności”)
- [ ] Brief klienta w Tally (PL i EN)
- [ ] Arkusz zapytań i klientów (CRM)
- [ ] Program do faktur zgodny z MTD
- [x] Checklisty: start, publikacja, przekazanie, prośba o opinię (4.12, Claude): `operacje/checklisty.md`
- [x] Gotowe odpowiedzi na 10 pytań (PL i EN) (4.12, Claude): 51 pytań w `operacje/odpowiedzi.md`

## Etap 4: Dowody i system zapytań (od D0+2)

- [ ] 3 przykładowe strony (hydraulik, budowlaniec, elektryk) pod `/examples/…` → karty w `src/data/examples.ts` na `live`
- [~] System zapytań na sobie (SMS po nieodebranym, potwierdzenie formularza, lista, przypomnienia, prośba o opinię) — kod gotowy 4.12 (Claude), na AWS zamiast Twilio: `/api/lead` (arkusz + SES), `/api/missed-call` (SMS przez AWS End User Messaging), `/api/review`, skrypt arkusza `system-zapytan/apps-script/Code.gs`; otwarte (Bartek): arkusz + Apps Script (można już teraz), konto AWS i SES po D0, rejestracja nadawcy SMS „Siteownia”, wybór MacroDroid albo Amazon Connect, link do opinii w `data/zapytania.ts`
- [ ] 2–3 opisane realizacje
- [ ] 3–5 opinii Google
- [ ] 2 filmy na YouTube

## Etap 5: Treści fazy 2 i katalogi (od D0+3, ~4 tyg., maks. 1 strona dziennie)

- [~] `/en/web-design-for-tradesmen` — zbudowana 4.12 (Claude): fraza „web design for tradesmen”, hero z liczbą 35% (spis Digital Royalty, TechRadar, XI 2026), „własne zapytania zamiast kupowanych” (word-highlight), co dostajesz, 4 branże, plany z pricing.ts, 4 kroki, FAQ, formularz (source: tradesmen); otwarte: Twój przegląd
- [~] `/en/website-for-plumbers` — zbudowana 4.12 (Claude): 41% hydraulików bez strony (to samo źródło), strony usług (awarie, kotły, łazienki, miasta), FAQ m.in. o Gas Safe (tylko jeśli masz rejestrację), formularz (source: plumbers); otwarte: Twój przegląd
- [~] `/en/construction-website-design` — zbudowana 4.12 (Claude): 846 000 firm budowlanych MŚP (DBT 2026), realizacje, usługi, formularz wyceny, follow-up, FAQ, formularz (source: construction); otwarte: Twój przegląd
- [~] `/en/website-for-electricians` — zbudowana 4.12 (Claude): fraza „website for electricians” 210 + „electrician website design” 170, 38% elektryków bez strony (spis Digital Royalty, TechRadar), strony usług (EICR dla wynajmujących, ładowarki EV, wymiana instalacji i rozdzielnic, miasta), FAQ m.in. o NICEIC/NAPIT (tylko jeśli masz), formularz (source: electricians); w menu Branże, stopkach stron branżowych i llms.txt
- [~] `/en/local-seo-services` — zbudowana 5.12 (Claude): Porter (Google UK) „local seo services” 1 000 (KD 7), „local seo company” 390 (KD 5), „local seo agency” 590, „local seo for small business” 170, „local seo expert” 170 (KD 4), „seo for tradesmen” 110; top 10 to rankingi agencji i Facebook, jedna usługa „from £129/mo”. Oferta: plany bez strony (od £29), tabela planów z przełącznikiem ze stroną / bez, cytat z pomocy Google (trafność, odległość, rozpoznawalność; nie da się zapłacić za lepszą pozycję), „czego nie robię”, dodatki jednorazowe; source: local-seo
- [ ] `/en/website-cost-uk`
- [ ] `/en/checkatrade-vs-own-website`
- [ ] `/en/free-google-review-link-qr-code` (narzędzie)
- [ ] `/en/google-business-profile-suspended`
- [~] `/strony-dla-firm-budowlanych` — zbudowana 4.12 (Claude) na prośbę Bartka razem z `/strony-dla-hydraulikow` i `/strony-dla-fachowcow`: treść pisana dla polskich firm w UK (strona klienta po angielsku, obsługa po polsku), bez hreflang do stron EN, frazy i wyniki Google sprawdzone w Porterze (komentarz w `data/trades-pl.ts`), FAQ, formularz (source: pl-budowlanka, pl-hydraulicy, pl-fachowcy); otwarte: Twój przegląd
- [ ] `/poradniki/wizytowka-google-w-uk`
- [ ] `/poradniki/ile-kosztuje-strona-internetowa-w-uk`
- [ ] `/porownanie-firm-robiacych-strony-uk`
- [ ] Platformy agencji (Sortlist, Clutch, DesignRush, GoodFirms)
- [ ] Katalogi UK (Yell, FreeIndex, Thomson Local, Scoot, 192.com, Yelp, Hotfrog, Cylex, Bark, Trustpilot)
- [ ] Polskie katalogi (polskiestrony.co.uk, londynek.net, mypolska.uk)
- [ ] Pomiar bazowy AI (20 promptów), potem co tydzień
- [ ] Filmy 3–4

## Etap 6: Pierwsi klienci (od pierwszego zapytania)

- [ ] Pierwsze zapytanie przyjęte
- [ ] Pierwsza oferta wysłana
- [ ] Pierwszy klient podpisany (zaliczka / Direct Debit)
- [ ] Pierwsza strona klienta opublikowana
- [ ] Pierwszy raport miesięczny wysłany

## Etap 7: Skala treści i GEO (luty – marzec)

- [ ] Strony z listy lutowej (STRATEGIA, etap 7)
- [ ] Strony z listy marcowej
- [ ] 10+ opinii
- [ ] Pierwsza wzmianka w AI

## Etap 8: Optymalizacja na danych (od lutego)

- [ ] Pierwszy comiesięczny przegląd (pierwszy poniedziałek lutego)

## Etap 9–10: Rozszerzenie i skalowanie

Dopiero po 10 klientach w abonamencie albo w maju. Lista w STRATEGIA, etapy 9 i 10.

---

## Wpisy

- **3.12.2026 (Claude):** strategia v1.2; strona główna PL/EN, polityka prywatności, `/api/lead`, `pricing.ts`, sitemap, `robots.txt`, `llms.txt` w `strona/`. Bramka jakości zostawiona otwarta (wysokości sekcji).
- **3.12.2026 (Claude):** założony ten dziennik.
- **4.12.2026 (Claude):** `/cennik` + `/en/pricing` (GSAP: liczby, wykres 24 mies., filtr Flip; momenty pinned-chapters i word-highlight); link z sekcji cen i stopki strony głównej; `llms.txt` i sitemap z cennikiem; poprawka przewijania tabeli w `site.css` (`.pt` position:relative).
- **4.12.2026 (Claude), cd.:** paleta **Electric Lime** wdrożona w kodzie (wcześniej była tylko w artefakcie z czatu „PALETA KOLOROW”): tło #F5F5EF, tekst #11130F, akcent #C6FF00 (tylko wypełnienia i na ciemnym), oliwka #4F7300 do akcentów na jasnym, szary #4E5348 / #858B7C, karty #FFFFFF; zmienione `site.css`, `pricing.css`, theme-color, favicon, obrazy OG (`scripts/make-og.mjs`), strona odpowiedzi `/api/lead`. Menu „Ceny”/„Prices” na stronie głównej prowadzi teraz do `/cennik/` i `/en/pricing/`.
- **4.12.2026 (Claude), cd. 2:** spotkania na miejscu w BCP **zdjęte ze strony** (hero, fakty, kroki, FAQ „Czy możemy się spotkać?”, obszar, `llms.txt`, `meetIn` z `business.ts`). Spotkania zostają tylko w wizytówce Google. Paleta dokładnie w kolorach marki: **#DFFE02** (akcent), **#000000** (tekst, ciemne sekcje), **#E8E8E8** (szare tło), **#FFFFFF** (tło, karty); pochodne neutralne bez oliwkowego odcienia (#4D4D4D, #8C8C8C, #D4D4D4, #DADADA, #2B2B2B), akcent na jasnym #566200 (kontrast 6,7:1). Obrazy OG wygenerowane ponownie.
- **4.12.2026 (Claude), cd. 3:** **jeden styl Siteownia** dla wszystkich podstron. Wspólny nagłówek `SiteHeader.astro` (logo → strona główna, menu: Jak to działa · Abonament · Cennik · Przykłady · Pytania, przełącznik PL/EN na tę samą stronę w drugim języku); „Dla kogo” wypadło z menu, żeby zmieścić „Abonament”. **Polska wersja** strony abonamentu: `/strona-w-abonamencie/` (hreflang z `/en/pay-monthly-website/`, schema, sitemap, `llms.txt`, linki w stopkach). **Przyciski** przebudowane: wypełnienie na hover to druga warstwa tła zamiast `::before` (koniec z ciemną obwódką na rogach, obrys przycisku liniowego zostaje), warianty `.btn-primary` / `.btn-line` / `.btn-lime`, rozmiary `.btn-sm` / `.btn-lg`, efekt magnetyczny `data-mag` przeniesiony do `site.ts` (CTA w hero na wszystkich stronach). **Kickery** nowe: tag z czarnym obrysem i limonkową komórką z numerem (`.eyebrow`) albo pulsującą kropką (`.pre`), komórka wypełnia się przy przewijaniu. **Oliwka (#566200) usunięta** całkowicie: tekst i ikony na jasnym tle są czarne, akcenty to limonka z czarnym obrysem/tekstem. Wspólne przełączniki `.seg` i chipy `.opt` w `site.css`. Katalog assetów: **`/system/`** (noindex, poza sitemapą): kolory, typografia, kickery, przyciski, przełączniki, chipy. Nowe podstrony budujemy tylko z tych klocków.
- **4.12.2026 (Claude), cd. 4:** `/en/web-design-bournemouth/` (EN, bez polskiej pary): `Bournemouth.astro`, `bournemouth.css`, `scripts/bournemouth.ts` (GSAP), `scripts/bay.ts` (three.js 0.187, ładowany leniwie po wyrenderowaniu tekstu, ~130 KB gzip; bez WebGL rysuje te same kropki płasko), słowa w `data/bournemouth.ts`, schema `bournemouthSchema()` (WebPage, BreadcrumbList, Service, FAQPage). Bez spotkań na miejscu w treści. copy-lint: 0 FAIL, 2 WARN (numerowane kickery, styl całej strony).
- **4.12.2026 (Claude), cd. 5:** `/wizytowka-google` + `/en/google-business-profile-setup`: `Gbp.astro`, `styles/gbp.css`, `scripts/gbp.ts` (GSAP: ScrollTrigger, SplitText, Flip), `scripts/pins.ts` (three.js, ładowany leniwie; bez JS/WebGL zostaje płaski obrazek), słowa w `data/gbp.ts` (PL i EN pisane osobno), schema `gbpSchema()` (WebPage, BreadcrumbList, Service z Offer, FAQPage), `BUSINESS.pages.gbp`. Wszystkie ceny (także dodatki £149 / £49 / £99) czytane z `pricing.ts`. Wagi testu (20/20/10…) to moja ocena na podstawie Whitespark, opisana na stronie jako szacunek. Adres w przykładach tylko jako ulica bez numeru.
- **4.12.2026 (Claude), cd. 6:** `/tworzenie-stron-internetowych/` (PL, bez pary EN): `WebDesign.astro`, `styles/tworzenie.css`, `scripts/tworzenie.ts` (GSAP: ScrollTrigger, SplitText, Flip, ScrambleText, Text), `scripts/layers.ts` (three.js, ładowany leniwie; bez WebGL zostaje płaski obrazek warstw), słowa w `data/tworzenie.ts`, schema `webDesignSchema()` (WebPage, BreadcrumbList, Service z ofertą jednorazową i abonamentem, FAQPage), `BUSINESS.pages.webDesign`. „Przeniesienie strony” w formularzu wysyła `need: other` + dopisek w wiadomości (API przyjmuje tylko 5 wartości). copy-lint: 0 FAIL, 2 WARN (numerowane kickery, styl całej strony). Uwaga: panel przeglądarki w aplikacji chodzi ~2 kl./s na każdej animowanej stronie (też na starych), zrzuty robione w headless Chrome.
- **4.12.2026 (Claude), cd. 7:** cały projekt wgrany na GitHuba (prywatne repo `siteownia`, gałąź `main`) pod pracę Claude Code w chmurze; dodane `CLAUDE.md` i skille projektowe w `.claude/skills/`.
- **4.12.2026 (Claude), cd. 8:** `/o-mnie` + `/en/about`: `About.astro` (jeden komponent na oba języki), `styles/about.css`, słowa w `data/about.ts` (PL i EN pisane osobno), schema `aboutSchema()` (AboutPage, BreadcrumbList, Person, FAQPage), `BUSINESS.pages.about`. Bez spotkań na miejscu. Sekcja „Moja historia” renderuje się dopiero po wpisaniu `story.paras`, żeby nie wymyślać życiorysu. Link „Więcej o mnie” w sekcji O mnie na stronie głównej (`about.more` w `content.ts`) i „O mnie”/„About me” w stopkach.
- **4.12.2026 (Claude), cd. 9:** „Moja historia” na `/o-mnie` i `/en/about` (z Polski, Bournemouth, strony robione wcześniej, Siteownia z zamiłowania do tej pracy, dwa języki, praca w pojedynkę); `fullName` w `business.ts` (Person w schemacie strony głównej i O mnie, stopki, polityka prywatności). Polska stopka: „Firmę Siteownia Web Design prowadzi Bartosz Jasiński (sole trader).” zamiast „nazwa handlowa” z nazwiskiem w mianowniku.
- **4.12.2026 (Claude), cd. 10:** `/kontakt` + `/en/contact`: `Contact.astro`, `styles/contact.css`, słowa w `data/contact.ts`, schema `contactSchema()`, `BUSINESS.pages.contact`, linki „Kontakt”/„Contact” w stopkach. Bez spotkań na miejscu i bez przycisku „Zadzwoń”.
- **4.12.2026 (Claude), cd. 11:** `/warunki` + `/en/terms`: `Terms.astro` (jeden komponent na oba języki), `styles/terms.css`, słowa i schema `termsSchema()` w `data/terms.ts` (bez zmian w `schema.ts`), `BUSINESS.pages.terms`, linki w stopkach, w sekcji „Bez haczyków” i w `llms.txt`. Z strategii (01, 09, STRATEGIA etap 3): minimum 6 mies. / 30 dni, własność, 2 rundy poprawek, 7 dni od treści, płatność 50/50 i Direct Debit, ceny startowe zachowane, CPI raz w roku, powierzenie danych, PECR, DMCC, nofollow, 14 dni dla konsumentów. **Dopisane przeze mnie, potwierdzone przez Bartka 4.12:** opłaty miesięczne w planie ze stroną od dnia publikacji (i od niej liczone minimum), 30 dni wypowiedzenia także po minimum ze stroną, wstrzymanie prac po 14 dniach zaległości, uprzedzenie 30 dni o CPI i o zmianie warunków, wykup strony przed 12. opłatą (£495 minus £20 za każdy opłacony miesiąc), przekazanie strony bez dopłaty, gdy to ja kończę współpracę, limit odpowiedzialności do płatności z 12 miesięcy, prawo Anglii i Walii. copy-lint: 0 FAIL, 2 WARN (numerowane punkty to numeracja klauzul, karta liczb ze strategii).
- **4.12.2026 (Claude), cd. 12:** system zapytań (etap 4) na AWS zamiast Twilio (decyzja Bartka: Twilio za drogie). `/api/lead` zapisuje do arkusza Google (Apps Script), mailuje Bartkowi i potwierdza klientowi przez Amazon SES; nowe `/api/missed-call` (jeden SMS z linkiem do `/en/contact/`, tylko komórki UK, raz na 12 godz.) i `/api/review` (prośba o opinię po statusie „Zakończone”). Podpis AWS SigV4 bez SDK (`lib/aws.ts`, sprawdzony na wektorach testowych AWS), teksty w `data/zapytania.ts`, zmienne `LEAD_*` w `astro.config.mjs`. Polityka prywatności wymienia AWS, Google i SMS po nieodebranym. Instrukcja i koszty (< £5/mies.): `system-zapytan/README.md`.
- **4.12.2026 (Claude), cd. 12:** trzy strony z etapu 5 na zapas (tylko EN): `/en/web-design-for-tradesmen`, `/en/website-for-plumbers`, `/en/construction-website-design`. Jeden komponent `TradePage.astro` + `styles/tradesmen.css`, słowa w `data/tradesmen.ts` i `data/trades.ts`, schema w `data/trades-schema.ts` (WebPage, BreadcrumbList, Service z ofertami, FAQPage), wpisy w `BUSINESS.pages`, llms.txt, link w angielskiej stopce strony głównej. Liczby rynkowe tylko ze źródłem podlinkowanym na stronie.
- **4.12.2026 (Claude), cd. 13:** panel `/panel/` (krok 1 backendu dla klientów): jeden ekran z przychodem względem £3000, zapytaniami na dziś (status, termin, notatka), wszystkimi zapytaniami, rejestrem klientów z „Dodaj klienta”, stanem każdej podstrony i stron klientów, wdrożeniami z Vercela, „Testuj formularz” i listą tego, co z systemu zapytań już działa. Hasło `PANEL_PASSWORD` (podpisane ciasteczko, bez kont), opcjonalnie `PANEL_VERCEL_TOKEN`; poza Google (`noindex`, `robots.txt`, bez sitemap). Decyzja Bartka: dane wszystkich klientów na razie w jednym arkuszu (kolumna „Klient”, zakładka „Klienci”, status „Test”; nowe akcje w `Code.gs`), później DynamoDB; dostęp do danych tylko przez `lib/panel-store.ts`. Instrukcja w `system-zapytan/README.md` (sekcja Panel).
- **4.12.2026 (Claude), cd. 14:** krok 2 backendu dla klientów: wspólny formularz dla stron klientów. `/api/k/lead` (CORS, przyjmuje tylko z adresu strony klienta wpisanego w panelu, klient musi mieć status Aktywny/Wdrożenie, honeypot i czas wypełnienia), `public/k/form.js` (kod do wklejenia, działa też bez JS), maile w imieniu klienta przez SES (`data/klienci.ts`, `fromName` w `lib/aws.ts`). Panel: pole „E-mail do zapytań”, kod formularza do skopiowania po dodaniu klienta, zapytania klientów oznaczone nazwą klienta i liczone przy kliencie; „Dziś” i poranny raport tylko z moich zapytań. `Code.gs`: akcja `client-config`, kolumna „E-mail do zapytań”. Instrukcja: `klienci/README.md`.
- **4.12.2026 (Claude), cd. 15:** krok 3 backendu dla klientów: monitoring co godzinę (Vercel Cron w `strona/vercel.json` → `/api/cron/monitor`, chroniony `CRON_SECRET`): wszystkie podstrony, strony aktywnych klientów i gotowość ich formularzy, w poniedziałki o 7:00 UTC prawdziwe testowe zapytanie (`lib/monitor.ts`). `Code.gs`: zakładki „Monitoring” (stan, dostępność 7 dni) i „Awarie”, mail z arkusza przy awarii (2 błędy z rzędu) i powrocie, bez AWS. Panel: karta „Monitoring automatyczny”, dostępność i stan formularza przy kliencie; „Testuj formularz” zapisuje wynik do monitoringu.
- **4.12.2026 (Claude), cd. 16:** minimalny `strona/CLAUDE.md` (STRATEGIA rozdz. 3, etap 2): stack i komendy, struktura `src/`, zasady w kodzie (ceny z `pricing.ts`, dane z `business.ts`, PL i EN pisane osobno, checklista nowej podstrony, jedna strona na intencję, uczciwy marketing); odsyła do głównego `CLAUDE.md` zamiast dublować.
- **4.12.2026 (Claude), cd. 17:** nowe menu na każdej stronie (`data/nav.ts`, `styles/nav.css`): Usługi i Branże rozwijane, Cennik, O mnie, Kontakt jako przycisk; grupy pokazują tylko strony istniejące w danym języku; panelu nigdzie w menu. Brakujący link do warunków w stopce stron branżowych EN.
- **4.12.2026 (Claude), cd. 18:** trzy polskie strony branżowe (`data/trades-pl.ts`, ten sam `TradePage.astro` z `lang="pl"`). Porter (Google Ads UK, pl, 4.12): „strona internetowa (dla) firmy budowlanej” po ~10, frazy o stronie dla hydraulika i fachowca bez mierzalnego popytu (strony dla AI i linkowania); klienci szukają po polsku samego fachowca: „polski hydraulik” ~50, „polski hydraulik londyn” ~30 (CPC ok. $10), „polski elektryk londyn” ~10 (CPC ok. $25) — argument do decyzji 1 (polska sekcja na stronie klienta). Top 10 na frazę budowlaną w UK: same piny z Pinteresta i grafiki polskich agencji z cenami w złotych. Branże w polskim menu, link w stopce strony głównej, llms.txt.
- **4.12.2026 (Claude), cd. 16:** krok 4 backendu dla klientów: raport miesięczny. `form.js` liczy wyświetlenia i kliknięcia w telefon, WhatsApp i e-mail (bez ciasteczek) → `/api/k/event` → zakładka „Zdarzenia”; `lib/report.ts` buduje maila (PL/EN wg klienta, porównanie z poprzednim miesiącem, Start podstawowy, Wzrost/Pro z prośbami o opinię); Vercel Cron 1. dnia o 8:00 UTC → `/api/cron/report` + podsumowanie dla Bartka; podgląd i ręczna wysyłka w `/panel/raport/`. `lib/mailer.ts`: SES, a bez SES Gmail przez arkusz (`send-mail`). `security.checkOrigin: false` w `astro.config.mjs` (strony klientów wysyłają z innych domen; trasy sprawdzają pochodzenie same). Pole „Język raportu” przy kliencie.
- **4.12.2026 (Claude), cd. 19:** decyzja Bartka: polska podstrona na stronie klienta w cenie dla polskich firm (STRATEGIA rozdz. 11, decyzja 1; 09). Dopisane tylko po polsku: strona główna (karta „Polska firma w UK?”, FAQ), O mnie, Tworzenie stron, Strona w abonamencie i Cennik (FAQ), trzy polskie strony branżowe (FAQ, w tym dane Portera o „polski hydraulik”), llms.txt (polskie dopiski przy polskich stronach). Wersja angielska bez zmian.
- **4.12.2026 (Claude), cd. 17:** krok 5a backendu dla klientów: skrzynka zapytań klienta `/k/skrzynka/?k=&t=` (link z tokenem HMAC z `PANEL_PASSWORD`, bez logowania, tylko Wzrost i Pro, PL/EN; zmiany przez `/k/skrzynka/api`, arkusz odrzuca cudze wiersze), link w oknie klienta w panelu. Follow-up po wycenie: „Oferta wysłana” bez terminu = kontakt za 3 dni. Opinie dla klientów: `/api/review` z id klienta (jego nazwa i „Link do opinii”), jedno przypomnienie po 5 dniach. `Code.gs`: `inbox-list`, poranne listy dla klientów Wzrost/Pro, `przypomnieniaOOpinie_`, kolumny „Link do opinii” i „Link do skrzynki”. `robots.txt`: Disallow /k/skrzynka/.
- **4.12.2026 (Claude), cd. 20:** krok 6 backendu dla klientów: płatności Stripe (Bacs Direct Debit, karta jako druga opcja), bez SDK (`lib/stripe.ts`, `lib/billing.ts`). Link do płatności przy kliencie w panelu `/k/platnosc/?k=&t=` (HMAC, nie wygasa, PL/EN, kwoty z wiersza klienta). Zgodnie z warunkami: przy planie ze stroną w „Wdrożeniu” Checkout bierze opłatę startową i zapisuje polecenie zapłaty, a abonament rusza przyciskiem „Uruchom abonament” w dniu publikacji; inne plany od razu jako subskrypcja. Webhook `/api/stripe/webhook` (podpis, ponowienia liczone raz): stan płatności, liczba opłat, alert mailem przy nieudanej płatności, po 12. opłacie planu ze stroną abonament sam spada o £20. „Zakończ abonament” w panelu (z końcem opłaconego okresu). `Code.gs`: kolumny płatności w „Klienci”, zakładka „Płatności”, akcje `billing-client` i `billing-update`. Zmienne `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. `robots.txt`: Disallow /k/platnosc/.
- **4.12.2026 (Claude), cd. 21:** folder `operacje/`: `checklisty.md` (start współpracy, publikacja, przekazanie strony: oddanie do użytku i przejście na własność, prośba o opinię; oparte na panelu: Dodaj klienta, Kopiuj kod, Kopiuj link do płatności, Uruchom abonament, statusy; szablony wiadomości PL/EN) i `odpowiedzi.md` (51 odpowiedzi PL i EN pisanych osobno, ceny startowe z `pricing.ts`, zgodne z `/warunki/`; polska podstrona tylko w PL). Do potwierdzenia przez Bartka (koniec `odpowiedzi.md`): kto płaci odnowienie domeny, strona jednorazowa połowa/połowa przez Stripe.
- **4.12.2026 (Claude), cd. 22:** decyzja Bartka: strona jednorazowa płatna pół na pół, pierwsza połowa bezzwrotna (zwrot tylko, gdy nie dostarczę z mojej winy): `/warunki/` i `/en/terms/` pkt 5. Panel: ten sam link do płatności pobiera najpierw połowę „Jednorazowo £” (stan „Połowa opłacona”, `metadata.part` w Stripe), potem drugą (`lib/billing.ts`: `splitsInHalf`, `dueNow`; strona `/k/platnosc/` pokazuje, która to połowa). Nowa sekcja panelu „Odpowiedzi”: 51 gotowych odpowiedzi z wyszukiwarką, przełącznikiem PL/EN i „Kopiuj”; tekst przeniesiony do `strona/src/data/odpowiedzi.md` (czyta go `data/answers.ts`), `operacje/odpowiedzi.md` usunięty. Odnowienie domeny klienta płaci Siteownia, dopóki klient jest w planie.
- **4.12.2026 (Claude), cd. 23:** strony branżowe (3 EN + 3 PL) przebudowane po uwagach Bartka: w hero przykładowa strona na telefonie (oznaczona jako przykład) z powiadomieniem o zapytaniu i kartą liczby ze źródłem; pasek branż; w „Own your enquiries” naprawiony kontrast (globalnie `.dark .mo-wh__text` w `site.css`, słowa były czarne na czarnym) i tabela „portale a własna strona”; nowa sekcja `#flow`: scenariusz nieodebranego telefonu / follow-upu po wycenie na telefonie, przewija się sam, pauza po najechaniu, klik wybiera krok, bez animacji przy reduced motion; „Co dostajesz” z małymi wizualizacjami; podstrony z podglądem w przeglądarce; kroki na linii; kontakt na czarnym tle z białą kartą formularza zamiast limonkowego tła. Nowe pola w `data/tradesmen.ts`, `trades.ts`, `trades-pl.ts` (facts, mock, strip, compare, flow, pagesUi). Inne strony z limonkowym tłem kontaktu (wizytówka Google, Tworzenie stron) bez zmian.
- **4.12.2026 (Claude), cd. 24:** sekcje kontaktu na czarnym tle z białą kartą formularza zamiast limonkowego (wspólna klasa `.ct-dark` w `site.css`): strona główna, O mnie, Cennik, wizytówka Google, Tworzenie stron i strony branżowe. Strony branżowe dopracowane dalej: kalkulator „ile zleceń pokrywa pierwszy rok” pod planami (opłata startowa + 12 opłat z `pricing.ts` podzielone przez zysk z jednego zlecenia, podpisany jako prosty rachunek), wejścia sekcji przy przewijaniu, licznik liczby w hero, lekkie pochylenie telefonu za kursorem; skrypt w `scripts/trades.ts`. Nowa strona `/en/website-for-electricians` (`ELECTRICIANS` w `data/trades.ts`, `BUSINESS.pages.electricians`).
- **5.12.2026 (Claude), cd. 25:** `/en/local-seo-services`: `LocalSeo.astro` (wygląd i skrypt stron branżowych), `styles/local-seo.css`, słowa w `data/local-seo.ts`, schema w `data/local-seo-schema.ts` (Service z trzema planami bez strony jako ofertami miesięcznymi, FAQPage), `BUSINESS.pages.localSeo`, w menu Usługi, llms.txt. W hero przykładowe wyszukiwanie w Mapach (oznaczone), w sekcji „miesiąc na Wzroście” przykładowe pozycje i raport bez wymyślonych wyników. Liczba w karcie to cytat z pomocy Google, z linkiem.
