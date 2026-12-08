# strona/: zasady dla Claude

Kod strony Siteowni. Ogólne zasady (język, design, treść, git) są w [../CLAUDE.md](../CLAUDE.md) i obowiązują też tutaj. Nadrzędna strategia: [../strategia/STRATEGIA.md](../strategia/STRATEGIA.md), rozdział 3.

## Stack i komendy

- Astro 7, statycznie (`output: 'static'`) na Vercelu; dynamiczne są tylko `/api/` i `/panel/`. GSAP do animacji, three.js tylko dla mapy Bournemouth (osobny, leniwy chunk).
- Uruchamiaj z folderu `strona/`: `npm ci`, `npm run dev`, `npm run build` (build musi przejść przed oddaniem pracy).
- Zmienne środowiskowe są opisane w `env.schema` w `astro.config.mjs`. Wszystkie opcjonalne, sekrety tylko na Vercelu.

## Struktura

- `src/pages/`: EN w katalogu głównym, PL w `pl/` (od 8.12.2026). Plik strony to cienka owijka: `Base` + jeden komponent z `lang`.
- `src/components/`: jeden komponent na podstronę, wspólny dla PL i EN.
- `src/data/`: słowa i dane. Teksty podstron w osobnych plikach (`contact.ts`, `about.ts`…), wspólne w `content.ts`.
- `src/styles/`, `src/scripts/`: CSS i skrypty per podstrona; wspólne w `site.css` i `site.ts`.
- `src/lib/`: kod serwerowy (zapytania, AWS, panel).

## Zasady w kodzie

- Ceny tylko z `data/pricing.ts` (`PRICE_STAGE`, `PRICES`), bez VAT, nigdy wpisane ręcznie w tekst. Dane firmy, adresy podstron i pary PL/EN tylko z `data/business.ts`.
- PL i EN pisz osobno, każdy w swoim języku. Polski nie jest tłumaczeniem angielskiego i odwrotnie.
- Nowa podstrona: para PL/EN z hreflang (`pair`), wpis w `BUSINESS.pages`, schema w `data/schema.ts`, link w stopkach i w `pages/llms.txt.ts`.
- Jedna strona na usługę i intencję, każda z czymś, czego szablon nie wygeneruje (cena, dane, przykład). Bez kopii z podmienionym miastem czy branżą.
- Uczciwy marketing: bez gwarancji pozycji, zmyślonych opinii, klientów i wyników; przykłady podpisane jako przykładowe.
- Paleta Electric Lime (`#DFFE02`) z czernią, bielą i szarościami, bez spotkań w BCP: szczegóły w `../CLAUDE.md`.
