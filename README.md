# Siteownia Web Design

Jednoosobowe studio stron internetowych z Bournemouth, prowadzone przez Bartka jako sole trader. Małym firmom w UK daje w jednym abonamencie stronę, widoczność w Google i system, który łapie każde zapytanie. Klientów zdobywa wyłącznie przez SEO i GEO. Domena `siteownia.co.uk` (jeszcze niekupiona).

## Od czego zacząć

| Chcesz… | Otwórz |
|---|---|
| zrozumieć firmę, etapy, cele i decyzje | [strategia/STRATEGIA.md](strategia/STRATEGIA.md) |
| znać ofertę i ceny (startowe i docelowe) | [strategia/09-katalog-uslug.md](strategia/09-katalog-uslug.md) |
| **zbudować stronę główną z Claude Code** | [strategia/10-strona-glowna.md](strategia/10-strona-glowna.md): jedyna instrukcja, którą trzeba podać |
| wejść z usługami na rynek w Polsce (tradesbury.pl) | [strategia/12-rynek-polska.md](strategia/12-rynek-polska.md) i [13-polska-prawo-i-platnosci.md](strategia/13-polska-prawo-i-platnosci.md) |

## Foldery

| Folder | Co tam jest |
|---|---|
| `strategia/` | obowiązujące dokumenty: `STRATEGIA.md` (nadrzędny), `01` model biznesu, `02` konkurencja, `03` SEO, `04` GEO, `07` nazwa marki, `08` polskie frazy, `09` oferta i ceny, `10` budowa strony głównej |
| `strona/` | kod strony (Astro, Vercel Pro). Obecnie **wcześniejsza koncepcja** z 2–3 grudnia ze starą ofertą; przebudowa według `strategia/10-strona-glowna.md`. Folder `shots/` to zrzuty tej koncepcji, a `.taste-skill/` to pliki stanu skilla projektowego |
| `system-zapytan/` | system zapytań (etap 4): instrukcja uruchomienia, skrypt arkusza Google, polityka IAM dla AWS. Kod po stronie strony w `strona/src/pages/api/` |
| `research/` | raport z researchu i notatki źródłowe z 1–3 grudnia 2026. Opisują stan badań i nie są aktualizowane; decyzje są w `strategia/` |
| `archiwum/` | rzeczy nieaktualne, zachowane dla historii: plik startowy, wymagania strony i plan 90 dni z 2.12, plan z ChatGPT, analiza nisz |

## Uruchomienie koncepcji lokalnie

```powershell
npm --prefix strona install
```

```powershell
npm --prefix strona run dev
```
