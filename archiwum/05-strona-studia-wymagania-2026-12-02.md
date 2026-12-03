# 05. Strona studia: wymagania przed budową

> **ARCHIWUM, nieaktualne.** Zapis stanu z 2 grudnia 2026 (stare ceny, plan tygodniowy, założenie „bez limitu godzin”). Obowiązują [STRATEGIA.md](../strategia/STRATEGIA.md), [09-katalog-uslug.md](../strategia/09-katalog-uslug.md) i [10-strona-glowna.md](../strategia/10-strona-glowna.md). Linki w tym pliku mogą prowadzić do plików przeniesionych lub zmienionych.

To specyfikacja tego, **co** strona ma robić i zawierać. Wygląd powstanie na etapie budowy, po akceptacji strategii. Szczegóły SEO są w [03-seo.md](03-seo.md), a GEO w [04-geo.md](04-geo.md).

## Jedno zadanie strony

Zamienić wejście z Google, Map lub odpowiedzi AI w rozmowę. Każdy element, który w tym nie pomaga, jest zbędny.

Sprawdzian dla każdej strony: czy właściciel małej firmy, który nie zna się na technologii, **w 10 sekund** wie, co robimy, ile to kosztuje, że mówimy po polsku (lub że jesteśmy uczciwi wobec fachowców, w EN) i jak się z nami skontaktować?

## Strony na start (grudzień 2026)

| URL | Zadanie | Musi zawierać |
|---|---|---|
| `/` | „Strony internetowe dla polskich firm w UK” | H1 z frazą; akapit-odpowiedź z ceną; 3 pakiety z cenami; 7 obietnic (patrz [01-model-biznesu.md](01-model-biznesu.md)); realizacje; liczba opinii Google z linkiem; FAQ; CTA |
| `/tworzenie-stron-internetowych` | fraza „tworzenie stron internetowych uk” | proces krok po kroku, termin 7 dni, co klient dostaje, realizacja z liczbami, cena |
| `/cennik` | jedyne źródło prawdy o cenach | wszystkie pakiety i dodatki, „cena końcowa, nie doliczamy VAT”, porównanie: jednorazowo vs abonament, warunki umowy w punktach, FAQ o płatnościach |
| `/wizytowka-google` | usługa za £129 | co robimy, dlaczego to ważne w UK (Mapy, AI), weryfikacja wideo, opinie zgodnie z DMCC |
| `/realizacje` + `/realizacje/[klient]` | dowody | branża, miasto, problem, co zrobiliśmy, liczby przed i po, cytat klienta, link do działającej strony |
| `/o-mnie` | zaufanie i encja autora | zdjęcie, imię i nazwisko, historia, dlaczego to studio, gdzie mieszkasz, linki do profili |
| `/kontakt` | NAP i kontakt | telefon, e-mail, obszar działania, godziny, rozmowa 15 min, Messenger, WhatsApp, formularz |
| `/en/` | “Websites for UK tradespeople and small businesses” | jak `/`, ale z przekazem EN: pay monthly, krótkie minimum, własność, opinie |
| `/en/pay-monthly-website` | fraza „pay monthly website” | £99 + £59/mo, minimum 6 mies., porównanie łącznego kosztu z rynkiem (£453 vs £588+VAT), własność, FAQ |
| `/en/contact` | NAP i kontakt (EN) | jak `/kontakt`; WhatsApp pierwszy |
| `/en/web-design-bournemouth` | „web design bournemouth” (720/mies.) i strona docelowa wizytówki dla EN | lokalny akapit-odpowiedź (kto, z Bournemouth, obszar BCP), cena, spotkanie na miejscu, lokalne realizacje, mapa obszaru jako obraz (bez osadzonej mapy Google) |

Strony prawne: `/polityka-prywatnosci`, `/en/privacy`, `/warunki` (skrót umowy).

## Elementy konwersji (na każdej stronie usługi)

1. **Cena widoczna bez przewijania** („od £695” / „from £59/month”).
2. **Trzy drogi kontaktu, bez formularza na pierwszym miejscu:**
   - rozmowa 15 min (Cal.com, w kalendarzu też „po polsku / in English”),
   - Messenger (pierwszy w PL),
   - WhatsApp (pierwszy w EN),
   - formularz jako czwarta opcja.
3. **Obietnica czasu odpowiedzi:** „Odpowiadam w ciągu 2 godzin w dni robocze, wycena w 24 h”. Pisz tylko to, co naprawdę dotrzymasz.
4. **Formularz maksymalnie 4 pola:** imię, kontakt (telefon lub e-mail), branża, „Skąd o nas wiesz?” (Google / Mapy Google / ChatGPT lub inny asystent AI / YouTube / polecenie / inne).
5. **Przyklejony przycisk kontaktu na telefonie** (większość właścicieli małych firm wejdzie z telefonu).

## Elementy zaufania

- **Twarz i nazwisko założyciela.** Konkurenci są anonimowi.
- **Liczba opinii Google** z linkiem do wizytówki. Bez gwiazdek w schema (opinie o sobie nie kwalifikują się) i bez wklejania opinii bez zgody autorów.
- **Realizacje z liczbami**, każda z linkiem do działającej strony klienta.
- **Najważniejsze warunki umowy w 3 punktach:** domena na Ciebie od dnia 1, brak opłat za wydanie plików, 30 dni wypowiedzenia po minimum.
- **„Cena końcowa, nie doliczamy VAT.”**
- **Data ostatniej aktualizacji** na stronach usług i poradnikach.
- **Teksty bez literówek, pisane przez człowieka.** Polski piszesz Ty, angielski przechodzi korektę.

## Łatwość dla klienta

- Zero żargonu. Zamiast „SEO, schema, CWV” piszemy „żeby klienci znajdowali Cię w Google i w Mapach”.
- Każdy pakiet opisany korzyścią („klienci dzwonią z Map Google”), a dopiero potem listą funkcji.
- Proces w 5 krokach z ikonami: rozmowa → oferta → treści (15 minut) → strona w 7 dni → raport co miesiąc.
- Krótkie wideo (60–90 s) na stronie głównej: kim jesteś i jak pracujesz. Po polsku na `/`, po angielsku na `/en/`.
- Płatność bez wychodzenia z telefonu (Stripe Payment Link, Apple Pay, Google Pay).

## Wymagania techniczne

| Obszar | Wymaganie |
|---|---|
| Framework | Astro, statyczny HTML, zero JS na stronach treści poza niezbędnym |
| Hosting | Vercel Pro (Twój plan; nigdy Vercel Hobby, bo zakazuje komercji). Zapora Vercel bez blokady botów AI |
| Wydajność | LCP < 2.0 s, INP < 200 ms, CLS < 0.1 na telefonie (sprawdzenie PageSpeed Insights przed publikacją) |
| Dostępność | WCAG 2.2 AA: kontrast, fokus, etykiety formularzy, nawigacja klawiaturą |
| Języki | `/` PL, `/en/` EN; hreflang tylko dla par; brak automatycznych przekierowań; przełącznik języka tylko na stronach z odpowiednikiem |
| Dane strukturalne | `ProfessionalService`, `Service` + `Offer` (GBP), `Person`, `BreadcrumbList`, `Article`; bez `AggregateRating` |
| Indeksacja | sitemap z i18n, Search Console, Bing Webmaster Tools, IndexNow, `robots.txt` i `llms.txt` z [04-geo.md](04-geo.md) |
| Analityka | domyślnie Vercel Web Analytics: bez cookies, pokazuje źródła wejść, w tym `chatgpt.com` i `perplexity.ai`. GA4 tylko po sprawdzeniu, czy mieści się w wyjątku statystycznym DUAA (wytyczne ICO z kwietnia 2026); w razie wątpliwości z banerem zgód. W GA4 grupa kanałów „Asystenci AI” |
| Cookies | po DUAA (od 5.02.2026) analityka statystyczna nie wymaga zgody, jeśli jest łatwa rezygnacja; bez piksela Meta i bez osadzonych map Google na start |
| Formularz | endpoint Astro na Vercel (funkcja) albo prosty serwis formularzy; powiadomienie na telefon |
| Prywatność | polityka prywatności (UK GDPR), opłata ICO opłacona przed startem formularza |

## Komponenty do zbudowania raz i użycia wszędzie

Te same sekcje posłużą potem jako baza stron klientów (monorepo Astro, wspólna biblioteka):

- Hero z H1, akapitem-odpowiedzią, ceną i CTA.
- Karty pakietów (z danych w jednym pliku: zmiana ceny w jednym miejscu zmienia ją wszędzie, łącznie ze schema `Offer`).
- Blok „Jak to działa” (kroki).
- Blok realizacji z liczbami.
- Blok opinii (cytaty za zgodą + link do wizytówki).
- FAQ.
- Pasek kontaktu (Cal.com, Messenger, WhatsApp).
- Stopka z NAP, linkami do profili i datą aktualizacji.

**Ceny trzymamy w jednym pliku danych** (np. `src/data/pricing.ts`), z którego czytają strony PL i EN, tabela cennika, karty pakietów i dane strukturalne. Sprzeczne ceny to błąd konkurencji, którego nie możemy powtórzyć.

## Czego strona **nie** ma na start

- Bloga z dziesiątkami wpisów. Poradniki dochodzą według planu w [03-seo.md](03-seo.md).
- Czatu AI, animacji dla samych animacji, sliderów i pop-upów.
- Panelu klienta, kalkulatora wyceny i własnego CMS (dopiero po 10. kliencie).
- Stron miast bez prawdziwej treści lokalnej.
