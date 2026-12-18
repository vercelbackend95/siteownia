# 09. Oferta Siteowni: co robimy, za ile i dla kogo

Stan na 2026-12-03. **To jest nadrzędny plik o zakresie usług i cenach.** Gdy coś się nie zgadza z [01-model-biznesu.md](01-model-biznesu.md), obowiązuje ten plik. Strona Siteowni bierze ceny stąd (`strona/src/data/pricing.ts`); jak zbudować stronę główną, opisuje [10-strona-glowna.md](10-strona-glowna.md).

Dane o popycie: [research/notatki/popyt-uslugi-2026-12-03.md](../research/notatki/popyt-uslugi-2026-12-03.md) (Porter Metrics, ok. 250 fraz, Google UK, 3.12.2026). Ceny: **startowe** obowiązują od startu, **docelowe** po pierwszych opiniach (rozdział 4).

## 1. Firma w trzech zdaniach

**PL:** Siteownia robi małym firmom w UK stronę, wizytówkę Google i system, który łapie każde zapytanie: od nieodebranego telefonu po prośbę o opinię. Wszystko w jednym miesięcznym abonamencie, z obsługą po polsku albo po angielsku. Domena, wizytówka i strona należą do klienta.

**EN:** Siteownia builds websites for UK tradespeople and small businesses, gets them on Google Maps, and catches every enquiry, from a missed call to a review request. One monthly plan, no 12-month lock-in. Your domain, your Google listing, your website.

**Trzy filary (na stronie i w każdej rozmowie):** **Strona · Google · Zapytania** (EN: *Website · Google · Enquiries*).

## 2. Co pokazał Porter (werdykt)

1. **Ludzie szukają rozwiązania, nie problemu.** „website for plumbers” ma 390 wyszukiwań miesięcznie, „pay monthly website” 880, „local seo services” 1,000 (KD 7). Problemy wpisane słowami klienta prawie nie istnieją: „how to get more customers” to 50, „how to get more plumbing customers” 10. **Wniosek:** 10 problemów to treść strony głównej i rozmowy sprzedażowej, a podstrony SEO celują w frazy o rozwiązaniu.
2. **„Lead generation” jako fraza nie przyprowadzi fachowca.** „lead generation for tradesmen” ma 10 wyszukiwań, „crm for tradesmen” 20. Fachowcy szukają natomiast **leadów do kupienia**: „roofing leads” 320 (CPC £52), „electrical leads” 320, „plumbing leads” 90 (CPC £62). Szukają też **platform, którym płacą**: „checkatrade cost” 590, „is checkatrade worth it” 210, „checkatrade alternative” 210, „bark leads” 210. **Wniosek:** system zapytań to główna wartość abonamentu, a sprzedajemy go hasłem „własne zapytania zamiast kupowanych”.
3. **Telefon to realny problem z popytem.** „ai receptionist” 1,300, „call answering service” 1,000, „telephone answering service” 1,000 (CPC £91), „ai receptionist for small business” 140, czyli +189% rok do roku. **Wniosek:** SMS po nieodebranym połączeniu w planie Wzrost, a odbieranie przez AI w planie Pro, po sprawdzeniu kosztów.
4. **Opinie i wizytówka mają duży popyt.** „google review link” 1,600 (KD 5), „google review qr code” 1,000 (KD 8), „google review cards” 5,400, „how to remove google review” 1,600, „google business profile suspended” 1,300 (KD 7), „how to get my business on google maps” 320. **Wniosek:** zestaw opinii w każdym planie, osobna usługa „przywrócenie zawieszonej wizytówki” i darmowe narzędzie „link do opinii + kod QR” jako magnes SEO.
5. **Branże w kolejności popytu:** fachowcy ogólnie (ok. 2,000+), hydraulicy (ok. 1,000–1,200), budowlanka (ok. 900–1,300), elektrycy (ok. 700–900), dekarze (ok. 600–1,400, ale dane niepewne). Dalej każda branża ma 30–170 wyszukiwań: handyman, ogrodnicy, landscaping, sprzątanie, mechanicy.
6. **Czego nie warto robić pod SEO:** własny CRM i automatyzacje (frazy to marki: Tradify 27,100, n8n, Zapier), audyty (KD 78–81, za trudne dla nowej domeny), systemy rezerwacji (frazy trzymają firmy SaaS).

**Odpowiedź na Twoje pytanie:** tak, sama strona to za mało i rozszerzenie oferty ma sens. Ale ruch z Google przyniosą nam frazy o stronie, wizytówce i SEO dla konkretnej branży. System zapytań, opinie i telefon to powód, dla którego klient wybierze nas zamiast kreatora albo Checkatrade, i powód, dla którego zostanie na lata.

## 3. Zasady stałe

| Zasada | Treść |
|---|---|
| Języki | **Strony klientów po angielsku**, bo ich klienci to wszyscy mieszkańcy UK. Polskie firmy, które obsługują też Polaków, dostają w cenie podstronę po polsku (decyzja 4.12; mówimy o tym tylko na polskich stronach Siteowni). **Obsługa** (rozmowa, brief, raport, WhatsApp) po polsku albo po angielsku. Strona Siteowni jest dwujęzyczna: PL w `/`, EN w `/en/`. |
| Zawsze w cenie | SEO od podstaw i wizytówka Google są w **każdym** planie. Nie ma planu „sama strona”. |
| Własność | domena, wizytówka Google i konto analityki od pierwszego dnia na kliencie; kod strony na własność po 12 opłatach albo od razu przy zakupie jednorazowym |
| Ceny | ceny końcowe, bez doliczania VAT (nie jestem płatnikiem VAT); jeden cennik PL i EN; ceny startowe bez przekreślonych „starych” cen i bez sztucznej presji |
| Umowa | bez 12-miesięcznej pułapki: plany ze stroną mają minimum 6 miesięcy, plany bez strony 30 dni wypowiedzenia |
| Nigdy nie obiecujemy | „#1 w Google”, terminu wejścia do top 3 Map, usunięcia opinii, określonej liczby zapytań |

## 4. Plany miesięczne

Każdy plan ma dwie wersje: **„ze stroną”** (stronę budujemy w ramach abonamentu) i **„bez strony”** (klient kupił stronę jednorazowo albo ma już naszą stronę). Różnica to zawsze £20/mies. **Po 12 opłatach strona przechodzi na klienta, a abonament spada o £20.**

**Dwa etapy cen (decyzja z 3.12):** zaczynamy od **cen startowych**, żeby szybko zdobyć pierwszych klientów i opinie. Gdy będzie **5 klientów w abonamencie i 5 opinii Google** (albo wcześniej, jeśli ponad połowa rozmów kończy się sprzedażą), nowi klienci płacą **ceny docelowe**. Klienci ze startu **zachowują swoją cenę**, dopóki są klientami. Na stronie piszemy „ceny startowe; kto dołączy teraz, zachowuje tę cenę”, bez przekreślonych cen (cen docelowych nikt jeszcze nie płacił, więc pokazanie ich jako obniżki wprowadzałoby w błąd). Przełączenie to jedna zmiana w `pricing.ts` (`PRICE_STAGE`).

| | **Start** | **Wzrost** (główny plan) | **Pro** |
|---|---|---|---|
| Dla kogo | „chcę być w internecie i w Mapach” | „chcę więcej zapytań i opinii” | „chcę, żeby nic mi nie uciekło” |
| **Startowo:** ze stroną | **£39/mies.**, £0 na start | **£69/mies.**, £0 na start | **£129/mies.**, £0 na start |
| **Startowo:** bez strony | £19/mies. | £49/mies. | £109/mies. |
| Docelowo: ze stroną | £59/mies. + £99 na start | £119/mies. + £99 na start | £179/mies. + £99 na start |
| Docelowo: bez strony | £39/mies. | £99/mies. | £159/mies. |

Ceny startowe obniżone 10.12.2026 (decyzja Bartka, wariant A w `14-propozycja-cen-start.md`): plany o £10–20 taniej, bez opłaty na start, strona £395. Cennik dla Polski w PLN: `strona/src/data/pricing-pl.ts`.
| Minimum | 6 mies. ze stroną; 30 dni bez strony | jak obok | jak obok |
| Status | teraz | teraz (szablon systemu zapytań powstaje na Siteowni, etap 4 strategii) | teraz, z ceną na stronie; asystent AI do 100 min/mies., koszt sprawdzony przed pierwszym klientem Pro (rozdział 10) |

### Co zawiera każdy plan

| Element | Start | Wzrost | Pro |
|---|:-:|:-:|:-:|
| **Strona** | | | |
| Strona do 5 podstron, projekt pod telefon, teksty, zdjęcia, gotowa 7 dni od otrzymania treści | ✓ | ✓ | ✓ |
| Hosting (Vercel Pro), SSL, kopie, monitoring działania, ochrona przed spamem, test formularza co tydzień | ✓ | ✓ | ✓ |
| Zmiany na prośbę przez WhatsApp lub Messenger | 30 min/mies. | 60 min/mies. | 90 min/mies. |
| Nowa podstrona usługi albo miasta (z prawdziwą treścią) | — | 1/mies. | 2/mies. |
| **Google** | | | |
| Fundament SEO: tytuły, opisy, nagłówki, dane strukturalne, szybkość, mapa strony, Search Console, Bing | ✓ | ✓ | ✓ |
| Wizytówka Google: założenie albo uporządkowanie, weryfikacja, kategorie, usługi, zdjęcia, obszar; Bing Places i Apple Business Connect | ✓ | ✓ | ✓ |
| Zestaw opinii: link do opinii, kod QR, wzór wiadomości | ✓ | ✓ | ✓ |
| Prowadzenie wizytówki: wpis co tydzień, zdjęcia, godziny świąteczne, pytania i odpowiedzi | — | ✓ | ✓ |
| Pozycje w Mapach na 5 fraz + widoczność w ChatGPT, Gemini i Perplexity | — | ✓ | ✓ |
| Porządki w katalogach (spójne dane w 10–15 katalogach UK) | dodatek | dodatek | ✓ |
| **Zapytania** | | | |
| Przyciski telefon i WhatsApp, formularz zapytania, automatyczne potwierdzenie do klienta, powiadomienie do właściciela na WhatsApp i e-mail | ✓ | ✓ | ✓ |
| Pomiar źródeł: kliknięcia w telefon i WhatsApp, formularze, pole „skąd o nas wiesz?” | ✓ | ✓ | ✓ |
| **SMS po nieodebranym telefonie** („Sorry I missed you, I'm on a job…” + link do formularza) | — | ✓ | ✓ |
| **Skrzynka zapytań**: wszystkie zapytania w jednym miejscu ze źródłem i statusem (nowe / wycena / wygrane / przegrane), przypomnienie o oddzwonieniu, follow-up po wycenie | — | ✓ | ✓ |
| **Automatyczne prośby o opinię** po zakończonym zleceniu + przypomnienie; alert o nowej opinii; gotowa odpowiedź do akceptacji | — | ✓ | ✓ |
| Rozbudowany formularz wyceny (kroki, zdjęcia, pytania kwalifikujące) | dodatek | dodatek | ✓ |
| **Odbieranie telefonów przez AI**, gdy nie możesz (spisuje zapytanie i wysyła je na WhatsApp) | — | — | do 100 min/mies. |
| Połączenie z Twoim programem do zleceń i faktur (Tradify, Jobber, ServiceM8, Xero, QuickBooks, FreeAgent) | — | — | ✓ |
| **Raport i kontakt** | | | |
| Raport miesięczny | podstawowy: ruch, telefony, formularze | pełny: + Mapy, opinie, zapytania wg źródła, AI | pełny |
| Rozmowa 15 min | — | raz na kwartał | raz w miesiącu |

### Jednorazowo (dla tych, którzy wolą zapłacić raz)

| Usługa | Cena | Uwagi |
|---|---|---|
| **Strona** (one page albo do 5 podstron) | **£395** startowo (od 10.12; wcześniej £495), £695 docelowo | **wizytówka Google w cenie**; potem dowolny plan „bez strony”; tak wolą polscy klienci |
| **Sama wizytówka Google** (bez strony) | **£99** (także w cenach docelowych) | usługa wejściowa dla tych, którzy nie chcą strony; zakres jak w planach + zestaw opinii. Przy stronie wizytówka jest w cenie |
| **Przeprowadzka strony** z Wix, WordPressa, Squarespace albo od Yell | jak Strona albo plan ze stroną | z przekierowaniami ze starych adresów, żeby nie stracić pozycji |

## 5. Dodatki: klient dobiera sam

Do każdego planu i każdej usługi jednorazowej. Na stronie jako lista do zaznaczenia, z ceną przy każdej pozycji. Klient sam składa swój pakiet.

| Dodatek | Cena | Popyt (Porter) | Status |
|---|---|---|---|
| Dodatkowa podstrona (usługa lub miasto) | £75 | — | teraz |
| Poczta firmowa na domenie (Google Workspace albo Microsoft 365, SPF, DKIM, DMARC, ustawienie na telefonie; licencję klient płaci dostawcy) | £79 | business email setup 720, professional email address 590 | teraz |
| Przywrócenie zawieszonej albo przejętej wizytówki Google (bez gwarancji, decyduje Google; płatne tylko po przywróceniu, decyzja 8.12) | £149 | google business profile suspended 1,300 | teraz |
| Porządki w katalogach (Yell, Thomson Local, Scoot, 192.com, Yelp, Hotfrog, Cylex, Facebook, bezpłatne profile Checkatrade, Bark, MyBuilder) | £99 | — | teraz |
| Karty, naklejki i stojak z kodem QR do opinii (projekt; druk płaci klient) | £49 | google review cards 5,400, review stand 260 | teraz |
| Rozbudowany formularz wyceny | £149 | quote form 210 | na zamówienie |
| Płatności online (Stripe: zaliczka, link do płatności, przycisk „zapłać”) | £49 | — | na zamówienie |
| Rezerwacje online (podpięcie gotowego narzędzia: Cal.com, Fresha, Booksy, Setmore; KERSIVO dla barberów) | £99 | online booking system 720 | na zamówienie |
| Połączenie z programem do zleceń i faktur | £149 | Tradify 27,100, ServiceM8 6,600 | po 10. kliencie |

**Na zamówienie** znaczy: pokazujemy na stronie, ale budujemy po zaliczce konkretnego klienta. **Po 10. kliencie** znaczy: na stronie tylko jako część planu Pro.

### Lista życzeń (Wish List): jedna funkcja na zamówienie (decyzja Bartka 18.12.2026)

Firma (fachowiec albo każda mała firma) zgłasza jedno „życzenie”, czyli narzędzie, którego jej brakuje; buduję je za stałą cenę ustaloną przed startem. Strona: `/bespoke-software-development/` + `/pl/oprogramowanie-na-zamowienie/`. Ceny w `pricing.ts` (`wishes`, `wishHosting`), propozycja Claude z 18.12 do potwierdzenia przez Bartka:

| Rozmiar | Co się mieści | Cena | Czas |
|---|---|---|---|
| Małe | jeden ekran albo formularz: kalkulator wyceny, wycena ze zdjęć, zaliczka, prośba o opinię | £295 | ok. 5 dni roboczych |
| Średnie | kilka ekranów z zapisem danych: rezerwacje z zaliczką, przypomnienia, strona postępu dla klienta | £695 | ok. 2 tygodnie |
| Duże | logowanie, role, połączenia z innymi narzędziami: własny CRM, aplikacja zamiast arkusza | od £1,495 | 3–6 tygodni |

Płatność 50/50 (połowa na start, reszta, kiedy działa). Życzenie, które trzyma dane, bez planu Wzrost/Pro: hosting £9/mies. Kod i dane należą do klienta. Gdy gotowe narzędzie (Calendly, Fresha, wtyczka) robi to samo, mówię to i podpinam je jako dodatek. **Święta 2026:** pierwsze małe życzenie gratis, jedno na firmę, zgłoszone do 6.01.2027, 10 miejsc, budowane w styczniu (`XMAS` w `data/wish-list.ts`). Popyt (Ubersuggest 18.12, UK): „custom software development firm” 880, „bespoke software development company/service” po 480, „bespoke web development” 140; PL (Polska): „oprogramowanie na zamówienie” 140.

## 6. Problem klienta → rozwiązanie

Ta tabela to sekcja „Z czym przychodzisz?” na stronie głównej i plan każdej rozmowy.

| # | Klient mówi (PL / EN) | Co robimy | Plan | Czego szuka w Google |
|---|---|---|---|---|
| 1 | „Nie mam strony” / *“I don't have a website”* | strona w 7 dni + wizytówka | Start | pay monthly website 880, web design for tradesmen 320, website for plumbers 390 |
| 2 | „Nie ma mnie w Google Maps” / *“I'm not on Google Maps”* | założenie, weryfikacja i ułożenie wizytówki; przywrócenie zawieszonej | Wizytówka (jednorazowo) albo dowolny plan | how to get my business on google 480, …on google maps 320, profile suspended 1,300 |
| 3 | „Mam stronę, ale nikt nie pisze” / *“I have a website but no one gets in touch”* | bezpłatna diagnoza → przeprowadzka strony, cena i wezwanie do działania na pierwszym ekranie, wizytówka | Wzrost | website redesign 480 (problem wpisany słowami klienta: prawie zero) |
| 4 | „Mam za mało klientów” / *“I need more customers”* | wizytówka + opinie + podstrony usług i miast + system zapytań; własne zapytania zamiast płacenia Checkatrade za leady | Wzrost | roofing leads 320, electrical leads 320, checkatrade cost 590, checkatrade alternative 210 |
| 5 | „Dzwonią, kiedy jestem w pracy” / *“People call when I'm on a job”* | SMS po nieodebranym telefonie; w Pro AI odbiera i spisuje zapytanie | Wzrost / Pro | call answering service 1,000, ai receptionist 1,300 |
| 6 | „Gubię zapytania” / *“Enquiries slip through the cracks”* | skrzynka zapytań, przypomnienie o oddzwonieniu, follow-up po wycenie | Wzrost | crm for tradesmen 20 (szukają marek: Tradify, Jobber) |
| 7 | „Nie zbieram opinii” / *“I don't get reviews”* | zestaw opinii, karty QR, automatyczne prośby po zleceniu | każdy plan / Wzrost | google review link 1,600, qr code 1,000, review cards 5,400 |
| 8 | „Wszystko robię ręcznie” / *“I do everything by hand”* | połączenie strony i zapytań z programem do zleceń i faktur | Pro | Tradify 27,100, ServiceM8 6,600 |
| 9 | „Nie wiem, skąd mam klientów” / *“I don't know where my customers come from”* | pomiar kliknięć, formularzy i źródeł + raport miesięczny | każdy plan | (argument sprzedażowy, nie fraza) |
| 10 | „Chcę rozwinąć firmę” / *“I want to grow”* | bezpłatna diagnoza → plan na 3 miesiące | Wzrost / Pro | local seo services 1,000, web design for small business 720 |

**Bezpłatna diagnoza** (dla nas to główne źródło kontaktów): 10-minutowe nagranie i 1 strona PDF. Zawiera wizytówkę, pozycję w Mapach na 3 frazy, 3 najbliższych konkurentów, stronę (szybkość, indeksacja, cena, wezwanie do działania) i opinie, plus 3 rzeczy do zrobienia najpierw. Tylko dla firm z UK, które same o nią poproszą. Pod SEO jej nie celujemy (audyty mają KD 78–81). Na stronie Siteowni to jedna z opcji formularza zapytania („Czego potrzebujesz?”) i temat końcowego wezwania.

## 7. Branże: kolejność na stronie i w podstronach

| Kolejność | Branża | Popyt (szac., bez duplikatów) | Podstrony EN |
|---|---|---|---|
| 1 | Fachowcy ogólnie + *pay monthly* | ok. 2,000+ | `/en/pay-monthly-website`, `/en/web-design-for-tradesmen` |
| 2 | Hydraulicy | ok. 1,000–1,200 | `/en/website-for-plumbers`, `/en/seo-for-plumbers` |
| 3 | Budowlanka | ok. 900–1,300 | `/en/construction-website-design` (przesunąć z kwietnia na styczeń) |
| 4 | Elektrycy | ok. 700–900 | `/en/website-for-electricians`, `/en/seo-for-electricians` |
| 5 | Dekarze | ok. 600–1,400 (niepewne) | `/en/roofing-website-design`, `/en/roofing-seo` |
| 6+ | handyman 140, ogrodnicy 140, landscaping ok. 250, sprzątanie ok. 120, mechanicy 50 | po 50–250 | tylko z realizacją w tej branży |

Barberzy i salony zostają przy KERSIVO (barber website 140). Nie są branżą do promowania na stronie głównej.

## 8. Nowe podstrony usług wynikające z danych

Uzupełnienie map fraz z [03](03-seo.md) i [08](08-mapa-fraz-seo.md); terminy publikacji ustala [STRATEGIA.md](STRATEGIA.md). Każda strona ma prawdziwą treść; żadnych siatek miasto × branża.

| Strona EN | Frazy | Kiedy |
|---|---|---|
| `/en/local-seo-services` | local seo services 1,000 (KD 7), seo bournemouth 210 (KD 9), seo poole 70 | styczeń |
| `/en/google-business-profile-setup` + poradnik „Google Business Profile suspended: how to fix it” | setup 140, optimisation 90, management 90, suspended 1,300 (KD 7) | grudzień/styczeń |
| `/en/free-google-review-link-qr-code`: darmowe narzędzie (link do opinii + kod QR do pobrania), na końcu oferta planu Wzrost | google review link 1,600 (KD 5), qr code 1,000 (KD 8), link generator 590, how to get a review link 170 | styczeń, max 1 dzień pracy (dzień infrastruktury) |
| `/en/business-email-setup` | business email setup 720, professional email address 590, how to set up business email 320 | luty |
| `/en/website-maintenance` | website maintenance 480, packages 140, uk 90 (KD 3) | luty |
| `/en/website-redesign` | website redesign 480, website migration 170 (KD 4) | luty |
| poradnik „Checkatrade vs your own website: what a lead really costs” | checkatrade cost 590, is checkatrade worth it 210, alternative 210, how much is checkatrade 170, bark leads 210 | styczeń |
| poradnik „How to remove (or answer) a Google review” | how to remove google review 1,600 (KD 8), how to respond to negative reviews 30 | marzec |
| `/en/ai-receptionist-for-tradesmen` | ai receptionist 1,300, uk 390, for small business 140, for plumbers 20 | dopiero gdy Pro działa |
| `/en/web-design-southampton`, `/en/web-design-poole`, `/en/web-design-dorset` | 480 / 320 / 210 | gdy jest realizacja lub treść z danego miejsca |

PL bez zmian wg [08](08-mapa-fraz-seo.md) („strony internetowe uk” 320, „pozycjonowanie stron uk” 90, KD 8).

## 9. Czego nie robimy

| Pozycja | Dlaczego |
|---|---|
| Własny CRM, zarządzanie pracownikami i grafikami | budowanie produktu przed sprzedażą; fachowcy już używają Tradify, Jobbera, ServiceM8. Podpinamy się do nich. Wyjątek (18.12.2026): CRM zbudowany dla jednego klienta jako duże życzenie z Listy życzeń, za stałą cenę, nie jako własny produkt. Wyjątek (decyzja Bartka 9.12.2026): własny panel wyników klienta i raporty (pkt 45–47), bo zastępują płatne narzędzia do raportów i są częścią abonamentu |
| Numery śledzące połączenia | numer dostawcy na stronie i w wizytówce psuje spójność danych w Mapach; SMS po nieodebranym działa na **numerze klienta** (przekierowanie warunkowe) |
| Filtrowanie opinii (do Google tylko zadowoleni) | zakazane przez Google; ustawa DMCC zakazuje też nagród za opinie |
| „Usuwanie” opinii jako usługa | możemy tylko zgłosić opinię łamiącą zasady i przygotować odpowiedź |
| Kupowanie linków | ryzyko kary; linki tylko z katalogów, lokalnych partnerów i treści |
| Opieka nad cudzymi WordPressami | inny biznes (wtyczki, włamania); zamiast tego Przeprowadzka |
| SMS-y marketingowe | wymagają zgody (PECR); robimy tylko SMS-y transakcyjne: potwierdzenie, przypomnienie, odpowiedź na nieodebrany telefon |
| Prowadzenie reklam (Google Ads, Local Services Ads, Meta) | na razie nie; local services ads ma 4,400 wyszukiwań, decyzja po 10. kliencie |
| Strony w języku innym niż angielski dla klientów | decyzja z 3.12: strony klientów po angielsku |
| Sklepy internetowe | po 10. kliencie, tylko Shopify albo Stripe, do ok. 30 produktów |

## 10. Do sprawdzenia przed publikacją cen

- [ ] Koszt SMS-a i numeru w Twilio UK (albo u innego dostawcy) na jednego klienta Wzrostu miesięcznie.
- [ ] Koszt minuty odbierania przez AI u 2–3 dostawców **przed pierwszym klientem Pro**. Cena Pro zakłada limit 100 min/mies.; jeśli 100 minut kosztuje więcej niż ok. £30, zmniejsz limit na stronie przed sprzedażą. Cena za minuty ponad limit do ustalenia po teście.
- [ ] Przekierowanie warunkowe (gdy nie odbierasz / zajęte) u głównych sieci w UK: test na Twoim numerze przed sprzedażą.
- [ ] Umowa: klauzula powierzenia przetwarzania danych (przechowujemy zapytania klientów naszego klienta), opis SMS-ów jako transakcyjnych, zasady opinii (wszyscy klienci dostają prośbę, bez nagród).
- [ ] Faktyczny czas obsługi klienta Wzrostu (cel: 3–4 godziny miesięcznie) po pierwszych 3 klientach.

## 11. Pełna lista usług

Wszystko, co możemy świadczyć, w jednym miejscu. Kolumna „Gdzie” mówi, w którym planie usługa jest w cenie albo ile kosztuje osobno. Statusy: **teraz**, **na zamówienie** (budujemy po zaliczce), **po teście** (po sprawdzeniu kosztów), **po 10. kliencie**. Obsługa każdej usługi po polsku albo po angielsku; strony klientów po angielsku.

### A. Strona internetowa

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 1 | Strona one page albo do 5 podstron: projekt pod telefon, teksty, zdjęcia, gotowa 7 dni od otrzymania treści | każdy plan ze stroną albo strona jednorazowo | teraz |
| 2 | Katalog usług z cenami i galeria realizacji na stronie | w stronie | teraz |
| 3 | Dodatkowa podstrona albo landing page usługi lub miasta | £75; w Wzroście 1/mies., w Pro 2/mies. | teraz |
| 4 | Przebudowa istniejącej strony | jak strona | teraz |
| 5 | Przeprowadzka z Wix, WordPressa, Squarespace albo od Yell, z przekierowaniami starych adresów | jak strona | teraz |
| 6 | Domena rejestrowana na klienta, DNS, przekierowania, subdomeny | w stronie | teraz |
| 7 | Hosting na Vercel Pro, SSL, kopie zapasowe | każdy plan | teraz |
| 8 | Monitoring działania strony i cotygodniowy test formularza | każdy plan | teraz |
| 9 | Zabezpieczenia: zapora, ochrona formularzy przed spamem, aktualizacje techniczne | każdy plan | teraz |
| 10 | Drobne zmiany treści i zdjęć na prośbę przez WhatsApp albo Messenger | 30 / 60 / 90 min miesięcznie (Start / Wzrost / Pro) | teraz |
| 11 | Samodzielna edycja cen, godzin i galerii przez klienta (Keystatic) | na życzenie, bez dopłaty | teraz |

### B. Google i lokalna widoczność

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 12 | Założenie albo uporządkowanie wizytówki Google i pomoc przy weryfikacji | każda strona i każdy plan albo sama wizytówka £99 | teraz |
| 13 | Optymalizacja wizytówki: kategorie, usługi z cenami, zdjęcia, obszar działania, godziny | każda strona i każdy plan albo sama wizytówka £99 | teraz |
| 14 | Bing Places i Apple Business Connect | każda strona i każdy plan albo sama wizytówka £99 | teraz |
| 15 | Zgłaszanie błędnych danych firmy w Google | każda strona i każdy plan albo sama wizytówka £99 | teraz |
| 16 | Przywrócenie zawieszonej albo przejętej wizytówki | £149 | teraz |
| 17 | Prowadzenie wizytówki: wpis co tydzień, zdjęcia, godziny świąteczne, pytania i odpowiedzi | Wzrost, Pro | teraz |
| 18 | Porządki w katalogach: spójna nazwa, adres i telefon w 10–15 katalogach UK | £99; w Pro w cenie | teraz |
| 19 | Fundament SEO: tytuły, opisy, nagłówki, dane strukturalne, szybkość, mapa strony, linkowanie, zdjęcia | każdy plan | teraz |
| 20 | Search Console, Bing Webmaster Tools, zgłaszanie stron do indeksacji | każdy plan | teraz |
| 21 | Lokalne SEO: nowe podstrony usług i miast z prawdziwą treścią | Wzrost, Pro | teraz |
| 22 | Pozycje w Mapach na 5 fraz | Wzrost, Pro | teraz |
| 23 | Widoczność w ChatGPT, Gemini i Perplexity (pomiar + llms.txt na stronie) | Wzrost, Pro | teraz |
| 24 | Analiza lokalnej konkurencji | w diagnozie i raporcie Wzrostu | teraz |

### C. Zapytania (pozyskiwanie klientów)

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 25 | Przyciski: zadzwoń, WhatsApp, Messenger | każdy plan | teraz |
| 26 | Formularz zapytania z automatycznym potwierdzeniem do klienta | każdy plan | teraz |
| 27 | Powiadomienie o nowym zapytaniu na WhatsApp i e-mail | każdy plan | teraz |
| 28 | SMS do dzwoniącego po nieodebranym telefonie, na numerze klienta | Wzrost, Pro | teraz (szablon przy 1. kliencie) |
| 29 | Skrzynka zapytań: wszystkie zapytania w jednym miejscu, ze źródłem i statusem | Wzrost, Pro | teraz (szablon przy 1. kliencie) |
| 30 | Przypomnienie o oddzwonieniu | Wzrost, Pro | teraz |
| 31 | Follow-up po wysłanej wycenie | Wzrost, Pro | teraz |
| 32 | Rozbudowany formularz wyceny: kroki, zdjęcia, pytania kwalifikujące | £149; w Pro w cenie | na zamówienie |
| 33 | Odbieranie telefonów przez AI, gdy klient nie może (spisuje zapytanie, wysyła na WhatsApp) | Pro, do 100 min/mies. | teraz (koszt sprawdzany przed 1. klientem Pro) |
| 34 | Płatności online przez Stripe: zaliczka, link do płatności, przycisk „zapłać” | £49 | na zamówienie |
| 35 | Rezerwacje online: podpięcie Cal.com, Fresha, Booksy, Setmore albo KERSIVO, z przypomnieniami o wizycie | £99 | na zamówienie |
| 36 | Połączenie z programem do zleceń i faktur: Tradify, Jobber, ServiceM8, Xero, QuickBooks, FreeAgent | £149; w Pro w cenie | po 10. kliencie |

### D. Opinie

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 37 | Zestaw opinii: link do opinii, kod QR, wzór wiadomości | każda strona i każdy plan albo sama wizytówka £99 | teraz |
| 38 | Projekt kart, naklejek i stojaka z kodem QR (druk płaci klient) | £49 | teraz |
| 39 | Automatyczne prośby o opinię po zleceniu + jedno przypomnienie | Wzrost, Pro | teraz |
| 40 | Powiadomienie o nowej opinii, osobny alert o negatywnej | Wzrost, Pro | teraz |
| 41 | Gotowe odpowiedzi na opinie do akceptacji | Wzrost, Pro | teraz |
| 42 | Zgłaszanie opinii łamiących zasady Google (bez obietnicy usunięcia) | Wzrost, Pro | teraz |

### E. Poczta

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 43 | Poczta firmowa na domenie: Google Workspace albo Microsoft 365, SPF, DKIM, DMARC, ustawienie na telefonie | £79 | teraz |
| 44 | Przeniesienie starej poczty | wycena | teraz |

### F. Pomiar, raporty i doradztwo

| # | Usługa | Gdzie | Status |
|---|---|---|---|
| 45 | Pomiar: kliknięcia w telefon i WhatsApp, formularze, pole „skąd o nas wiesz?” | każdy plan | teraz |
| 46 | Analityka bez banera cookies: własny licznik Tradesbury (źródła, w tym Mapy i asystenci AI) + Search Console | każdy plan | teraz |
| 47 | Panel klienta w kafelkach i raport miesięczny (e-mail + strona/PDF): podstawowy w Starcie, pełny z analizą AI i Google w Wzroście i Pro; e-mail tygodniowy na życzenie (`raporty/README.md`) | każdy plan | teraz |
| 48 | Rozmowa 15 minut: raz na kwartał (Wzrost), raz w miesiącu (Pro) | Wzrost, Pro | teraz |
| 49 | Bezpłatna diagnoza strony i Google: nagranie 10 min, 1 strona PDF, 3 rzeczy do zrobienia | za darmo, dla firm z UK | teraz |
| 50 | Plan na 3 miesiące | w diagnozie i przy starcie Wzrostu | teraz |

### G. Później

| # | Usługa | Status |
|---|---|---|
| 51 | Automatyzacje na zamówienie (Make, Zapier, n8n): przesyłanie danych, dokumenty, raporty | po 10. kliencie |
| 52 | Sklep internetowy na Shopify albo Stripe, do ok. 30 produktów | po 10. kliencie |
| 53 | GA4, Google Tag Manager, Microsoft Clarity (z banerem zgód) | po 10. kliencie, na życzenie |
| 54 | Ustawienie reklam Google Local Services Ads | decyzja po 10. kliencie |

Czego nie robimy: rozdział 9. Strona główna Siteowni: [10-strona-glowna.md](10-strona-glowna.md).

## 12. Jak plany dają £1000

**Na cenach startowych** (średnio ok. £75/mies.): 5 × Start (£49) + 5 × Wzrost (£89) + 1 × Pro (£149) = **£839 miesięcznie**, plus 1–2 usługi jednorazowe (Strona £495, sama wizytówka £99) daje ok. £1,000–£1,400 w miesiącu z projektem.

**Na cenach docelowych** te same 11 osób dawałoby £1,069: 5 × £59 + 5 × £119 + 1 × £179. Dlatego po przełączeniu cen każdy nowy klient szybciej przybliża cel.

**Wniosek:** cel z [STRATEGIA.md](STRATEGIA.md) to **10–12 klientów w abonamencie w maju 2027** (wcześniej było 8–10, ale ceny startowe są niższe). Wskaźnik do pilnowania to średni przychód z klienta abonamentowego: na start ok. £75, po przełączeniu cen cel £90+.
