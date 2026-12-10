# 14. Propozycja cen startowych: UK i Polska (10.12.2026)

**Status: zdecydowane 10.12.2026, wariant A.** UK: £39/£69/£129 ze stroną, £19/£49/£109 bez strony, £0 na start, strona £395 (wdrożone w `strona/src/data/pricing.ts`, `STAGES.intro`, i w `09-katalog-uslug.md`). PL: 129/229/399 zł ze stroną, 79/179/349 zł bez, 0 zł na start, rok = 10 rat, strona 1 790 zł, wizytówka 290 zł (w `strona/src/data/pricing-pl.ts`).

## 1. VAT w Polsce: kto płaci i ile

- Nie jestem płatnikiem VAT (ani w UK, ani w Polsce), więc na fakturze nie ma VAT. To normalne przy usługach z zagranicy: VAT rozlicza **klient w Polsce** (import usług, „odwrotne obciążenie”). Tak samo kupują reklamy w Google czy Meta, licencje i hosting z zagranicy.
- **Firma, która jest czynnym podatnikiem VAT:** wpisuje VAT należny i naliczony w tym samym JPK. Koszt: **0 zł**. Moja cena to dla niej cena końcowa.
- **Firma zwolniona z VAT:** płaci 23% od mojej ceny do urzędu i raz rejestruje się do VAT-UE. Koszt: **cena × 1,23** i jedna deklaracja w miesiącu z zakupem.

**Co to znaczy przy porównaniu z polską konkurencją:** polskie firmy podają ceny netto i doliczają 23% VAT. Dla firmy z VAT liczy się netto, a dla zwolnionej z VAT brutto. W obu przypadkach moja cena wychodzi **tak samo jak ich netto**:

| Klient | Konkurent „99 zł netto” | Tradesbury „129 zł” |
|---|---:|---:|
| czynny podatnik VAT (odlicza VAT) | 99 zł | 129 zł |
| zwolniony z VAT (nie odlicza) | 121,77 zł | 158,67 zł |

Dlatego cenę PL porównuję z **cenami netto** konkurencji. Jedyna realna wada: zwolniony klient ma dodatkową formalność (VAT-UE). Na stronie mówię to wprost i daję gotową instrukcję dla księgowej. Jeśli zwolnieni będą odpadać, wariant B z pliku 13 (inkubator, faktura z polskim NIP-em) to usuwa.

## 2. Polska: propozycja

**Ceny rynkowe netto (9.12.2026):** strona.io 99 zł (rocznie) / 199 zł (miesięcznie), solidivo 100–129 zł + wizytówka osobno 300 zł i 50 zł/mies., hejbobr 99 / 299 / 399 zł, xqx 99 / 199 / 249 zł, mzsoft 199 zł, stronabiznesu 369 zł. Prawie wszyscy: **0 zł na start**, często rabat za płatność roczną. ChatGPT radzi: „100–200 zł netto miesięcznie bez opłaty początkowej”.

| Plan | Ze stroną | Bez strony | Rocznie z góry (ze stroną) | Co dostaje klient |
|---|---:|---:|---:|---|
| **Start** | **129 zł/mies.** | 79 zł/mies. | 1 290 zł (2 mies. gratis) | strona do 5 podstron, hosting, wizytówka Google w cenie, 30 min zmian/mies., raport |
| **Wzrost** (główny) | **229 zł/mies.** | 179 zł/mies. | 2 290 zł | + system zapytań (SMS po nieodebranym, prośby o opinie, przypomnienia), 60 min zmian |
| **Pro** | **399 zł/mies.** | 349 zł/mies. | 3 990 zł | + asystent AI do odbierania, 90 min zmian |

- Opłata startowa: **0 zł**. W zamian minimum 6 miesięcy przy planach ze stroną, 30 dni wypowiedzenia bez strony. Strona przechodzi na klienta po 12 opłatach, plan spada o 50 zł.
- Jednorazowo: strona na własność **1 790 zł**, wizytówka Google (założenie, weryfikacja, optymalizacja) **290 zł**, dodatkowa podstrona **250 zł**, przywrócenie zawieszonej wizytówki **590 zł** tylko po sukcesie.

**Dlaczego tak (zmiana wobec 9.12: było 149 / 249 / 449 zł):**

1. **Start 129 zł** jest między 99 a 199 zł, czyli w środku rynku, a zawiera wizytówkę Google, za którą solidivo bierze 300 zł + 50 zł/mies. Przy porównaniu z solidivo (129 zł + wizytówka) wychodzimy taniej, przy porównaniu ze strona.io (99 zł rocznie) mamy więcej w cenie.
2. **Wzrost 229 zł** jest poniżej „firmowych” planów (hejbobr 299, strona.io Firma 299 przy płatności miesięcznej), a system zapytań ma tylko Tradesbury. Ma być najczęściej wybierany.
3. **Pro 399 zł** równo z hejbobr Pro, ale z asystentem AI. Koszt minut AI sprawdzamy przed pierwszym klientem Pro.
4. **Płatność roczna = 10 miesięcy:** w Polsce to norma (strona.io, hejbobr, xqx), a dla mnie to pieniądz z góry i mniej rezygnacji.
5. **Jednorazowo 1 790 zł:** dolna połowa widełek freelancerów (1 500–3 500 zł), daleko poniżej agencji (5 000–7 000 zł).

**Ile to daje:** średnio ok. 200 zł (≈ £37) na klienta. 15 klientów w 2027 ≈ 3 000 zł ≈ £560/mies. Mniej niż klient z UK, ale łatwiej go zdobyć (słabsza konkurencja w Google, rozmowa po polsku).

## 3. UK: propozycja zejścia z ceną na start

**Dziś (intro):** Start £49, Wzrost £89, Pro £149 ze stroną + **£49 na start**; bez strony £29 / £69 / £129; strona jednorazowo £495.

**Rynek UK dla fachowców (PM_MARKET, sprawdzone 6.12 i 9.12):** We Grow Trades £85 (£0 start), Show Up London £49 (+£99), Bluewing £50 + VAT (£0), Exist Digital od £30 (£0), Busywebs £25 (+£299), 1st Choice Digital (Bournemouth) od £49. **Trzech z pięciu nie bierze nic na start.**

| Plan | Ze stroną | Bez strony | Na start |
|---|---:|---:|---:|
| **Start** | **£39/mies.** (było £49) | £19 (było £29) | **£0** (było £49) |
| **Wzrost** | **£69/mies.** (było £89) | £49 (było £69) | £0 |
| **Pro** | **£129/mies.** (było £149) | £109 (było £129) | £0 |
| Strona jednorazowo | **£395** (było £495) | | |

- Minimum 6 miesięcy przy planach ze stroną zostaje: to ono chroni przed klientem, który weźmie stronę za £0 i odejdzie po miesiącu. Przy 6 × £39 i tak mam £234 za zbudowanie strony.
- Ceny docelowe (`regular`) bez zmian: £59 / £119 / £179 + £99. Przejście jak dotąd: po 5 klientach w abonamencie i 5 opiniach. Kto dołączy na cenach startowych, zachowuje je.
- Na stronie: „from £39 a month, £0 to start, no VAT” wygrywa z Show Up London (£49 + £99) i Bluewing (£50 + VAT = £60) wprost w tytule i opisie, czyli wyższy CTR w Google. Główny konkurent lokalny 1st Choice Digital ma „od £49”.

**Uczciwie o koszcie:** cel £3,000 przy średnio ok. £65 na klienta to ok. 46 klientów zamiast ok. 26. Ale ceny startowe są tylko do pierwszych 5 klientów i opinii, potem nowi płacą docelowe. Na start ważniejsze jest zdobyć pierwszych klientów i opinie niż marża.

**Wariant ostrożniejszy:** zostawić £49 / £89 / £149, a tylko skasować opłatę £49 na start. Najmniejsza zmiana, a usuwa najczęstszą barierę (płatność z góry, zanim cokolwiek zobaczysz).

## 4. Co zmieni się w kodzie po decyzji

- UK: `STAGES.intro` w `pricing.ts` (`setup: 0`, plany, `website`), sprawdzić teksty z „{setup} to start” (np. `pay-monthly.ts` hero, „first year”), `odpowiedzi.md`, `checklisty.md`, `09-katalog-uslug.md`, `llms.txt` (czyta z `pricing.ts`), obrazki OG z ceną, jeśli są.
- PL: nowy `pricing-pl.ts` (z ceną roczną), rozdział 5 w `12-rynek-polska.md`.
