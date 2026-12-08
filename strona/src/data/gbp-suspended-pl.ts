// Wszystkie słowa na /pl/zawieszona-wizytowka-google/ (para z /google-business-profile-suspended/, hreflang).
// Pisane po polsku dla polskich firm w UK, nie tłumaczenie wersji EN. Porter (8.12.2026): „zawieszona wizytówka
// google” ok. 10 wyszukiwań/mies. w UK (Google Ads, pl) i 10–30 w Polsce, pozostałe warianty („wizytówka google
// zawieszona”, „zawieszony profil firmy w google”, „przywrócenie wizytówki google”) bez mierzalnego popytu, w AI też
// zero. Strona jest więc dla polskich firm, które trafią z menu, linku albo AI, i dla pełnej pary językowej.
// Cytaty z Google tylko z polskiej pomocy Google (linki hl=pl). Cena z pricing.ts. Wizytówka klienta i dokumenty są
// brytyjskie, rozmowa po polsku.
import { BUSINESS } from './business';
import { TM } from './tradesmen';
import { APPEALS_TOOL, P } from './gbp-suspended';

const SRC = {
  fix: { name: 'Pomoc Profilu Firmy w Google: Poprawianie zawieszonego lub wyłączonego profilu', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/4569145?hl=pl' },
  appeal: { name: 'Pomoc Profilu Firmy w Google: Odwołania od decyzji dotyczących ograniczenia treści i profili', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/13597551?hl=pl' },
  rules: { name: 'Pomoc Profilu Firmy w Google: Wskazówki dotyczące przedstawiania firmy w Google', short: 'Zasady Google', url: 'https://support.google.com/business/answer/3038177?hl=pl' },
  reviews: { name: 'Zasady Google dotyczące treści dodawanych przez użytkowników (manipulowanie ocenami)', short: 'Zasady Google', url: 'https://support.google.com/contributionpolicy/answer/7400114?hl=pl' },
  ws: { name: 'Whitespark: Unverified vs disabled vs suspended GBPs, what is the difference (Miriam Ellis, październik 2024, po angielsku)', short: 'Whitespark', url: 'https://whitespark.ca/blog/unverified-vs-disabled-vs-suspended-gbps-whats-the-difference/' },
} as const;
type SrcId = keyof typeof SRC;

const TRIGGERS = [
  { id: 'name', t: 'W nazwie na Google są dodatkowe słowa', e: 'Miasto, usługa, „24/7”, „tanio”, „najlepszy”', rule: 'Podawanie zbędnych informacji w nazwie firmy jest niedozwolone i może skutkować zawieszeniem profilu firmy.', s: 'rules' as SrcId,
    fix: 'Wróć do prawdziwej nazwy firmy, dokładnie takiej jak na busie, fakturach i (przy spółce Ltd) w Companies House.' },
  { id: 'home', t: 'Jeżdżę do klientów, a na wizytówce widać mój adres domowy', e: 'Hydraulik, elektryk, ekipa remontowa z widocznym adresem', rule: 'Jeśli masz firmę działającą na określonym obszarze, ukryj jej adres przed klientami.', s: 'rules' as SrcId,
    fix: 'Ukryj adres i wpisz miejscowości, w których pracujesz, jako obszar działania.' },
  { id: 'virtual', t: 'Mój adres to wirtualne biuro, skrytka albo wynajęte biurko', e: 'Adres do przekazywania poczty, coworking bez szyldu', rule: 'Podawanie skrytek pocztowych i skrzynek pocztowych znajdujących się w odległych lokalizacjach jest niedozwolone.', s: 'rules' as SrcId,
    fix: 'Podaj adres, z którego naprawdę pracujesz. Jeśli klienci tam nie przychodzą, zostaw go ukryty i pokaż obszar działania.' },
  { id: 'area', t: 'Obszar działania obejmuje pół kraju', e: 'Całe hrabstwa albo odległe miasta', rule: 'Obszary powinny obejmować miejsca położone w zasięgu maksymalnie 2 godzin jazdy od lokalizacji firmy.', s: 'rules' as SrcId,
    fix: 'Zostaw tylko miejscowości w zasięgu ok. 2 godzin jazdy od bazy.' },
  { id: 'dupe', t: 'Moja firma ma więcej niż jedną wizytówkę', e: 'Stara albo nowa, założona po zawieszeniu', rule: 'Firma powinna mieć tylko 1 profil, ponieważ większa liczba profili może powodować problemy.', s: 'rules' as SrcId,
    fix: 'Nie zakładaj kolejnej. Wspomnij o obu w odwołaniu, żeby Google widział jedną firmę, nie dwie.' },
  { id: 'edits', t: 'Niedawno zmieniałem nazwę, adres, kategorię albo telefon', e: 'Kilka dużych zmian w kilka dni', rule: 'Google wymienia wśród decyzji odrzucone zmiany informacji o firmie: nazwy, kategorii, adresu, numeru telefonu, adresu witryny.', s: 'appeal' as SrcId,
    fix: 'Przestań zmieniać. Upewnij się, że wizytówka zgadza się ze stroną i dokumentami, i wtedy złóż jedno odwołanie.' },
  { id: 'phone', t: 'Telefon albo strona prowadzą do kogoś innego', e: 'Portal z ogłoszeniami, katalog, numer, którego nie kontrolujesz', rule: 'Numer telefonu musi pozostawać pod bezpośrednią kontrolą firmy.', s: 'rules' as SrcId,
    fix: 'Wpisz swój numer i swoją stronę.' },
  { id: 'reviews', t: 'Płaciłem, wymieniałem się albo dawałem rabat za opinie', e: 'Nawet mały rabat się liczy', rule: 'Zakazane jest oferowanie korzyści, takich jak pieniądze, rabaty albo bezpłatne produkty bądź usługi, w zamian za opublikowanie opinii.', s: 'reviews' as SrcId,
    fix: 'Przestań od dziś. Napisz o tym uczciwie w odwołaniu i od teraz proś o opinie tylko prawdziwych klientów.' },
] as const;

const EVIDENCE = {
  google: 'oficjalny dowód zarejestrowania firmy; zezwolenie na prowadzenie działalności; zaświadczenia podatkowe; rachunki firmy za media. Upewnij się, że nazwa i adres firmy na każdym dokumencie są zgodne z informacjami podanymi podczas rejestracji.',
  rows: [
    { g: 'Dowód zarejestrowania firmy', ltd: 'Certificate of incorporation z Companies House', sole: 'Sole trader go nie ma: oprzyj się na wierszach niżej' },
    { g: 'Zezwolenie na działalność', ltd: 'Rejestracja branżowa: Gas Safe, NICEIC albo NAPIT, waste carrier licence', sole: 'To samo: Gas Safe, NICEIC albo NAPIT, waste carrier licence' },
    { g: 'Zaświadczenie podatkowe', ltd: 'List z HMRC do spółki (Corporation Tax albo VAT)', sole: 'List z HMRC w sprawie Self Assessment' },
    { g: 'Rachunek za media', ltd: 'Prąd, woda, telefon albo internet na spółkę, pod adresem z wizytówki', sole: 'Aktualny rachunek pod adresem z wizytówki, najlepiej na nazwę firmy' },
  ],
  note: 'Lewa kolumna to lista Google. Dwie prawe to moje odczytanie tej listy dla firm w UK, bo Google nie wymienia brytyjskich dokumentów z nazwy. Cokolwiek wyślesz, nazwa i adres muszą się zgadzać z wizytówką co do litery. Dokumenty są po angielsku i tak mają zostać.',
};

const GS = {
  meta: {
    title: 'Zawieszona wizytówka Google w UK: jak ją odzyskać',
    description: `Dlaczego Google zawiesza wizytówki, co poprawić przed odwołaniem i jakie dokumenty z UK wysłać. Albo zrobię to z Tobą za ${P.fee}, płatne po przywróceniu.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Strona główna', here: 'Zawieszona wizytówka Google' },
  updated: 'Sprawdzone z pomocą Google 8 grudnia 2026',
  hero: {
    pre: 'Pomoc po polsku, firmy w UK',
    h1: ['Zawieszona', 'wizytówka', 'Google?', 'Tak', 'ją', 'odzyskasz.'],
    mark: 0,
    answer: `Zawieszona wizytówka Google (Profil Firmy w Google) zwykle oznacza, że według Google łamie ona zasady: w nazwie są dodatkowe słowa, adres nie jest miejscem pracy, widać adres domowy, choć jeździsz do klientów, albo firma ma drugą wizytówkę. Najpierw usuń przyczynę, potem złóż jedno odwołanie w narzędziu Google z dokumentami, na których nazwa i adres zgadzają się z wizytówką. Google pisze, że odwołanie można przesłać tylko raz, a decyzja może potrwać do 5 dni roboczych. Mogę to zrobić z Tobą po polsku za ${P.fee}, a płacisz dopiero wtedy, gdy Google przywróci wizytówkę.`,
    cta1: 'Znajdź prawdopodobną przyczynę',
    cta2: `Napraw ze mną, ${P.fee}`,
  },
  facts: [
    { n: '1', k: 'odwołanie na decyzję, pisze Google' },
    { n: '5 dni', k: 'roboczych, najdłużej, na decyzję' },
    { n: P.fee, k: 'u mnie, tylko po przywróceniu' },
  ],
  card: {
    label: 'Przykład · ekipa remontowa z Poole',
    biz: 'Example Builders Ltd',
    status: [
      { k: 'Zawieszona', d: 'W nazwie dopisane „Builder Poole Bournemouth”' },
      { k: 'Poprawiona', d: 'Prawdziwa nazwa, adres domowy ukryty' },
      { k: 'Odwołanie wysłane', d: 'Certificate of incorporation + rachunek' },
      { k: 'Przywrócona', d: 'Znów w Mapach, opinie zostały' },
    ],
    note: 'Przykład pokazujący kroki, nie prawdziwy klient.',
  },
  strip: ['Zawieszona', 'Wyłączona', 'Niezweryfikowana', 'Odwołanie', 'Dokumenty', 'Obszar działania', 'Nazwa firmy', 'Duplikaty', 'Opinie', 'Przywrócona'],
  checker: {
    eyebrow: 'Znajdź przyczynę',
    h2: 'Co najpewniej zawiesiło Twoją wizytówkę',
    lead: 'Zaznacz wszystko, co Cię dotyczy. Dostaniesz poprawki w kolejności i dokumenty dla Twojego rodzaju firmy. Nic nie wychodzi z tej strony.',
    h3: 'Czy coś z tego się zgadza?',
    kindLabel: 'Twoja firma to',
    kinds: { sole: 'Sole trader', ltd: 'Spółka Ltd' },
    whereLabel: 'Klienci',
    wheres: { travel: 'Jeżdżę do nich', premises: 'Przychodzą do mnie' },
    out: {
      none: 'Nic nie zaznaczone. Google nie zawsze podaje powód, a niektóre branże wpadają w porządki. Odwołanie i tak możesz złożyć: niczego nie zmieniaj na siłę i wyślij czyste dokumenty.',
      fixH: 'Najpierw popraw, w tej kolejności',
      evH: 'Potem dołącz',
      travelEv: 'Na wizytówce adres zostaje ukryty, nawet jeśli widać go na dokumentach.',
      premisesEv: 'Jeśli masz szyld, zdjęcie z widoczną ulicą może pomóc.',
      one: 'prawdopodobna przyczyna', many: 'prawdopodobne przyczyny',
      send: 'Wyślij mi to, sprawdzę za darmo',
    },
  },
  kinds: {
    eyebrow: 'Sprawdź, co masz',
    h2: 'Zawieszona, wyłączona, niezweryfikowana: to nie to samo',
    lead: 'Google w swojej pomocy nie wyjaśnia dokładnie różnicy. Tak opisuje te trzy stany Whitespark, firma od lokalnego SEO, i zgadza się to z tym, co widzą właściciele.',
    cols: ['Stan', 'Czy klienci ją widzą?', 'Czy możesz ją edytować?', 'Częsta przyczyna', 'Co zrobić'],
    rows: [
      { k: 'Niezweryfikowana', see: 'Tak', edit: 'Częściowo: bez odpowiedzi na opinie, zdjęć i postów', why: 'Zmiany nazwy, adresu lub telefonu; przesunięta pinezka; brak zmian przez długi czas', todo: 'Zweryfikuj ponownie, zwykle nagraniem wideo', hot: false },
      { k: 'Wyłączona', see: 'Tak', edit: 'Nie, do czasu przyjęcia odwołania', why: 'Słowa kluczowe w nazwie, fałszywe godziny 24/7, za dużo zmian, nakładające się obszary', todo: 'Usuń przyczynę, potem odwołanie', hot: false },
      { k: 'Zawieszona', see: 'Nie, znika z wyszukiwarki i Map', edit: 'Możesz edytować i się odwołać', why: 'Firma nie spełnia warunków, powtarzane naruszenia, porządki w branżach pełnych spamu', todo: 'Usuń przyczynę, potem odwołanie z dokumentami', hot: true },
    ],
    src: 'ws' as SrcId,
  },
  steps: {
    eyebrow: 'Krok po kroku',
    h2: 'Jak odzyskać zawieszoną wizytówkę',
    items: [
      { h: 'Przeczytaj, co przysłał Google', p: 'Otwórz maila i swoją wizytówkę. Zanotuj stan (zawieszona, wyłączona) i zasadę, którą Google wskazuje. Nie usuwaj wizytówki.', s: null },
      { h: 'Najpierw usuń przyczynę', p: 'Nazwa, adres, obszar działania, telefon, strona: wizytówka ma się zgadzać z prawdziwą firmą. Potem przestań ją zmieniać.', s: 'rules' as SrcId },
      { h: 'Zbierz pasujące dokumenty', p: 'Rejestracja, zezwolenie, list z HMRC, rachunek. Nazwa i adres muszą się zgadzać z wizytówką. Skany albo wyraźne zdjęcia.', s: 'fix' as SrcId },
      { h: 'Złóż jedno odwołanie', p: 'W narzędziu do odwołań potwierdź konto Google, wybierz wizytówkę i decyzję, dodaj dokumenty i krótkie wyjaśnienie (po angielsku), potem wyślij.', s: 'appeal' as SrcId, link: { t: 'Otwórz narzędzie do odwołań', href: APPEALS_TOOL } },
      { h: 'Poczekaj na maila', p: 'Google pisze, że rozpatrzenie odwołania i decyzja mogą potrwać do 5 dni roboczych. W tym czasie nie wysyłaj drugiego.', s: 'appeal' as SrcId },
      { h: 'Jeśli odwołanie odrzucą', p: 'Google pisze, że dodatkową weryfikację może przeprowadzić tylko wtedy, gdy prośba o przywrócenie zostanie odrzucona. Przeczytaj powód, popraw resztę i poproś o nią.', s: 'fix' as SrcId },
    ],
  },
  once: {
    eyebrow: 'Jedna zasada',
    before: 'Masz',
    strong: 'jedno odwołanie',
    after: 'na decyzję, więc najpierw popraw, potem udowodnij, a na końcu się odwołaj.',
    quote: 'Odwołanie można przesłać tylko raz.',
    dont: [
      { h: 'Nie zakładaj nowej wizytówki', p: 'Google pisze wprost: nie twórz nowego profilu dla tej samej firmy. Druga wizytówka łamie zasadę jednego profilu.' },
      { h: 'Nie wysyłaj drugiego odwołania', p: 'Drugie odwołanie w tej samej sprawie niczego nie przyspieszy.' },
      { h: 'Nie zmieniaj w kółko', p: 'Każda duża zmiana może wysłać wizytówkę do ponownej weryfikacji. Popraw raz i zostaw.' },
      { h: 'Nie usuwaj jej', p: 'Stracisz opinie i zdjęcia, dla których warto ją ratować.' },
    ],
  },
  evidence: {
    eyebrow: 'Dokumenty z UK',
    h2: 'Jakie brytyjskie dokumenty dołączyć do odwołania',
    lead: 'Google wymienia cztery rodzaje dowodów. Tak wyglądają one dla sole tradera i spółki Ltd w UK.',
    cols: ['Google prosi o', 'Spółka Ltd', 'Sole trader'],
  },
  service: {
    eyebrow: 'Albo zrobię to z Tobą',
    h2: `Naprawiam z Tobą za ${P.fee}, a płacisz tylko po przywróceniu`,
    lead: `Pracuję sam z ${BUSINESS.locality}, online z firmami z całej Wielkiej Brytanii. Rozmawiamy po polsku, a odwołanie piszę po angielsku. Google chce odwołania z konta, które jest właścicielem wizytówki, więc „Prześlij” klikasz Ty; wszystko przed tym przygotowuję ja.`,
    items: [
      { ic: 'search', h: 'Bezpłatna ocena', p: 'Przysyłasz maila od Google i link do wizytówki. W 24 godziny mówię uczciwie, czy odwołanie ma szansę. Jeśli nie ma, mówię to wprost.' },
      { ic: 'wrench', h: 'Poprawki na wizytówce', p: 'Nazwa, adres, obszar działania, kategorie, telefon i strona: mówię dokładnie, co zmienić, albo zmieniamy to razem.' },
      { ic: 'inbox', h: 'Odwołanie z właściwymi dowodami', p: 'Wybieram pasujące dokumenty, piszę wyjaśnienie po angielsku i prowadzę Cię przez narzędzie Google krok po kroku.' },
      { ic: 'check', h: 'Po przywróceniu', p: 'Sprawdzam, czy wizytówka jest w Mapach i czy opinie zostały, i zostawiam krótką listę tego, czego nie ruszać.' },
    ],
    pay: `${P.fee} jednorazowo, płatne dopiero wtedy, gdy Google przywróci wizytówkę. Jeśli zostanie zawieszona, nic nie płacisz. Nie jestem płatnikiem VAT, więc to cena końcowa.`,
    no: 'Nikt nie może obiecać decyzji Google, ja też nie. Jeśli ktoś „gwarantuje” przywrócenie, uważaj.',
  },
  market: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Ile biorą firmy w UK za przywrócenie wizytówki',
    lead: 'Samodzielne odwołanie kosztuje tylko czas. To publiczne ceny czterech brytyjskich firm, każda z linkiem do swojej strony.',
    cols: ['Kto', 'Cena', 'Gdy wizytówka nie wróci', 'Sprawdzone'],
    rows: [
      { k: 'Ty, przez narzędzie Google', v: '£0', n: '—', url: APPEALS_TOOL },
      { k: 'onebluepixel.co.uk', v: 'od £199', n: 'Najpierw bezpłatna ocena; gwarancji nie podają', url: 'https://onebluepixel.co.uk/services/google-business-profile/reinstatement/' },
      { k: 'onedigitalcreations.co.uk', v: 'od £250 + VAT', n: 'Brak zasad zwrotu na stronie', url: 'https://onedigitalcreations.co.uk/google-business-profile-suspended/' },
      { k: 'mishoplocal.co.uk', v: '£250 + VAT', n: 'Nie ma przywrócenia, nie ma opłaty', url: 'https://mishoplocal.co.uk/google-profile-suspended/' },
      { k: 'gbpresolve.co.uk', v: '£750–£1,250 (bez lokalu)', n: 'Bez gwarancji przywrócenia', url: 'https://gbpresolve.co.uk/' },
    ],
    me: { k: `${BUSINESS.shortName} (ja)`, v: P.fee, n: 'Nic nie płacisz' },
    note: 'Ceny ze stron tych firm, sprawdzone 8 grudnia 2026. „+ VAT” to dodatkowe 20%.',
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o zawieszoną wizytówkę',
    lead: 'O resztę zapytaj w formularzu poniżej. Odpowiadam w 24 godziny, po polsku.',
    items: [
      { q: 'Dlaczego Google zawiesił moją wizytówkę?', a: 'Najczęściej dlatego, że według Google łamie ona zasady: dodatkowe słowa w nazwie, skrytka albo wirtualne biuro jako adres, widoczny adres domowy przy firmie, która jeździ do klientów, obszar działania szerszy niż ok. 2 godziny jazdy albo druga wizytówka tej samej firmy. Czasem Google nie podaje żadnego powodu.' },
      { q: 'Jak długo trwa zawieszenie wizytówki Google?', a: 'Samo nie mija. Wizytówka jest zawieszona, dopóki Google nie przyjmie odwołania. Według Google rozpatrzenie odwołania i decyzja mogą potrwać do 5 dni roboczych.' },
      { q: 'Czy mogę po prostu założyć nową wizytówkę?', a: 'Nie. Google pisze wprost: nie twórz nowego profilu dla tej samej firmy. Druga wizytówka łamie zasadę jednego profilu i zwykle też kończy jako zawieszona.' },
      { q: 'Czym różni się wizytówka zawieszona od wyłączonej?', a: 'Google nie wyjaśnia tego dokładnie. Według Whitespark wyłączoną wizytówkę klienci nadal widzą, ale nie możesz jej edytować, a zawieszona znika z wyszukiwarki i Map. W obu przypadkach postępuje się tak samo: usuń przyczynę i złóż odwołanie.' },
      { q: 'Jakie dokumenty z UK przyjmuje Google?', a: 'Google wymienia dowód zarejestrowania firmy, zezwolenie na działalność, zaświadczenia podatkowe i rachunki za media, z taką samą nazwą i adresem jak na wizytówce. Dla spółki Ltd może to być certificate of incorporation z Companies House, a dla sole tradera list z HMRC, rejestracja branżowa (Gas Safe, NICEIC) i rachunek za media.' },
      { q: 'Co, jeśli odwołanie zostanie odrzucone?', a: 'Google pisze, że dodatkową weryfikację może przeprowadzić tylko wtedy, gdy prośba o przywrócenie zostanie odrzucona. Przeczytaj powód, popraw to, co zostało, i zbierz mocniejsze dokumenty, zanim o nią poprosisz.' },
      { q: 'Czy opinie wrócą?', a: 'Zwykle opinie i zdjęcia wracają razem z wizytówką, ale nie zawsze: Whitespark pisze, że opinie mogą przepaść nawet po przywróceniu. To kolejny powód, żeby nie usuwać zawieszonej wizytówki i nie zaczynać od zera.' },
      { q: 'Czy odwołanie musi być po angielsku?', a: 'Wizytówka i dokumenty Twojej firmy w UK są po angielsku, więc wyjaśnienie też piszę po angielsku, żeby wszystko do siebie pasowało. Ze mną rozmawiasz po polsku.' },
      { q: 'Ile kosztuje odzyskanie zawieszonej wizytówki w UK?', a: `Samodzielnie nic. Firmy w UK biorą od ok. £199 do £250 + VAT, a przy trudnych sprawach więcej. U mnie to ${P.fee}, płatne tylko wtedy, gdy Google przywróci wizytówkę.` },
      { q: 'Czy gwarantujesz przywrócenie?', a: 'Nie, i nikt uczciwy nie może, bo decyzję podejmuje Google. Obiecuję szczerą odpowiedź, czy warto się odwołać, i to, że nic nie płacisz, jeśli wizytówka nie wróci.' },
    ],
  },
  contact: {
    eyebrow: 'Bezpłatna ocena',
    h2: 'Przyślij swoją sprawę. Sprawdzę ją za darmo.',
    lead: `Wklej, co napisał Google, i link do wizytówki. W 24 godziny powiem Ci po polsku, co najpewniej było przyczyną i czy odwołanie ma szansę. Jeśli działamy, to ${P.fee}, płatne tylko po przywróceniu.`,
    ticks: ['Odpowiedź w 24 godziny', `${P.fee}, tylko po przywróceniu`, 'Po polsku'],
    title: 'Twoja zawieszona wizytówka',
    reply: 'Odpowiedź w 24 godziny',
    legend: 'Co się stało?',
    needs: [
      { v: 'gbp', t: 'Wizytówka zawieszona' },
      { v: 'gbp', t: 'Wizytówka wyłączona' },
      { v: 'other', t: 'Mam pytanie' },
    ],
    trade: 'Nazwa firmy i miejscowość',
    tradePh: 'np. Nowak Plumbing, Poole',
    msg: 'Co napisał Google',
    msgPh: 'Wklej maila albo powód widoczny na wizytówce',
    send: 'Wyślij do bezpłatnej oceny',
  },
  cta: 'Bezpłatna ocena',
  links: {
    gbp: 'Wizytówka Google', tradesmenPl: 'Strony dla fachowców', webDesign: 'Tworzenie stron internetowych',
    pricing: 'Cennik', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki współpracy',
  },
  footerDesc: TM.footerDesc,
};

const UI = {
  source: 'Źródło', googleWords: 'Słowa Google', payTag: 'tylko po przywróceniu', checkedShort: '8.12.2026', dateLocale: 'pl-PL',
  ck: { kind: { sole: 'sole trader', ltd: 'spółka Ltd' }, where: { travel: 'jeździ do klientów', premises: 'klienci przychodzą' }, head: 'Sprawdzian', ticked: 'Zaznaczone' },
  trading: (name: string, full: string) => `Firmę ${name} prowadzi ${full} (sole trader).`,
};

export const PL = { ...GS, src: SRC, triggers: TRIGGERS, docs: EVIDENCE, ui: UI };
