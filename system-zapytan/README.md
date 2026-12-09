# System zapytań Siteowni

Etap 4 strategii: każde zapytanie zapisane, potwierdzone i z przypomnieniem. Działa na AWS (maile i SMS-y), arkuszu Google (lista) i stronie na Vercelu. Bez Twilio i bez abonamentów.

## Jak to działa

| Zdarzenie | Co się dzieje | Gdzie w kodzie |
|---|---|---|
| Ktoś wysyła formularz | wiersz w arkuszu „Zapytania” (status *Nowe*, następny kontakt jutro), mail do Ciebie z danymi, mail z potwierdzeniem do klienta (gdy podał e-mail) | `strona/src/pages/api/lead.ts` |
| Krok 2 formularza | ten sam wiersz uzupełniony szczegółami, mail „Uzupełnienie zapytania” | jw. |
| Nieodebrany telefon | jeden SMS do dzwoniącego z linkiem do `/en/contact/` (raz na 12 godz. na numer), wiersz *Oddzwonić* | `strona/src/pages/api/missed-call.ts` |
| Codziennie o 7:00 | mail z listą osób, do których trzeba się dziś odezwać (statusy *Nowe*, *Oddzwonić*, *Oferta wysłana* z terminem dziś lub wcześniej) | `apps-script/Code.gs` → `codziennyRaport` |
| Status → *Zakończone* | klient dostaje jednego maila z prośbą o opinię Google | `Code.gs` → `poEdycji` → `strona/src/pages/api/review.ts` |

Teksty maili i SMS-a: `strona/src/data/zapytania.ts`. Podpis AWS (SigV4) bez SDK: `strona/src/lib/aws.ts`.

Każda część działa osobno. Bez zmiennych środowiskowych strona zachowuje się jak dotąd: zapytanie trafia tylko do logów Vercela.

## Koszty (szacunek przy ~50 zapytaniach i ~30 nieodebranych miesięcznie)

| Usługa | Cena | Miesięcznie |
|---|---|---|
| Amazon SES (maile) | $0,10 za 1000 | ~£0,01 |
| AWS End User Messaging SMS, nadawca „Siteownia” | ok. 3–5 p za SMS do UK (sprawdź w kalkulatorze AWS) | ~£1–1,50 |
| Arkusz Google + Apps Script | 0 | £0 |
| Vercel | już opłacony | £0 |
| Wykrywanie nieodebranych: MacroDroid na Androidzie / Amazon Connect | 0 / numer + minuty | £0 / kilka £ |

## Uruchomienie krok po kroku

Kolejność: najpierw arkusz (działa od razu, bez domeny), potem AWS (po D0, bo SES potrzebuje domeny).

### 1. Arkusz zapytań (możesz zrobić już teraz)

1. Nowy arkusz Google, np. „Siteownia: zapytania”. Rozszerzenia → Apps Script → wklej `apps-script/Code.gs` → zapisz.
2. Ustawienia projektu (koło zębate) → Właściwości skryptu:
   - `SHEET_KEY`: losowy ciąg, min. 32 znaki (np. z menedżera haseł),
   - `SITE_URL`: `https://siteownia.co.uk` (do D0: `https://siteownia.vercel.app`),
   - `INTERNAL_KEY`: drugi losowy ciąg, min. 32 znaki (ten sam co `LEAD_INTERNAL_KEY` niżej),
   - `OWNER_EMAIL`: Twój mail na raporty (puste = Twój Gmail).
3. W edytorze wybierz funkcję `instaluj` → Uruchom → zgódź się na uprawnienia. Powstaje zakładka „Zapytania” z listą statusów i dwa wyzwalacze.
4. Wdróż → Nowe wdrożenie → typ „Aplikacja internetowa”: wykonuj jako **ja**, dostęp: **każdy**. Skopiuj adres `…/exec`.
5. Na Vercelu (Settings → Environment Variables, Production): `LEAD_WEBHOOK_URL` = `https://script.google.com/macros/s/…/exec?key=<SHEET_KEY>`.

Po zmianie `Code.gs` trzeba zrobić Wdróż → Zarządzaj wdrożeniami → Edytuj → Nowa wersja (adres zostaje ten sam).

**Powiadomienie o każdym zapytaniu, zanim jest SES:** strona dokłada do zapytania pole `notify`, a skrypt od razu wysyła maila z Twojego Gmaila (MailApp, ok. 100 dziennie) na `LEAD_NOTIFY_TO` z Vercela, a bez niej na `ENQUIRY.notifyTo` w `strona/src/data/zapytania.ts` (od 9.12.2026 tymczasowo `hello@kersivo.co.uk`). „Odpowiedz” w tym mailu trafia do klienta, jeśli podał e-mail. Cotygodniowy test formularza (`panel-test`) nie wysyła maila. Gdy działa SES, powiadomienie idzie przez SES.

### 2. AWS: maile z adresu @tradesbury.co.uk (nie lądują w spamie)

Maile z Gmaila przez arkusz wpadają do spamu, bo przychodzą z prywatnego Gmaila, a nie z domeny firmy. SES wysyła z `hello@tradesbury.co.uk` z podpisem DKIM domeny, więc skrzynki mu ufają. Koszt: ok. $0,10 za 1000 maili.

1. **Odbiór odpowiedzi (Cloudflare, za darmo):** tradesbury.co.uk → Email → Email Routing → włącz (Cloudflare sam doda rekordy MX i SPF) → reguła `hello@tradesbury.co.uk` → przekaż do `hello@kersivo.co.uk` (potwierdź adres docelowy linkiem z maila). Odpowiedzi klientów na potwierdzenie trafią wtedy do Ciebie.
2. Konto AWS (karta płatnicza). Region: **eu-west-2 (Londyn)**. Włącz MFA na koncie root i ustaw alert budżetu, np. $5.
3. SES → Identities → Create identity → Domain `tradesbury.co.uk`, Easy DKIM (RSA 2048). Dodaj 3 rekordy CNAME w Cloudflare (DNS only, szara chmurka). W Cloudflare dodaj też TXT `_dmarc` = `v=DMARC1; p=none;` (jeśli go nie ma).
4. SES → Account dashboard → Request production access (opis: maile transakcyjne, potwierdzenia zapytań z formularza na tradesbury.co.uk, ok. 100 miesięcznie, adresy tylko z formularza, bez marketingu). Do czasu zgody (zwykle do 24 h) SES wysyła tylko na zweryfikowane adresy.
5. IAM → Users → nowy użytkownik `tradesbury-strona` bez dostępu do konsoli → polityka z `aws-iam-policy.json` → Security credentials → Create access key (typ „Application running outside AWS”).
6. Vercel, Production:
   - `LEAD_AWS_REGION` = `eu-west-2`
   - `LEAD_AWS_KEY_ID`, `LEAD_AWS_SECRET` = klucze z punktu 5 (nigdzie indziej ich nie zapisuj, typ Sensitive)
   - `LEAD_MAIL_FROM` = `Bart from Tradesbury <hello@tradesbury.co.uk>`
   - `LEAD_NOTIFY_TO` = `hello@kersivo.co.uk` (gdzie mają przychodzić powiadomienia)
7. Link do opinii: w wizytówce Google „Poproś o opinie” → skopiuj link → `ENQUIRY.reviewUrl` w `strona/src/data/zapytania.ts`.
8. Redeploy. Test: formularz na stronie ze swoim mailem → potwierdzenie (HTML, `strona/src/lib/mail-html.ts`), powiadomienie, wiersz w arkuszu.

Z SES klient dostaje potwierdzenie w HTML (PL albo EN, wersja tekstowa w `data/zapytania.ts`). W mailu wraca tylko imię (bez linków) i wybrana potrzeba, nigdy wolny tekst z formularza, żeby nikt nie wysłał przez nas cudzej treści. „Odpowiedz” idzie na adres z `LEAD_MAIL_FROM`.

Potwierdzenie dla klienta można wyłączyć: `LEAD_SENDS_CONFIRMATION` = `0`.

### 3. SMS po nieodebranym telefonie (po zakupie numeru UK)

**Wysyłka (AWS End User Messaging SMS):** konsola → SMS → Configurations → Sender IDs → zarejestruj „Siteownia” dla kraju GB (formularz rejestracji UK) i wyjdź z trybu sandbox SMS (Request production access). Wtedy na Vercelu `LEAD_SMS_FROM` = `Siteownia`. Nadawca tekstowy jest jednokierunkowy: na SMS nie da się odpisać, dlatego w treści jest link do formularza.

**Wykrywanie nieodebranego połączenia** (AWS sam nie widzi połączeń na zwykłej karcie SIM). Dwie drogi:

- **A. Android + MacroDroid (zalecane na start, £0).** Makro: wyzwalacz „Połączenie nieodebrane” (dowolny numer) → akcja „Żądanie HTTP”: POST `https://siteownia.co.uk/api/missed-call`, nagłówek `x-siteownia-key: <LEAD_INTERNAL_KEY>`, treść JSON `{"from":"{call_number}"}`. Działa na numerze z Twojej karty SIM. Na iPhonie się nie da (iOS nie pozwala aplikacjom reagować na połączenia).
- **B. Amazon Connect (kiedy chcesz osobny numer firmowy).** Numer UK w Connect → przepływ: „Transfer to phone number” na Twoją komórkę z limitem czasu → przy braku odpowiedzi blok „Invoke AWS Lambda function” z małą funkcją, która robi ten sam POST na `/api/missed-call` z `from` = numer dzwoniącego. Płacisz za numer i minuty po obu stronach (przychodzące + przekierowanie na komórkę), więc wyjdzie kilka funtów miesięcznie.

SMS idzie tylko na brytyjskie komórki (+447…), co chroni przed nadużyciami („SMS pumping”). Treść jest transakcyjna (PECR), bez marketingu.

## Panel `/panel/` (jeden ekran na cały biznes)

Pod adresem `/panel/` na tej samej stronie (poza Google: `noindex`, `robots.txt`, bez mapy strony). Pokazuje:

- **liczby**: przychód miesięczny względem celu £3000, ile osób czeka dziś na odpowiedź, zapytania z 7 dni, ile podstron działa;
- **Dziś**: zapytania do odezwania się (po terminie na czerwono), zmiana statusu, termin „jutro / +3 / +7 dni” i notatka jednym kliknięciem; status *Zakończone* wysyła prośbę o opinię jak w arkuszu;
- **Zapytania**: wszystkie, z filtrem statusu;
- **Klienci**: rejestr klientów (zakładka „Klienci” w arkuszu), plan i kwoty z cennika (`pricing.ts`), czy ich strony działają; przycisk **Dodaj klienta**;
- **Strona**: każda podstrona (kod, czas, `noindex`), `robots.txt`, mapa strony, `llms.txt`, API formularza, ostatnie wdrożenia z Vercela i przycisk **Testuj formularz** (prawdziwe zapytanie przez `/api/lead`, w arkuszu ze statusem *Test*, numer z puli Ofcomu, więc nikt nie dostaje SMS-a ani maila poza Tobą);
- **Ustawienia**: które części systemu już działają i co zrobić z resztą. Panel nigdy nie pokazuje wartości sekretów.

Jeden arkusz służy wszystkim klientom: każde zapytanie ma kolumnę **Klient** (`siteownia` = Twoje). Panel czyta i zapisuje dane tylko przez `strona/src/lib/panel-store.ts`, więc przejście na bazę (DynamoDB) zmieni jeden plik.

**Uruchomienie:**

1. Vercel → Settings → Environment Variables (Production): `PANEL_PASSWORD` = długie hasło (min. 12 znaków, najlepiej 20+ z menedżera haseł). Bez niego panel na Vercelu jest zamknięty.
2. (opcjonalnie) `PANEL_VERCEL_TOKEN`: Vercel → Account Settings → Tokens → token z zakresem tylko na team `vercelbackend95s-projects`. Bez niego panel pokazuje tylko wersję, która właśnie działa.
3. Po wklejeniu nowego `Code.gs`: uruchom raz `instaluj` (dochodzi zakładka „Klienci”, kolumna „Klient” i status *Test*), potem Wdróż → Zarządzaj wdrożeniami → Edytuj → Nowa wersja.
4. Redeploy i wejdź na `https://siteownia.vercel.app/panel/`.

**Monitoring co godzinę** (Vercel Cron, `strona/vercel.json` → `/api/cron/monitor`): każda podstrona, strona każdego aktywnego klienta i to, czy jego formularz może przyjmować zapytania; w poniedziałki o 7:00 (UTC) dodatkowo prawdziwe testowe zapytanie przez formularz Siteowni. Wyniki trzyma zakładka „Monitoring” (stan, dostępność z 7 dni), zmiany zapisuje zakładka „Awarie”, a mail przychodzi z arkusza na Twój Gmail, gdy coś nie działa 2 sprawdzenia z rzędu (test formularza: od razu) i gdy wraca. Działa bez AWS. Uruchomienie: na Vercelu zmienna `CRON_SECRET` (losowy ciąg, min. 16 znaków), nowy `Code.gs` + `instaluj` + nowa wersja wdrożenia, redeploy. Sprawdź potem w Vercel → Settings → Cron Jobs, że zadanie jest na liście.

**Raport miesięczny** (Vercel Cron 1. dnia miesiąca → `/api/cron/report`, ten sam `CRON_SECRET`): liczby z zakładek „Zapytania”, „Zdarzenia” (wyświetlenia i kliknięcia ze stron klientów) i „Awarie”, opis w [klienci/README.md](../klienci/README.md). Maile przez SES, a bez SES z Twojego Gmaila przez arkusz (akcja `send-mail`).

**Płatności klientów** (Stripe, Bacs Direct Debit): link do płatności przy każdym kliencie, stan płatności w panelu, webhook `/api/stripe/webhook` zapisuje wszystko w kolumnach płatności zakładki „Klienci” i w zakładce „Płatności”. Uruchomienie: [klienci/README.md](../klienci/README.md), „Płatności”.

Formularze na stronach klientów (wspólny backend `/api/k/lead`, kod do wklejenia z panelu): [klienci/README.md](../klienci/README.md). Poranny raport obejmuje tylko Twoje zapytania; zapytania klientów idą do nich mailem i są w panelu.

Bez arkusza (`LEAD_WEBHOOK_URL`) panel pokazuje przykładowe dane z wyraźnym paskiem i niczego nie zapisuje. Lokalnie (`npm run dev`) bez `PANEL_PASSWORD` otwiera się bez logowania.

## Statusy w arkuszu

*Nowe* → *Oddzwonić* → *Oferta wysłana* → *Wygrane* → *W realizacji* → *Zakończone* (prośba o opinię) albo *Przegrane* / *Spam*. *Test* to testy formularza z panelu. Kolumna „Następny kontakt” steruje porannym raportem: po rozmowie przesuń datę albo zmień status.

## Zgodność

- Polityka prywatności wymienia AWS i Google oraz SMS po nieodebranym (`strona/src/components/Privacy.astro`).
- Prośba o opinię idzie do każdego zakończonego klienta, jednym mailem, bez nagrody i bez filtrowania zadowolonych (DMCC).
- Zapytania w arkuszu usuwaj po 12 miesiącach od ostatniego kontaktu (tak mówi polityka prywatności).
- Formularz uruchamiamy po opłacie ICO (etap 0).
