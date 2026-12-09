# 13. Polska: prawo, podatki, płatności (checklista)

Stan na 2026-12-09. Uzupełnienie [12-rynek-polska.md](12-rynek-polska.md). Źródła przy punktach i w [research/notatki/rynek-pl-2026-12-09.md](../research/notatki/rynek-pl-2026-12-09.md), rozdział 7. **To nie jest porada prawna ani podatkowa:** punkty oznaczone ⚠ trzeba potwierdzić u doradcy podatkowego lub prawnika przed pierwszym klientem z Polski.

## 1. Kim jestem dla polskiego klienta

Sole trader z UK, bez rejestracji VAT w UK, bez firmy w Polsce. Dla polskiego urzędu skarbowego to **usługodawca spoza UE**. Z tego wynika wszystko poniżej.

## 2. VAT po stronie klienta (najważniejsze)

Usługa dla firmy (B2B) jest opodatkowana w kraju klienta (art. 28b ustawy o VAT). Wystawiam fakturę bez VAT, a klient rozlicza **import usług**:

| Klient | Co robi | Ile go to kosztuje |
|---|---|---|
| Czynny podatnik VAT (większość firm budowlanych, instalatorów, spółek) | wykazuje VAT należny i naliczony w tym samym JPK | **0 zł**, neutralne; księgowa robi to rutynowo |
| Zwolniony z VAT (art. 113, typowo mała JDG pracująca dla osób prywatnych) | przed pierwszym zakupem rejestruje się do VAT-UE, co miesiąc z zakupem składa VAT-9M i płaci 23% | **+23%** i dodatkowa deklaracja ⚠ |
| Osoba prywatna (B2C) | nic | 0 zł, ale patrz rozdział 4 |

Źródła: [ifirma.pl](https://www.ifirma.pl/blog/import-uslug-dokonany-przez-podatnika-zwolnionego-z-vat/), [infor.pl](https://ksiegowosc.infor.pl/podatki/vat/transakcje-zagraniczne/757773,Rejestracja-do-VATUE-konieczna-takze-przy-zakupach-spoza-UE.html).

**Uczciwie wobec konkurencji:** polska agencja, która jest płatnikiem VAT, też dolicza 23%, więc dla zwolnionego fachowca cena się wyrównuje. Różnica to tylko papierologia (VAT-UE, VAT-9M). Przegrywamy z polskimi freelancerami zwolnionymi z VAT, którzy VAT-u nie doliczają wcale.

**Trzy warianty fakturowania (wybór z doradcą):**

- **A. Faktura z UK, bez VAT (start).** Zero kosztów, od razu. Celujemy w firmy z VAT. Na cenniku i w FAQ jasno: „Jesteś czynnym podatnikiem VAT: dla Ciebie to neutralne. Jesteś zwolniony z VAT: rozliczasz import usług, napisz, wyślę instrukcję dla księgowej”.
- **B. Inkubator przedsiębiorczości w Polsce** (faktury z polskim NIP-em inkubatora, z VAT 23%, ok. 349 zł/mies., np. Bizky). Klient zwolniony płaci tyle samo co u polskiej agencji, bez VAT-UE. ⚠ Czy inkubator obsługuje osobę mieszkającą w UK, jak to się ma do podatku w UK i do ZUS.
- **C. Polska działalność (JDG albo spółka).** Najwięcej formalności i ryzyko podwójnych obowiązków (rezydencja podatkowa w UK, składki). ⚠ Ma sens dopiero przy kilkunastu klientach w PL.

**Rekomendacja:** start z A, przegląd po 5 klientach z Polski. Jeśli ponad połowa zapytań to firmy zwolnione z VAT, przejść na B.

**Po stronie UK (⚠ do potwierdzenia z księgowym):** przychód z Polski to zwykły przychód sole tradera w Self Assessment. Usługi B2B dla klientów spoza UK są poza zakresem brytyjskiego VAT i nie powinny liczyć się do progu rejestracji VAT w UK.

## 3. Faktura dla klienta z Polski

- [ ] Po polsku (albo dwujęzycznie), w PLN, numeracja ciągła razem z fakturami z UK.
- [ ] Dane klienta z **NIP-em** (formularz na tradesbury.pl ma pole NIP, wymagane: sprzedajemy tylko firmom).
- [ ] Adnotacja: „Usługa opodatkowana w kraju nabywcy (art. 28b ustawy o VAT); odwrotne obciążenie / reverse charge”. ⚠ Dokładne brzmienie z doradcą.
- [ ] **KSeF:** obowiązek dotyczy firm z siedzibą lub stałym miejscem działalności w Polsce. Faktura z UK idzie poza KSeF, zwykłym PDF-em; klient dokumentuje import usług swoją fakturą wewnętrzną. ([ksef.podatki.gov.pl](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/)) ⚠ Przy wariancie B lub C to się zmienia: faktury idą przez KSeF.
- [ ] Biała lista rachunków VAT nie dotyczy rachunku za granicą; klient może zapytać, przygotować gotową odpowiedź.

## 4. Klient jako konsument

- **Sprzedaż tylko firmom (B2B).** Osoby prywatne nie są naszym klientem, a abonament z hostingiem dla osoby prywatnej mógłby być usługą elektroniczną opodatkowaną w Polsce (rejestracja w procedurze OSS spoza UE). ⚠
- **Przedsiębiorca na prawach konsumenta** (art. 385⁵ k.c., od 2021): JDG, dla której umowa nie ma charakteru zawodowego (strona www dla hydraulika najpewniej go nie ma), ma część praw konsumenta, w tym **14 dni na odstąpienie od umowy zawartej na odległość**; bez informacji o tym prawie termin rośnie do 12 miesięcy. Nie dotyczy spółek. ([fakturownia.pl](https://fakturownia.pl/porady/kiedy-przedsiebiorcy-przysluguja-prawa-konsumenta))
- [ ] W warunkach PL: pouczenie o 14 dniach, wzór odstąpienia, zgoda klienta na start prac przed upływem 14 dni i zapłata proporcjonalna przy odstąpieniu.
- [ ] Warunki dla PL według prawa polskiego, po polsku. ⚠ Przegląd prawnika (osobny od przeglądu warunków UK).

## 5. RODO i dane

- [ ] Polityka prywatności PL na tradesbury.pl (administrator: ja, UK; podstawy, okresy, prawa, skarga do PUODO).
- [ ] Umowa powierzenia (art. 28 RODO) w warunkach: przetwarzam dane klientów moich klientów (zapytania z formularzy, SMS, opinie). Ten sam wzór co w UK, dostosowany do RODO zamiast UK GDPR.
- [ ] Przekazanie danych UK ↔ UE: UK ma decyzję Komisji Europejskiej stwierdzającą odpowiedni poziom ochrony. ⚠ Sprawdzić, czy aktualna w dniu startu.
- [ ] Art. 27 RODO: firma spoza UE kierująca usługi do osób w UE może potrzebować przedstawiciela w UE (wyjątek: przetwarzanie sporadyczne i niskiego ryzyka). ⚠ Zapytać prawnika; jeśli trzeba, to usługa za kilkadziesiąt euro miesięcznie.
- [ ] Ciasteczka: zgoda na nieniezbędne (art. 399 PKE). Vercel Web Analytics i własny licznik `/k/t.js` działają bez ciasteczek, więc banner nie jest potrzebny, dopóki nie dodamy GA4 ani pikseli.

## 6. Marketing

- **Cold mailing: nie.** Art. 398 Prawa komunikacji elektronicznej zakazuje wysyłania informacji handlowej e-mailem, SMS-em i komunikatorem bez uprzedniej zgody, także do firm; adres z rejestru lub ze strony nie wystarcza; kara UKE do 3% przychodu. ([prawo.pl](https://www.prawo.pl/biznes/zgody-marketingowe-i-kontakty-handlowe-co-mowi-prawo-komunikacji-elektronicznej,530981.html))
- Newsletter i follow-up po wycenie tylko z wyraźną zgodą zaznaczoną w formularzu (osobny checkbox, niezaznaczony).
- Opinie: prośby o opinię po realizacji to komunikacja z klientem, nie reklama, ale bez zachęt za opinie (zasady Google i ustawa o przeciwdziałaniu nieuczciwym praktykom rynkowym).

## 7. Płatności

| Sposób | Jak | Uwagi |
|---|---|---|
| **BLIK przez Stripe** | konto Stripe z UK obsługuje BLIK w PLN, B2B i B2C | **płatności cykliczne obsługiwane** (maks. 2 000 zł na jedno obciążenie), czyli abonament z automatu; zwroty do 2 lat ([docs](https://docs.stripe.com/payments/blik)) |
| **Karta przez Stripe** | jak w UK, waluta PLN | cykliczne, Stripe Billing |
| Przelew na rachunek w PLN | konto wielowalutowe z polskimi danymi do przelewu ⚠ (sprawdzić, który bank lub fintech daje PLN z polskim numerem rachunku dla rezydenta UK) | dla klientów, którzy chcą płacić przelewem z faktury |
| Przelewy24 | technicznie dostępne z UK | **raczej odpada:** bez płatności cyklicznych, a Stripe wyklucza kategorie „IT and telecommunications services” i „Advertising agencies and marketing services”; wymaga też numeru rejestrowego firmy na stronie ([docs](https://docs.stripe.com/payments/p24)) |
| Polecenie zapłaty | Bacs działa tylko w GBP, SEPA tylko w EUR | nie dla PLN |

- [ ] W kodzie: `/k/platnosc` z `currency: 'pln'` i metodami `['card', 'blik']` dla klientów z Polski (dziś Bacs DD w GBP).
- [ ] Opłaty Stripe za BLIK i przewalutowanie PLN → GBP sprawdzić w cenniku Stripe przed startem.

## 8. Dostępność cyfrowa

Polski Akt o Dostępności (od 28.06.2025) obejmuje m.in. usługi handlu elektronicznego; **mikroprzedsiębiorcy świadczący usługi są zwolnieni**. Mimo to trzymamy WCAG 2.2 AA (jak w UK), bo to też sygnał jakości dla Google i AI.

## 9. Gotowe odpowiedzi (do `odpowiedzi.md`, sekcja PL-PL)

- **„Czy doliczasz VAT?”** Nie, jestem przedsiębiorcą z UK, nie jestem płatnikiem VAT. Jeśli jesteś czynnym podatnikiem VAT, rozliczasz import usług i dla Ciebie to neutralne. Jeśli jesteś zwolniony z VAT, napisz: wyślę krótką instrukcję dla Twojej księgowej.
- **„Czy wystawiasz faktury?”** Tak, po polsku, w złotówkach, na Twój NIP.
- **„Jak płacę?”** BLIK-iem albo kartą co miesiąc automatycznie, albo przelewem.
- **„Firma z Anglii? Co jeśli zniknie?”** Domena i wizytówka są od pierwszego dnia na Tobie, a strona po 12 opłatach jest Twoja razem z kodem. Nie trzymam nikogo umową.
