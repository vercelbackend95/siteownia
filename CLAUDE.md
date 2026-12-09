# Tradesbury (dawniej Siteownia): zasady dla Claude

Rozmawiaj z Bartkiem po polsku. Mapa repo jest w [README.md](README.md).

## Na start i na koniec każdej sesji

- Na początku przeczytaj `DZIENNIK.md` (co jest następne).
- Po pracy odhacz zadania, zaktualizuj „Następna budowa” i dopisz linijkę w „Wpisach”.
- Nadrzędna strategia: `strategia/STRATEGIA.md`; oferta i ceny: `strategia/09-katalog-uslug.md`.

## Design i frontend

- Używaj wyłącznie skilli: design-taste-frontend, animate, choreograph, impeccable, review-animations, animation-performance. Są w `.claude/skills/`. Nie używaj innych skilli związanych z designem ani UI.
- Jeden styl Tradesbury, katalog na `/system/`: `SiteHeader.astro`, `.btn-primary` / `.btn-line` / `.btn-lime`, kickery `.eyebrow` / `.pre`, `.seg`, `.opt`. Nowe podstrony tylko z tych klocków.
- Paleta: #DFFE02, #000000, #E8E8E8, #FFFFFF i neutralne szarości. Żadnej oliwki; na jasnym tle tekst i ikony są czarne.

## Treść strony

- Bartek pracuje sam (sole trader): pierwsza osoba liczby pojedynczej, nigdy „my”, „agencja”, „zespół”.
- Bez spotkań na miejscu: żadnych „spotkania”, „meet in person”, „by appointment”, „BCP” na stronie, w `llms.txt` i w schemacie. Zamiast tego: z Bournemouth, online w całym UK.
- Kontakt przede wszystkim przez formularz, bez przycisku „Zadzwoń”.
- Ceny czytaj z `strona/src/data/pricing.ts`, bez przekreślonych cen.
- Zdobywanie klientów przez SEO i GEO. Jedyny wyjątek: pilot cold mailingu B2B do spółek (`strategia/11-cold-mailing.md`, decyzja z 5.12.2026). Żadnych telefonów, wizyt ani innego outreachu.
- Rynek w Polsce (tradesbury.pl, firmy w PL, nie Polacy w UK): plan w `strategia/12-rynek-polska.md`, prawo i płatności w `strategia/13-polska-prawo-i-platnosci.md`. W Polsce bez cold mailingu (art. 398 PKE). Frazy PL dla Polski badaj w Porterze z lokalizacją Polska, osobno od `/pl/` dla Polaków w UK.

## Praca z kodem

- Projekt Astro jest w `strona/`: `npm --prefix strona ci`, `npm --prefix strona run dev`, `npm --prefix strona run build`.
- Zmienne środowiskowe `/api/lead`: `LEAD_WEBHOOK_URL`, `LEAD_SENDS_CONFIRMATION`. Plików `.env` nie commitujemy.
- W chmurze (Linux): `strona/scripts/make-og.mjs` szuka Chrome tylko w ścieżkach Windows.
- Repo jest prywatne. Przed pracą `git pull`, po pracy commit i push, żeby komputer i chmura się nie rozjechały.
