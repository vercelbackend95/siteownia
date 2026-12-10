// Wszystkie słowa strony /pl/jak-dodac-firme-do-google/ (polska para dla /how-to-get-your-business-on-google/).
// Pisane osobno po polsku, dla polskich firm w UK. Cytaty z pomocy Google hl=pl.
// Frazy (Porter, 8.12.2026, osobny research po polsku, nie tłumaczenie):
// UK, język polski: „google moja firma” 50, „wizytówka google” 40 (te dwie celuje /pl/wizytowka-google/, tu tylko
// wzmianka), „jak dodać firmę do google” 10, „dodaj firmę do google” 10, „profil firmy w google” 10, „wizytówka google
// jak założyć” 10, „weryfikacja wizytówki google” 10. Polska (jak Polacy formułują): „jak dodać firmę do google” 210,
// „jak założyć wizytówkę google” 390, „dodanie firmy do google” 40, „jak dodać firmę do map google” 30.
// Główna fraza: „jak dodać firmę do Google”; poboczne: „mapy Google”, „profil firmy”, „Google Moja Firma” (stara nazwa).
import { BUSINESS } from './business';
import { FACHOWCY } from './trades-pl';
import { ADD_URL, CHECKED_PL, P } from './get-on-google';
import { START } from './pricing';

const SRC = {
  add: { name: 'Pomoc Google: Dodawanie lub rejestrowanie Profilu Firmy', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/2911778?hl=pl' },
  verify: { name: 'Pomoc Google: Weryfikacja firmy w Google', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/7107242?hl=pl' },
  elig: { name: 'Pomoc Google: Wytyczne dotyczące kwalifikowania się firm i własności', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/13763036?hl=pl' },
  area: { name: 'Pomoc Google: Zarządzanie obszarem działalności', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/9157481?hl=pl' },
  eligEn: { name: 'Google Business Profile Help: Business eligibility and ownership guidelines', short: 'Google Help (EN)', url: 'https://support.google.com/business/answer/13763036?hl=en-GB' },
  rules: { name: 'Pomoc Google: Wskazówki dotyczące prezentowania firmy w Google', short: 'Zasady Google', url: 'https://support.google.com/business/answer/3038177?hl=pl' },
} as const;

const PATH = {
  q: {
    listing: { label: 'Czy Twoja firma jest już w Mapach Google?', opts: { none: 'Nie', unclaimed: 'Tak, nieprzejęta', other: 'Tak, prowadzi ją ktoś inny' } },
    serve: { label: 'Gdzie pracujesz?', opts: { travel: 'Jeżdżę do klientów', premises: 'Klienci przychodzą do mnie', both: 'Jedno i drugie' } },
    base: { label: 'Skąd działasz?', opts: { home: 'Z domu', site: 'Z warsztatu, sklepu, biura' } },
  },
  steps: {
    none: ['Wejdź na business.google.com/add i zaloguj się kontem Google, które ma być właścicielem profilu.', 'Wpisz prawdziwą nazwę firmy, dokładnie jak na vanie i fakturach, i wybierz główną kategorię, pod którą jest większość pracy (np. Plumber, Electrician).'],
    unclaimed: ['Znajdź wizytówkę w Mapach Google i wybierz „Zgłoś prawo do tej firmy”, potem „Zarządzaj”.', 'Przed weryfikacją sprawdź nazwę, kategorię i telefon, żeby zgadzały się z firmą.'],
    other: ['Nie zakładaj drugiego profilu. Na wizytówce wybierz „Zgłoś prawo do tej firmy” i poproś o dostęp: obecny właściciel dostanie maila.', 'Jeśli założył ją dawny grafik albo wspólnik, poproś go, żeby dodał Cię jako właściciela. To szybsze niż czekanie.'],
    travel: ['Na pytanie, czy klienci odwiedzają Twój adres, odpowiedz „nie”. Wpisz miejscowości albo kody pocztowe, które obsługujesz: do 20, w promieniu ok. dwóch godzin jazdy.'],
    premises: ['Podaj pełny adres, pod który przychodzą klienci, i ustaw pinezkę na drzwiach, a nie na środku ulicy.'],
    both: ['Pokaż adres, pod który przychodzą klienci, a miejscowości, do których jeździsz, dodaj jako obszar działalności (do ok. dwóch godzin jazdy).'],
    home: ['Adres domowy służy do weryfikacji, ale zostaje ukryty, jeśli klienci do Ciebie nie przychodzą.'],
    site: ['Powieś szyld z nazwą firmy: Google może poprosić, żeby go pokazać.'],
    end: ['Zweryfikuj profil metodą, którą zaproponuje Google. Potem dodaj godziny, usługi, zdjęcia prawdziwych prac i stronę internetową.'],
  },
  film: {
    h: 'Jeśli Google poprosi o nagranie, pokaż',
    home: ['Tabliczkę z nazwą ulicy, potem van z nazwą firmy', 'Narzędzia albo materiały, w jednym ujęciu', 'Dowód, że prowadzisz firmę: fakturę, kartę uprawnień, otwarte konto Google na telefonie'],
    site: ['Ulicę, potem szyld nad drzwiami', 'Wnętrze: warsztat, ladę albo biurko', 'Dowód, że prowadzisz firmę: klucze otwierające drzwi, fakturę, kartę uprawnień'],
  },
  ready: { h: 'Przygotuj', items: ['Konto Google, które zostanie z Tobą (nie pracownika)', 'Nazwę firmy dokładnie jak na fakturach', 'Numer, który odbierasz', 'Miejscowości, które obsługujesz', '3–5 zdjęć prawdziwych prac'] },
  out: { h: 'Twoje kroki', send: 'Wyślij mi to, założę profil' },
};

const GG = {
  meta: {
    title: 'Jak dodać firmę do Google w UK (krok po kroku)',
    description: `Jak dodać firmę do Google i Map Google w UK: profil firmy, obszar działalności, weryfikacja. Krok po kroku po polsku, albo założę go za Ciebie za ${P.listing}.`,
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Start', here: 'Jak dodać firmę do Google' },
  updated: `Sprawdzone z pomocą Google ${CHECKED_PL}`,
  hero: {
    pre: 'Firma w Mapach Google, UK',
    h1: ['Jak', 'dodać', 'firmę', 'do', 'Google', 'w', 'UK'],
    mark: 1,
    answer: `Dodanie firmy do Google jest darmowe: zakładasz albo przejmujesz Profil Firmy w Google (dawniej Google Moja Firma) na business.google.com/add, wybierasz kategorię, podajesz adres albo miejscowości, które obsługujesz, i potwierdzasz, że prowadzisz firmę. Google pisze, że sprawdzenie weryfikacji trwa do pięciu dni roboczych. Potem profil może pojawiać się w Mapach Google i w wynikach z mapą w wyszukiwarce. Warunek: musisz spotykać klientów osobiście, u siebie albo u nich. Albo założę go z Tobą za ${P.listing}, jednorazowo.`,
    cta1: 'Sprawdź swoje kroki',
    cta2: `Załóż za mnie, ${P.listing}`,
  },
  facts: [
    { n: '£0', k: 'za obecność w Mapach Google' },
    { n: '5 dni', k: 'roboczych, maksymalnie, na sprawdzenie weryfikacji' },
    { n: '20', k: 'obszarów działalności, maksymalnie' },
  ],
  card: {
    label: 'Przykład · elektryk z Poole',
    biz: 'Example Electrical',
    status: [
      { k: 'Profil założony', d: 'Nazwa, kategoria „Electrician”, 12 miejscowości' },
      { k: 'Weryfikacja nagraniem', d: 'Ulica, van, narzędzia i faktura, w jednym ujęciu' },
      { k: 'W Mapach Google', d: 'Adres ukryty, widać obszar i telefon' },
    ],
    note: 'Przykład pokazujący kroki, nie prawdziwy klient.',
  },
  strip: ['Profil Firmy w Google', 'Mapy Google', 'Weryfikacja', 'Obszar działalności', 'Kategorie', 'Zdjęcia', 'Opinie', 'Bing Places', 'Apple Business Connect'],
  path: {
    eyebrow: 'Twoja sytuacja',
    h2: 'Twoja droga do Google w trzech pytaniach',
    lead: 'Odpowiedz na trzy pytania. Dostaniesz kroki dla swojej sytuacji, listę rzeczy do przygotowania i to, co nagrać, jeśli Google poprosi o wideo. Nic nie wychodzi poza tę stronę.',
  },
  steps: {
    eyebrow: 'Krok po kroku',
    h2: 'Jak dodać firmę do Map Google',
    items: [
      { h: 'Sprawdź, czy się kwalifikujesz', p: 'Google wymaga, żeby firma spotykała klientów osobiście w podanych godzinach (u siebie albo u nich). Fachowcy, którzy jeżdżą do klientów, się kwalifikują; firmy działające tylko online nie.', s: 'elig' },
      { h: 'Dodaj albo przejmij profil', p: 'Wejdź na business.google.com/add i idź za instrukcjami. Jeśli wizytówka już istnieje, znajdź ją w Mapach i wybierz „Zgłoś prawo do tej firmy”.', s: 'add', link: { t: 'Dodaj firmę', href: ADD_URL } },
      { h: 'Nazwa i kategoria', p: 'Prawdziwa nazwa firmy, bez dopisków. Główna kategoria to branża, pod którą jest większość Twojej pracy. Interfejs bywa po angielsku: Plumber, Electrician, Roofer.', s: 'rules' },
      { h: 'Adres albo obszar działalności', p: 'Jeśli klienci do Ciebie nie przychodzą, usuń adres i wpisz do 20 miejscowości albo kodów pocztowych, w promieniu ok. dwóch godzin jazdy.', s: 'area' },
      { h: 'Weryfikacja', p: 'Metodę wybiera Google: telefon, SMS, e-mail, wideo albo kartka pocztowa. Google pisze, że sprawdzenie trwa do pięciu dni roboczych, a większość kartek dochodzi w ciągu 14 dni.', s: 'verify' },
      { h: 'Uzupełnij profil', p: 'Godziny, usługi z krótkim opisem, zdjęcia prawdziwych prac, strona internetowa i opis. Potem poproś pierwszych klientów o opinie.', s: null },
    ],
  },
  once: {
    eyebrow: 'Najważniejsza zasada',
    before: 'Obecność w Google jest darmowa.',
    strong: 'Błędy',
    after: 'kosztują: zawieszony albo niewidoczny profil.',
    quote: 'To qualify for a Business Profile, a business must make in-person contact with customers during its stated hours.',
    quoteSrc: 'eligEn', quoteNote: 'cytat z angielskiej wersji pomocy, nowszej niż polska',
    dont: [
      { h: 'Nie dopisuj nic do nazwy', p: 'Bez miast, usług i „24/7” w nazwie. To najczęstszy powód zawieszenia.' },
      { h: 'Nie używaj wirtualnego biura', p: 'Google nie przyjmuje skrytek pocztowych. Podaj miejsce, z którego naprawdę pracujesz, ukryte, jeśli klienci nie przychodzą.' },
      { h: 'Nie zakładaj drugiego profilu', p: 'Jeśli wizytówka już jest, przejmij ją. Dwa profile jednej firmy łamią zasady.' },
      { h: 'Nie pokazuj adresu domowego', p: 'Jeśli jeździsz do klientów, ukryj go i wpisz obszar działalności. Tak jest bezpieczniej i tak mówią zasady.' },
    ],
  },
  where: {
    eyebrow: 'Gdzie Cię widać',
    h2: 'Profil Google daje Ci miejsce na mapie. Nie wszędzie indziej.',
    lead: '„Być w Google” to cztery różne miejsca. Każde wymaga czegoś innego, a tylko jedno daje sam profil.',
    cols: ['Gdzie', 'Czego potrzebujesz', 'Jak długo'],
    rows: [
      { k: 'Mapy Google', v: 'Zweryfikowany Profil Firmy', t: 'Kilka dni po weryfikacji' },
      { k: 'Wyniki z mapą w wyszukiwarce', v: 'Ten sam profil, z dobrą kategorią, opiniami i obszarem', t: 'Tygodnie do miesięcy, zależnie od okolicy i konkurencji' },
      { k: 'Zwykłe wyniki wyszukiwarki', v: 'Strona internetowa z podstroną dla każdej usługi i okolicy', t: 'Miesiące, rośnie z czasem' },
      { k: 'ChatGPT, Gemini i inne AI', v: 'Strona z jasnymi faktami, do tego profil i opinie', t: 'Miesiące; nikt tego nie kontroluje' },
    ],
    note: 'Nikt nie obieca Ci pozycji w Google, ja też nie. Liczy się odległość od szukającego, a tej nie da się zmienić.',
  },
  cost: {
    eyebrow: 'Ile to kosztuje',
    h2: 'Zrób to sam albo zostaw to mnie',
    lead: 'Sam profil jest darmowy. Płacisz tylko za czyjś czas, jeśli chcesz, żeby ktoś zrobił to za Ciebie.',
    items: [
      { k: 'Sam', n: '£0', p: 'Godzina, dwie i weryfikacja. Wszystkie kroki są na tej stronie.', link: { t: 'Dodaj firmę', href: ADD_URL } },
      { k: 'Sam profil, ze mną', n: P.listing, p: 'Założenie albo uporządkowanie, weryfikacja przeprowadzona z Tobą, kategorie, usługi, zdjęcia, do tego Bing i Apple oraz link do opinii.', cta: true },
      { k: 'Ze stroną internetową', n: P.website, p: `Strona z założonym i podpiętym profilem, jedna płatność. Albo od ${P.from} miesięcznie w abonamencie, ${START.pl.tag}.`, to: 'pricing' },
    ],
    note: 'Nie jestem płatnikiem VAT, więc to ceny końcowe. Profil zawsze zostaje na Twoim koncie Google.',
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Firma w Google: pytania',
    lead: 'Coś jeszcze? Napisz w formularzu poniżej. Odpowiadam w ciągu 24 godzin.',
    items: [
      { q: 'Czy dodanie firmy do Google jest darmowe?', a: `Tak. Profil Firmy w Google jest darmowy, tak samo jak obecność w Mapach. Płacisz tylko, jeśli chcesz, żeby ktoś go założył: u mnie ${P.listing}, jednorazowo.` },
      { q: 'Czym się różni Google Moja Firma od Profilu Firmy?', a: 'Niczym. Google Moja Firma to stara nazwa, od 2021 roku usługa nazywa się Profil Firmy w Google (Google Business Profile). Wizytówka Google to potoczna nazwa tego samego.' },
      { q: 'Jak długo trwa, zanim firma pojawi się w Mapach Google?', a: 'Po weryfikacji. Google pisze, że sprawdzenie trwa do pięciu dni roboczych, czasem dłużej, a większość kartek pocztowych dochodzi w ciągu 14 dni. Dobra pozycja w wynikach z mapą to potem tygodnie albo miesiące.' },
      { q: 'Czy mogę dodać firmę do Google bez adresu?', a: 'Adres jest potrzebny do weryfikacji, ale nie musi być widoczny. Jeśli jeździsz do klientów, usuń go z profilu i wpisz obszar działalności.' },
      { q: 'Czy mogę podać adres domowy?', a: 'Tak, do weryfikacji. Jeśli klienci do Ciebie nie przychodzą, ukryj go i pokaż obszar działalności. Nie używaj skrytki pocztowej ani wirtualnego biura: Google ich nie przyjmuje.' },
      { q: 'Czy profil może być po polsku?', a: 'Opis i usługi możesz napisać po polsku, ale klienci w UK szukają po angielsku, więc nazwy usług i opis lepiej dać po angielsku. Na stronie internetowej możesz mieć osobną podstronę po polsku.' },
      { q: 'Moja firma już jest w Google, ale jej nie dodawałem. Co zrobić?', a: 'Znajdź ją w Mapach Google i wybierz „Zgłoś prawo do tej firmy”. Jeśli prowadzi ją ktoś inny, możesz poprosić o dostęp, a obecny właściciel dostanie maila. Nie zakładaj drugiego profilu.' },
      { q: 'Jak pojawić się w zwykłych wynikach Google, nie tylko w Mapach?', a: 'Profil daje Mapy i wyniki z mapą. Żeby być w zwykłych wynikach pod nimi, potrzebujesz strony internetowej z podstroną dla każdej usługi i okolicy.' },
    ],
  },
  contact: {
    ...FACHOWCY.contact,
    eyebrow: 'Załóż za mnie',
    h2: `Twoja firma w Google, założona za ${P.listing}`,
    lead: `Pracuję sam z ${BUSINESS.locality}, online z firmami w całym UK. Napisz, czym się zajmujesz i jakie miejscowości obsługujesz. Odpowiem w ciągu 24 godzin, czego potrzebuję, a profil zostanie na Twoim koncie Google.`,
    ticks: ['Odpowiedź w ciągu 24 godzin', `${P.listing}, jednorazowo`, 'Po polsku'],
    title: 'Firma w Google',
    legend: 'Czego potrzebujesz?',
    needs: [
      { v: 'gbp', t: 'Nowy profil' },
      { v: 'gbp', t: 'Przejęcie albo poprawki' },
      { v: 'website', t: 'Strona i profil' },
      { v: 'other', t: 'Pytanie' },
    ],
    trade: 'Branża i miasto',
    tradePh: 'np. elektryk, Poole',
    msg: 'Coś jeszcze',
    msgPh: 'np. miejscowości, które obsługujesz, albo link do starej wizytówki',
    send: 'Wyślij zapytanie',
  },
  cta: `Załóż za mnie, ${P.listing}`,
  links: {
    gbp: 'Wizytówka Google', gbpSuspended: 'Zawieszona wizytówka Google', removeReview: 'Jak usunąć opinię Google', tradesmenPl: 'Strony dla fachowców',
    webDesign: 'Strony internetowe', pricing: 'Cennik', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki',
  },
  footerDesc: FACHOWCY.footerDesc,
};

const UI = {
  source: 'Źródło', googleWords: 'Słowa Google', dateLocale: 'pl-PL',
  ck: { head: 'Kroki ze strony' },
  trading: (name: string, full: string) => `Firmę ${name} prowadzi ${full} (sole trader).`,
};

export const PL = { ...GG, src: SRC, flow: PATH, ui: UI };
