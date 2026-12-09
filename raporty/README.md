# Raporty i panel klienta: uruchomienie

Moduł raportów Tradesbury (plan: dokument „Tradesbury: system raportów i panel klienta” z 9.12.2026). Wszystko działa bez tych kroków na danych przykładowych; każdy krok włącza prawdziwe dane z jednego źródła. Sekrety wpisujesz tylko na Vercelu (Settings → Environment Variables → Production), nigdy do repo.

| Krok | Włącza | Zmienne na Vercelu |
|---|---|---|
| 1. AWS DynamoDB | licznik odwiedzin, źródeł, kliknięć i formularzy | `LEAD_AWS_KEY_ID`, `LEAD_AWS_SECRET`, `LEAD_AWS_REGION` (te same co SES), opcjonalnie `LEAD_METRICS_TABLE` |
| 2. Google Search Console | kliknięcia i wyświetlenia w Google, pozycje, frazy, strony | `GOOGLE_SERVICE_ACCOUNT` |
| 3. Claude API | analiza AI i cytat u góry panelu, w e-mailach i raporcie | `ANTHROPIC_API_KEY` |

## Gdzie co jest

| Adres | Dla kogo | Co |
|---|---|---|
| `/panel/klient/` | Ty (zalogowany) | panel w kafelkach: Tradesbury i każdy klient (lista u góry), link dla klienta, „Napisz analizę teraz” |
| `/panel/raporty/` | Ty | raporty miesięczne (szkic, wstrzymany, wysłany), włącznik e-maila tygodniowego |
| `/panel/raport/?klient=…` | Ty | podgląd e-maila i strony raportu, „Wyślij teraz”, „Wstrzymaj” |
| `/k/panel/?k=…&t=…` | klient | jego panel (ten sam token co skrzynka; link w każdym e-mailu) |
| `/k/raport/?k=…&t=…&m=rrrr-mm` | klient | raport miesięczny jako strona, przycisk „Pobierz PDF” |

Rytm (UTC): 4:30 synchronizacja Google; poniedziałek 6:00 analiza tygodnia (Batch, pół ceny), co godzinę o :20 odbiór; 1. dnia 6:30 analiza miesiąca, 8:00 szkice raportów, które wychodzą same po 24 h (cron co godzinę o :40); poniedziałek 8:00 e-maile tygodniowe do klientów, którzy je mają włączone.

Bez kroku 1 panel pokazuje liczby przykładowe (z banerem), a 1. dnia wychodzi stary raport z arkusza. Bez kroku 3 analiza na górze to szablon z samych faktów.

## 1. AWS DynamoDB (Etap 1)

Potrzebne konto AWS z systemu zapytań (region Londyn `eu-west-2`).

1. AWS Console → **DynamoDB** → **Create table**.
   - Table name: `tradesbury-metrics`
   - Partition key: `pk` (String), Sort key: `sk` (String)
   - Table settings: **Customize** → Capacity mode **On-demand** (płacisz tylko za użycie; przy kilkudziesięciu klientach to grosze).
   - Create table.
2. Tabela → **Additional settings** → **Time to Live (TTL)** → Turn on → atrybut `ttl`. (Kasuje po 2 dniach znaczniki „ten odwiedzający był już dziś” i stare blokady wysyłki.)
3. IAM → użytkownik, którego klucze są w `LEAD_AWS_*` → **Add permissions** → **Create inline policy** → JSON → wklej [`system-zapytan/aws-iam-policy.json`](../system-zapytan/aws-iam-policy.json) (sekcja `RaportyMetryki` to DynamoDB).
4. Na Vercelu muszą być `LEAD_AWS_KEY_ID`, `LEAD_AWS_SECRET` i `LEAD_AWS_REGION=eu-west-2`. Po zmianie zmiennych: Redeploy.

**Sprawdzenie:** wejdź na https://tradesbury.co.uk z telefonu, potem otwórz `/panel/api/metryki` (zalogowany w panelu). `connected: true` i `totals.view` większe od zera = działa.

## 2. Google Search Console (Etap 2)

Konto serwisowe to „robot” Tradesbury: czyta dane tylko tych usług Search Console, do których go dodasz. Klient nie loguje się nigdzie, nie ma ekranu zgód ani weryfikacji aplikacji przez Google. Koszt: £0.

1. https://console.cloud.google.com (konto vercelbackend95) → górny pasek → **New project** → nazwa `Tradesbury Reports` → Create.
2. W tym projekcie: **APIs & Services → Library** → wyszukaj **Google Search Console API** → Enable.
3. **IAM & Admin → Service Accounts → Create service account** → nazwa `tradesbury-reports` → Create and continue → bez ról → Done.
4. Kliknij konto → zakładka **Keys** → **Add key → Create new key → JSON** → pobierze się plik.
5. Vercel → Environment Variables → `GOOGLE_SERVICE_ACCOUNT` = cała zawartość tego pliku (zaznacz Sensitive) → Save → Redeploy. Plik potem usuń z dysku.
6. Search Console → usługa `tradesbury.co.uk` → **Ustawienia → Użytkownicy i uprawnienia → Dodaj użytkownika** → adres konta serwisowego (kończy się na `iam.gserviceaccount.com`, widać go też w panelu) → uprawnienie **Ograniczone**.

**U każdego nowego klienta:** krok 6 w jego usłudze Search Console (robi to klient albo Ty, jeśli zakładałeś usługę). Nic więcej: synchronizacja sama znajdzie usługę po adresie strony.

**Jak działa:** codziennie o 4:30 UTC (`/api/cron/sync`) dla Tradesbury i każdego aktywnego klienta ze stroną. Pierwsze uruchomienie ładuje 16 miesięcy historii, kolejne ostatnie 5 dni (Google poprawia dane przez 2–3 dni). Błąd u jednego klienta nie zatrzymuje innych; /panel/raporty/ pokazuje przy każdym kliencie, do kiedy są dane z Google, i czarny pasek z błędem po 2 nieudanych próbach. Ręcznie: przycisk „Pobierz dane z Google teraz” w karcie „Podłączenia” na /panel/raporty/ (ta karta pokazuje też, co z kroków 1–3 już działa, i adres konta serwisowego do skopiowania).

## 3. Claude API (Etap 4)

1. https://platform.claude.com → zaloguj się (lub załóż konto) → **Settings → Billing**: doładuj np. $10 (wystarczy na wiele miesięcy).
2. **Settings → Limits**: ustaw miesięczny limit wydatków, np. $10.
3. **API keys → Create key** → nazwa `tradesbury-vercel` → skopiuj.
4. Vercel → `ANTHROPIC_API_KEY` = klucz (Sensitive) → Save → Redeploy.

**Sprawdzenie:** `/panel/klient/` → „Napisz tydzień teraz”. Po 10–30 s strona się odświeży, a u góry będzie tekst z dopiskiem „Napisane przez AI”.

**Koszt:** model Claude Opus 5.5; jedna analiza to ok. 3–6 tys. tokenów, czyli kilka pensów, a w trybie Batch (poniedziałek i 1. dnia) połowa tego. Przy 10 klientach to około £1–3 miesięcznie.

**Jak pilnuje liczb:** AI dostaje tylko arkusz faktów z tymi samymi liczbami co panel. Każda liczba w odpowiedzi jest porównywana z faktami; tekst z liczbą spoza nich dostaje jedną poprawkę, a jeśli dalej się nie zgadza, panel i e-mail biorą szablon z faktów. Analizę dostaje Tradesbury i klienci w planach Wzrost i Pro.

## Jak to liczy

- Skrypt `https://tradesbury.co.uk/k/t.js` (2 KB, bez ciasteczek) jest na każdej stronie tradesbury.co.uk i na stronach klientów (`form.js` ładuje go sam).
- Każde wejście z zewnątrz to „wizyta” ze źródłem: Google, Mapy (link na wizytówce z `?utm_source=gbp`), Bing, AI (ChatGPT, Perplexity, Gemini, Copilot, Claude…), social, e-mail, inne strony, bezpośrednio.
- Klik w `tel:`, `mailto:`, WhatsApp; klik w przycisk z `data-track="nazwa"` albo klasą `btn-primary` / `btn-lime`; pierwsze pole formularza (rozpoczęty) i udane wysłanie.
- Unikalne wizyty: skrót z IP i przeglądarki z kluczem zmienianym codziennie. IP nie jest zapisywany.
- Dwa wiersze w bazie na klienta i dzień (strefa czasowa UK): stałe liczniki (wizyty, źródła, kliknięcia) i osobno szczegóły (strony, przyciski). Zalew dziwnych adresów może najwyżej zapchać szczegóły, główne liczby liczą się dalej.

**Na stronie klienta:** w linku do strony na wizytówce Google ustaw `https://domena-klienta.co.uk/?utm_source=gbp`, wtedy wejścia z wizytówki liczą się jako „Mapy”.

## Niezawodność

- Każda wysyłka i każda paczka AI ma blokadę w bazie: gdy Vercel odpali crona dwa razy albo klikniesz „Wyślij” w trakcie crona, raport wyjdzie raz, a paczka do Claude pójdzie raz (raz dziennie na rodzaj).
- Analiza AI starsza niż 9 dni (tydzień) albo 40 dni (miesiąc) nie wisi w panelu: wtedy panel pokazuje podsumowanie z aktualnych liczb. Raport za stary miesiąc pokazuje swoją analizę z tamtego miesiąca.
- AI dostaje tylko liczby i krótkie (do 80 znaków) frazy i adresy stron; prompt mówi wprost, że to dane od obcych, nie polecenia. Każda liczba w tekście AI musi być w danych (daty się nie liczą), inaczej poprawka albo szablon.

## Testy lokalne

```powershell
npm --prefix strona test
```

Baza na niby (bez AWS): `node strona/scripts/dynamo-mock.mjs 8123`, potem w drugim oknie `npm --prefix strona run dev` ze zmiennymi `LEAD_METRICS_ENDPOINT=http://localhost:8123`, `LEAD_AWS_KEY_ID=x`, `LEAD_AWS_SECRET=x`.

Claude na niby: `node strona/scripts/anthropic-mock.mjs` + `ANTHROPIC_BASE_URL=http://localhost:8125`, `ANTHROPIC_API_KEY=x` (z `BAD_FIRST=1` pierwsza odpowiedź ma zmyśloną liczbę, żeby sprawdzić kontrolę).

Google na niby: `node strona/scripts/google-mock.mjs 8124` + `GOOGLE_API_ENDPOINT=http://localhost:8124` i dowolny klucz RSA w `GOOGLE_SERVICE_ACCOUNT` (`{"client_email":"x@y","private_key":"-----BEGIN PRIVATE KEY-----…"}`); synchronizacja: `curl -H "Authorization: Bearer $CRON_SECRET" localhost:4321/api/cron/sync`.
