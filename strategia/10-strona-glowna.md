# 10. Budowa strony głównej Siteowni: instrukcja dla Claude Code

**Stan na 3 grudnia 2026.** To jedyny plik potrzebny do zbudowania strony głównej (`/` po polsku i `/en/` po angielsku) i rzeczy, od których zależy. Wszystkie fakty o firmie, ceny i treść są tutaj. Inne pliki w `strategia/` są tłem i nie trzeba ich czytać, żeby zacząć.

**Wygląd jest Twoją decyzją.** Ten plik mówi, *co* ma być na stronie, w jakiej kolejności i jakich reguł pilnować. Kierunek wizualny, układ, typografię, kolory, zdjęcia, animacje i interakcje wybierasz sam, korzystając wyłącznie ze skilli z globalnego CLAUDE.md: `design-taste-frontend`, `impeccable`, `animate`, `choreograph`, `review-animations`, `animation-performance`. Nagłówki sekcji podane niżej to kierunki treści, nie gotowe teksty.

---

## 1. Firma w faktach (pisz tylko to, co tu jest)

| | |
|---|---|
| Nazwa | **Siteownia Web Design** (krótko: Siteownia). Domena `siteownia.co.uk` (jeszcze niekupiona) |
| Kto | **jedna osoba**: Bartek, sole trader z Bournemouth. Nie ma zespołu, wspólnika, biura ani pracowników |
| Co robi | małym firmom w UK daje w jednym abonamencie **stronę, widoczność w Google i system, który łapie każde zapytanie** (formularz z automatyczną odpowiedzią, SMS po nieodebranym telefonie, skrzynka zapytań, prośby o opinię) |
| Trzy filary | **Strona · Google · Zapytania** (EN: *Website · Google · Enquiries*) |
| Dla kogo | fachowcy (hydraulicy, budowlanka, elektrycy, dekarze) i małe firmy w UK; polskie firmy w UK z obsługą po polsku |
| Języki | obsługa po polsku albo po angielsku. **Strony klientów zawsze po angielsku.** Strona Siteowni: PL w `/`, EN w `/en/` |
| Obszar | spotkania na miejscu w Bournemouth, Christchurch i Poole (BCP) po umówieniu; zdalnie cała UK. Obsługiwane: BCP, Dorset, Southampton, New Forest |
| Termin | strona gotowa 7 dni od otrzymania treści od klienta, 2 rundy poprawek |
| Wizytówka Google | **w cenie każdej strony** (jednorazowej i w każdym planie). Kto chce samą wizytówkę bez strony, płaci £99 jednorazowo |
| Własność | domena, wizytówka Google i konto analityki na kliencie od pierwszego dnia; kod strony na własność po 12 opłatach albo od razu przy zakupie jednorazowym |
| VAT | nie jest płatnikiem VAT: ceny końcowe, nic się nie dolicza |
| Kontakt | **przede wszystkim formularz i wiadomości** (WhatsApp, Messenger, e-mail). Bartek ma drugą pracę i często nie może odebrać telefonu, więc strona nie zachęca do dzwonienia (szczegóły w rozdziale 6) |
| Czas odpowiedzi | automatyczne potwierdzenie od razu; **osobista odpowiedź w ciągu 24 godzin** |
| Nie obiecuje | „#1 w Google”, terminu wejścia do top 3 Map, cytowań w AI, liczby zapytań, usunięcia opinii |

**Głos tekstów:** pierwsza osoba liczby pojedynczej („robię”, „odpowiadam”, *“I build”, “I'll get back to you”*). **Nigdy** „my”, „nasz zespół”, „agencja”. Prosty język właściciela małej firmy; słowa *SEO*, *lead*, *CRM*, *schema* tylko w treści i z wyjaśnieniem, nie w nagłówkach.

## 2. Stan folderu `strona/` i od czego zacząć

`strona/` zawiera **wcześniejszą koncepcję** strony (2–3 grudnia), opartą na starej ofercie:

- Astro 7, `output: 'static'`, three.js, GSAP;
- `src/components/Page.astro` to cała strona;
- teksty w `src/data/copy.ts` (w tym `TRADES`, czyli makiety stron dla branż);
- ceny w `src/data/pricing.ts`;
- biblioteka zasobów skilla w `public/assets/`;
- zrzuty w `shots/`.

**Krok 0, zanim cokolwiek zmienisz:** zachowaj koncepcję. Wykonaj `git init` w `C:\dev\NP` i dodaj `.gitignore` z wpisami `node_modules/`, `dist/`, `.astro/`, `.vercel/` i `.env*`. Potem zrób pierwszy commit „koncepcja v1”. Koncepcji nie usuwaj. Możesz ją przebudować albo zastąpić, ale ma zostać w historii.

Co w koncepcji jest **nieaktualne** i musi się zmienić:

| Miejsce | Problem |
|---|---|
| `src/data/pricing.ts` | stare ceny (£695, £99 + £59, Opieka £39, dodatek PL/EN £195). Zastąp kluczami z rozdziału 4 |
| `src/data/copy.ts` | stara oferta: „Websites in English and Polish”, CTA „Book a 15-minute call”, strony dla każdego miasta, wersja PL/EN strony klienta, telefon „Call now”. Tekst pisz od nowa według rozdziału 5 |
| `public/llms.txt` | stare ceny. Generuj przy buildzie z `pricing.ts` (endpoint Astro `src/pages/llms.txt.ts`) |
| `public/sitemap.xml` | statyczna. Zastąp `@astrojs/sitemap` z i18n i wyklucz `/credits` |
| `public/assets/` | biblioteka skilla zawiera pliki deweloperskie (`starter.html`, `components/_lab.html`, `backgrounds/demo.html`, `backgrounds/check.html` i podobne). **Nie mogą trafić na produkcję.** Przed publikacją usuń z `public/` wszystko, czego strona nie używa |

## 3. Zakres tej budowy

1. **Strona główna PL `/` i EN `/en/`**: rozdział 5.
2. **Sekcja przykładowych projektów z trzema miejscami zastępczymi** (rozdziały 5.11 i 7). Samych przykładowych stron **nie budujesz**: powstaną później, osobno.
3. **Obsługa formularza** (rozdział 6).
4. **Polityka prywatności** `/polityka-prywatnosci` i `/en/privacy`, bo formularz zbiera dane i musi do niej linkować. Tekst prosty i prawdziwy (UK GDPR, administrator: Bartek jako sole trader, cel: odpowiedź na zapytanie, przechowywanie 12 miesięcy, prawa osoby, kontakt, ICO).
5. **`pricing.ts`, `business.ts`, `llms.txt`, `robots.txt`, sitemap, dane strukturalne.**

**Poza zakresem** (powstaną później jako osobne strony): `/cennik`, `/wizytowka-google`, `/en/pay-monthly-website`, `/en/web-design-bournemouth`, `/o-mnie`, `/kontakt`, `/warunki`, strony branżowe i poradniki. **Nie linkuj do stron, które nie istnieją.** Menu prowadzi do sekcji strony głównej (kotwice). Gdy strona powstanie, link zmienia się w jednym miejscu (`business.ts`, lista `pages`).

## 4. Dane: jedno źródło prawdy

### `src/data/pricing.ts`

Każda cena na stronie, w danych strukturalnych `Offer` i w `llms.txt` pochodzi stąd. Nigdy nie wpisuj ceny w tekst.

```ts
// Etap cen: 'intro' teraz. 'regular' gdy Bartek zdecyduje (plan: po 5 klientach w abonamencie i 5 opiniach Google).
export const PRICE_STAGE: 'intro' | 'regular' = 'intro';

const STAGES = {
  intro: {
    website: 495,        // strona jednorazowo
    googleListing: 99,   // sama wizytówka Google, bez strony (strona ją zawiera)
    setup: 49,           // opłata startowa planów ze stroną
    plans: { start: 29, growth: 69, pro: 129 }, // miesięcznie BEZ strony
  },
  regular: {
    website: 695, googleListing: 99, setup: 99,
    plans: { start: 39, growth: 99, pro: 159 },
  },
} as const;

export const PRICES = {
  ...STAGES[PRICE_STAGE],
  withWebsiteExtra: 20,       // plan ze stroną = plan bez strony + 20 (intro: £49 / £89 / £149)
  proAiMinutes: 100,          // limit minut asystenta AI w Pro miesięcznie
  minMonthsWithWebsite: 6,
  noticeDaysWithoutWebsite: 30,
  codeAfterPayments: 12,      // po 12 opłatach strona należy do klienta, a abonament spada o withWebsiteExtra
  addons: {
    extraPage: 75, businessEmail: 79, gbpRecovery: 149, citations: 99,
    reviewCards: 49, quoteForm: 149, payments: 49, booking: 99, softwareLink: 149,
  },
} as const;
```

**Ceny startowe na stronie:** etykieta „Ceny startowe” i jedno zdanie: „Kto dołączy teraz, zachowuje tę cenę, dopóki jest klientem.” **Bez przekreślonych „starych” cen** (cen docelowych nikt jeszcze nie płacił, więc pokazanie ich jako obniżki wprowadzałoby w błąd). Bez liczników, odliczania i „zostały 3 miejsca”.

### `src/data/business.ts`

Dane firmy w jednym miejscu: nazwa, `[Imię Nazwisko]`, e-mail, telefon, link WhatsApp, link Messengera, link Cal.com, numer ICO, linki do profili, obszar, lista istniejących podstron.

Część danych jeszcze nie istnieje (domena, telefon, e-mail na domenie, ICO, profile). **Puste pole ukrywa element** (np. brak telefonu = brak telefonu w stopce). Na stronie nie może być zmyślonego ani zastępczego numeru, adresu czy nazwiska. Build ma wypisać ostrzeżenie z listą pustych pól.

## 5. Strona główna: sekcje w kolejności

Na `/` i `/en/` jest ta sama struktura. Różnice opisuje rozdział 5.19.

### 5.1 Nagłówek strony
- Logo „Siteownia”, link do strony głównej w danym języku.
- Menu (maks. 5, kotwice): Jak to działa · Ceny · Dla kogo · Przykłady · Pytania. EN: *How it works · Prices · Who it's for · Examples · FAQ*.
- Przełącznik PL | EN do pary strony.
- Przycisk „Wyślij zapytanie” / *“Get in touch”* prowadzi do formularza. **Bez przycisku „Zadzwoń”.**

### 5.2 Hero
- Etykieta: „Web design · Bournemouth · cała UK”.
- **H1** (jedyny na stronie):
  - PL: „Strony internetowe w UK z wizytówką Google i obsługą zapytań” (fraza *strony internetowe uk*, 320/mies.);
  - EN: *“Websites, Google Maps and enquiries for UK trades and small businesses”* (*web design for small business* 720, *website for tradesmen*).
- **Akapit-odpowiedź** (40–60 słów, czytany przez Google i AI): kto, gdzie, dla kogo, co, cena od, termin. EN, kierunek: *“I'm Bartek, a web designer in Bournemouth. I build websites for UK tradespeople and small businesses, set up their Google Business Profile and make sure no enquiry gets lost. Plans start at £49 a month, or £495 one-off with your Google Business Profile included. Your site is live 7 days after I get your content.”* PL to samo, plus „obsługa po polsku, strona po angielsku”. Ceny z `pricing.ts`.
- **Cena widoczna bez przewijania:** „od £49/mies.” + dopisek „+ £49 na start · albo £495 jednorazowo · wizytówka Google w cenie · bez VAT · ceny startowe”.
- **Szybki formularz** na pierwszym ekranie albo bezpośrednio pod nim: 3 pola (rozdział 6, krok 1) i przycisk „Wyślij”. To główna droga kontaktu.
- Pod formularzem link „albo napisz na WhatsApp” (EN) / „Messenger albo WhatsApp” (PL).
- **Linia zaufania:** „Odpowiadam w ciągu 24 godzin · Bez umowy na 12 miesięcy · Domena i strona należą do Ciebie”.

### 5.3 Pasek faktów (tylko prawdziwe)
- „Spotkania na miejscu w Bournemouth, Christchurch i Poole” / *“Meet in person across BCP”*;
- „Obsługa po polsku i po angielsku”;
- „Strona gotowa 7 dni od otrzymania treści”;
- „Jawne ceny, bez VAT”.

Gdy będą: liczba i ocena opinii Google (od 5 opinii, z linkiem do profilu). Bez logotypów klientów i liczników „100+ klientów”.

### 5.4 Problemy: „Z czym przychodzisz?” / *“What's going wrong?”*

10 kafelków. Po otwarciu kafelka widać 2–3 zdania: co robię i w którym planie (link do sekcji cen). Tekst ma być w HTML od początku, nie doczytywany skryptem.

| # | PL | EN | Odpowiedź (sens) | Plan |
|---|---|---|---|---|
| 1 | Nie mam strony | *I don't have a website* | strona w 7 dni + wizytówka Google | Start |
| 2 | Nie ma mnie w Google Maps | *I'm not on Google Maps* | zakładam, weryfikuję i układam wizytówkę; przywracam zawieszoną | Wizytówka albo każdy plan |
| 3 | Mam stronę, ale nikt nie pisze | *I have a website but nobody gets in touch* | bezpłatna diagnoza → cena i wyraźny przycisk na pierwszym ekranie, przeprowadzka strony, wizytówka | Wzrost |
| 4 | Mam za mało klientów | *I need more customers* | wizytówka + opinie + podstrony usług + system zapytań; własne zapytania zamiast płacenia za leady | Wzrost |
| 5 | Dzwonią, kiedy jestem w pracy | *People call while I'm on a job* | SMS do dzwoniącego po nieodebranym telefonie; w Pro asystent AI spisuje zapytanie | Wzrost / Pro |
| 6 | Gubię zapytania | *Enquiries slip through the cracks* | wszystkie zapytania w jednym miejscu, przypomnienie o oddzwonieniu, follow-up po wycenie | Wzrost |
| 7 | Nie zbieram opinii | *I don't get reviews* | link i kod QR do opinii, karty, automatyczne prośby po zleceniu | każdy plan / Wzrost |
| 8 | Wszystko robię ręcznie | *I do everything by hand* | połączenie z programem do zleceń i faktur (Tradify, Jobber, Xero…) | Pro |
| 9 | Nie wiem, skąd mam klientów | *I don't know where my customers come from* | pomiar telefonów, formularzy i źródeł + raport co miesiąc | każdy plan |
| 10 | Chcę rozwinąć firmę | *I want to grow* | bezpłatna diagnoza → plan na 3 miesiące | Wzrost / Pro |

### 5.5 Trzy filary: Strona · Google · Zapytania

Po 2–3 zdania i 3 punkty na filar:
- **Strona:** szybka, pod telefon, teksty i zdjęcia, gotowa w 7 dni; hosting, SSL, kopie i drobne zmiany w cenie.
- **Google:** wizytówka założona i zweryfikowana, SEO od podstaw, Bing i Apple Maps, link i kod QR do opinii.
- **Zapytania:** formularz z automatyczną odpowiedzią i powiadomieniem; w Wzroście SMS po nieodebranym telefonie, skrzynka zapytań i automatyczne prośby o opinię.

### 5.6 Jedno zlecenie od początku do końca
Najważniejsza sekcja, bo pokazuje różnicę między „samą stroną” a systemem. Przykładowy scenariusz hydraulika, podpisany „przykładowy scenariusz”, 6 kroków:

1. 10:14 Klient dzwoni, a hydraulik leży pod zlewem i nie odbiera.
2. 10:15 Dzwoniący dostaje SMS: *“Sorry I missed you, I'm on a job. Tell me what you need: [link]”*.
3. 10:20 Zapytanie ze zdjęciem trafia do skrzynki i na telefon hydraulika.
4. 16:30 Przypomnienie: oddzwonić do Sarah (cieknący kran). Wycena wysłana.
5. Po zleceniu automatyczna prośba o opinię, po 3 dniach przypomnienie.
6. Nowa opinia w Mapach, a raport miesięczny pokazuje, skąd przyszło zapytanie.

Zakończenie: „Strona to krok 1. Resztę robi system, który ustawiam w planie Wzrost.”

### 5.7 Ceny
- Etykieta „Ceny startowe” + zdanie o zachowaniu ceny (rozdział 4).
- Przełącznik „Potrzebuję strony” / „Mam już stronę” (*“I need a website” / “I already have one”*). Ceny startowe: Start **£49** / £29, Wzrost **£89** / £69, Pro **£149** / £129.
- 3 karty:
  - **Start**: „chcę być w internecie i w Mapach”;
  - **Wzrost** (wyróżniony jako „polecany”): „chcę więcej zapytań i opinii”;
  - **Pro**: „chcę, żeby nic mi nie uciekło”.

  Każda karta ma cenę, 5–6 punktów i przycisk, który otwiera formularz z wybranym planem.
- Nad kartami pasek **„Zawsze w cenie”**: strona i hosting, SEO od podstaw, wizytówka Google, link i kod QR do opinii, formularz z automatyczną odpowiedzią, pomiar, raport miesięczny.
- Pod kartami rozwijana tabela „Co zawiera każdy plan”:

| Element | Start | Wzrost | Pro |
|---|:-:|:-:|:-:|
| Strona do 5 podstron, pod telefon, teksty, zdjęcia, gotowa 7 dni od treści | ✓ | ✓ | ✓ |
| Hosting, SSL, kopie, monitoring, ochrona przed spamem, test formularza co tydzień | ✓ | ✓ | ✓ |
| Zmiany na prośbę przez WhatsApp lub Messenger | 30 min/mies. | 60 min/mies. | 90 min/mies. |
| Nowa podstrona usługi albo miasta | — | 1/mies. | 2/mies. |
| SEO od podstaw: tytuły, opisy, dane strukturalne, szybkość, Search Console, Bing | ✓ | ✓ | ✓ |
| Wizytówka Google: założenie lub uporządkowanie, weryfikacja; Bing Places, Apple Business Connect | ✓ | ✓ | ✓ |
| Link i kod QR do opinii, wzór wiadomości | ✓ | ✓ | ✓ |
| Prowadzenie wizytówki: wpis co tydzień, zdjęcia, pytania i odpowiedzi | — | ✓ | ✓ |
| Pozycje w Mapach na 5 fraz + widoczność w ChatGPT, Gemini, Perplexity | — | ✓ | ✓ |
| Porządki w 10–15 katalogach UK | dodatek | dodatek | ✓ |
| Formularz z automatyczną odpowiedzią, powiadomienie do właściciela | ✓ | ✓ | ✓ |
| Pomiar: kliknięcia, formularze, „skąd o nas wiesz?” | ✓ | ✓ | ✓ |
| SMS do dzwoniącego po nieodebranym telefonie | — | ✓ | ✓ |
| Skrzynka zapytań ze statusem, przypomnienie o oddzwonieniu, follow-up po wycenie | — | ✓ | ✓ |
| Automatyczne prośby o opinię, alert o nowej opinii, gotowa odpowiedź | — | ✓ | ✓ |
| Rozbudowany formularz wyceny (kroki, zdjęcia) | dodatek | dodatek | ✓ |
| Asystent AI odbiera telefon, gdy nie możesz (przedstawia się jako asystent) | — | — | do 100 min/mies. |
| Połączenie z programem do zleceń i faktur | — | — | ✓ |
| Raport miesięczny | podstawowy | pełny | pełny |
| Rozmowa 15 min | — | raz na kwartał | raz w miesiącu |

- Warunki drobnym drukiem: „+ £49 na start · minimum 6 miesięcy przy planie ze stroną, 30 dni wypowiedzenia bez strony · po 12 opłatach strona jest Twoja, a abonament spada o £20 · ceny bez VAT (nie jestem płatnikiem VAT)”. Wszystkie liczby z `pricing.ts`.
- Wiersz „Wolisz zapłacić raz?”: Strona £495 (wizytówka Google w cenie) · Sama wizytówka Google, bez strony, £99 · Przeprowadzka strony z Wix, WordPressa albo od Yell (cena jak strona).

### 5.8 Dodatki: „Dobierz sam” / *“Add what you need”*

| Dodatek (PL / EN) | Cena | Uwagi |
|---|---|---|
| Dodatkowa podstrona / *Extra page* | £75 | |
| Poczta firmowa na domenie / *Business email setup* | £79 | licencję klient płaci dostawcy |
| Przywrócenie zawieszonej wizytówki / *Suspended Google profile recovery* | £149 | bez gwarancji, decyduje Google |
| Porządki w katalogach / *Directory clean-up* | £99 | w Pro w cenie |
| Karty, naklejki i stojak z kodem QR do opinii / *Review cards and QR stickers* | £49 | projekt; druk płaci klient |
| Rozbudowany formularz wyceny / *Quote form* | £149 | na zamówienie |
| Płatności online (Stripe) / *Online payments* | £49 | na zamówienie |
| Rezerwacje online / *Online booking* | £99 | na zamówienie |
| Połączenie z programem do zleceń / *Job software link* | £149 | w Pro w cenie |

Bez koszyka. Te same pozycje są checkboxami w kroku 2 formularza.

### 5.9 Jak wygląda współpraca (5 kroków)
1. Zapytanie przez formularz, rozmowa 15 min albo spotkanie w BCP.
2. Krótki brief online (ok. 15 minut) + zdjęcia z telefonu.
3. Strona gotowa 7 dni od treści, 2 rundy poprawek.
4. Publikacja, wizytówka Google, formularze i (w Wzroście) system zapytań.
5. Raport co miesiąc, zmiany przez WhatsApp albo Messenger.

### 5.10 Dla kogo
- 5 kart: fachowcy ogólnie, hydraulicy, budowlanka, elektrycy, dekarze. Każda ma jedno zdanie o typowym problemie branży. Link do podstrony dopiero wtedy, gdy podstrona istnieje.
- „Inna mała firma? Napisz. Sprawdzę, czy mogę pomóc.”
- Tylko PL: „Polska firma w UK? Rozmawiamy po polsku, a strona jest po angielsku, bo Twoi klienci to wszyscy w okolicy.”
- Bez barberów i salonów (obsługuje ich osobny produkt Bartka, KERSIVO).

### 5.11 Przykładowe projekty
- Trzy karty: **hydraulik, budowlaniec, elektryk**. Na razie to **miejsca zastępcze**: przykładowe strony zbudujemy później.
- Karta zastępcza pokazuje branżę, jedno zdanie, co będzie na stronie (np. „strona hydraulika z Poole: usługi z cenami, obszar, formularz wyceny”), i etykietę „Przykładowy projekt w przygotowaniu” / *“Example site in progress”*. Wygląd karty projektujesz sam. Musi być oczywiste, że to jeszcze nie gotowa strona.
- Na karcie zastępczej nie ma zmyślonego zrzutu strony, wyniku PageSpeed, linku ani przycisku „Zobacz przykład”. Nie podpisuj jej też jako realizacji dla klienta.
- Dane kart w `src/data/examples.ts`: `{ trade, status: 'placeholder' | 'live', title, line, url?, image?, pageSpeed? }`. Gdy przykład powstanie, zmiana `status` na `'live'` i uzupełnienie pól zamienia kartę zastępczą w kartę z zrzutem, wynikiem PageSpeed i linkiem. Etykieta zmienia się wtedy na „Przykładowy projekt: fikcyjna firma” / *“Example project: fictional business”*. Układ sekcji się nie zmienia.
- Prawdziwe realizacje (za zgodą klienta) dochodzą później w tej samej sekcji i mają pierwszeństwo.

### 5.12 Własne zapytania zamiast kupowanych
- Tabela: Siteownia vs Checkatrade vs Bark vs Yell. Wiersze: jak płacisz (abonament / członkostwo / za lead), czy dzielisz zapytanie z innymi firmami, czyje są opinie, co zostaje po rezygnacji.
- **Każda liczba z linkiem do źródła i datą sprawdzenia.** Ton spokojny, bez wyśmiewania konkurencji. Reklama porównawcza w UK musi być prawdziwa i możliwa do sprawdzenia (kodeks CAP). Jeśli danej liczby nie da się potwierdzić na stronie dostawcy, nie wpisuj jej, tylko opisz model słowami.

### 5.13 Bez haczyków / *No catches*
- Domena, wizytówka i analityka na Ciebie od pierwszego dnia.
- Bez umowy na 12 miesięcy: minimum 6 miesięcy ze stroną, 30 dni bez strony.
- Po 12 opłatach strona jest Twoja, a abonament spada o £20.
- Cena końcowa, bez VAT.
- Nie obiecuję „#1 w Google” ani liczby zapytań. Obiecuję robotę, którą widać w raporcie.

### 5.14 O mnie
- „Rozmawiasz ze mną, nie z handlowcem. Sam robię stronę, ustawiam Google i odpowiadam na wiadomości.” Imię i nazwisko z `business.ts`.
- Bournemouth; po polsku i po angielsku; spotkania w BCP po umówieniu, zdalnie cała UK.
- **Zdjęcia jeszcze nie ma i dojdzie później.** Sekcja ma wyglądać dobrze bez niego (bez szarego awatara i obrazka zastępczego). Gdy zdjęcie powstanie, wystarczy dodać plik i pole w `business.ts`.

### 5.15 Opinie
Sekcja nie istnieje, dopóki nie ma 3 prawdziwych opinii Google. Potem: 3 cytaty z imieniem i nazwą firmy oraz link „wszystkie opinie w Google”. **Nigdy `AggregateRating`** w danych strukturalnych.

### 5.16 FAQ
8–10 pytań. Odpowiedź ma 2–4 zdania, a pierwsze zdanie jest konkretne. Treść w HTML.

1. Ile kosztuje strona internetowa w UK? (moje ceny z `pricing.ts`; widełki rynkowe tylko ze źródłem)
2. Jak szybko pojawię się w Google Maps? (weryfikacja zwykle od kilku dni do kilku tygodni, pozycje od tygodni do miesięcy; bez obietnic)
3. Czy strona i domena są moje?
4. Co się stanie, jeśli zrezygnuję?
5. Mam już stronę. Co wtedy?
6. Ile pracy wymaga to ode mnie? (brief ok. 15 minut, potem zdjęcia i akceptacja)
7. Czym to się różni od Checkatrade albo Bark?
8. Czy możemy się spotkać? (tak, w BCP po umówieniu; reszta UK zdalnie)
9. PL: „Czy mówisz po polsku? Dlaczego strona po angielsku?” / EN: *“Why do you prefer messages to phone calls?”* (żeby żadne zapytanie nie zginęło: wszystko jest zapisane, a odpowiedź przychodzi w 24 godziny)
10. Czy płacę VAT?

Schemat `FAQPage` jest opcjonalny. Google rzadko pokazuje go w wynikach, ale treść czyta AI.

### 5.17 Końcowe wezwanie i kontakt
- Nagłówek: „Zacznijmy od bezpłatnej diagnozy” / *“Start with a free check-up”*.
- Zdanie: „Nagrywam 10 minut i przygotowuję 1 stronę: Twoja wizytówka, pozycja w Mapach, 3 konkurentów i 3 rzeczy do zrobienia najpierw. Za darmo, dla firm z UK.”
- **Pełny formularz** (rozdział 6, kroki 1 i 2 razem).
- Obok:
  - WhatsApp, a w wersji PL także Messenger;
  - e-mail;
  - „Wolisz porozmawiać? Umów 15 minut” (Cal.com z godzinami, które ustawi Bartek);
  - „Odpowiadam w ciągu 24 godzin”.

  Telefon nie jest przyciskiem.

### 5.18 Stopka
- Dane identyczne jak w wizytówce Google: „Siteownia Web Design”, e-mail, telefon jako zwykły tekst (jeśli ustawiony), „Bournemouth, Dorset” bez adresu domowego, obszar obsługi.
- „Siteownia Web Design is a trading name of [Imię Nazwisko].” Numer rejestracji ICO (jeśli ustawiony).
- Linki tylko do istniejących stron: polityka prywatności, przełącznik języka, profile (jeśli ustawione).
- „Ostatnia aktualizacja: [data]” (data buildu).

**Na telefonie**, po przewinięciu hero, pojawia się przyklejony dolny pasek: „Wyślij zapytanie” i WhatsApp (PL: Messenger). Bez „Zadzwoń”.

### 5.19 Różnice PL i EN

| | PL (`/`) | EN (`/en/`) |
|---|---|---|
| Główna fraza | *strony internetowe uk* | *web design for small business*, *websites for tradesmen* |
| Komunikator | Messenger + WhatsApp | WhatsApp |
| Akcent | obsługa po polsku, polskie firmy w UK | fachowcy, Bournemouth i BCP, abonament miesięczny |
| Sekcja 5.12 | krótsza | pełna |
| FAQ 9 | język strony | wiadomości zamiast telefonu |
| Teksty | pisane osobno, nie tłumaczone maszynowo | naturalny brytyjski angielski |

Ceny, plany, dodatki i warunki są identyczne.

## 6. Formularz i zapytania (najważniejsza funkcja strony)

Strona ma łapać zapytania **bez telefonu**. Bartek często pracuje gdzie indziej i nie odbiera, więc zapytanie musi zostać zapisane, potwierdzone i przypomniane.

**Krok 1 (hero i każde miejsce z formularzem), 3 pola:**
- „Czego potrzebujesz?”: Nowa strona / Wizytówka Google / Więcej zapytań z obecnej strony / Bezpłatna diagnoza / Coś innego. Ustawia się automatycznie po kliknięciu w kartę planu.
- Imię.
- Telefon **albo** e-mail (jedno pole, walidacja: jedno albo drugie).

Po wysłaniu kroku 1 zapytanie jest **już zapisane**.

**Krok 2 (opcjonalny, „pomóż mi przygotować odpowiedź”):**
- firma i branża;
- adres obecnej strony;
- miasto;
- „Skąd o mnie wiesz?” (Google / Mapy Google / ChatGPT lub inny asystent AI / YouTube / polecenie / inne);
- checkboxy planów i dodatków;
- wiadomość.

Krok 2 dopisuje się do tego samego zapytania.

**Zgoda:** zdanie pod przyciskiem z linkiem do polityki prywatności. Checkbox nie jest potrzebny, bo podstawą jest odpowiedź na zapytanie, a nie marketing.

**Technika:**
- Astro z adapterem `@astrojs/vercel`. Strony zostają statyczne, a jedna trasa `src/pages/api/lead.ts` działa na żądanie (`prerender = false`).
- Endpoint:
  - waliduje dane;
  - sprawdza pułapkę na boty (ukryte pole i minimalny czas wypełnienia);
  - przesyła JSON do `LEAD_WEBHOOK_URL` (zmienna środowiskowa; scenariusz Make albo n8n zapisuje wiersz w Google Sheets, wysyła Bartkowi powiadomienie na telefon i automatyczną odpowiedź do klienta);
  - zwraca wynik.
- Bez `LEAD_WEBHOOK_URL` (lokalnie) endpoint loguje dane i zwraca sukces.
- Jeśli wysyłka się nie uda, formularz pokazuje komunikat i linki do WhatsApp i e-maila. Wpisane dane nie znikają.
- Dane nigdy nie trafiają do adresu URL.
- Bez CAPTCHA. Jeśli spam zacznie przeszkadzać, dodaj Cloudflare Turnstile.
- Po wysłaniu użytkownik widzi potwierdzenie na stronie: „Dziękuję, [imię]. Odpowiem w ciągu 24 godzin. Potwierdzenie wysłałem na Twój e-mail” (to ostatnie zdanie tylko, jeśli podał e-mail).
- Zdarzenia w Vercel Web Analytics:
  - wysłanie kroku 1 i kroku 2;
  - klik w WhatsApp i Messenger;
  - otwarcie Cal.com;
  - użycie przełącznika planów;

**Telefon:** numer jest tylko w stopce jako tekst (i w wizytówce Google, bo dane muszą się zgadzać). Nieodebrane połączenia obsługuje automatyczny SMS z linkiem do formularza (system Bartka, konfigurowany poza tą budową).

## 7. Przykładowe strony: nie w tej budowie

Trzech przykładowych stron (hydraulik, budowlaniec, elektryk) **nie budujesz teraz**. Na stronie głównej są tylko karty zastępcze z rozdziału 5.11. Strony powstaną później, osobno, jako pierwsza wersja szablonu dla klientów (adresy `/examples/…`, fikcyjne firmy, `noindex`). Teraz nie twórz ich tras, plików ani zdjęć.

## 8. SEO, GEO i technika

- `<title>`, do 60 znaków, z ceną z `pricing.ts`:
  - PL: „Strony internetowe w UK od £49/mies. | Siteownia Web Design”;
  - EN: *“Websites for Trades & Small Businesses from £49/mo | Siteownia”*.
- Meta description do 155 znaków: obietnica, cena, Bournemouth.
- Jeden H1, sekcje jako H2, karty jako H3.
- Dane strukturalne (JSON-LD):
  - `ProfessionalService`:
    - nazwa, `url`, `email`, `telephone` (jeśli ustawiony);
    - `address` tylko z `addressLocality: Bournemouth`, `addressRegion: Dorset`, `addressCountry: GB`;
    - `areaServed`, `priceRange`, `sameAs`;
  - `Offer` dla planów i usług jednorazowych z `pricing.ts`;
  - `WebSite`;
  - `Person` (Bartek), gdy w `business.ts` jest imię i nazwisko.

  Bez `AggregateRating`.
- hreflang `pl-GB`, `en-GB` i `x-default` (→ `/en/`) tylko dla pary stron głównych i pary polityk prywatności. Canonical do siebie.
- `robots.txt`:
  - `Allow: /`;
  - link do sitemapy;
  - roboty AI (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended, Bingbot) wpuszczone.
- `llms.txt` generowany z `pricing.ts` i `business.ts`: opis firmy w 2 zdaniach, plany z cenami, usługi jednorazowe, obszar, języki, lista istniejących stron. Nic, czego nie ma na stronie.
- **Wydajność na telefonie:** LCP < 2.0 s, INP < 200 ms, CLS < 0.1.
  - Element LCP to tekst (H1 albo akapit), nie scena 3D ani duży obraz.
  - Ciężkie biblioteki (three.js, GSAP), jeśli zostaną, ładuj po LCP i dopiero przy widocznej sekcji.
  - Obrazy AVIF/WebP z wymiarami.
  - Maks. 2 kroje pisma, `font-display: swap`.
  - Mierz w Lighthouse (tryb mobilny) przed oddaniem.
- **Dostępność WCAG 2.2 AA:**
  - kontrast, widoczny fokus;
  - przełącznik planów, kafelki problemów i formularz obsługiwane klawiaturą;
  - etykiety pól, komunikaty błędów czytane przez czytniki ekranu;
  - `prefers-reduced-motion`.
- **Analityka:** tylko Vercel Web Analytics (bez cookies). Bez banera cookies, piksela Meta, osadzonych map Google i czatu.
- **Publikacja:** domeny `siteownia.co.uk` jeszcze nie ma.
  - Do czasu decyzji Bartka (dzień D0, gdy kupi domenę i numer) strona działa tylko na podglądzie Vercel z `noindex`.
  - Domenę produkcyjną podpina Bartek.
  - Nie zgłaszaj niczego do Google ani do IndexNow.

## 9. Czego na stronie nie ma

- Zmyślonych opinii, klientów, liczb, wyników, logotypów, zdjęć „zespołu” i zdjęć stockowych udających Bartka.
- „My”, „nasz zespół”, „agencja”.
- „#1 w Google”, „gwarancja pozycji”, „usuwamy negatywne opinie”, „gwarantowane zapytania”.
- Przekreślonych cen, liczników, odliczania i sztucznej presji.
- Przycisku „Zadzwoń” i numeru telefonu jako głównej drogi kontaktu.
- Linków do stron, które nie istnieją, pustych sekcji i „wkrótce”. Jedyny wyjątek to karty zastępcze przykładowych projektów (5.11), wyraźnie podpisane jako „w przygotowaniu”.
- Wyskakujących okienek, czatu z botem, banera cookies, autoodtwarzanego dźwięku.
- Wzmianki o wersji PL/EN strony klienta (strony klientów są tylko po angielsku).
- Barberów i salonów jako grupy docelowej.

## 10. Gotowe, gdy

- [ ] Koncepcja zachowana w gicie (krok 0).
- [ ] `/` i `/en/` mają wszystkie sekcje z rozdziału 5, a teksty zgadzają się z rozdziałem 1. Sekcja opinii jest pominięta, dopóki nie ma 3 opinii.
- [ ] Wszystkie ceny pochodzą z `pricing.ts`, a zmiana `PRICE_STAGE` na `'regular'` zmienia je wszędzie: na stronie, w JSON-LD, w `llms.txt` i w tytułach.
- [ ] Formularz: krok 1 zapisuje zapytanie, krok 2 je uzupełnia, błąd sieci nie gubi danych, pułapka na boty działa, zdarzenia trafiają do analityki.
- [ ] Sekcja przykładowych projektów ma 3 karty zastępcze z `examples.ts`, podpisane „w przygotowaniu”, bez linków i zmyślonych zrzutów. Przykładowych stron nie ma.
- [ ] Polityka prywatności PL i EN istnieje i jest podlinkowana przy formularzu.
- [ ] Lighthouse na telefonie: LCP < 2.0 s, CLS < 0.1, brak błędów w konsoli. Dostępność sprawdzona klawiaturą.
- [ ] W `public/` nie ma plików deweloperskich biblioteki. Sitemap i `llms.txt` są generowane.
- [ ] Build wypisuje listę pustych pól z `business.ts`, które Bartek musi uzupełnić przed D0.
