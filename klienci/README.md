# Strony klientów: podłączenie do wspólnego systemu zapytań

Każda strona klienta wysyła formularz do jednego backendu na stronie Siteowni (`/api/k/lead`). Zapytanie trafia do tego samego arkusza co moje, z id klienta w kolumnie „Klient”, widać je w panelu `/panel/`, a klient dostaje maila. Na stronie klienta nie ma żadnego serwera, kluczy ani zmiennych: tylko wklejony kod.

## Nowy klient w 3 krokach

1. **Panel → Klienci → Dodaj klienta.** Wpisz firmę, adres strony (dokładnie ten, pod którym będzie działać, np. `https://tjplumbing.co.uk`), plan (kwoty podchodzą z cennika) i **e-mail, na który idą zapytania z jego strony**. Status „Wdrożenie” albo „Aktywny” (przy „Wstrzymany” i „Odszedł” formularz przestaje przyjmować zapytania).
2. Po zapisaniu okno pokazuje **kod formularza**. Kliknij „Kopiuj kod” i wklej go na stronie klienta (styl formularza dowolny, to zwykły HTML).
3. Na gotowej stronie wyślij jedno testowe zapytanie. Powinno się pojawić w panelu przy kliencie, a na e-mail klienta powinien przyjść mail.

## Co obsługuje kod

- Pola: `name`, `contact` (telefon albo e-mail, wymagane), `message`, opcjonalnie `service`, `town` albo `postcode` i do 8 własnych pól o dowolnych nazwach (np. `Job type`): wszystko trafia do zapytania.
- Ochrona przed botami: ukryte pole i minimalny czas wypełnienia (dodaje je skrypt).
- Bez JavaScriptu formularz też działa (prosta strona „Thank you”).
- Własny tekst podziękowania: atrybut `data-thanks="…"` na `<form>`; zdarzenie `siteownia:sent` po wysłaniu (np. do pomiaru konwersji).
- Zapytania przyjmowane są tylko z adresu strony wpisanego w panelu (z `www` albo bez). Przy zmianie domeny klienta zmień „Adres strony” w panelu.

## Liczniki i raport miesięczny

Ten sam skrypt liczy na stronie klienta wyświetlenia oraz kliknięcia w `tel:`, `mailto:` i WhatsApp (bez ciasteczek i bez danych o odwiedzających, tylko „+1 dziś”). Na podstronach bez formularza dodaj sam skrypt z id: `<script src="https://siteownia.co.uk/k/form.js" data-client="ID" defer></script>`.

1. dnia miesiąca o 8:00 (UTC) każdy aktywny klient z planem Start, Wzrost lub Pro dostaje raport za poprzedni miesiąc (zapytania, wyświetlenia, kliknięcia, działanie strony, a w Wzroście i Pro też prośby o opinię, z porównaniem do miesiąca wcześniej), w języku ustawionym w panelu. Ty dostajesz podsumowanie. Podgląd i ręczna wysyłka: panel → Klienci → Raport. Dopóki nie ma SES, raporty wychodzą z Twojego Gmaila przez arkusz.

## Skrzynka zapytań, follow-up i opinie (Wzrost i Pro)

- **Skrzynka**: po zapisaniu klienta panel pokazuje „Link do skrzynki”. Wyślij go klientowi (np. na WhatsApp), żeby dodał go do ekranu telefonu. Bez logowania: widzi swoje zapytania, jednym kliknięciem zmienia status, przesuwa termin („jutro / +3 / +7 dni”) i dopisuje notatki. Link działa tylko dla planów Wzrost i Pro. Zmiana `PANEL_PASSWORD` zmienia wszystkie linki (zapisz klienta ponownie i wyślij nowy).
- **Rano o 7:00** klient dostaje maila z listą osób, do których ma się dziś odezwać (z Twojego Gmaila jako „Siteownia”).
- **Follow-up po wycenie**: status „Quote sent” bez terminu sam ustawia kontakt za 3 dni, więc wycena wraca na listę.
- **Opinie**: status „Job done” wysyła klientowi klienta prośbę o opinię z linkiem z pola „Link do opinii Google” (nazwa firmy klienta, odpowiedź trafia do klienta), a po 5 dniach jedno przypomnienie. Każdy zakończony klient dostaje to samo, bez nagród i bez filtrowania (DMCC). Wymaga SES.

## Płatności (Stripe, Direct Debit)

Klient płaci poleceniem zapłaty (Bacs Direct Debit), a jeśli woli, kartą. Kwoty biorą się z jego wiersza w panelu („Miesięcznie £”, „Jednorazowo £”, wypełniane z `pricing.ts`). Opłata jednorazowa (start, strona, wizytówka) wchodzi do pierwszej płatności.

**Strona jednorazowa (plan „Strona jednorazowo”, bez abonamentu) jest płatna w dwóch połowach** (`/warunki/`, punkt 5). Ten sam link pobiera najpierw połowę kwoty „Jednorazowo £” (bezzwrotną, stan *Połowa opłacona*), a gdy wyślesz go jeszcze raz przed publikacją, drugą połowę (stan *Opłacone*). Nieudana druga połowa zostawia stan *Połowa opłacona* i przychodzi mail.

**Na co dzień:** panel → klient → **Kopiuj link do płatności** → wyślij klientowi. Link nie wygasa. Klient widzi plan i kwoty, klika „Set up Direct Debit” i podaje numer konta w Stripe. Dalej wszystko dzieje się samo:

- stan płatności przy kliencie w panelu: *Mandat w toku* → *Opłacone* (pierwsza płatność zwykle po 3 dniach roboczych), liczba opłat i data ostatniej; każda płatność jest w zakładce „Płatności” w arkuszu;
- nieudana płatność: stan *Zaległa*, karta na górze „Dziś” i mail do Ciebie; Stripe ponawia sam, a gdy klient anulował polecenie, wysyłasz mu ten sam link jeszcze raz;
- po 12. opłacie planu ze stroną strona przechodzi na klienta: abonament w Stripe i w arkuszu spada o £20 bez Twojego udziału, a Ty dostajesz maila, żeby dać znać klientowi;
- koniec współpracy: **Zakończ abonament** w oknie klienta. Klient płaci jeszcze za bieżący okres, potem stan zmienia się na *Anulowane*.

Zmiana kwoty u klienta, który już płaci, to na razie zmiana w Stripe (Subscriptions → Update), a potem w panelu.

**Uruchomienie (raz):**

1. Konto Stripe dla Siteowni (sole trader, UK), na razie w trybie testowym (Test mode).
2. Settings → Payment methods: włącz **Bacs Direct Debit** (w trybie live Stripe może poprosić o dodatkowe dane firmy) i kartę.
3. Developers → API keys: klucz tajny (`sk_test_…`) → Vercel jako `STRIPE_SECRET_KEY` (sensitive).
4. Developers → Webhooks → Add endpoint: `https://<adres strony>/api/stripe/webhook`, zdarzenia: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.updated`, `customer.subscription.deleted`. Signing secret (`whsec_…`) → Vercel jako `STRIPE_WEBHOOK_SECRET`.
5. Nowy `Code.gs` w Apps Script (dochodzą kolumny płatności w „Klienci” i zakładka „Płatności”): wklej, uruchom raz `instaluj`, nowa wersja wdrożenia. Redeploy na Vercelu.
6. Test: link do płatności klienta testowego, w Stripe sort code `10-88-00`, konto `00012345` (płatność przechodzi) albo `22222227` (brak środków, sprawdza alert). W trybie testowym strona płatności ma żółty pasek „Test mode”.
7. Na żywo: te same kroki w Live mode (nowy klucz `sk_live_…` i nowy webhook z nowym `whsec_…`).

Stripe wysyła klientowi potwierdzenie polecenia zapłaty i mail przed każdą płatnością (wymóg Bacs). W regulaminie (`/warunki/`) są już minimum 6 miesięcy i 12 opłat; na stronie płatności klient widzi to samo przed podaniem danych.

## Maile

- Do klienta: „New enquiry from your website” z danymi i stroną, z której przyszło. Odpowiedź na maila idzie prosto do osoby, która pisała (gdy podała e-mail).
- Do osoby z formularza (gdy podała e-mail): potwierdzenie podpisane nazwą firmy klienta, odpowiedź trafia do klienta.
- Oba wychodzą przez Amazon SES z adresu Siteowni (nazwa nadawcy = nazwa klienta), więc działają po uruchomieniu SES (system-zapytan/README.md, krok 2). Do tego czasu zapytania są w arkuszu i panelu.

## Prywatność

Polityka prywatności na stronie klienta musi mówić, że formularz obsługuje Siteownia (podmiot przetwarzający) z użyciem Google (arkusz) i Amazon Web Services (maile). Umowa powierzenia jest w warunkach (`/warunki/`).

Kod: `strona/src/pages/api/k/lead.ts`, `strona/public/k/form.js`, `strona/src/lib/client-config.ts`, teksty maili `strona/src/data/klienci.ts`.
