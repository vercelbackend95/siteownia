# Ilustracje: dioramy branżowe i maskotka (9.12.2026)

Jedna seria 3D dla całej strony: biała para ścian w kształcie litery L na cienkim, czarnym, zaokrąglonym cokole, tło #E8E8E8, jeden akcent #DFFE02, diorama w prawej części kadru (lewa zostaje na nagłówek). Wzór: `strona/public/img/trades/{plumber,electrician,roofer,builder,painter,handyman}`.

## Jak robić nowe obrazki

1. Porter `creative.generate`, profil **`image.edit`**, `input_image` = obrazek z serii (np. `https://tradesbury.co.uk/img/trades/plumber-2400.webp`), `aspect_ratio: "4:3"`. Edycja z gotowego obrazka trzyma ten sam cokół, kamerę, światło i kadr. Generowanie od zera (tak powstały obrazki z `OBRAZKI/`) daje za każdym razem inny cokół i tło.
2. Początek promptu zawsze ten sam: *Keep the exact same 3D diorama style, camera angle, lighting, flat light grey #E8E8E8 background, the same thin black rounded plinth and the same two white walls in the same position on the right of the frame. Replace … with …* Na koniec: *Accent colour only pure neon lime #DFFE02 … No text, no logos, no people. Keep the left half of the frame empty.* Bez kominów, gniazdka tylko brytyjskie (BS 1363).
3. Pobranie z PC (kontener w chmurze nie pobiera z mcp.portermetrics.com), potem z `strona/`:
   `node scripts/trade-scene-art.mjs ../OBRAZKI/porter/<plik>.png <nazwa>`
   Skrypt koryguje limonkę maską (Porter daje ją lekko żółtą i przygaszoną), spłaszcza tło do #E8E8E8 bez ruszania cieni, powiększa x4 przez Real-ESRGAN (`Desktop/Real-ESRGAN`, ten sam model co reszta serii) i zapisuje WebP q90 w 2400, 1600 i 800 px. Bez Real-ESRGAN pomija rozmiar 2400, nic nie jest rozciągane zwykłą interpolacją.
4. Wpis w `strona/src/data/trade-scenes.ts`. Strona przechodzi na układ z ilustracjami dopiero, gdy każda pozycja sekcji ma obrazek.

## Selekcja obrazków z `OBRAZKI/` (22 szt.)

Żaden nie trafił na stronę 1:1: mają grubsze cokoły (kostki), inną kamerę, tło z gradientem albo szary narożnik pokoju i 1024 px. W tej samej karuzeli obok obrazków serii przeskakiwałyby. Najlepsze posłużyły jako pomysły do nowych ujęć w stylu serii:

| Branża | Wybrane jako pomysł | Odrzucone i dlaczego |
|---|---|---|
| Hydraulik | hydraulik1 (pęknięta rura) → `plumber-emergency` ✓, hydraulik3 (umywalka) → `plumber-bathroom` ✓, hydraulik2 (bojler) → jest już `plumber` | hydraulik4: skrzynka z narzędziami, nic nie mówi o usłudze |
| Elektryk | elektryk1 (lista kontrolna z ptaszkiem) → `electrician-eicr` ✓, elektryk2 (ładowarka EV) → do zrobienia, elektryk6 (rozdzielnica) → jest już `electrician` | elektryk4 i 9: gniazdka nie są brytyjskie; 5, 7, 8, 10: wysoka kostka zamiast cokołu, słabszy pomysł |
| Dekarz | dekarz3 (membrana na płaski dach) → do zrobienia, dekarz5 (rynna) → do zrobienia, dekarz2 (dachówki) → jest już `roofer` | dekarz1: terakota, poza paletą; dekarz4: komin |

## Gdzie są ilustracje

Sekcja 04 „Pages / Podstrony” na stronach branżowych (`#trades`): zamiast makiety przeglądarki ten sam układ co na `/web-design-for-tradesmen/` (lista usług po lewej, diorama po prawej, ocena Google i przykładowe zapytanie w chmurkach). Każda usługa dostała `how` (czego szukają klienci) i `job` (przykładowe zapytanie), EN i PL osobno.

| Strona | Pozycje i obrazki | Brakowało (dorobione 12.12) |
|---|---|---|
| `/website-for-plumbers/`, `/pl/strony-dla-hydraulikow/` | emergency ✓, boiler ✓, bathroom ✓ | areas |
| `/website-for-electricians/` | eicr ✓, rewires ✓ | ✓ |
| `/roofing-website-design/`, `/pl/strony-dla-dekarzy/` | repairs ✓ | ✓ |

Dorobione 12.12.2026 (Porter dał już obrazki 1448 px): `areas`, `electrician-ev`, `roofer-flat`, `roofer-fascias`. Wszystkie pozycje sekcji 04 mają teraz dioramy. Prompty zostają poniżej na wypadek poprawek:

- **areas** (wspólny dla wszystkich branż), baza `builder-2400.webp`: *Replace the brick walls with a miniature town: the plinth top is a white street map with a few small white low-rise house blocks with pitched roofs and grey roads between them, and one big neon lime map location pin standing upright above the centre.*
- **electrician-ev**, baza `electrician-2400.webp`: *Replace the consumer unit, cables and bulb with a home electric car charger: a compact neon lime wall-mounted EV charging unit with a small glowing status light, its thick black charging cable coiled neatly on the plinth ending in a black connector plug. No car.*
- **roofer-flat**, baza `roofer-2400.webp`: *Replace the tiled roof and ladder with a flat roof scene: the plinth top covered with a smooth neon lime rubber roofing membrane, a partly unrolled roll of the same membrane lying on it, and a small seam roller with a black handle.*
- **roofer-fascias**, baza `roofer-2400.webp`: *Replace the tiled roof and ladder with a roofline detail: a white fascia board along the top edge of the walls with a neon lime half-round gutter under it and a neon lime downpipe running down the wall into the plinth, plus a spare piece of gutter and a few silver brackets on the plinth.*


## Czarny cokół: zostaje

Decyzja: cokół zostaje jako podpis serii, ale tylko jeden, ten cienki z obrazków na `/web-design-for-tradesmen/`.

- To on robi z osobnych obrazków serię. Bez niego każda diorama to inny przedmiot w innym miejscu, a z nim wyglądają jak eksponaty z jednej gabloty.
- Czerń to kolor marki obok limonki, a cokół daje ciężar u dołu kadru, na którym jasne ściany i limonka się trzymają.
- Powtarzalności nie widać, bo na każdej stronie naraz widać jedną dioramę (karuzela), nigdy siatkę. Treść zmienia się przy każdym kliknięciu, cokół stoi w miejscu, więc zmiana jest czytelna.
- Zasady: zawsze ten sam cokół (szerokość ok. 42,5% kadru, środek na 68% szerokości), żadnych grubych kostek; nie układać trzech i więcej dioram obok siebie (wtedy wycinać sam obiekt albo użyć ikon); maskotka staje na tym samym cokole.

## Maskotki: ocena i kierunek

- **maskotka1 (robot w kasku z czarnym wizjerem)**: najlepsza baza. Mocna sylwetka, kask w limonce czyta się nawet w małym rozmiarze, twarz-wizjer pasuje do „systemu, który pracuje za Ciebie” i nie udaje człowieka. Minusy: kciuk w górę to stockowy gest, proporcje chibi są trochę dziecinne.
- **maskotka2 (biała pianka z tabletem)**: sympatyczna i spokojna, ale za bardzo przypomina znane postacie z bajek i reklam opon, mało w niej Tradesbury. Szara kurtka gasi kolor.
- **maskotka3 (chłopiec w kasku z wyświetlaczem)**: ludzka twarz dziecka kłóci się z rolą szefa budowy, a pasek z wykresem na kasku to szum. Odrzucam.

**Kierunek „dyrektor budowy”** (na później, do serii scen, bez wdrażania): sylwetka z maskotki 1, ale starsza i spokojniejsza.

- Proporcje mniej dziecięce (głowa ok. 1/3 wzrostu zamiast 1/2), stoi pewnie, ciężar nisko.
- Kask w limonce, czarny wizjer z dwiema prostymi, spokojnymi kreskami oczu (pół przymknięte, zadowolone), bez uśmiechu od ucha do ucha.
- Czarna kamizelka z limonkowymi pasami, biała koszula, w ręce podkładka z listą albo kubek herbaty. Żadnego kciuka w górę.
- Zawsze stoi z boku i patrzy, bo robota dzieje się sama: telefon na cokole sam odbiera zapytanie, lista sama się odhacza, a on spokojnie popija herbatę. To jest cały żart serii: system działa, szef nie musi biegać.
- Sceny do serii: 1) z kubkiem obok telefonu, na którym przychodzi zapytanie, 2) odhacza listę przy tablicy z mapą (pasuje do „areas”), 3) siedzi na skrzynce przy przerwie, a obok pinezka Google z pięcioma gwiazdkami, 4) z rolką planów przy makiecie strony.
- Prompt bazowy: `image.edit` z jednej ze scen serii, *a calm site manager mascot standing to the side, arms relaxed…*, plus te same reguły co wyżej.

## Strony bez dioram (decyzja 12.12)

`/trade-leads/` i `/checkatrade-cost/` (EN i PL) zostają bez dioram. Ich sekcja branż to siatka sześciu kart, a reguła serii mówi: nigdy trzy i więcej dioram obok siebie. Do tego dla ogrodników i sprzątania nie ma obrazków. Na tych stronach robotę robią liczby i kalkulator. `/small-business-website-design/` i polska wersja korzystają z TradePage i już mają dioramy.
