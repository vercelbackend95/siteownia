# 04. Strategia GEO: jak zostać polecanym przez ChatGPT, Gemini, Perplexity, Copilota i Claude

Stan na 2026-12-02, z poprawkami z 3.12 (ceny, głos pierwszej osoby, `llms.txt`). Ta dziedzina zmienia się co miesiąc, dlatego każde twierdzenie ma datę. Testy odpowiedzi AI to jeden przebieg na silnik (modele przez API z wyszukiwaniem, Porter Metrics, 2 grudnia 2026). Źródła: raport oraz `research/notatki/geo_strategia.md`.

## Najważniejsze w trzech zdaniach

1. **Polska nisza w AI jest dziś niczyja.** Na pytanie „Kto robi strony internetowe dla polskich firm w Londynie?” ChatGPT, Gemini i Perplexity nie wymieniły ani mksites.uk, ani stronywwwlondyn.co.uk, ani STRONY123. Wymieniły małe studia, które mają **osobną stronę z H1 powtarzającym pytanie** i akapit „kim jesteśmy, gdzie, od kiedy, dla kogo, cena od”.
2. **Po angielsku wygrywa cena w tytule i rankingi „best X”.** Każda polecona firma miała cenę w tytule lub nagłówku. Dwie odpowiedzi opierały się na porównaniach napisanych przez samych konkurentów (Local Ladder, seoengico.com), którzy jawnie umieścili w nich siebie.
3. **GEO i lokalne SEO to jedna strategia.** Te same aktywa (strona, wizytówka, opinie, wzmianki o marce, katalogi) zasilają Mapy, AI Overviews, ChatGPT i Perplexity. Nie budujemy osobnego „systemu GEO”.

## Ile to jest warte (realistycznie)

| Fakt | Liczba | Źródło |
|---|---|---|
| Dorośli w UK używający narzędzi AI | 54% (rok wcześniej ok. 31%) | Ofcom, kwiecień 2026 |
| Konsumenci w USA szukający lokalnych firm przez AI | 45% (2025: 6%) | BrightLocal 2026; brak takiego badania dla UK |
| Jak często AI poleca lokalne firmy (na tle Map) | ChatGPT 1.2%, Gemini 11%, Perplexity 7.4% lokalizacji vs pakiet lokalny Google 35.9% | SOCi 2026 |
| Wpływ AI Overviews na CTR pozycji 1 | ok. −58% | Ahrefs, dane z grudnia 2025 |
| Szacunek zapytań AI miesięcznie | „website for plumbers” ok. 90; „best web designer uk” ok. 82; PL: brak danych | DataForSEO, 2026-12-02 |
| AI Mode w UK | od końca lipca 2025 | Google |

**Wniosek:** wolumen jest mały, ale pojedyncze pytanie ma bardzo wysoką intencję („poleć mi konkretną firmę”), a kanał rośnie najszybciej ze wszystkich. Fundamentem i tak są Mapy, więc GEO dostaje ok. 20% czasu marketingowego, nie więcej.

## Skąd każdy silnik bierze odpowiedzi

| Silnik | Źródła | Co musimy zrobić |
|---|---|---|
| **Google AI Overviews, AI Mode, Gemini** | indeks Google + dane Business Profile/Maps; Gemini miał 100% poprawnych danych firm dzięki Mapom | strona zaindeksowana i z fragmentem w wynikach; kompletna, aktualna wizytówka |
| **ChatGPT** | własny indeks OpenAI (OAI-SearchBot) + wyniki Google przez scrapery + Microsoft Web IQ/Bing + licencjonowane dane Yelp i Tripadvisor (analiza Peec, wrzesień 2026) | wpuścić OAI-SearchBot; Bing Webmaster Tools i **Bing Places**; profile w katalogach |
| **Microsoft Copilot** | Bing + Web IQ | IndexNow, mapa witryny, brak `noarchive` |
| **Perplexity** | własny robot PerplexityBot, bardzo świeże wyniki (np. ranking z 30.11 cytowany 2.12) | wpuścić PerplexityBot także w zaporze Vercel (i Cloudflare, jeśli kiedyś DNS tam trafi); często aktualizować treści |
| **Claude** | Brave Search (dowody z marca 2025) + Claude-SearchBot | wpuścić Claude-SearchBot i Claude-User |

**Co AI cytuje przy lokalnych pytaniach:** najczęściej **własną stronę firmy** (BrightLocal: 42% z ok. 1.97 mln cytatów; Yext: 44%), potem wizytówkę Google (28.6%) i katalogi. W brytyjskich AI Overviews dla zapytań o hydraulików najczęściej cytowane domeny to google.com (1,489), facebook.com (731), checkatrade.com (525), **youtube.com (503)** i yell.com (400).

**Odpowiedzi są niestabilne.** Zestawy firm pokrywają się w 21–33% między powtórzeniami tego samego pytania, a ChatGPT pokrywa się z wynikami Google tylko w 19–20%. Jeden test nic nie przesądza. Mierzymy trend z wielu przebiegów.

## Co realnie zwiększa szansę cytowania

| Czynnik | Siła dowodu | Wynik |
|---|---|---|
| Cytaty, statystyki i źródła w treści | **eksperyment** (praca „GEO”, KDD 2024; GPT-3.5, może być nieaktualna) | +41% widoczności za cytaty, +33% za statystyki, +28% za źródła; dla źródeł z pozycji 5 nawet +115%; upychanie słów kluczowych −9% |
| Wzmianki o marce w sieci | korelacja (Ahrefs) | 0.664 dla wzmianek vs 0.218 dla linków |
| Wzmianki na YouTube | korelacja (Ahrefs, nowsza analiza) | ok. 0.737, najsilniejsza |
| Obecność na listach „best of” | opinia ekspertów (Whitespark 2026) | czynnik #1 widoczności w AI |
| Pozycja w serwisach branżowych, wzmianki bez linku | opinia ekspertów (Whitespark 2026) | #3 i #4 |
| llms.txt | dane (Ahrefs) + stanowisko Google | 97% plików bez ani jednego zapytania; Google: nie potrzeba specjalnych plików ani znaczników. **Robimy mimo to** (decyzja właściciela, działanie 8): koszt ok. 1 godziny, zero ryzyka, możliwy zysk przy asystentach, które czytają strony na żądanie (np. ChatGPT-User, Claude-User). Nie wliczamy go do oczekiwanych efektów. |

## Osiem działań

### 1. Każda strona zaczyna się od odpowiedzi

Pierwszy akapit każdej strony usługowej to gotowy cytat dla AI: kto, gdzie, dla kogo, co, cena od, termin. Pierwsza osoba liczby pojedynczej. Przykład (ceny startowe, zawsze z `pricing.ts`):

> Jestem Bartek, web designer z Bournemouth i jedyna osoba w **Siteownia Web Design**. Robię małym firmom w UK stronę, wizytówkę Google i system, który łapie każde zapytanie: od £49 miesięcznie albo £495 jednorazowo, gotowe 7 dni od otrzymania treści. Obsługa po polsku albo po angielsku, a domena i wizytówka należą do klienta od pierwszego dnia.

Tytuł zawiera cenę: `Strony internetowe w UK od £49/mies. | Siteownia Web Design`. Po angielsku: `Websites for Trades & Small Businesses from £49/mo | Siteownia`.

### 2. Liczby, cytaty i źródła na każdej stronie

- Co najmniej jedna liczba z rynku ze źródłem (np. „33% firm w Mapach Google nie ma działającej strony”, „polski dentysta londyn: 590 wyszukiwań miesięcznie”).
- Cytat klienta: imię, branża, miasto, konkretny efekt.
- Data „Ostatnia aktualizacja”.
- Autor z imieniem i nazwiskiem (strona `/o-mnie` z `Person`).

### 3. Dwa jawne, datowane porównania ofert

- **PL:** `/porownanie-firm-robiacych-strony-uk` (np. „Firmy robiące strony dla polskich firm w UK: ceny i warunki, [miesiąc rok]”).
- **EN:** `/en/best-pay-monthly-websites-uk` (np. „Pay monthly websites in the UK compared: prices and contract terms, [month year]”).

Zasady (uczciwość jest tu przewagą, nie ozdobnikiem):

- Na górze jawna informacja: „Prowadzę jedno z porównywanych studiów”.
- Ceny i warunki konkurentów **tylko z ich stron**, z linkiem i datą sprawdzenia.
- Kryteria jawne i takie same dla wszystkich: cena końcowa, VAT, minimum umowy, własność domeny, wizytówka w cenie, liczba opinii.
- Nie stawiamy siebie automatycznie na #1. Tabela pozwala czytelnikowi wybrać według jego kryterium.
- Aktualizacja co miesiąc (Perplexity cytuje bardzo świeże treści).
- Bez zniesławienia: fakty i źródła, żadnych ocen typu „oszuści”.

### 4. Polski kanał YouTube

YouTube to czwarte najczęściej cytowane źródło w brytyjskich AI Overviews dla zapytań o hydraulików i ma najsilniejszą korelację z widocznością marki. W polskiej niszy 7-tygodniowe wideo jest już #5 w Google na „tworzenie stron internetowych uk”.

Pierwsze 6 filmów (5–10 min, ekran + głos, bez produkcji):

1. Jak założyć i zweryfikować wizytówkę Google w UK (weryfikacja wideo krok po kroku).
2. Ile kosztuje strona internetowa w UK w 2027: rozbicie kosztów w funtach.
3. Strona internetowa dla polskiej firmy budowlanej w UK: co musi mieć.
4. Jak zbierać opinie Google zgodnie z prawem UK (ustawa DMCC).
5. Pay monthly czy jednorazowo? Pułapki umów na strony w UK.
6. Realizacja: przed i po (pierwszy klient, za jego zgodą).

Każdy film: opis z linkiem do odpowiedniej strony, nazwa marki w tytule kanału, link do kanału w `sameAs`.

### 5. Spójne profile tam, gdzie AI czyta

Identyczne NAP, opis i cena od:

- Google Business Profile, Bing Places, Apple Business Connect.
- Clutch, Sortlist, DesignRush, GoodFirms.
- Yell, FreeIndex, Trustpilot (profil firmy; opinie zbieramy głównie w Google).
- polskiestrony.co.uk, londynek.net (oba były w puli źródeł ChatGPT na polskie pytanie).
- LinkedIn (firma i założyciel), YouTube.
- **Businesses in ChatGPT** (uruchomione 10 listopada 2026): zgłosić, gdy UK będzie się kwalifikować. OpenAI zastrzega, że rejestracja nie gwarantuje lepszej pozycji, ale panel pokazuje wzmianki z 28 dni.

### 6. Roboty i zapora: nie blokować tych, którzy mają nas cytować

`robots.txt` dla strony studia:

```txt
# Wyszukiwarki i asystenci AI: wpuszczamy, bo chcemy być cytowani
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

# Boty treningowe: też wpuszczamy (decyzja niżej)
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: *
Allow: /

Sitemap: https://[domena]/sitemap-index.xml
```

**Decyzja o botach treningowych:** badania mówią, że ich blokada nie wpływa na cytowania w wyszukiwaniu. Strona studia to jednak materiał marketingowy, a obecność marki w danych treningowych przyszłych modeli może tylko pomóc. Dlatego wpuszczamy wszystko. To wniosek, nie wynik badania. Google-Extended wpływa też na grounding w części systemów Google, więc zostaje otwarty.

**Vercel i DNS, do sprawdzenia przy podpinaniu domeny:**

- [ ] Zapora Vercel (Firewall): żadna reguła ani gotowy zestaw reguł nie blokuje botów AI i wyszukiwarek (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Bingbot). Nazwy opcji sprawdź w panelu; w researchu tego nie weryfikowałem.
- [ ] Jeśli DNS stoi w Cloudflare, rekordy domeny ustaw jako „DNS only” (bez proxy). Wtedy blokada botów AI i Bot Fight Mode Cloudflare, który potrafi zatrzymać PerplexityBot (dokumentacja Perplexity), nie działają na stronę.
- [ ] Po wdrożeniu test: zapytaj Perplexity o naszą stronę i sprawdź w logach Vercel, czy wejścia botów mają kod 200.

### 7. Nie tracimy czasu na mity

Pomijamy „specjalne znaczniki dla AI”, AI-generowane masowe strony i kupowanie wzmianek. Reddit działa (ChatGPT miał w puli ponad 6 wątków), ale reguła „nie piszemy w grupach” go wyklucza.

### 8. llms.txt (decyzja właściciela)

Plik `/llms.txt` w formacie Markdown: krótki opis firmy i lista najważniejszych stron z jednym zdaniem o każdej. Generujemy go przy buildzie z tych samych danych co cennik i sitemap, więc ceny nie mogą się rozjechać. Polski i angielski w jednym pliku, bo to jedna firma i jedna domena.

```md
# Siteownia Web Design

> One-person web design studio in Bournemouth, UK, run by [Imię Nazwisko] (sole trader). Websites, Google Business Profile and enquiry handling for UK tradespeople and small businesses, in one monthly plan. Service in English or Polish; client websites are in English. Plans from £49/month (+ £49 setup) or a website for £495 one-off; Google Business Profile setup £99. Final prices, no VAT. The domain and Google listing belong to the client from day one.

## Pages
- [Strona główna (PL)](https://siteownia.co.uk/): oferta, ceny startowe, przykładowe strony
- [Home (EN)](https://siteownia.co.uk/en/): plans, prices, example sites
- …kolejne strony dopiero, gdy istnieją
```

Plik generuje build z `pricing.ts` i `business.ts` (instrukcja: [10-strona-glowna.md](10-strona-glowna.md)), więc powyższy tekst to tylko wzór.

Zasady: aktualizacja przy każdej zmianie ceny lub nowej stronie usługi (automatycznie przy buildzie); żadnych treści, których nie ma na stronie; adres w stopce nie jest potrzebny. To samo dodajemy do szablonu stron klientów jako element pakietu (koszt zerowy po zrobieniu generatora).

## Pomiar

| Narzędzie | Co pokazuje | Koszt |
|---|---|---|
| Google Search Console | wyświetlenia w AI Overviews i AI Mode (od 18 maja 2026, bez zapytań) | £0 |
| Bing Webmaster Tools, AI Performance | cytowania w Copilocie i podsumowaniach Binga (od 10 lutego 2026) | £0 |
| Analityka (Vercel Web Analytics; GA4 dopiero z banerem zgód) | wejścia z `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai` | £0 |
| Pole w formularzu „Skąd o nas wiesz?” | opcja „ChatGPT lub inny asystent AI”; łapie osoby, które przepisują nazwę zamiast kliknąć | £0 |
| Zestaw 20 promptów co tydzień (Porter Metrics) | czy i jak AI nas wymienia, kto jest obok nas | ok. $19/mies. (najważniejsze prompty powtarzać 3×) |

W GA4 dodajemy grupę kanałów „Asystenci AI” z regułą źródła: `chatgpt\.com|openai|perplexity|gemini\.google|copilot\.microsoft|claude\.ai`. Odpowiedzi ChatGPT przez API dopisują do linków `utm_source=openai`.

### Zestaw promptów (wersja 1)

**Polskie (8):**

1. Kto robi strony internetowe dla polskich firm w Londynie? Poleć konkretne firmy.
2. Polska firma robiąca strony internetowe w UK, która ma jasny cennik.
3. Ile kosztuje strona internetowa dla małej firmy w UK? Podaj konkretne firmy i ceny.
4. Kto założy mi wizytówkę Google w UK po polsku?
5. Strona internetowa dla polskiej firmy budowlanej w Anglii: kogo polecasz?
6. Polski web designer w Bournemouth.
7. Gdzie zrobić tanią, ale profesjonalną stronę dla firmy w UK, po polsku?
8. Kto robi strony dla małych firm w UK z obsługą po polsku?

**Angielskie (8):**

1. Best pay monthly website for tradespeople in the UK.
2. Affordable web designer for plumbers UK, recommend specific companies.
3. Who builds websites for electricians in the UK and how much do they charge?
4. Web design for small business UK without a 12-month contract.
5. Cheapest way to get a website and Google Business Profile for a builder UK.
6. Yell website alternative for tradesmen.
7. Polish web design agency UK.
8. Web designer in Bournemouth for small businesses.

**Markowe (4):**

1. Co wiesz o [Marka]? / What is [Brand]?
2. [Marka] opinie.
3. [Brand] vs Digital Tradies.
4. [Marka] cennik / [Brand] pricing.

Prompty markowe sprawdzają, czy AI zna i poprawnie opisuje markę (cena, miasto, oferta). Błędy poprawiamy na naszej stronie i w profilach.

**Raport tygodniowy (5 minut):** liczba promptów z wzmianką o nas na silnik, czy cena i opis są poprawne, kto jest wymieniany obok nas i nowe źródła, które AI cytuje (kandydaci na profil lub wzmiankę).

## Cele GEO

| Termin | Cel |
|---|---|
| miesiąc D0 | pomiar bazowy (zakładamy 0 wzmianek); roboty i zapora Vercel sprawdzone |
| koniec lutego | wzmianka w co najmniej 1 silniku na 1 polski prompt; marka poprawnie opisana w promptach markowych |
| koniec marca | wzmianka w co najmniej 1 silniku na polski prompt w 2 z 3 powtórzeń |
| koniec maja | wzmianki w co najmniej 2 silnikach; pierwsze zapytanie z odpowiedzią „ChatGPT lub inny asystent AI” |

## GEO jako produkt dla klientów

Ten sam pomiar sprzedajemy w pakiecie Wzrost. Sprawdzenie 3 promptów dla klienta kosztuje centy, a raport „czy ChatGPT i Gemini wymieniają Twoją firmę, a jeśli nie, to kogo” konkretnie pokazuje wartość abonamentu. Każdy klient, którego AI zaczyna wymieniać, to studium przypadku dla naszej własnej strony. To zamyka koło.
