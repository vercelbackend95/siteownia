// Wszystkie słowa strony /pl/jak-usunac-opinie-google/ (polska para dla /how-to-remove-a-google-review/).
// Pisane osobno po polsku, dla polskich firm w UK. Cytaty z pomocy Google w wersji hl=pl (8.12.2026).
// Popyt (Porter, Google UK, język polski, 8.12.2026): „jak usunąć opinię z google”, „jak usunąć opinię google”,
// „usuwanie opinii google”, „usuwanie negatywnych opinii google” po ~10 miesięcznie. Mało, ale bez konkurencji po
// polsku dla UK, a strona łączy się z wizytówką Google i polską stroną o zawieszonej wizytówce.
import { PRICES, gbp } from './pricing';
import { BUSINESS } from './business';
import { FACHOWCY } from './trades-pl';
import { TOOL, CHECKED_PL } from './remove-review';

const SRC = {
  report: { name: 'Pomoc Google: Zgłaszanie nieodpowiednich opinii w Profilu Firmy', short: 'Pomoc Google', url: 'https://support.google.com/business/answer/4596773?hl=pl' },
  policy: { name: 'Zasady dotyczące treści użytkowników w Mapach Google: treści zabronione i ograniczone', short: 'Zasady Google', url: 'https://support.google.com/contributionpolicy/answer/7400114?hl=pl' },
  own: { name: 'Pomoc Map Google: Dodawanie, edytowanie i usuwanie opinii', short: 'Pomoc Google', url: 'https://support.google.com/maps/answer/6230175?hl=pl' },
  cma: { name: 'GOV.UK, 24 stycznia 2025: CMA secures important changes from Google to tackle fake reviews', short: 'GOV.UK', url: 'https://www.gov.uk/government/news/cma-secures-important-changes-from-google-to-tackle-fake-reviews' },
  law: { name: 'GOV.UK: krótki przewodnik CMA o publikowaniu opinii (kwiecień 2025)', short: 'GOV.UK', url: 'https://www.gov.uk/government/publications/fake-reviews/short-guide-for-businesses-publishing-consumer-reviews-and-complying-with-consumer-protection-law' },
  defamation: { name: 'Defamation Act 2013, sekcja 1 (Anglia i Walia)', short: 'legislation.gov.uk', url: 'https://www.legislation.gov.uk/ukpga/2013/26/section/1' },
} as const;

const P = { cards: gbp(PRICES.addons.reviewCards), start: gbp(PRICES.plans.start) };
const GENUINE = 'Treści publikowane w Mapach Google powinny odzwierciedlać autentyczne wrażenia dotyczące miejsc lub firm.';

const KINDS = [
  { id: 'never', t: 'Ktoś, kto nigdy nie był moim klientem', e: 'Żadnej wyceny, zlecenia ani wiadomości pod tym nazwiskiem', odds: 'maybe', pol: 'Fałszywe zaangażowanie', rule: GENUINE,
    todo: ['Przeszukaj wyceny, faktury, SMS-y i maile pod kątem nazwiska i opisanej pracy.', 'Zgłoś opinię jako niezwiązaną z prawdziwym doświadczeniem.', 'Jeśli Google ją zostawi, złóż jedno odwołanie i napisz, gdzie szukałeś i że nic nie ma.'],
    keep: 'Zrzut ekranu opinii i profilu autora oraz notatkę, gdzie szukałeś.',
    reply: 'Thanks for taking the time to write this. I can’t find any job, quote or message under this name, and I keep a record of every one. If I have missed something, please get in touch through my website and I’ll look into it straight away.' },
  { id: 'rival', t: 'Konkurencja, były pracownik albo ktoś z urazą', e: 'Wiesz, kto to, albo zdradza go termin', odds: 'maybe', pol: 'Konflikt interesów', rule: 'Treści bazujące na konflikcie interesów są niedozwolone.', para: true,
    todo: ['Zgłoś opinię jako konflikt interesów.', 'W odwołaniu wyjaśnij w jednym, dwóch zdaniach, kim jest autor, bez obrażania.', 'Nie wymieniaj go z nazwiska w publicznej odpowiedzi.'],
    keep: 'Wszystko, co łączy autora z inną firmą albo sporem: profil, daty, wiadomości.',
    reply: 'This review doesn’t describe a job I have done for this person. I’ve reported it to Google. Anyone who wants to check my work is welcome to ask for references through my website.' },
  { id: 'wrong', t: 'Opinia o innej firmie', e: 'Inna branża, inne miasto, nie Twoja nazwa', odds: 'good', pol: 'Treści nie na temat', rule: 'Opinia musi dotyczyć doświadczenia z konkretną firmą, a nie innej firmy czy tematu.', para: true,
    todo: ['Zgłoś opinię jako treść nie na temat.', 'Odpowiedz uprzejmie, żeby klienci widzieli pomyłkę.', 'Jeśli zostanie, odwołaj się i wskaż szczegóły, które Cię nie dotyczą.'],
    keep: 'Zrzut ekranu z nie Twoją nazwą, branżą albo miejscem.',
    reply: 'I think this review was meant for another business: I don’t offer this service in this area and have no record of the job. I hope you get it sorted with the right firm.' },
  { id: 'abuse', t: 'Wulgaryzmy, groźby albo obelgi', e: 'Atak na Ciebie albo pracowników, nie na pracę', odds: 'good', pol: 'Nękanie; Treści nieprzyzwoite i wulgarne', rule: 'Nękanie oraz treści nieprzyzwoite i wulgarne są na liście treści zabronionych w Mapach Google.', para: true,
    todo: ['Zgłoś opinię jako nękanie albo wulgaryzmy.', 'Nie odpowiadaj na obelgi; jeśli już, jednym spokojnym zdaniem.', 'Przy prawdziwych groźbach zachowaj kopię i zgłoś je policji pod 101.'],
    keep: 'Zrzuty ekranu z datą, na wypadek edycji albo usunięcia.',
    reply: 'I’m sorry you feel this way. I’m happy to talk through any problem with the work, so please contact me directly through my website.' },
  { id: 'private', t: 'Mój adres domowy, telefon albo dane osobowe', e: 'Albo pełne dane pracownika', odds: 'good', pol: 'Dane osobowe', rule: 'Dane osobowe są na liście treści zabronionych w Mapach Google.', para: true,
    todo: ['Zgłoś opinię jako zawierającą dane osobowe.', 'Nie powtarzaj tych danych w odpowiedzi.', 'Jeśli zostanie, złóż jedno odwołanie.'],
    keep: 'Zrzut ekranu z widocznymi danymi.',
    reply: 'Thanks for the feedback. For privacy I won’t discuss details here: please contact me through my website and I’ll help.' },
  { id: 'demand', t: 'Ktoś, kto napisał „zapłać, bo dam złą opinię”', e: 'Zwrot, darmowa praca albo gotówka, inaczej opinia zostaje', odds: 'maybe', pol: 'Fałszywe zaangażowanie', rule: GENUINE,
    todo: ['Nie płać i nie kłóć się. Zachowaj każdą wiadomość.', 'Zgłoś opinię, a w odwołaniu dołącz groźbę.', 'Wymuszanie pieniędzy groźbą może być przestępstwem: zgłoś to policji pod 101.'],
    keep: 'Każdy SMS, mail albo nagranie z żądaniem, z datami.',
    reply: 'I always try to put things right when a job goes wrong. I can’t agree to the demands made before this review was posted, and I’ve reported it. I’m still happy to talk through the work itself.' },
  { id: 'burst', t: 'Kilka jednogwiazdkowych ocen w parę dni, zwykle bez tekstu', e: 'Konta bez innych opinii, wszystkie naraz', odds: 'maybe', pol: 'Fałszywe zaangażowanie; Manipulowanie ocenami', rule: 'Treści wynikające z fałszywego zaangażowania są niedozwolone i będą usuwane.',
    todo: ['Zgłoś każdą; potem w jednym odwołaniu możesz wybrać do 10 opinii.', 'W odwołaniu podaj daty i napisz, że przyszły razem, bez żadnych zleceń.', 'Proś prawdziwych klientów o opinie jak zwykle: bez nagród i bez wybierania.'],
    keep: 'Listę: autor, data, liczba gwiazdek.',
    reply: 'I don’t have any job on record for this person. I’ve reported a group of reviews that arrived on the same days with no work behind them.' },
  { id: 'real', t: 'Prawdziwy klient, niezadowolony albo niesprawiedliwy', e: 'Zlecenie było, Ty widzisz to inaczej', odds: 'low', pol: 'Brak: taka opinia jest dozwolona', rule: 'Nie zgłaszaj opinii tylko dlatego, że się z nią nie zgadzasz lub Ci się nie podoba.', s: 'report',
    todo: ['Nie zgłaszaj jej: Google jej nie usunie, a zmarnujesz jedyne odwołanie.', 'Odpowiedz raz, spokojnie: podziękuj, podaj fakty w jednym zdaniu, zaproponuj rozwiązanie.', 'Poproś innych klientów o opinie, żeby ta zeszła niżej.'],
    keep: 'Kartę zlecenia, zdjęcia i wiadomości, na wypadek dalszego sporu.',
    reply: 'Thanks for the feedback, and I’m sorry you weren’t happy. The job was quoted and agreed in writing before I started, and I’d still like to put this right. Please contact me through my website and I’ll come back to you the same day.' },
] as const;

const RR = {
  meta: {
    title: 'Jak usunąć opinię Google o firmie w UK',
    description: 'Opinii o swojej firmie nie usuniesz sam, ale Google usuwa te, które łamią jego zasady. Sprawdź swoją, zgłoś ją, odwołaj się raz i dobrze odpowiedz.',
    ogLocale: 'pl_PL',
  },
  crumbs: { home: 'Start', here: 'Jak usunąć opinię Google' },
  updated: `Sprawdzone z pomocą Google ${CHECKED_PL}`,
  hero: {
    pre: 'Zła opinia w Google, UK',
    h1: ['Jak', 'usunąć', 'opinię', 'Google', 'o', 'swojej', 'firmie'],
    mark: 1,
    answer: 'Opinii o swojej firmie w Google nie usuniesz sam i nie usunie jej nikt, komu zapłacisz. Może to zrobić tylko autor albo Google, a Google usuwa opinię wyłącznie wtedy, gdy łamie jego zasady: jest fałszywa, nie na temat, z konfliktu interesów, obraźliwa albo zawiera dane osobowe. Zgłoś ją w narzędziu do zarządzania opiniami, poczekaj na decyzję (Google pisze, że zwykle kilka dni), a jeśli zostanie, odwołaj się raz. Jeśli to prawdziwy, niezadowolony klient, opinia zostanie: odpowiedz spokojnie i zbieraj nowe, prawdziwe opinie.',
    cta1: 'Sprawdź swoją opinię',
    cta2: 'Sprawdzę ją za darmo',
  },
  facts: [
    { n: '0', k: 'opinii, które sam usuniesz z profilu' },
    { n: '1', k: 'odwołanie na opinię, pisze Google' },
    { n: '10', k: 'opinii maksymalnie w jednym odwołaniu' },
  ],
  card: {
    label: 'Przykład · hydraulik z Poole',
    who: 'J. M.',
    when: '2 days ago',
    text: 'Never turned up, total cowboys. Avoid!!',
    status: [
      { k: 'Zgłoszona', d: 'Nie klient: żadnej wyceny, zlecenia ani wiadomości' },
      { k: 'Oczekiwanie na decyzję', d: 'Google pisze, że zwykle kilka dni' },
      { k: 'Usunięta', d: 'Zniknęła z Map i wyszukiwarki' },
    ],
    note: 'Przykład pokazujący kroki, nie prawdziwa opinia ani klient.',
  },
  strip: ['Fałszywe opinie', 'Nie na temat', 'Konflikt interesów', 'Nękanie', 'Dane osobowe', 'Narzędzie do opinii', 'Jedno odwołanie', 'Odpowiedź', 'Nowe opinie'],
  checker: {
    eyebrow: 'Sprawdź opinię',
    h2: 'Czy Google usunie tę opinię?',
    lead: 'Wybierz, co pasuje najbardziej. Dostaniesz zasadę Google, szanse, co zrobić i odpowiedź po angielsku do skopiowania. Nic nie wychodzi poza tę stronę.',
    h3: 'Opinię napisał…',
    signLabel: 'Podpis pod odpowiedzią (opcjonalnie)',
    signPh: 'np. Tomek, TK Plumbing',
    odds: { good: 'Duża szansa na usunięcie', maybe: 'Możliwe, jeśli to pokażesz', low: 'Google ją zostawi' },
    out: {
      pick: 'Wybierz rodzaj opinii po lewej.',
      polH: 'Zasada Google', todoH: 'Co zrobić', keepH: 'Zachowaj', replyH: 'Odpowiedź do wklejenia (EN)',
      copy: 'Kopiuj odpowiedź', copied: 'Skopiowano',
      send: 'Wyślij mi to, sprawdzę za darmo',
    },
  },
  own: {
    eyebrow: 'To Twoja opinia?',
    h2: 'Własną opinię usuniesz w minutę',
    lead: 'Jeśli opinię napisałeś Ty, możesz ją w każdej chwili usunąć albo zmienić. Google pisze, że usuniętej opinii nie da się przywrócić.',
    items: [
      { h: 'Na komputerze', p: 'Otwórz Mapy Google na koncie, z którego pisałeś. Menu, potem Twój wkład, potem Opinie. Przy opinii kliknij Więcej, a potem Usuń opinię.' },
      { h: 'Na telefonie', p: 'W aplikacji Mapy Google dotknij zdjęcia profilowego, potem Twój wkład i Opinie. Przy opinii dotknij Więcej, potem Usuń opinię.' },
      { h: 'Chcesz ją tylko zmienić?', p: 'Wybierz Edytuj opinię i zmień gwiazdki albo tekst. Nic więcej nie trzeba.' },
    ],
    src: 'own',
  },
  rules: {
    eyebrow: 'Co znika',
    h2: 'Które opinie Google usuwa, a które zostawia',
    lead: 'Google usuwa opinie, które łamią zasady treści w Mapach, a nie te, które są niesprawiedliwe. Oto te zasady w języku fachowca.',
    cols: ['Zasada Google', 'Jak to wygląda w branży', 'Usunie?'],
    rows: [
      { k: 'Fałszywe zaangażowanie', v: 'Ktoś, kto nigdy Cię nie zatrudnił; seria ocen jednogwiazdkowych', r: 'Tak, jeśli to pokażesz', y: true },
      { k: 'Konflikt interesów', v: 'Konkurencja, były pracownik, rodzinny spór', r: 'Tak, jeśli to pokażesz', y: true },
      { k: 'Treści nie na temat', v: 'Opinia o innej firmie albo o polityce', r: 'Tak', y: true },
      { k: 'Nękanie, nienawiść, wulgaryzmy', v: 'Obelgi, przekleństwa, groźby wobec Ciebie albo ludzi', r: 'Tak', y: true },
      { k: 'Dane osobowe', v: 'Twój adres domowy, numer telefonu, pełne dane pracownika', r: 'Tak', y: true },
      { k: 'Reklamy i niechciane materiały promocyjne', v: 'Opinia, która jest reklamą albo linkiem do innej firmy', r: 'Tak', y: true },
      { k: 'Prawdziwe złe doświadczenie', v: 'Spóźnienie, bałagan, za drogo, niemiło, w ocenie klienta', r: 'Nie', y: false },
      { k: 'Prawdziwe, ale niesprawiedliwe', v: 'Przesadza albo pomija, że nie zapłacił', r: 'Nie: odpowiedz', y: false },
    ],
  },
  steps: {
    eyebrow: 'Zgłoszenie i odwołanie',
    h2: 'Jak zgłosić opinię Google i odwołać się od decyzji',
    items: [
      { h: 'Otwórz narzędzie do zarządzania opiniami', p: 'Potwierdź adres e-mail połączony z Profilem Firmy (albo przełącz konto) i wybierz firmę. Narzędzie działa też po angielsku.', s: 'report', link: { t: 'Otwórz narzędzie', href: TOOL } },
      { h: 'Zgłoś opinię', p: 'Dalej, potem „Zgłoś nową opinię do usunięcia”. Przy opinii wybierz Zgłoś i powód, który pasuje do łamanej zasady.', s: 'report' },
      { h: 'Poczekaj na decyzję', p: 'Opinia ma status „Oczekiwanie na decyzję”. Google pisze: „Ocena opinii zwykle zajmuje kilka dni”. Jeśli łamie zasady, znika z Map i wyszukiwarki.', s: 'report' },
      { h: 'Jeśli zostanie, odwołaj się raz', p: 'W tym samym narzędziu sprawdź stan zgłoszenia i wybierz opinie do odwołania, maksymalnie 10. Wyjaśnij dlaczego, faktami, najlepiej po angielsku.', s: 'report' },
      { h: 'Przeczytaj maila', p: 'Wynik przychodzi mailem. Jeśli opinia zostaje, jej status brzmi „Zgłoszenie przekazane osobie o wyższych kompetencjach”.', s: 'report' },
      { h: 'Odpowiedz publicznie', p: 'Niezależnie od wyniku jedna spokojna odpowiedź pokazuje przyszłym klientom, jak załatwiasz problemy. Krótko i bez osobistych wycieczek.', s: null },
    ],
  },
  once: {
    eyebrow: 'Najważniejsza zasada',
    before: 'Google usuwa opinie, które',
    strong: 'łamią zasady,',
    after: 'a nie te, które są niesprawiedliwe.',
    quote: 'Google nie angażuje się w konflikty między firmami a klientami.',
    dont: [
      { h: 'Nie płać „firmie od usuwania”', p: 'Nikt nie usunie opinii za Ciebie. Może ją tylko zgłosić, co zrobisz sam za darmo, a gwarancja to sygnał ostrzegawczy.' },
      { h: 'Nie zasypuj jej fałszywymi pochwałami', p: 'Fałszywe opinie są w UK zakazane od 6 kwietnia 2025, a Google może dodać ostrzeżenie do Twojego profilu.' },
      { h: 'Nie płać za zdjęcie opinii', p: 'Oddaj pieniądze, jeśli praca na to zasługuje, a nie pod warunkiem, że opinia zniknie. To wygląda jak kupowanie oceny.' },
      { h: 'Nie zgłaszaj każdej złej opinii', p: 'Zgłaszaj te, które łamią zasady. Masz jedno odwołanie na opinię, więc zostaw je na mocną sprawę.' },
    ],
  },
  law: {
    eyebrow: 'Prawo w UK',
    h2: 'Co brytyjskie prawo mówi o fałszywych opiniach Google',
    lead: 'Dwie zmiany z 2025 roku dotyczą każdej firmy w UK, która ma wizytówkę Google. Żadna nie pozwala usunąć opinii, ale obie działają przeciw fałszywym.',
    items: [
      { h: 'Fałszywe opinie są zakazane', p: 'Od kwietnia 2025 brytyjskie prawo konsumenckie zakazuje fałszywych opinii i opinii, które ukrywają, że ktoś za nie zapłacił albo dał nagrodę. Dotyczy to opinii kupionych dla siebie i przeciw komuś.', s: 'law' },
      { h: 'Google zobowiązał się działać w UK', p: 'Po dochodzeniu CMA Google zobowiązał się usuwać fałszywe opinie, blokować osoby, które je publikują, i dodawać ostrzeżenia do profili firm podbijających ocenę fałszywkami.', s: 'cma' },
      { h: 'Zniesławienie to ostateczność', p: 'W Anglii i Walii wypowiedź jest zniesławiająca tylko wtedy, gdy wyrządza albo może wyrządzić poważną szkodę reputacji. To długo i drogo trwa: porozmawiaj z solicitorem, zanim komukolwiek zagrozisz.', s: 'defamation' },
    ],
    quote: 'Businesses will also have their review function deactivated, meaning they cannot receive any new reviews.',
    note: 'To proste streszczenie, nie porada prawna.',
  },
  sink: {
    eyebrow: 'Niech mniej znaczy',
    h2: 'Jedna zła opinia ginie pod dziesięcioma dobrymi',
    lead: 'Większości złych opinii nie da się usunąć. Możesz za to zmienić, ile dobrych jest nad nią i jak brzmi Twoja odpowiedź.',
    items: [
      { ic: 'chat', h: 'Odpowiedz raz, spokojnie', p: 'Podziękuj, podaj fakty w jednym zdaniu, zaproponuj rozmowę. Przyszli klienci czytają odpowiedź uważniej niż opinię.' },
      { ic: 'star', h: 'Proś każdego klienta', p: 'Wysyłaj link do opinii po każdym zleceniu. Bez nagród i bez wybierania tylko zadowolonych: jedno i drugie łamie zasady Google.' },
      { ic: 'mail', h: 'Ułatw proszenie', p: `Kod QR na vanie, karta zostawiona po pracy. Zaprojektuję karty do opinii za ${P.cards}; druk opłacasz sam.` },
      { ic: 'bell', h: 'Albo zostaw to mnie', p: `W abonamencie prośby o opinię wychodzą same po każdym zleceniu, a ja przygotowuję odpowiedzi do Twojej akceptacji. Od ${P.start} miesięcznie.`, link: 'pricing' },
    ],
  },
  faq: {
    eyebrow: 'Pytania',
    h2: 'Pytania o opinie Google',
    lead: 'Coś jeszcze? Napisz w formularzu poniżej. Odpowiadam w ciągu 24 godzin.',
    items: [
      { q: 'Czy mogę sam usunąć opinię o mojej firmie w Google?', a: 'Nie. Właściciel firmy nie usunie opinii ze swojego profilu. Możesz ją zgłosić, a Google usunie ją tylko, jeśli łamie jego zasady. Sam może ją usunąć jedynie autor.' },
      { q: 'Jak usunąć fałszywą opinię Google?', a: 'Zgłoś ją w narzędziu do zarządzania opiniami jako niezwiązaną z prawdziwym doświadczeniem. Jeśli Google ją zostawi, odwołaj się raz i napisz, co sprawdziłeś: brak wyceny, zlecenia, faktury i wiadomości pod tym nazwiskiem. Zrób zrzuty ekranu.' },
      { q: 'Ile Google sprawdza zgłoszoną opinię?', a: 'Google pisze, że ocena opinii zwykle zajmuje kilka dni. W tym czasie ma status „Oczekiwanie na decyzję”. Wynik odwołania przychodzi mailem.' },
      { q: 'Co, jeśli Google odmówi usunięcia?', a: 'Możesz złożyć jednorazowe odwołanie w tym samym narzędziu, maksymalnie dla 10 opinii naraz. Jeśli opinia dalej zostaje, odpowiedz spokojnie i skup się na nowych, prawdziwych opiniach.' },
      { q: 'Czy odwołanie musi być po angielsku?', a: 'Google nie pisze, że musi. Jeśli klient i firma są w UK, a opinia jest po angielsku, piszę odwołanie po angielsku, żeby nic nie zgubiło się w tłumaczeniu.' },
      { q: 'Czy Google usunie niesprawiedliwą negatywną opinię?', a: 'Nie z tego powodu. Google pisze, żeby nie zgłaszać opinii tylko dlatego, że się z nią nie zgadzasz, i że nie angażuje się w konflikty między firmami a klientami.' },
      { q: 'Czy firmy od usuwania opinii działają?', a: 'Mogą tylko zgłosić opinię tymi samymi narzędziami, które masz Ty. Nikt nie usunie jej za Ciebie, więc uważaj na każdego, kto gwarantuje usunięcie albo chce zapłaty z góry za każdą opinię.' },
      { q: 'Czy fałszywe opinie są w UK nielegalne?', a: 'Tak. Od kwietnia 2025 brytyjskie prawo konsumenckie zakazuje fałszywych opinii i ukrywania, że opinia była nagradzana, a CMA może działać przeciw firmom, które z nich korzystają.' },
      { q: 'Czy mogę pozwać kogoś za fałszywą opinię?', a: 'Czasem, za zniesławienie, ale tylko przy poważnej szkodzie, a to długo i drogo trwa. Najpierw zgłoś opinię do Google i porozmawiaj z solicitorem. Jeśli ktoś grozi złą opinią, żeby wyciągnąć pieniądze, zgłoś to policji.' },
    ],
  },
  contact: {
    ...FACHOWCY.contact,
    eyebrow: 'Bezpłatne sprawdzenie',
    h2: 'Wyślij mi opinię. Powiem Ci, czy da się ją usunąć.',
    lead: 'Wklej opinię i link do profilu. W ciągu 24 godzin powiem Ci szczerze, czy łamie zasady Google i którą, i podeślę treść zgłoszenia oraz odpowiedzi po angielsku. Za darmo, bez zobowiązań.',
    ticks: ['Odpowiedź w ciągu 24 godzin', 'Za darmo i szczerze', 'Po polsku'],
    title: 'Twoja opinia',
    legend: 'Jaka to opinia?',
    needs: [
      { v: 'gbp', t: 'Fałszywa albo nie od klienta' },
      { v: 'gbp', t: 'Obraźliwa albo nie na temat' },
      { v: 'gbp', t: 'Prawdziwa, ale niesprawiedliwa' },
      { v: 'other', t: 'Pytanie' },
    ],
    trade: 'Nazwa firmy i miasto',
    tradePh: 'np. TK Plumbing, Poole',
    msg: 'Opinia',
    msgPh: 'Wklej treść opinii i nazwę autora',
    send: 'Wyślij do sprawdzenia',
  },
  cta: 'Bezpłatne sprawdzenie',
  links: {
    gbp: 'Wizytówka Google', gbpSuspended: 'Zawieszona wizytówka Google', tradesmenPl: 'Strony dla fachowców', webDesign: 'Strony internetowe',
    pricing: 'Cennik', about: 'O mnie', contact: 'Kontakt', terms: 'Warunki',
  },
  footerDesc: FACHOWCY.footerDesc,
};

const UI = {
  source: 'Źródło', cmaWords: 'Słowa CMA', dateLocale: 'pl-PL',
  ck: { head: 'Sprawdzian', kind: 'Opinię napisał(a):' },
  trading: (name: string, full: string) => `Firmę ${name} prowadzi ${full} (sole trader).`,
};

export const PL = { ...RR, src: SRC, list: KINDS, ui: UI, owner: BUSINESS.firstName };
