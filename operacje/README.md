# Operacje: codzienna praca z klientem

- [checklisty.md](checklisty.md): start współpracy, publikacja strony, przekazanie strony, prośba o opinię, plus szablony wiadomości PL/EN do każdego kroku. Opierają się na panelu (`/panel/`): Dodaj klienta, Kopiuj kod, Kopiuj link do płatności, Uruchom abonament, statusy.
- Gotowe odpowiedzi na pytania klientów (51, PL i EN pisane osobno): na co dzień w panelu, sekcja **Odpowiedzi** (szukaj, PL/EN, Kopiuj). Tekst jest w [strona/src/data/odpowiedzi.md](../strona/src/data/odpowiedzi.md): poprawiasz go tam, a panel pokazuje zmiany po wdrożeniu.

- [cold-mailing/Code.gs](cold-mailing/Code.gs): skrypt cold mailingu B2B do arkusza Google (lista z Companies House, wysyłka z follow-upami, wypisy). Plan i zasady: [strategia/11-cold-mailing.md](../strategia/11-cold-mailing.md). Domyślnie w trybie testowym.

Gdy zmienia się cennik (`PRICE_STAGE` w `pricing.ts`) albo warunki (`terms.ts`), popraw kwoty i zdania w obu plikach.
