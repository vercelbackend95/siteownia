# 01. Model biznesu: dla kogo, umowa, ścieżka klienta, narzędzia, prawo

Stan na 2026-12-03. Oferta i ceny są w [09-katalog-uslug.md](09-katalog-uslug.md), etapy i cele w [STRATEGIA.md](STRATEGIA.md). Ten plik opisuje resztę modelu. Liczby rynkowe pochodzą z [raportu z researchu](../research/raport-strategia-studia.md) i notatek w `research/notatki/`.

## Studio w jednym akapicie

Siteownia Web Design to jednoosobowe studio Bartka (sole trader, Bournemouth). Małym firmom w UK daje w jednym abonamencie stronę, widoczność w Google i system, który łapie każde zapytanie. Polskie firmy w UK dostają **obsługę po polsku** (rozmowa, brief, raport). Ich strona, jak każda strona klienta, jest **po angielsku**, bo ich klienci to wszyscy w okolicy. Brytyjscy fachowcy i małe firmy dostają abonament bez 12-miesięcznej umowy. Przychód rośnie przez abonamenty, nie przez kolejne jednorazowe budowy.

## Dla kogo

| Segment | Kto | Co kupuje naprawdę | Dlaczego teraz |
|---|---|---|---|
| **PL: polskie firmy w UK** | budowlanka (jedyna branża z mierzalnym popytem w wyszukiwarce), firmy obsługujące Polaków (dentyści, księgowi, fryzjerzy, mechanicy), transport, sprzątanie | obsługę po polsku, bez stresu i żargonu; kogoś, kto „załatwi internet” | ok. 50–80 tys. polskich firm (szacunek); słabi konkurenci; puste Mapy poza Londynem i Szkocją |
| **EN: brytyjscy fachowcy i małe firmy** | plumbers, electricians, builders, roofers, ogólnie small business | stronę za stałą miesięczną kwotę, bez 12-miesięcznej pułapki, na własność, i zapytania, za które nie płaci platformie | 41% hydraulików i 38% elektryków z wizytówką Google nie ma działającej strony; top 10 trzymają mikrostudia bez dowodów |
| **EN lokalnie: BCP i okolice** | każda mała firma z Bournemouth, Poole, Christchurch, Southampton | lokalnego wykonawcę, z którym można się spotkać, z jasną ceną | „web design bournemouth” 720/mies., Poole 320, Southampton 480, Dorset 210 (Porter Metrics, 2.12.2026); w Mapach agencje z 0–87 opiniami i bez cen |

**Otwarta kwestia:** klienci polskich firm szukają ich po polsku („polski dentysta londyn” 590/mies., „polska księgowa uk” 170). Strona tylko po angielsku tego nie złapie. Decyzja o opcjonalnej polskiej sekcji na stronie klienta jest otwarta ([STRATEGIA.md](STRATEGIA.md), rozdział 11, decyzja 1).

## Obietnica, czyli kombinacja, której nie ma nikt

1. **Jawny cennik z ceną końcową.** Bartek nie jest płatnikiem VAT (próg £90k), więc „cena końcowa, bez doliczania VAT”. Dla mikrofirmy, która nie odlicza VAT, to realnie 20% taniej niż u agencji doliczających VAT.
2. **Własność zapisana w umowie.** Domena, wizytówka Google i konto analityki od pierwszego dnia na kliencie; kod po 12 opłatach albo od razu przy zakupie jednorazowym.
3. **Wizytówka Google i SEO w cenie każdej strony i każdego planu.** Sama wizytówka bez strony: £99.
4. **System zapytań**: żadne zapytanie nie ginie (formularz z automatyczną odpowiedzią, SMS po nieodebranym telefonie, przypomnienia, prośby o opinię).
5. **Comiesięczny raport** w każdym abonamencie.
6. **Widoczna liczba opinii Google i realizacje z liczbami**, gdy już będą. Do tego czasu przykładowe strony fikcyjnych firm, wyraźnie tak podpisane (powstają w etapie 4).

## Zasady umowy

Najważniejsze punkty są też na stronie („Bez haczyków”):

- Umowa B2B; klient firmowy nie jest „konsumentem” w rozumieniu Consumer Contracts Regulations. Jeśli trafi się konsument, dostaje informację o 14 dniach na odstąpienie i musi wyraźnie poprosić o rozpoczęcie prac.
- Zakres, 2 rundy poprawek, termin dostarczenia treści przez klienta.
- **Domena rejestrowana na kliencie.** Wizytówka i analityka na koncie klienta; Bartek ma dostęp menedżera.
- Prawa do strony przechodzą na klienta: przy zakupie jednorazowym po opłaceniu, w abonamencie po 12 opłatach (abonament spada wtedy o £20).
- Minimum 6 miesięcy przy planie ze stroną, 30 dni wypowiedzenia bez strony. Bez opłat „za wydanie plików”.
- Klienci z cenami startowymi zachowują swoją cenę, dopóki są klientami. Podwyżki maksymalnie o CPI, raz w roku.
- Klauzula powierzenia przetwarzania danych (przechowujemy zapytania klientów naszego klienta), SMS-y tylko transakcyjne (PECR), prośby o opinię do wszystkich klientów, bez nagród (DMCC).
- Podpis „wykonanie” z `rel="nofollow"` albo link z podstrony „O nas” klienta. **Nigdy** link dofollow w stopce każdej podstrony.
- Płatność: strona jednorazowa pół na pół (zaliczka przed startem, reszta przed publikacją). Abonament przez Direct Debit.

## Ekonomia

- **Wąskim gardłem jest popyt, nie czas budowy.** Zapytanie od kogoś, kto widział cennik i sam napisał, kończy się sprzedażą w 35–55% przypadków. Planujemy ostrożniej, na 25–35%. Oferta wysłana w ciągu 24 godzin ma dwa razy większą szansę.
- **Cel:** £1,000+ miesięcznie w maju 2027, czyli 10–12 klientów w abonamencie (na cenach startowych średnio ok. £75) plus 1–2 usługi jednorazowe miesięcznie. Wyliczenie: [09](09-katalog-uslug.md), rozdział 12.
- **Najważniejszy wskaźnik to odejścia.** Cel: poniżej 2% miesięcznie. Przy 2% klient zostaje średnio ok. 50 miesięcy, przy 4% ok. 25 (ilustracja, nie dane rynkowe). Klienci odchodzą najczęściej w pierwszych 90 dniach, gdy nie widzą efektu, dlatego raport jest od pierwszego miesiąca.
- **Czas:** Bartek pracuje sam i ma drugą pracę. Budowa na wspólnym szablonie Astro z pomocą Claude Code jest szybka, ale w budowie jednocześnie są najwyżej 2 strony, a odpowiedź na zapytanie ma pierwszeństwo.

## Ścieżka klienta

| # | Krok | Narzędzie | Standard |
|---|---|---|---|
| 1 | Trafia z Google, Map albo odpowiedzi AI na stronę z ceną | strona Siteowni | cena widoczna bez przewijania |
| 2 | Zostawia zapytanie | **formularz** (3 pola, zapisuje się od razu), WhatsApp, Messenger; rozmowa 15 min w Cal.com jako opcja | automatyczne potwierdzenie od razu, odpowiedź w 24 h; nieodebrany telefon wysyła SMS z linkiem do formularza |
| 3 | Rozmowa albo spotkanie w BCP i oferta | szablon oferty | oferta w 24 h od rozmowy |
| 4 | Akceptacja i zaliczka | Stripe Payment Link, abonament przez Bacs Direct Debit | płatność jednym kliknięciem |
| 5 | Przesyła treści | formularz Tally po polsku lub angielsku, zdjęcia z telefonu | maks. 15 minut wypełniania |
| 6 | Budowa | wspólny szablon Astro (ten sam co przykładowe strony) | 7 dni od otrzymania treści |
| 7 | Przekazanie | wideo 2–3 min | link do strony, wizytówki i instrukcji |
| 8 | Prośba o opinię | link do opinii Google przez SMS lub WhatsApp | w dniu publikacji, przypomnienie po 7 dniach, bez nagród |
| 9 | Raport miesięczny | 1 strona PDF lub e-mail | Mapy, zapytania, pozycje, AI |

## Narzędzia

| Element | Wybór | Dlaczego |
|---|---|---|
| Strony klientów i Siteowni | Astro, wspólny szablon i biblioteka sekcji | szybka budowa, Core Web Vitals |
| Hosting | **Vercel Pro** (opłacony) | dopuszcza użytek komercyjny, także strony klientów; Vercel Hobby tego zakazuje. Statyczny Astro da się szybko przenieść, więc klient nie jest uwiązany |
| Edycja przez klienta | domyślnie „piszesz na WhatsAppie, ja zmieniam”; Keystatic dla chętnych | prostota i zero licencji |
| Analityka | Vercel Web Analytics (bez cookies) | brak banera zgód |
| Zapytania i automatyzacje | formularz → Make albo n8n → Google Sheets + powiadomienie + automatyczna odpowiedź; Twilio do SMS-ów | gotowe narzędzia zamiast własnego CRM |
| Płatności | Stripe: Payment Links, Billing, Bacs Direct Debit | zero stałych kosztów |
| Brief | Tally | darmowy |
| Spotkania | Cal.com | darmowy dla 1 osoby |

**Zasada:** żadnego portalu klienta, własnego CMS ani CRM przed 10. klientem. KERSIVO i BuildMySite to osobne projekty Bartka, nie część oferty Siteowni (KERSIVO tylko jako opcja rezerwacji dla barberów).

## Prawo i administracja (UK, stan na grudzień 2026)

- [ ] **Sole trader.** Rejestracja do Self Assessment w HMRC (Bartek zrobi to sam, przed D0). Ltd dopiero przy wyraźnie wyższym zysku.
- [ ] **Opłata ICO, Tier 1: £52** (£47 przy Direct Debit), przed uruchomieniem formularza.
- [ ] **Making Tax Digital** obejmie Bartka dopiero przy obrocie powyżej £50k (od kwietnia 2026), £30k (od kwietnia 2027) lub £20k (od kwietnia 2028). Mimo to księgowość od początku w programie zgodnym z MTD.
- [ ] **VAT:** bez dobrowolnej rejestracji poniżej £90k (przewaga cenowa).
- [ ] **Cookies:** od 5 lutego 2026 ustawa DUAA zwalnia ze zgody cookies statystyczne, jeśli jest prosta rezygnacja. GA4 z funkcjami reklamowymi, piksel Meta i osadzone mapy Google nadal najpewniej wymagają zgody.
- [ ] **Ubezpieczenie PI:** nieobowiązkowe, od ok. £91 rocznie, po pierwszym kliencie.
- [ ] **Opinie:** od 6 kwietnia 2025 ustawa DMCC zakazuje fałszywych opinii i ukrytych opinii za korzyści. Żadnych rabatów za opinię i żadnego filtrowania.
- [ ] **Ceny startowe:** bez przekreślonych „starych” cen i bez sztucznej presji (zasady CMA o cenach referencyjnych).

## Czego nie robimy

- Reklam, zimnych maili, wiadomości do obcych i postów w grupach (reguła projektu: tylko SEO i GEO).
- Programatycznych stron miast ani siatek miasto × branża.
- Linków dofollow ze stopek klientów i kupowania linków.
- Gwiazdek opinii o sobie w danych strukturalnych.
- Biura wirtualnego jako adresu wizytówki.
- Umów „do skutku” ani na 12+ miesięcy.
- Stron na Vercel Hobby.
- Własnych narzędzi przed 10. klientem.
- Odpowiedzi na Reddicie (pomagają w GEO, ale łamią regułę „nie piszemy w grupach”), katalogu polskich firm i partnerstw z biurami rachunkowymi (wymagają wychodzenia do partnerów).
