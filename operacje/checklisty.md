# Checklisty: od „tak” klienta do opinii

Cztery listy, w kolejności, w jakiej przychodzą. Odhaczaj w kopii (np. w notatce przy kliencie w panelu) albo po prostu idź z góry na dół. Ceny i terminy biorą się z `strona/src/data/pricing.ts` i `/warunki/`; jeśli tam coś się zmieni, popraw też tutaj.

Panel: `https://siteownia.vercel.app/panel/` (później `siteownia.co.uk/panel/`).

---

## 1. Start współpracy

Od akceptacji oferty do momentu, w którym mam wszystko, żeby zacząć.

**Zanim klient powie „tak”**
- [ ] Zapytanie w panelu ma status **Oferta wysłana** (sam wraca na listę po 3 dniach, jeśli nie ma odpowiedzi).
- [ ] Oferta zawiera: plan albo stronę jednorazową, dodatki, cenę, termin (7 dni od kompletu treści) i link do warunków: `/warunki/` (PL) albo `/en/terms/` (EN).

**Klient akceptuje**
- [ ] Zapytanie → status **Wygrane**.
- [ ] **Panel → Klienci → Dodaj klienta**:
  - firma, osoba, telefon albo e-mail,
  - adres strony dokładnie taki, pod jakim będzie działać (`https://…`),
  - plan i „ze stroną / bez strony” (kwoty wskakują z cennika; sprawdź dodatki w polu „Jednorazowo £”),
  - **e-mail na zapytania** (tam pójdą zapytania z jego strony),
  - język raportu (PL albo EN),
  - status **Wdrożenie**.
- [ ] **Kopiuj link do płatności** → wyślij klientowi (szablon „Płatność” niżej).
  - Plan ze stroną: link zakłada polecenie zapłaty (na cenach startowych bez opłaty na start; przy cenach docelowych pobiera też opłatę na start). Abonament ruszy dopiero w dniu publikacji.
  - Plan bez strony: abonament od razu.
  - Strona jednorazowa (plan „Strona jednorazowo”): link pobiera połowę (bezzwrotną, chyba że nie dostarczę strony z mojej winy). Stan: **Połowa opłacona**.
- [ ] W panelu przy kliencie stan płatności zmienia się na **Mandat w toku** albo **Opłacone**. Bez tego nie zaczynam.

**Treści i dostępy**
- [ ] Wyślij brief (szablon „Brief” niżej) i poproś o zdjęcia z telefonu oraz logo, jeśli jest.
- [ ] Domena: kupuję ją **na dane klienta** (albo klient daje dostęp do swojej, jeśli już ma).
- [ ] Wizytówka Google: klient dodaje mnie jako **menedżera** (albo zakładam ją na jego koncie Google). Uprawnienia typu Gas Safe, NICEIC: numer i zgoda na pokazanie.
- [ ] Polska firma obsługująca też Polaków? Zapytaj, czy chce **polską podstronę** (w cenie).
- [ ] W „Notatkach” klienta wpisz: datę kompletu treści i **termin oddania = +7 dni**.

---

## 2. Publikacja strony

Strona gotowa, poprawki zrobione, idzie na żywo.

**Przed publikacją**
- [ ] Klient zatwierdził projekt (max **2 rundy poprawek**; kolejne w planie z minut, przy stronie jednorazowej osobna wycena).
- [ ] Strona jednorazowa: wyślij **ten sam link do płatności** jeszcze raz, pobierze drugą połowę. Publikuj, gdy stan to **Opłacone**.
- [ ] **Kopiuj kod** (okno klienta → „Formularz na stronę klienta”) wklejony w formularz. Na podstronach bez formularza sam skrypt z `data-client`.
- [ ] Przyciski telefonu i WhatsAppa klikają się na telefonie i prowadzą do właściwego numeru.
- [ ] Polityka prywatności klienta mówi, że formularz obsługuje Siteownia (podmiot przetwarzający) z użyciem Google i AWS.
- [ ] Stopka: mały podpis Siteowni z `nofollow` (chyba że klient go nie chce).
- [ ] Tytuły, opisy, dane strukturalne, mapa strony, `robots.txt` bez `noindex`.
- [ ] Szybki test na telefonie: pierwszy ekran, menu, formularz, zdjęcia.

**Dzień publikacji**
- [ ] Domena podpięta, działa z `www` i bez, kłódka (SSL) widoczna.
- [ ] Jedno **testowe zapytanie** z prawdziwej strony: pojawia się w panelu przy kliencie, a na jego e-mail przychodzi mail.
- [ ] Status klienta → **Aktywny**.
- [ ] Plan ze stroną: **Uruchom abonament** (od dziś liczy się minimum 6 miesięcy; wpisz datę w „Notatkach”).
- [ ] Search Console i Bing Webmaster: mapa strony zgłoszona.
- [ ] Wizytówka Google: link do strony, kategorie, usługi, obszar, zdjęcia. Do tego Bing Places i Apple Business Connect.
- [ ] Analityka włączona.

---

## 3. Przekazanie strony

### A. Oddanie do użytku (zaraz po publikacji)

- [ ] Wyślij wiadomość „Strona działa” (szablon niżej). Ma w sobie:
  - adres strony,
  - co jest jego: domena, wizytówka Google, analityka,
  - jak zgłaszać zmiany: WhatsApp, Messenger albo e-mail, limit minut w miesiącu (30 / 60 / 90),
  - kiedy przychodzi raport (1. dnia miesiąca).
- [ ] **Zestaw opinii**: link do opinii z wizytówki („Poproś o opinie”) + kod QR + wzór wiadomości. Link wpisz też w panelu w pole **Link do opinii Google**.
- [ ] Wzrost i Pro: **Kopiuj link** do skrzynki zapytań → wyślij i poproś, żeby dodał go do ekranu telefonu.
- [ ] Wzrost i Pro: pokaż w 2 zdaniach statusy w skrzynce. „Quote sent” sam przypomni o wycenie po 3 dniach, a „Job done” wyśle jego klientowi prośbę o opinię.
- [ ] Za tydzień: sprawdź w panelu, czy przyszło pierwsze prawdziwe zapytanie albo kliknięcie.

### B. Strona przechodzi na własność klienta

Kiedy: po **12. opłacie** w planie ze stroną, po wykupie albo gdy klient odchodzi i wykupuje stronę.

- [ ] 12 opłat: system sam obniża abonament o £20 i wysyła mi maila. Napisz klientowi (szablon „Strona jest Twoja”).
- [ ] Wykup przed 12. opłatą: £395 minus £20 za każdy opłacony miesiąc. Kwota w wiadomości, płatność, potem przekazanie.
- [ ] Przekaż: kod strony (zip albo repozytorium), dostęp do domeny, potwierdzenie, że wizytówka i analityka są na jego koncie.
- [ ] Odchodzi bez wykupu: strona zdjęta z hostingu na koniec okresu wypowiedzenia, domena, wizytówka i analityka zostają jego.
- [ ] Koniec współpracy: **Zakończ abonament** w oknie klienta, status **Odszedł**, dane zapytań oddane albo usunięte (jak zdecyduje).

---

## 4. Prośba o opinię (dla Siteowni)

Każdy klient dostaje prośbę, bez nagród i bez wybierania tylko zadowolonych (ustawa DMCC, zasady Google).

- [ ] Kiedy: 1–2 tygodnie po publikacji, najlepiej zaraz po pierwszym zapytaniu z nowej strony albo po pochwale.
- [ ] Wyślij szablon „Prośba o opinię” z linkiem do opinii Siteowni (z mojej wizytówki → „Poproś o opinie”).
  - Jeśli klient jest też w panelu jako moje zapytanie: status **Zakończone** wyśle prośbę sam, z jednym przypomnieniem (gdy działa SES).
- [ ] Brak odpowiedzi po 5 dniach: jedno przypomnienie. Potem koniec, nie dopytuję trzeci raz.
- [ ] Opinia jest: odpowiedz w ciągu 48 godzin (po imieniu, konkretnie, czego dotyczyła praca).
- [ ] Zapytaj, czy mogę pokazać jego stronę jako realizację (zrzut + 2 zdania).

---

## Szablony wiadomości do list

Polskie i angielskie wersje są pisane osobno. Uzupełnij to, co w nawiasach.

### Płatność

**PL:** Cześć [imię], dzięki za zaufanie! Tu jest link do płatności: [link]. Zakładasz w nim polecenie zapłaty (Direct Debit), to zajmuje 2 minuty. Teraz nic nie pobieram, a abonament ruszy w dniu, w którym strona pójdzie na żywo. Jak tylko to zobaczę, wysyłam Ci krótki brief.

**EN:** Hi [name], thanks for going ahead! Here's your payment link: [link]. It sets up a Direct Debit and takes a couple of minutes. Nothing is taken today; the monthly plan starts on the day your site goes live. As soon as it's through, I'll send you a short brief.

### Brief

**PL:** Super, płatność doszła. Teraz Twoja część, około 15 minut: [link do briefu albo lista pytań]. Do tego wrzuć proszę zdjęcia z telefonu (realizacje, Ty przy pracy, van) i logo, jeśli masz. Strona będzie gotowa 7 dni od dnia, w którym będę mieć komplet.

**EN:** Great, that's all set up. Now your bit, about 15 minutes: [brief link or questions]. Please also send any photos from your phone (finished jobs, you at work, the van) and your logo if you have one. Your site will be ready 7 days after I have everything.

### Strona działa

**PL:** [Imię], Twoja strona jest na żywo: [adres]. Domena, wizytówka Google i analityka są na Ciebie. Zmiany wysyłaj mi na WhatsAppa albo mailem, masz na nie [30/60/90] minut w miesiącu. 1. dnia każdego miesiąca dostaniesz krótki raport: zapytania, wejścia i kliknięcia w telefon. Poniżej link do opinii i kod QR, możesz go od razu wysyłać klientom.

**EN:** [Name], your site is live: [address]. The domain, your Google profile and the analytics are all in your name. Send me changes by WhatsApp or email; you've got [30/60/90] minutes a month for them. On the 1st of each month you'll get a short report: enquiries, visits and calls from the site. Below is your review link and QR code, ready to send to customers.

### Strona jest Twoja

**PL:** [Imię], właśnie przeszła 12. opłata, więc strona jest teraz Twoja. Od następnej płatności abonament jest niższy o £20, nic nie musisz robić. Jeśli chcesz kopię kodu, napisz, wyślę.

**EN:** [Name], your 12th payment has just gone through, so the site is now yours. From the next payment your plan is £20 a month less, with nothing for you to do. If you'd like a copy of the code, just say and I'll send it over.

### Prośba o opinię

**PL:** Cześć [imię], mam nadzieję, że strona dobrze się sprawdza. Pracuję sam, więc każda opinia bardzo mi pomaga. Jeśli masz minutę, napisz kilka słów o współpracy: [link]. Szczera opinia, dobra czy krytyczna, jest dla mnie tak samo cenna.

**EN:** Hi [name], I hope the new site is working well for you. I work on my own, so every review makes a real difference. If you've got a minute, I'd be grateful for a few words about working with me: [link]. Honest feedback, good or not so good, is just as useful.

**Przypomnienie (PL):** [Imię], tylko delikatnie przypominam o opinii: [link]. Jeśli nie masz czasu, nic się nie stało. Dzięki!

**Reminder (EN):** [Name], just a gentle nudge about the review: [link]. No worries at all if you're busy. Thanks!
