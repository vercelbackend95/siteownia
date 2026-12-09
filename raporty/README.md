# Raporty i panel klienta: uruchomienie

Moduł raportów Tradesbury (plan: dokument „Tradesbury: system raportów i panel klienta” z 9.12.2026). Wszystko działa bez tych kroków na danych przykładowych; każdy krok włącza prawdziwe dane z jednego źródła. Sekrety wpisujesz tylko na Vercelu (Settings → Environment Variables → Production), nigdy do repo.

| Krok | Włącza | Zmienne na Vercelu |
|---|---|---|
| 1. AWS DynamoDB | licznik odwiedzin, źródeł, kliknięć i formularzy | `LEAD_AWS_KEY_ID`, `LEAD_AWS_SECRET`, `LEAD_AWS_REGION` (te same co SES), opcjonalnie `LEAD_METRICS_TABLE` |

## 1. AWS DynamoDB (Etap 1)

Potrzebne konto AWS z systemu zapytań (region Londyn `eu-west-2`).

1. AWS Console → **DynamoDB** → **Create table**.
   - Table name: `tradesbury-metrics`
   - Partition key: `pk` (String), Sort key: `sk` (String)
   - Table settings: **Customize** → Capacity mode **On-demand** (płacisz tylko za użycie; przy kilkudziesięciu klientach to grosze).
   - Create table.
2. Tabela → **Additional settings** → **Time to Live (TTL)** → Turn on → atrybut `ttl`. (Kasuje po 2 dniach znaczniki „ten odwiedzający był już dziś”.)
3. IAM → użytkownik, którego klucze są w `LEAD_AWS_*` → **Add permissions** → **Create inline policy** → JSON → wklej [`system-zapytan/aws-iam-policy.json`](../system-zapytan/aws-iam-policy.json) (sekcja `RaportyMetryki` to DynamoDB).
4. Na Vercelu muszą być `LEAD_AWS_KEY_ID`, `LEAD_AWS_SECRET` i `LEAD_AWS_REGION=eu-west-2`. Po zmianie zmiennych: Redeploy.

**Sprawdzenie:** wejdź na https://tradesbury.co.uk z telefonu, potem otwórz `/panel/api/metryki` (zalogowany w panelu). `connected: true` i `totals.view` większe od zera = działa.

## Jak to liczy

- Skrypt `https://tradesbury.co.uk/k/t.js` (2 KB, bez ciasteczek) jest na każdej stronie tradesbury.co.uk i na stronach klientów (`form.js` ładuje go sam).
- Każde wejście z zewnątrz to „wizyta” ze źródłem: Google, Mapy (link na wizytówce z `?utm_source=gbp`), Bing, AI (ChatGPT, Perplexity, Gemini, Copilot, Claude…), social, e-mail, inne strony, bezpośrednio.
- Klik w `tel:`, `mailto:`, WhatsApp; klik w przycisk z `data-track="nazwa"` albo klasą `btn-primary` / `btn-lime`; pierwsze pole formularza (rozpoczęty) i udane wysłanie.
- Unikalne wizyty: skrót z IP i przeglądarki z kluczem zmienianym codziennie. IP nie jest zapisywany.
- Jeden wiersz w bazie na klienta i dzień (strefa czasowa UK).

**Na stronie klienta:** w linku do strony na wizytówce Google ustaw `https://domena-klienta.co.uk/?utm_source=gbp`, wtedy wejścia z wizytówki liczą się jako „Mapy”.

## Testy lokalne

```powershell
npm --prefix strona test
```

Baza na niby (bez AWS): `node strona/scripts/dynamo-mock.mjs 8123`, potem w drugim oknie `npm --prefix strona run dev` ze zmiennymi `LEAD_METRICS_ENDPOINT=http://localhost:8123`, `LEAD_AWS_KEY_ID=x`, `LEAD_AWS_SECRET=x`.
