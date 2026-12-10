// Wszystkie słowa strony /pl/ile-kosztuje-checkatrade/ (polska para dla /checkatrade-cost/), dla polskich fachowców
// w UK. Pisane osobno po polsku, nie tłumaczone. Liczby Checkatrade wspólne z checkatrade-cost.ts (CK), sprawdzone
// na stronach Checkatrade 10.12.2026.
// Popyt: Porter bez kredytów 10.12.2026, więc bez świeżego badania polskich fraz. Z dotychczasowych danych (Porter,
// UK, pl, 8.12) polskie frazy o platformach i wizytówce w UK to ok. 10 na miesiąc na frazę. Strona pracuje głównie
// na AI (pytania po polsku o Checkatrade) i linki wewnętrzne. Do sprawdzenia w Porterze, gdy wrócą kredyty:
// „ile kosztuje checkatrade”, „checkatrade cena”, „checkatrade opinie”, „checkatrade czy warto”, „checkatrade umowa”.
import { BUSINESS } from './business';
import { FACHOWCY } from './trades-pl';
import { CK, CHECKED_PL, MINE, P_CK as P } from './checkatrade-cost';
import { gbp } from './pricing';

const SRC = {
  pricing: { name: 'Checkatrade: cennik członkostwa (join.checkatrade.com/pricing)', short: 'Cennik Checkatrade', url: 'https://join.checkatrade.com/pricing' },
  sponsored: { name: 'Checkatrade: Sponsored Listings', short: 'Checkatrade', url: 'https://join.checkatrade.com/sponsored-listings' },
  terms: { name: 'Checkatrade Master Service Terms (ostatnia zmiana 13 października 2026)', short: 'Warunki Checkatrade', url: 'https://www.checkatrade.com/master-service-terms' },
  rated: { name: 'Rated People, 17 września 2026: Rated People joins Checkatrade Group', short: 'Rated People', url: 'https://www.ratedpeople.com/blog/rated-people-joins-checkatrade-group' },
  bark: { name: 'Pomoc Bark: What is a credit and how much does it cost?', short: 'Pomoc Bark', url: 'https://help.bark.com/hc/en-gb/articles/13346288068892-What-is-a-credit-and-how-much-does-it-cost' },
  mybuilder: { name: 'MyBuilder Trade support (kopia archiwalna, październik 2023)', short: 'MyBuilder (archiwum)', url: 'https://web.archive.org/web/20231004000209/https://www.mybuilder.com/help/faq-finding-work' },
  google: { name: 'Pomoc Profilu Firmy w Google: dodawanie lub przejmowanie profilu', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/2911778?hl=pl' },
} as const;
type SrcId = keyof typeof SRC;
const rok = (m: number) => gbp(m * 12);

const CT = {
  meta: {
    title: 'Ile kosztuje Checkatrade? Ceny i umowa w 2026 (UK)',
    description: 'Checkatrade kosztuje £0, £30 albo od £59 miesięcznie, na 12 miesięcy z automatycznym przedłużeniem. Ceny, haczyki w umowie i tańsze wyjścia.',
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Start', here: 'Ile kosztuje Checkatrade' },
  updated: `Sprawdzone u Checkatrade, ${CHECKED_PL}`,
  hero: {
    pre: 'Ceny dla fachowców w UK',
    h1: ['Ile', 'kosztuje', 'Checkatrade', 'w', '2026?'],
    mark: 2,
    answer: `Checkatrade ma trzy plany. Free za £0 daje profil, na którym zbierasz opinie. Approved kosztuje £${CK.approved} miesięcznie i dodaje znaczek Checkatrade oraz wpis w katalogu. Growth zaczyna się od £${CK.growthFrom} miesięcznie, a cenę ustala Checkatrade według branży, rejonu i liczby zleceń, jakie chcesz dostawać; w zamian masz rezerwacje prosto z wyszukiwarki i £100–£200 kredytu na wyższą pozycję. Płatne plany to umowa na ${CK.months} miesięcy, która sama się przedłuża, jeśli nie zadzwonisz. Reklama (sponsored listings) to osobny koszt, od £${CK.sponsoredFrom} miesięcznie. Cennik nie mówi, czy ceny są z VAT. Płatny rok to więc co najmniej ${rok(CK.approved)}, zanim wydasz cokolwiek na reklamę.`,
    cta1: 'Policz koszt jednego zlecenia',
    cta2: 'Przeczytaj, co jest w umowie',
  },
  facts: [
    { n: '£0', k: 'Free: profil i opinie' },
    { n: `£${CK.approved}`, k: 'miesięcznie, Approved' },
    { n: `£${CK.growthFrom}+`, k: 'miesięcznie, Growth' },
  ],
  bill: {
    label: 'Rok na Checkatrade, w ich liczbach',
    rows: [
      { k: 'Approved', d: `£${CK.approved} × 12 miesięcy`, v: rok(CK.approved) },
      { k: 'Growth, cena wejściowa', d: `od £${CK.growthFrom} × 12 miesięcy`, v: `${rok(CK.growthFrom)}+` },
      { k: 'Sponsored listings', d: `od £${CK.sponsoredFrom} miesięcznie, osobno`, v: `${rok(CK.sponsoredFrom)}+` },
      { k: 'Gdy nie przejdziesz weryfikacji', d: 'opłata za wniosek, bez zwrotu', v: `£${CK.appFee} + VAT` },
    ],
    total: { k: 'Umowa', v: `${CK.months} miesięcy, przedłuża się sama` },
    note: 'Ceny opublikowane przez Checkatrade w cenniku, na stronie reklam i w warunkach. Cenę planu Growth Checkatrade podaje indywidualnie.',
  },
  strip: ['Free £0', `Approved £${CK.approved}/mies.`, `Growth od £${CK.growthFrom}/mies.`, `Reklama od £${CK.sponsoredFrom}/mies.`, 'Umowa na 12 miesięcy', 'Automatyczne przedłużenie', 'Rezygnacja przez telefon', `£${CK.appFee} za wniosek`],
  plans: {
    eyebrow: 'Plany',
    h2: 'Cennik Checkatrade dla fachowców w 2026',
    lead: 'Wszystko, co Checkatrade publikuje o cenach, w jednej tabeli. Growth nie ma stałej ceny: Checkatrade wycenia go dla Twojej branży, kodów pocztowych i liczby zleceń, jakie chcesz dostać w roku.',
    cols: ['Plan', 'Cena', 'Co dostajesz', 'Umowa'],
    rows: [
      { k: 'Free', b: '£0', m: 'Profil, który możesz wysłać klientom, zbieranie i pokazywanie opinii.', w: 'Bez płatnej umowy', s: 'pricing' as SrcId },
      { k: 'Approved', b: `£${CK.approved} miesięcznie`, m: 'Znaczek Checkatrade, prośby o opinię jednym kliknięciem, narzędzia do zleceń i wycen, wpis w katalogu.', w: `${CK.months} miesięcy, przedłuża się sama`, s: 'pricing' as SrcId },
      { k: 'Growth', b: `Od £${CK.growthFrom} miesięcznie`, m: 'To, co w Approved, plus rezerwacje z wyszukiwarki i profilu, £100–£200 kredytu na wyższą pozycję, Checkatrade Pay (prowizja 1,29–1,79%) i statystyki profilu.', w: `${CK.months} miesięcy, przedłuża się sama`, s: 'pricing' as SrcId },
      { k: 'Sponsored listings', b: `Od £${CK.sponsoredFrom} miesięcznie`, m: 'Płacisz za kliknięcia, żeby być wyżej w wynikach. Sam ustawiasz budżet; kampania staje, gdy się skończy. Najpierw musisz dołączyć i przejść weryfikację.', w: 'Bez długiej umowy', s: 'sponsored' as SrcId },
    ],
    note: `Checkatrade nie pisze, czy ceny członkostwa są z VAT; jedyna wzmianka o VAT dotyczy opłaty £${CK.appFee} za wniosek („excluding VAT”). Promocje na start (pierwszy miesiąc gratis, pół ceny przez kilka miesięcy) często się zmieniają, więc je pomijam.`,
  },
  calc: {
    eyebrow: 'Koszt zlecenia',
    h2: 'Ile zapłacisz Checkatrade za jedno zdobyte zlecenie?',
    lead: 'Sama opłata miesięczna mówi połowę prawdy. Wybierz plan, reklamę i liczbę zleceń, które realnie z tego zdobędziesz, a zobaczysz koszt jednego zlecenia i to, do czego się zobowiązujesz.',
    h3: 'Twój rok na Checkatrade',
    planLabel: 'Plan',
    plans: { free: 'Free', approved: `Approved · £${CK.approved}`, growth: 'Growth' },
    growthLabel: 'Twoja wycena Growth',
    growthNote: `od £${CK.growthFrom}`,
    adsLabel: 'Reklama (sponsored) miesięcznie',
    adsNote: 'opcjonalnie',
    adsOff: 'Reklama wymaga płatnego członkostwa po weryfikacji.',
    jobsLabel: 'Zlecenia z Checkatrade miesięcznie',
    perMonth: 'miesięcznie',
    out: {
      k: 'Rok na Checkatrade',
      perJob: 'Koszt jednego zlecenia',
      locked: 'Zobowiązanie na 12 miesięcy',
      ads: 'W tym reklama',
      mine: 'Moja strona + wizytówka Google, 1. rok',
      none: 'brak',
      free: 'Plan Free: £0. Zbierasz opinie, ale płatne funkcje są wyłączone.',
    },
    note: 'Reklama nie ma długiej umowy, więc nie wliczam jej do zobowiązania na 12 miesięcy. Twoje liczby nie wychodzą z tej strony.',
    mineNote: `Mój plan Start ze stroną: ${P.monthly} miesięcznie, ${P.startPl}, minimum ${MINE.min} miesięcy, bez VAT. Albo ${P.website} jednorazowo.`,
    send: 'Zapytaj, ile wyszłoby u Ciebie',
  },
  terms: {
    eyebrow: 'Drobny druk',
    before: 'Checkatrade to',
    strong: 'umowa na 12 miesięcy,',
    after: 'która sama się przedłuża, jeśli nie zadzwonisz.',
    quote: 'the Agreement will automatically renew for a further period equivalent to the Agreement Term',
    items: [
      { h: `${CK.coolingDays} dni robocze na zmianę zdania`, p: 'Bez kosztów zrezygnujesz w ciągu dwóch dni roboczych od daty startu z maila potwierdzającego. Potem obowiązuje Cię cały okres umowy.', c: 'Klauzula 8' },
      { h: 'Przedłużenie zatrzymasz tylko telefonem', p: `Może to zrobić wyłącznie właściciel firmy, dzwoniąc pod 0333 014 6190, nie wcześniej niż ${CK.renewWindow} dni przed datą odnowienia. Checkatrade pisze, że mailem się nie da.`, c: 'Klauzula 10(a)' },
      { h: 'Przy odnowieniu cena może wzrosnąć', p: `Checkatrade może podnieść opłaty w dniu odnowienia, uprzedzając co najmniej ${CK.priceNotice} dni wcześniej.`, c: 'Klauzula 10(c)' },
      { h: 'Anulowanie Direct Debit nie kończy umowy', p: 'Zatrzymanie płatności w banku to nie jest skuteczne wypowiedzenie: dalej odpowiadasz za opłaty do końca okresu.', c: 'Klauzula 32' },
      { h: 'Opłaty nie podlegają zwrotowi', p: 'Zapłaconych opłat Checkatrade nie zwraca, chyba że umowa mówi inaczej, np. proporcjonalny zwrot, gdy umowa kończy się z określonych powodów po ich stronie.', c: 'Klauzule 41, 68' },
      { h: `£${CK.appFee} + VAT, gdy nie przejdziesz weryfikacji`, p: 'Opłata za wniosek jest bezzwrotna. Jeśli nie przejdziesz sprawdzenia, Checkatrade nie zwraca wpłaconych opłat.', c: 'Klauzula 17' },
    ],
    note: 'Na podstawie Master Service Terms Checkatrade. To proste streszczenie, nie porada prawna: okres i daty Twojej umowy są w mailu potwierdzającym.',
  },
  worth: {
    eyebrow: 'Czy warto?',
    h2: 'Czy Checkatrade się opłaca? Zależy od trzech rzeczy',
    lead: 'Jednym fachowcom Checkatrade przynosi zlecenia, innym kosztuje więcej, niż daje. Odpowiedz sobie szczerze, zanim podpiszesz na rok.',
    yes: {
      h: 'Może się opłacać, gdy',
      items: [
        'Twoi klienci szukają najpierw na Checkatrade, jak wielu Brytyjczyków przy większych pracach.',
        'Nie masz jeszcze opinii, a znaczek pomoże zdobyć pierwsze zlecenia.',
        'Jedno dodatkowe zlecenie w miesiącu kilka razy pokrywa opłatę.',
        'Odpisujesz szybko, bo zlecenie zwykle bierze ten, kto odezwie się pierwszy.',
      ],
    },
    no: {
      h: 'Często się nie opłaca, gdy',
      items: [
        'Masz dość pracy z polecenia i z Google.',
        'Twoje zlecenia są małe, więc koszt jednego zjada zarobek.',
        'W ciągu dnia nie odbierasz telefonu, więc zapytania stygną.',
        'Chcesz opinii i klientów, którzy zostaną z Tobą, gdy odejdziesz.',
      ],
    },
    test: 'Prosty test: podziel roczny koszt przez zlecenia, które naprawdę z tego masz. Jeśli wynik jest wyższy, niż chętnie zapłaciłbyś za klienta, zadzwoń i zatrzymaj przedłużenie na czas.',
  },
  alt: {
    eyebrow: 'Alternatywy',
    h2: 'Alternatywy dla Checkatrade i ich ceny',
    lead: 'Inne sposoby, w jakie fachowcy w UK zdobywają zlecenia w sieci, z cenami, które każda firma publikuje. Katalog wynajmuje Ci klientów; własna strona i wizytówka Google zostają Twoje.',
    cols: ['Co', 'Jak płacisz', 'Cena', 'Co zostaje Twoje'],
    rows: [
      { k: 'Checkatrade', b: 'Abonament', p: `£0, £${CK.approved} albo od £${CK.growthFrom} miesięcznie`, o: 'Opinie zostają na Checkatrade', s: 'pricing' as SrcId },
      { k: 'Rated People', b: 'Teraz część Checkatrade Group', p: `Zlecenia tylko z członkostwem Checkatrade, od £${CK.approved} miesięcznie`, o: 'Stare członkostwa skończyły się we wrześniu 2026', s: 'rated' as SrcId },
      { k: 'MyBuilder', b: 'Opłata, gdy klient doda Cię do krótkiej listy', p: 'Cena za zlecenie zależy od wielkości pracy, widać ją przed zgłoszeniem', o: 'Opinie zostają na MyBuilder', s: 'mybuilder' as SrcId },
      { k: 'Bark', b: 'Kredyty za kontakt z klientem', p: '£1,80 za kredyt + VAT; liczba kredytów zależy od zlecenia', o: 'Opinie zostają na Bark', s: 'bark' as SrcId },
      { k: 'Wizytówka Google', b: 'Za darmo', p: '£0', o: 'Twoje opinie, Twój numer, Twoje miejsce w Mapach', s: 'google' as SrcId },
    ],
    me: { k: 'Własna strona', b: 'Jednorazowo albo w abonamencie', p: `${P.website} jednorazowo albo ${P.monthly} miesięcznie u mnie`, o: 'Twoja domena, Twoi klienci, bez dzielenia się zleceniem' },
    note: `Ceny ze stron samych firm, sprawdzone ${CHECKED_PL}. MyBuilder nie publikuje już opłat na otwartej stronie pomocy, więc wiersz opiera się na ostatniej publicznej wersji.`,
  },
  own: {
    eyebrow: 'Jedno i drugie',
    h2: 'Nie musisz wybierać: swoje miej na własność, resztę wynajmuj',
    lead: 'Wielu fachowców zostaje na Checkatrade przez rok, a w tym czasie buduje coś swojego. Przy odnowieniu decydują na prawdziwych liczbach.',
    items: [
      { ic: 'pin', h: 'Najpierw wizytówka Google', p: 'Jest za darmo, pokazuje Cię w Mapach, gdy ktoś szuka Twojej branży w Twoim mieście, a opinie zebrane tam zostają Twoje.', link: 'getOnGoogle' },
      { ic: 'globe', h: 'Strona na własnej domenie', p: `To ją cytują Google i asystenci AI, gdy ktoś pyta, do kogo zadzwonić. U mnie ${P.website} jednorazowo albo ${P.monthly} miesięcznie z hostingiem i poprawkami.`, link: 'pricing' },
      { ic: 'star', h: 'Opinie tam, gdzie są Twoje', p: 'Wysyłaj każdemu klientowi link do opinii w Google. Jeśli kiedyś odejdziesz z katalogu, one zostaną.', link: 'gbp' },
      { ic: 'bars', h: 'Licz, skąd są zlecenia', p: 'Przez trzy miesiące pytaj każdego nowego klienta, skąd o Tobie wie. Wtedy decyzja przy odnowieniu jest prosta.' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o koszt Checkatrade',
    lead: 'Coś jeszcze? Napisz w formularzu poniżej. Odpowiadam w ciągu 24 godzin, po polsku.',
    items: [
      { q: 'Ile kosztuje Checkatrade miesięcznie?', a: `Plan Free kosztuje £0, Approved £${CK.approved} miesięcznie, a Growth od £${CK.growthFrom} miesięcznie, zależnie od branży, rejonu i liczby zleceń. Reklama (sponsored listings) to osobno od £${CK.sponsoredFrom} miesięcznie. Cennik nie mówi, czy ceny są z VAT.` },
      { q: 'Ile kosztuje Checkatrade za rok?', a: `Approved to ${rok(CK.approved)} rocznie, a Growth co najmniej ${rok(CK.growthFrom)}, bez reklamy. Płatne plany to umowy na 12 miesięcy, więc tyle wynosi minimum, do którego się zobowiązujesz.` },
      { q: 'Czy za wejście do Checkatrade jest opłata?', a: `Warunki Checkatrade przewidują opłatę za wniosek £${CK.appFee} bez VAT, bezzwrotną, i mówią, że opłaty nie są zwracane, jeśli nie przejdziesz weryfikacji. Sprawdź w swoich warunkach przy rejestracji, czy dotyczy Ciebie.` },
      { q: 'Czy Checkatrade się opłaca?', a: 'Może, jeśli Twoi klienci szukają tam najpierw, nie masz jeszcze opinii, a jedno dodatkowe zlecenie w miesiącu pokrywa opłatę. Często nie, jeśli masz dość pracy, robisz małe zlecenia albo nie odbierasz szybko. Podziel roczny koszt przez zlecenia, które naprawdę z tego masz.' },
      { q: 'Jak zrezygnować z Checkatrade?', a: 'W ciągu dwóch dni roboczych od startu zrezygnujesz bez kosztów. Potem płatny plan trwa do końca okresu i sam się przedłuża. Przedłużenie zatrzymuje właściciel firmy telefonicznie pod 0333 014 6190, nie wcześniej niż 35 dni przed odnowieniem; mail się nie liczy.' },
      { q: 'Co się stanie, gdy anuluję Direct Debit do Checkatrade?', a: 'Według warunków Checkatrade anulowanie Direct Debit nie jest skutecznym wypowiedzeniem umowy i dalej odpowiadasz za opłaty do końca okresu.' },
      { q: 'Czy Rated People należy teraz do Checkatrade?', a: `Tak. Checkatrade Group przejęła markę i stronę Rated People we wrześniu 2026. Rated People pisze, że wcześniejsze członkostwa się skończyły, a fachowcy, którzy chcą ich zleceń, dołączają do Checkatrade, od £${CK.approved} miesięcznie.` },
      { q: 'Co zamiast Checkatrade?', a: `Inne serwisy ze zleceniami (MyBuilder pobiera opłatę za krótką listę, Bark za kredyty po £1,80 + VAT), darmowa wizytówka Google i własna strona. Katalog wynajmuje Ci klientów, a własna strona i opinie w Google zostają Twoje. U mnie strona kosztuje ${P.website} jednorazowo albo ${P.monthly} miesięcznie.` },
      { q: 'Czy Checkatrade dla polskiej firmy w UK to dobry pomysł?', a: 'Działa tak samo jak dla każdej firmy w UK: weryfikacja, opinie po angielsku i umowa na rok. Jeśli angielski w rozmowie z Checkatrade to problem, pamiętaj, że rezygnacja jest tylko telefoniczna. Własną stronę i wizytówkę mogę ustawić z Tobą po polsku.' },
    ],
  },
  contact: {
    ...FACHOWCY.contact,
    eyebrow: 'Bezpłatne porównanie',
    h2: 'Myślisz o Checkatrade? Najpierw policz.',
    lead: 'Napisz, jaka branża, jakie miasto i ile zaproponował Ci Checkatrade. W ciągu 24 godzin dostaniesz uczciwe porównanie: co daje ten rok na Checkatrade, a ile kosztowałaby własna strona i wizytówka Google. Za darmo, po polsku, a jeśli Checkatrade wyjdzie lepiej, powiem Ci to.',
    ticks: ['Odpowiedź w ciągu 24 godzin', 'Za darmo i szczerze', 'Po polsku'],
    title: 'Twoje porównanie',
    legend: 'Gdzie jesteś teraz?',
    needs: [
      { v: 'website', t: 'Myślę o Checkatrade' },
      { v: 'website', t: 'Jestem na Checkatrade' },
      { v: 'gbp', t: 'Wolę zacząć od Google' },
      { v: 'other', t: 'Pytanie' },
    ],
    trade: 'Branża i miasto',
    tradePh: 'np. elektryk, Southampton',
    msg: 'Twoja wycena albo rachunek z Checkatrade',
    msgPh: 'np. Growth, £89 miesięcznie, odnowienie w marcu',
    send: 'Wyślij po porównanie',
  },
  cta: 'Bezpłatne porównanie',
  links: {
    payMonthly: 'Strona w abonamencie', gbp: 'Wizytówka Google', getOnGoogle: 'Jak dodać firmę do Google', tradesmenPl: 'Strony dla fachowców',
    webDesign: 'Strony internetowe', pricing: 'Cennik', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki',
  },
  footerDesc: FACHOWCY.footerDesc,
};

const UI = {
  source: 'Źródło', sources: 'Źródła', dateLocale: 'pl-PL', termsWords: 'Słowa z warunków Checkatrade',
  ck: { head: 'Kalkulator', plan: 'Plan', fee: 'opłata miesięczna', ads: 'reklama', jobs: 'zleceń miesięcznie', year: 'rok', perJob: 'za zlecenie' },
  trading: (name: string, full: string) => `Firmę ${name} prowadzi ${full} (sole trader).`,
};

export const PL = { ...CT, src: SRC, ui: UI, owner: BUSINESS.firstName };
