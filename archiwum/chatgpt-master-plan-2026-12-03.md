> **ARCHIWUM.** Kopia planu przygotowanego w ChatGPT (3.12.2026). **To nie jest obowiązujący dokument**, mimo nagłówka „Główny dokument firmy”. Co z niego przejęto, a co zmieniono, opisuje [STRATEGIA.md](../strategia/STRATEGIA.md), rozdział 12. Plan zakładał m.in. agencję dla MŚP i podział na `/pl/`, czego nie robimy.

# SITEOWNIA — Master Plan

**Główny dokument firmy: oferta, model działania i roadmapa budowy**  
**Wersja:** 1.0  
**Data:** 3 grudnia 2026  
**Rynek:** Wielka Brytania (UK)  
**Model pozyskiwania klientów:** wyłącznie organiczne SEO i GEO  
**Główne narzędzie developmentu:** Claude Code

---

## 0. Najważniejsze decyzje i zasady

Ten dokument jest nadrzędnym planem rozwoju SITEOWNIA. Wszystkie kolejne decyzje dotyczące strony, oferty, procesów i narzędzi powinny być z nim zgodne. Plan ma pozwolić uruchomić firmę możliwie szybko, zdobywać widoczność organiczną i skalować realizację usług bez budowania niepotrzebnego oprogramowania.

### 0.1. Czym jest SITEOWNIA

SITEOWNIA to agencja cyfrowa działająca w Wielkiej Brytanii. Głównym produktem są profesjonalne strony internetowe dla małych i średnich firm. Firma może następnie sprzedawać powiązane usługi: SEO, Local SEO, GEO, utrzymanie stron, generowanie leadów, automatyzacje, integracje i rozwiązania biznesowe.

### 0.2. Zasady, których nie zmieniamy bez konkretnego powodu

1. **Szybki start ponad budowanie własnej technologii.** Najpierw uruchamiamy firmę i zaczynamy sprzedawać usługi. Nie budujemy rozbudowanych systemów, które nie są potrzebne do pierwszych realizacji.
2. **Pozyskiwanie klientów SITEOWNIA odbywa się wyłącznie przez SEO i GEO.** Nie opieramy własnej sprzedaży na cold mailingu, cold callingu, płatnych reklamach ani kupowaniu leadów. Katalogi i wzmianki mogą wspierać widoczność organiczną, ale nie zastępują strategii SEO/GEO.
3. **Własna strona SITEOWNIA jest dwujęzyczna:** English i Polski. Oba języki mają mieć właściwe, osobne treści i adresy URL.
4. **Strony internetowe klientów tworzymy po angielsku.** Polska wersja nie jest częścią standardowej oferty ani standardowego procesu realizacji.
5. **Claude Code jest podstawowym narzędziem programistycznym.** Ma wspierać analizę materiałów, planowanie, projektowanie, implementację, testowanie, poprawki i wdrożenia.
6. **Nie budujemy Website Engine.** Nie tworzymy kreatora stron, wizualnego edytora, generatora stron z panelem ani własnej platformy SaaS do projektowania stron.
7. **Nie budujemy własnego CRM-u ani panelu klienta na start.** Korzystamy z prostych, gotowych narzędzi i ręcznego procesu. Własne systemy można rozważyć dopiero wtedy, gdy realna liczba klientów uzasadni koszt ich utrzymywania.
8. **Standaryzujemy proces, a nie produkt SaaS.** Możemy mieć repozytorium bazowe, bibliotekę komponentów, checklisty, szablony i instrukcje dla Claude Code. To zaplecze produkcyjne, nie osobny produkt.
9. **Nie obiecujemy wyników, na które nie mamy wpływu.** Nie gwarantujemy pozycji w Google, cytowania przez AI, liczby leadów, usunięcia opinii ani zachowania wszystkich pozycji po migracji strony.
10. **Najpierw sprzedajemy to, co potrafimy rzetelnie wykonać.** Usługi wymagające dodatkowych integracji, dostawców, licencji lub kompetencji oznaczamy jako etap późniejszy.

### 0.3. Rozróżnienie dwóch rodzajów widoczności

- **SEO/GEO dla SITEOWNIA:** kanały pozyskiwania klientów dla własnej firmy. To priorytet od pierwszego dnia.
- **SEO/GEO jako usługa dla klientów:** usługi, które SITEOWNIA może wdrażać w witrynach i profilach klientów. Zakres i moment wprowadzenia opisuje katalog poniżej.

Nie należy mylić tych dwóch tematów. SITEOWNIA może w przyszłości oferować klientom kampanie reklamowe, ale sama nie będzie polegać na reklamach w celu zdobywania klientów.

---

# CZĘŚĆ I — CO SITEOWNIA BĘDZIE ROBIĆ

## 1. Strony internetowe — główna usługa

### 1.1. Projektowanie i budowa stron

- Strony One Page dla małych firm i prostych ofert.
- Standardowe strony firmowe, zwykle do około pięciu głównych podstron.
- Większe strony firmowe z indywidualną strukturą.
- Indywidualny projekt wizualny dopasowany do branży i marki.
- Strony nastawione na pozyskiwanie zapytań i telefonów.
- Strony prezentujące usługi, cenniki, zespół, realizacje i obszar obsługi.
- Strony dla nowych firm oraz firm, które nie mają jeszcze profesjonalnej witryny.
- Rozbudowa istniejących stron o nowe sekcje i podstrony.
- Landing pages dla pojedynczych usług, ofert lub kampanii.
- Strony usługowe i strony konkretnych lokalizacji.
- Strony portfolio, galerii, realizacji i case studies.
- Strony FAQ, poradniki i sekcje blogowe.
- Strony dla firm z wieloma usługami lub oddziałami.
- Strony oparte na dostarczonym brandingu albo z podstawowym kierunkiem wizualnym opracowanym w ramach projektu.

### 1.2. Elementy i funkcjonalności stron

- Nawigacja, menu desktopowe i mobilne.
- Sekcje hero, prezentacja usług, korzyści i wezwania do działania.
- Cenniki, pakiety, tabele porównawcze i listy usług.
- Galerie zdjęć, portfolio, realizacje i układy before/after.
- Opinie klientów i sekcje zaufania.
- Prezentacja zespołu, procesu pracy, certyfikatów i ubezpieczeń, jeśli klient je posiada.
- FAQ i rozwijane odpowiedzi.
- Formularze kontaktowe i formularze wyceny.
- Formularze wieloetapowe, gdy pomagają zebrać wymagane informacje.
- Możliwość przesyłania zdjęć lub dokumentów przez formularz, jeżeli jest to uzasadnione.
- Klikalne numery telefonu, e-mail, WhatsApp i inne uzgodnione kanały kontaktu.
- Mapy, adresy, obszary obsługi i informacje o dojeździe.
- Integracja z kalendarzem lub systemem rezerwacji, gdy jest potrzebna.
- Integracja z systemami płatności, formularzy, CRM lub zewnętrznymi narzędziami.
- Blog lub sekcja aktualności.
- Podstawowy panel CMS lub edycja treści przez klienta, jeśli wybrana technologia i zakres projektu to uzasadniają.
- Responsywność na telefonach, tabletach i komputerach.
- Podstawowa dostępność cyfrowa i obsługa klawiatury.
- Optymalizacja obrazów, fontów, skryptów i szybkości działania.
- Ochrona formularzy przed spamem.

### 1.3. Przebudowy i migracje

- Redesign przestarzałych stron.
- Przenoszenie stron z Wix, Squarespace, WordPress, Yell i innych platform.
- Przebudowa stron, które są wolne, nieczytelne lub słabo działają na urządzeniach mobilnych.
- Zachowanie ważnych adresów URL, gdy to możliwe.
- Przygotowanie przekierowań 301 dla zmienionych adresów.
- Przenoszenie treści, zdjęć i podstawowych danych.
- Kontrola indeksowania i podstawowych elementów SEO po migracji.
- Testowanie formularzy, linków, telefonów i integracji po wdrożeniu.

**Zasada komunikacji:** mówimy o migracji przygotowanej z myślą o SEO i minimalizowaniu ryzyka. Nie gwarantujemy, że po migracji wszystkie pozycje i ruch zostaną bez zmian.

### 1.4. Domena i infrastruktura witryny

- Pomoc w wyborze i rejestracji domeny.
- Konfiguracja DNS i rekordów domenowych.
- Podłączenie domeny do hostingu.
- Konfiguracja HTTPS/SSL.
- Przekierowanie www/non-www i innych uzgodnionych wariantów.
- Konfiguracja subdomen, jeśli są potrzebne.
- Wdrożenie strony na uzgodnionym hostingu.
- Konfiguracja podstawowych kopii zapasowych, jeśli platforma i hosting je obsługują.
- Monitoring dostępności oraz podstawowych błędów.
- Dokumentacja dostępu i przekazanie klientowi informacji o domenie i hostingu.

### 1.5. Utrzymanie i opieka nad stroną

- Aktualizacje treści i zdjęć.
- Drobne zmiany tekstów, cen, usług i danych kontaktowych.
- Dodawanie nowych realizacji, aktualności i wpisów.
- Aktualizacje zależności i komponentów w zakresie przyjętej technologii.
- Kontrola formularzy i podstawowych funkcji.
- Monitoring dostępności i błędów.
- Kopie zapasowe i procedura odtworzenia, odpowiednia do platformy.
- Podstawowe zabezpieczenia i ochrona antyspamowa.
- Raport techniczny lub miesięczny raport opieki.
- Pomoc techniczna i uzgodniony limit czasu na drobne prace.

### 1.6. Edycja strony przez klienta

- Dobór prostego CMS lub edytowalnych pól, jeżeli klient potrzebuje samodzielnych zmian.
- Instrukcja obsługi.
- Krótkie szkolenie z edycji treści.
- Ograniczenie uprawnień do bezpiecznego zakresu.

Nie budujemy własnego edytora stron. Korzystamy z istniejących rozwiązań tylko wtedy, gdy przynoszą realną korzyść klientowi.

---

## 2. SEO — widoczność organiczna

### 2.1. Audyty i strategia SEO

- Audyt techniczny witryny.
- Audyt SEO on-page.
- Analiza słów kluczowych i intencji wyszukiwania.
- Analiza konkurencji w wynikach wyszukiwania.
- Analiza struktury stron i możliwości rozbudowy treści.
- Plan treści i mapowanie tematów do adresów URL.
- Plan linkowania wewnętrznego.
- Analiza luk tematycznych.
- Ustalenie priorytetów według potencjału biznesowego, trudności i zasobów.

### 2.2. SEO techniczne

- Kontrola indeksowania.
- Sitemap XML.
- robots.txt.
- Canonical URLs.
- Przekierowania 301 i wykrywanie błędów 404.
- Poprawna struktura adresów URL.
- Kontrola duplikacji treści.
- Dane strukturalne Schema.org, gdy są uzasadnione i zgodne z treścią strony.
- Breadcrumbs i okruszki nawigacyjne.
- Kontrola linków wewnętrznych.
- Kontrola Core Web Vitals i wydajności.
- Optymalizacja obrazów i zasobów.
- Konfiguracja Google Search Console i Bing Webmaster Tools.
- Diagnozowanie problemów z indeksowaniem.

### 2.3. SEO on-page i content SEO

- Optymalizacja title i meta description.
- Prawidłowa hierarchia nagłówków.
- Optymalizacja treści pod intencję wyszukiwania.
- Opisy usług, kategorii i lokalizacji.
- Linkowanie wewnętrzne pomiędzy powiązanymi treściami.
- Optymalizacja zdjęć, nazw plików i tekstów alternatywnych.
- Tworzenie stron usługowych.
- Tworzenie stron branżowych.
- Tworzenie stron lokalizacyjnych, gdy istnieje rzeczywista podstawa do ich publikacji.
- Artykuły poradnikowe, przewodniki, FAQ i porównania.
- Aktualizacja i rozbudowa istniejących treści.
- Łączenie lub usuwanie stron, które nie mają uzasadnienia.

### 2.4. Local SEO

- Audyt lokalnej widoczności firmy.
- Pomoc w konfiguracji i optymalizacji Google Business Profile, jeśli firma kwalifikuje się do profilu.
- Uporządkowanie kategorii, usług, godzin, opisów, zdjęć i innych danych.
- Pomoc przy weryfikacji profilu zgodnie z zasadami Google.
- Pomoc w poprawianiu nieprawidłowych danych.
- Pomoc w procedurze odwołania lub odzyskania profilu, bez gwarancji wyniku.
- Konfiguracja lub poprawa Bing Places.
- Konfiguracja lub poprawa Apple Business Connect.
- Spójność nazwy, adresu i telefonu (NAP) w odpowiednich źródłach.
- Wpisy w wiarygodnych katalogach firm UK.
- Lokalne strony usług i obszarów obsługi.
- Analiza lokalnych konkurentów.
- Monitorowanie widoczności na wybrane frazy lokalne.
- Raporty Local SEO i rekomendacje.

**Zasada profili Google:** klient pozostaje właścicielem profilu, a SITEOWNIA otrzymuje odpowiedni dostęp jako menedżer po uzyskaniu zgody i upoważnienia. Nie obiecujemy konkretnych pozycji w Mapach Google.

### 2.5. Monitoring i raportowanie SEO

- Monitorowanie kliknięć, wyświetleń, CTR i pozycji.
- Analiza zapytań, które przynoszą ruch.
- Analiza stron z największym potencjałem.
- Wykrywanie spadków i problemów technicznych.
- Raport miesięczny lub kwartalny.
- Lista działań wykonanych i rekomendowanych.
- Pomiar zapytań organicznych, gdy konfiguracja analityki na to pozwala.

---

## 3. GEO — widoczność w wyszukiwarkach i odpowiedziach AI

GEO (Generative Engine Optimisation) ma wspierać widoczność treści i marki w systemach, które generują odpowiedzi, podsumowania i rekomendacje. Jest to rozwijający się obszar; nie przedstawiamy go jako gwarantowanego sposobu na zdobycie cytowań.

### 3.1. Audyt gotowości do GEO

- Analiza obecności marki w wybranych systemach AI.
- Analiza pytań, na które marka powinna być widoczna.
- Ocena jakości, kompletności i jednoznaczności informacji o firmie.
- Ocena struktury treści i odpowiedzi na pytania użytkowników.
- Analiza danych organizacji, usług, lokalizacji i autorstwa.
- Identyfikacja brakujących informacji i tematów.
- Plan działań zwiększających czytelność i wiarygodność źródeł.

### 3.2. Optymalizacja treści pod odpowiedzi AI

- Jasne, konkretne odpowiedzi na rzeczywiste pytania klientów.
- Dobrze zorganizowane sekcje FAQ.
- Definicje, instrukcje, porównania i przewodniki.
- Używanie wiarygodnych informacji, przykładów i źródeł.
- Uzupełnianie treści o praktyczne szczegóły, których brakuje w powierzchownych artykułach.
- Spójne przedstawienie nazwy firmy, usług, lokalizacji i specjalizacji.
- Poprawa struktury nagłówków i semantyki treści.
- Uporządkowane dane strukturalne tam, gdzie mają zastosowanie.
- Budowanie wiarygodnych wzmianek o marce w odpowiednich źródłach.

### 3.3. Monitoring GEO

- Zestaw pytań kontrolnych związanych z usługami klienta.
- Okresowe sprawdzanie odpowiedzi w wybranych narzędziach AI.
- Rejestrowanie wzmianek, cytowań i źródeł, gdy są widoczne.
- Porównywanie obecności marki z wybranymi konkurentami.
- Raport zmian i rekomendacje.

**Ograniczenia:** nie gwarantujemy, że ChatGPT, Gemini, Perplexity ani Google AI Overviews wymienią lub zacytują klienta. Nie obiecujemy, że pojedynczy plik, znacznik lub techniczna sztuczka zapewni widoczność w AI.

---

## 4. Pozyskiwanie zapytań i optymalizacja konwersji dla klientów

- Projektowanie stron z jasnym celem konwersji.
- Landing pages dla wybranych usług.
- Formularze kontaktowe i wyceny.
- Formularze wieloetapowe kwalifikujące zapytania.
- Pola dotyczące rodzaju usługi, lokalizacji, pilności, preferowanego terminu i sposobu kontaktu.
- Załączanie zdjęć lub dokumentów.
- Przyciski telefonu, WhatsApp i e-mail.
- Potwierdzenia wysłania formularza.
- Powiadomienia e-mail o nowych zapytaniach.
- Przesyłanie zapytań do wybranego CRM lub systemu klienta.
- Integracja z formularzami Meta Lead Ads lub innymi źródłami, jeśli klient z nich korzysta.
- Śledzenie źródła zapytania i podstawowych konwersji.
- Call tracking przez zewnętrznego dostawcę, gdy jest potrzebny.
- Optymalizacja formularzy, CTA i układu strony.
- Testowanie ścieżki od wejścia na stronę do wysłania zapytania.

### 4.1. Odzyskiwanie nieodebranych zapytań

- Konfiguracja powiadomień o nieodebranym połączeniu przez kompatybilnego dostawcę.
- Automatyczny SMS lub wiadomość z prośbą o kontakt, jeśli konfiguracja, zgody i przepisy na to pozwalają.
- Rejestrowanie źródła i statusu zapytania.
- Przypomnienia o oddzwonieniu.

To rozwiązanie wymaga zewnętrznej telefonii/SMS i osobnej weryfikacji wymagań prywatności oraz marketingu. Nie jest funkcją samej strony internetowej.

---

## 5. Zarządzanie leadami i CRM — wdrożenia dla klientów

- Dobór odpowiedniego gotowego CRM do branży i wielkości firmy.
- Konfiguracja pipeline'u: New, Contacted, Qualified, Quote Sent, Follow-up, Won, Lost.
- Konfiguracja pól leadów i klientów.
- Rejestrowanie notatek i historii kontaktu.
- Przypisywanie zapytań do pracowników.
- Przypomnienia o oddzwonieniu i wysłaniu wyceny.
- Rejestrowanie wartości potencjalnego zlecenia.
- Rejestrowanie powodów przegranych zapytań.
- Import i eksport danych, jeśli narzędzie to obsługuje.
- Integracja formularzy strony z CRM.
- Raportowanie liczby leadów, źródeł, wycen i konwersji.
- Szkolenie klienta z obsługi wdrożonego narzędzia.

Na początku konfigurujemy istniejące produkty. Nie budujemy własnego, wielodostępnego CRM-u.

---

## 6. Opinie i reputacja online

- Przygotowanie bezpośrednich linków do wystawiania opinii.
- Kody QR do opinii.
- Projekty prostych kart, naklejek i materiałów z QR.
- Szablony neutralnych wiadomości z prośbą o opinię.
- Automatyczne prośby o opinię po wykonanej usłudze, jeśli klient ma zgodny system i właściwą podstawę do kontaktu.
- Powiadomienia o nowych opiniach, jeśli narzędzie to umożliwia.
- Przygotowywanie propozycji odpowiedzi na opinie do akceptacji klienta.
- Monitoring reputacji i raporty.
- Analiza powtarzających się tematów w opiniach.
- Zgłaszanie opinii, które mogą naruszać zasady platformy.

**Zasada:** nie stosujemy review gating, nie filtrujemy klientów według tego, czy prawdopodobnie wystawią pozytywną opinię, i nie gwarantujemy usunięcia negatywnych opinii.

---

## 7. Automatyzacje, komunikacja i AI dla firm

### 7.1. Automatyzacje komunikacji

- Automatyczne potwierdzenie otrzymania formularza.
- Powiadomienie firmy o nowym leadzie.
- Przypomnienia o kontakcie z klientem.
- Follow-up po wysłaniu wyceny.
- Przypomnienia o rezerwacji lub terminie.
- Wiadomości e-mail i SMS, jeśli klient ma odpowiednie narzędzie i zgody.
- Integracje WhatsApp Business przez właściwego dostawcę.
- Integracje z Make, Zapier lub n8n.
- Rejestrowanie wykonania automatyzacji i błędów.

### 7.2. Automatyzacje procesów biznesowych

- Przekazywanie danych z formularza do CRM.
- Tworzenie zadań i przypomnień.
- Przesyłanie zapytań do arkuszy lub systemów zarządzania pracą.
- Generowanie dokumentów PDF na podstawie danych.
- Powiadomienia o zmianie statusu zlecenia.
- Automatyczne raporty.
- Synchronizacja kalendarzy.
- Integracje z księgowością lub systemami branżowymi, jeśli API i plan dostawcy na to pozwalają.

### 7.3. Rozwiązania AI

- Chatbot odpowiadający na zatwierdzone pytania FAQ.
- Asystent kwalifikujący zapytania.
- Asystent pomagający klientowi wybrać usługę.
- Asystent przygotowujący wstępny zakres lub szkic wyceny do zatwierdzenia przez firmę.
- Asystent obsługi klienta.
- Podsumowania rozmów i wiadomości.
- Asystent porządkujący dokumenty i dane.
- Asystent wspierający pracowników w wyszukiwaniu informacji w materiałach firmy.
- Integracje AI z CRM lub innymi narzędziami.
- Automatyzacje oparte na modelach AI.

### 7.4. Zaawansowana obsługa telefonu

- AI voice receptionist.
- Odbieranie i wstępne kwalifikowanie połączeń.
- Kierowanie rozmów do odpowiedniej osoby.
- Podsumowania połączeń.
- Przekazywanie informacji do CRM.

To oferta późniejsza. Wymaga dostawcy telefonii, testów jakości, kontroli kosztów, jasnego informowania rozmówców i odpowiedniego podejścia do ochrony danych.

---

## 8. Rezerwacje, wyceny, płatności i obsługa zleceń

- Konfiguracja systemów rezerwacji.
- Kalendarze dostępności.
- Rezerwacje usług i terminów.
- Potwierdzenia i przypomnienia.
- Depozyty i płatności online.
- Integracje Stripe lub PayPal.
- Formularze zapytania o wycenę.
- Wyceny i oferty w PDF.
- Akceptacja lub odrzucenie wyceny online przez zewnętrzne narzędzie.
- Statusy płatności i zamówień.
- Integracje z Google Calendar lub Outlook Calendar.
- Integracje z Xero, QuickBooks lub FreeAgent.
- Integracje z Tradify, Jobber i innymi narzędziami branżowymi, jeśli są odpowiednie.
- Proste katalogi produktów i zamówienia.
- Odbiór osobisty lub uzgodnione opcje realizacji zamówienia.

Zaawansowane zarządzanie zleceniami, pracownikami, trasami i magazynem wymaga odpowiedniego systemu zewnętrznego lub osobnego projektu aplikacji.

---

## 9. Marketing i reklama — usługi dla klientów, nie kanał pozyskiwania SITEOWNIA

W późniejszym etapie SITEOWNIA może pomagać klientom prowadzić płatne kampanie. To nie zmienia decyzji, że własnych klientów SITEOWNIA pozyskuje organicznie przez SEO i GEO.

- Strategia Google Ads.
- Konfiguracja kampanii Google Search Ads.
- Kampanie Meta Ads na Facebooku i Instagramie.
- Landing pages pod kampanie.
- Konfiguracja konwersji i pomiaru wyników.
- Przygotowywanie tekstów reklamowych.
- Przygotowywanie prostych grafik i wariantów kreacji.
- Testy komunikatów i landing pages.
- Monitoring budżetu, kliknięć, leadów i kosztu leada.
- Raporty i rekomendacje.
- Remarketing, jeśli konfiguracja i zgody na to pozwalają.
- E-mail marketing i newslettery.
- Automatyzacje kampanii e-mailowych.

Nie wprowadzamy tych usług do podstawowej oferty, dopóki nie mamy procesu, kompetencji, narzędzi i jasnego modelu odpowiedzialności za budżet reklamowy klienta.

---

## 10. Branding, grafika i treści

- Podstawowe uporządkowanie identyfikacji wizualnej.
- Projekt lub odświeżenie logo.
- Dobór kolorów i typografii.
- Proste wytyczne brandowe.
- Grafiki na stronę internetową.
- Grafiki do reklam i mediów społecznościowych.
- Szablony postów i materiałów promocyjnych.
- Wizytówki, ulotki, plakaty, banery i materiały QR.
- Menu, katalogi usług i cenniki w PDF.
- Prezentacje i dokumenty firmowe.
- Stopki e-mail.
- Copywriting stron internetowych.
- Opisy usług i produktów.
- Treści FAQ.
- Artykuły eksperckie i poradnikowe.
- Case studies i opisy realizacji.
- Korekta i uporządkowanie treści dostarczonych przez klienta.

Fotografia, profesjonalne nagrania wideo i materiały wymagające pracy na miejscu mogą być realizowane przez klienta lub zewnętrznych partnerów. Nie zakładamy, że SITEOWNIA samodzielnie zapewnia takie usługi w całej Wielkiej Brytanii.

---

## 11. Poczta firmowa i konfiguracja domeny

- Konfiguracja poczty na domenie klienta przez wybranego dostawcę.
- Konfiguracja skrzynek, aliasów i przekierowań.
- Konfiguracja SPF, DKIM i DMARC.
- Migracja skrzynek, jeśli dostawca na to pozwala.
- Podstawowe testy wysyłania i odbierania wiadomości.
- Dokumentacja konfiguracji.

Nie gwarantujemy, że wiadomości nigdy nie trafią do spamu. Poprawna konfiguracja uwierzytelniania domeny poprawia techniczne podstawy dostarczalności, ale nie kontroluje wszystkich filtrów odbiorców.

---

## 12. Analityka, raporty i konsultacje

- Konfiguracja Google Analytics 4, jeśli jest odpowiednia i poprawnie wdrożona.
- Google Tag Manager.
- Microsoft Clarity lub inne narzędzia analityczne, jeśli są uzasadnione.
- Google Search Console i Bing Webmaster Tools.
- Pomiar formularzy, kliknięć telefonu i wybranych kanałów kontaktu.
- Dashboardy w gotowych narzędziach.
- Raporty ruchu, źródeł i konwersji.
- Raporty SEO i Local SEO.
- Raporty GEO.
- Analiza konkurencji.
- Audyt obecności cyfrowej.
- Audyt ścieżki pozyskania klienta.
- Plan rozwoju na trzy miesiące.
- Konsultacje i szkolenia dla właścicieli firm.

Konfiguracja analityki, cookies i narzędzi śledzących musi uwzględniać aktualne wymagania prywatności oraz wybory użytkowników. Nie włączamy bezrefleksyjnie każdego skryptu śledzącego.

---

## 13. Zaawansowane rozwiązania cyfrowe — przyszła oferta

Te projekty mogą być realizowane po zdobyciu doświadczenia, procesów i klientów. Nie są warunkiem uruchomienia SITEOWNIA.

- Sklepy internetowe.
- Rozbudowane katalogi produktów.
- Systemy zamówień.
- Portale klienta.
- Portale pracowników.
- Systemy członkowskie i subskrypcyjne.
- Aplikacje webowe na zamówienie.
- Systemy rezerwacji szyte na miarę.
- Systemy zarządzania zleceniami.
- Systemy wielooddziałowe.
- Integracje API między różnymi systemami.
- Zaawansowane systemy AI i voice.
- Niestandardowe dashboardy biznesowe.
- Rozwiązania dla firm o bardziej złożonych procesach.

Każdy taki projekt wymaga osobnej analizy, zakresu, wyceny, umowy, planu bezpieczeństwa i utrzymania.

---

# CZĘŚĆ II — CO BUDUJEMY DLA SAMEJ SITEOWNIA

## 14. Minimalny zestaw operacyjny firmy

Na początku SITEOWNIA potrzebuje tylko prostego, niezawodnego zestawu narzędzi:

- Dwujęzyczna strona firmowa.
- Domena i profesjonalna poczta.
- Formularz kontaktowy i formularz wyceny.
- Jedno miejsce do przechowywania leadów.
- Jedno miejsce do zarządzania zadaniami i projektami.
- Szablon oferty i wyceny.
- Umowa lub warunki świadczenia usług sprawdzone pod kątem UK.
- Formularz onboardingowy klienta.
- Checklista realizacji strony.
- Szablon przekazania gotowej strony.
- System fakturowania i ewidencji płatności.
- Repozytorium kodu i kopie zapasowe.
- Google Search Console i narzędzia do monitorowania SEO.
- Prosty rejestr pomiarów GEO.

Nie tworzymy od razu własnego CRM-u, portalu, systemu faktur, systemu subskrypcji ani narzędzia do zarządzania projektami.

## 15. Minimalne zaplecze produkcyjne stron klientów

Wewnętrzne zaplecze ma przyspieszać pracę, ale nie może stać się osobnym projektem produktowym.

Może obejmować:

- Jeden sprawdzony starter/repozytorium bazowe.
- Wspólną konwencję nazw, struktury plików i komponentów.
- Zestaw wielokrotnie używanych komponentów, np. Header, Hero, Services, Pricing, Gallery, Reviews, FAQ, Contact, Quote Form, Footer.
- Kilka wariantów układów i sekcji, które można dostosować do marki klienta.
- Konfigurację danych firmy w prostym pliku SiteData lub równoważnej strukturze.
- Checklistę analizy materiałów klienta.
- Checklistę jakości wizualnej.
- Checklistę SEO i techniczną.
- Automatyczne testy podstawowych funkcji.
- Procedurę preview, akceptacji i publikacji.
- Szablon dokumentacji i przekazania projektu.

**Czego nie budujemy:** wizualnego edytora, kreatora drag-and-drop, automatycznego generatora kompletnej witryny, wielodostępnego panelu, systemu szablonów sprzedawanego jako produkt ani osobnego Website Engine.

---

# CZĘŚĆ III — ROADMAPA BUDOWY KROK PO KROKU

## Etap 0 — Decyzje biznesowe i zakres startowy

**Cel:** wiedzieć dokładnie, co sprzedajemy pierwszego dnia, komu i na jakich zasadach.

- [ ] Potwierdzić główną grupę klientów: małe i średnie firmy w UK.
- [ ] Ustalić, że podstawową usługą startową jest strona internetowa dla firmy.
- [ ] Wybrać 2–4 usługi dodatkowe, które można od razu rzetelnie dostarczyć: np. utrzymanie strony, podstawowe SEO, Local SEO i formularze leadowe.
- [ ] Określić, które usługi są dostępne od startu, które po zdobyciu doświadczenia, a które są ofertą przyszłą.
- [ ] Ustalić, że strony klientów będą tworzone po angielsku.
- [ ] Ustalić, że strona SITEOWNIA będzie po angielsku i polsku.
- [ ] Ustalić obszar obsługi: UK i sposób realizacji projektów zdalnych.
- [ ] Określić typy klientów i branże, od których rozpoczniemy.
- [ ] Zdefiniować minimalny i maksymalny zakres standardowego projektu.
- [ ] Przygotować zasady wyceny projektów niestandardowych.
- [ ] Przygotować listę usług wyłączonych z podstawowego pakietu.
- [ ] Ustalić, jak wygląda obsługa poprawek i dodatkowych prac.
- [ ] Ustalić sposób pobierania zaliczek i płatności końcowej.
- [ ] Ustalić warunki hostingu, domen, opieki i dostępu do kont.
- [ ] Sprawdzić kwestie rejestracji działalności, podatków, fakturowania, umów i ubezpieczenia odpowiednie do działalności w UK.

**Rezultat etapu:** jasna oferta startowa, zasady wyceny i granice odpowiedzialności. Nie zaczynamy od budowania oprogramowania.

## Etap 1 — Fundamenty techniczne i Claude Code

**Cel:** przygotować bezpieczne i powtarzalne środowisko do pracy.

- [ ] Utworzyć repozytorium projektu strony SITEOWNIA.
- [ ] Utworzyć konto/organizację GitHub i ustalić zasady dostępu.
- [ ] Skonfigurować lokalne środowisko developmentu.
- [ ] Wybrać i potwierdzić stack technologiczny. Rekomendowany punkt wyjścia dla strony firmowej i wielu witryn marketingowych: Astro + TypeScript; ostateczny wybór powinien uwzględniać hosting, formularze, CMS i wymagania projektu.
- [ ] Skonfigurować formatowanie, linting i sprawdzanie typów.
- [ ] Skonfigurować podstawowy proces build i testów.
- [ ] Skonfigurować środowisko preview/staging i produkcję.
- [ ] Skonfigurować sekrety i zmienne środowiskowe poza repozytorium.
- [ ] Dodać podstawowe logowanie błędów.
- [ ] Ustalić zasady branchy, pull requestów i commitów.
- [ ] Dodać README z instrukcją uruchomienia i wdrożenia.
- [ ] Utworzyć główny `CLAUDE.md` z krótkimi zasadami projektu.
- [ ] Utworzyć `.claude/rules/` dla zasad kodu, SEO, dostępności, bezpieczeństwa i jakości.
- [ ] Przygotować kilka powtarzalnych skills dla Claude Code, np. audyt SEO, implementacja strony, test formularza, review dostępności i kontrola przed wdrożeniem.
- [ ] Używać subagentów Claude Code tylko do jasno odseparowanych zadań, np. SEO review, QA lub security review.
- [ ] Ustalić workflow: analiza → plan → implementacja → testy → review → wdrożenie.
- [ ] Dodać automatyczny build/test przy zmianach w repozytorium, jeśli jest to proste do skonfigurowania.
- [ ] Przygotować procedurę backupu i odtworzenia repozytorium oraz danych formularzy.

**Nie budować:** złożonej infrastruktury, mikroserwisów, wielu repozytoriów bez potrzeby ani własnego systemu deploymentu.

**Rezultat etapu:** gotowe środowisko, z którego można bezpiecznie tworzyć i publikować stronę.

## Etap 2 — Marka i strona SITEOWNIA

**Cel:** uruchomić profesjonalną witrynę, która wyjaśnia ofertę i zdobywa zapytania.

### 2.1. Marka i komunikacja

- [ ] Zatwierdzić nazwę, logo i podstawową identyfikację.
- [ ] Ustalić kolory, typografię, styl zdjęć, ikon i ilustracji.
- [ ] Ustalić ton komunikacji po angielsku i polsku.
- [ ] Przygotować jasne pozycjonowanie marki i główną obietnicę wartości.
- [ ] Ujednolicić nazwy usług i sposób opisywania pakietów.

### 2.2. Struktura strony

- [ ] Homepage — English.
- [ ] Homepage — Polski.
- [ ] Services — English.
- [ ] Usługi — Polski.
- [ ] Website Design.
- [ ] Small Business Websites.
- [ ] One Page Websites.
- [ ] Website Redesign.
- [ ] Website Maintenance.
- [ ] SEO Services.
- [ ] Local SEO.
- [ ] GEO / AI Search Visibility — tylko z uczciwym wyjaśnieniem zakresu i ograniczeń.
- [ ] Pricing / Cennik lub strona wyjaśniająca sposób wyceny.
- [ ] Portfolio.
- [ ] Case Studies — publikować tylko prawdziwe projekty i wyniki.
- [ ] About / O nas.
- [ ] Contact / Kontakt.
- [ ] FAQ.
- [ ] Blog / Resources.
- [ ] Privacy Policy.
- [ ] Cookie information/policy, jeśli jest wymagana dla wdrożonych technologii.
- [ ] Terms / warunki świadczenia usług.
- [ ] Service Agreement lub odpowiednia strona opisująca zasady współpracy.

### 2.3. Dwujęzyczność

- [ ] Ustalić strukturę adresów, np. `/en/` oraz `/pl/` albo równoważny jasny podział.
- [ ] Dodać przełącznik języka.
- [ ] Przygotować osobne, naturalne treści w obu językach — nie polegać na automatycznym tłumaczeniu bez redakcji.
- [ ] Skonfigurować `hreflang` dla odpowiadających sobie wersji.
- [ ] Ustawić canonicale dla poszczególnych języków.
- [ ] Wygenerować sitemap uwzględniający wersje językowe.
- [ ] Przetestować przełączanie języków na poziomie odpowiednich podstron.
- [ ] Sprawdzić metadane i indeksowanie obu wersji.

### 2.4. Konwersja i kontakt

- [ ] Dodać widoczne CTA do kontaktu i wyceny.
- [ ] Przygotować formularz zapytania o stronę.
- [ ] Dodać walidację i ochronę antyspamową.
- [ ] Skonfigurować wysyłkę formularza na firmowy e-mail.
- [ ] Dodać potwierdzenie dla użytkownika po wysłaniu formularza.
- [ ] Dodać klikany e-mail i telefon, jeśli jest używany.
- [ ] Dodać WhatsApp tylko wtedy, gdy będzie to faktycznie obsługiwany kanał.
- [ ] Przetestować formularze na telefonie i komputerze.
- [ ] Zapisać źródło zapytania w zakresie możliwym bez naruszania prywatności.

### 2.5. Jakość, publikacja i zaufanie

- [ ] Przygotować portfolio z wyraźnym oznaczeniem demonstracyjnych konceptów, jeśli nie są to prace dla realnych klientów.
- [ ] Nie tworzyć fikcyjnych opinii, klientów, certyfikatów ani wyników.
- [ ] Przygotować własne, oryginalne materiały i zdjęcia lub prawidłowo licencjonowane zasoby.
- [ ] Przetestować mobile, tablet i desktop.
- [ ] Sprawdzić podstawową dostępność.
- [ ] Sprawdzić szybkość i Core Web Vitals.
- [ ] Sprawdzić linki, przekierowania, formularze i e-maile.
- [ ] Sprawdzić metadata, canonicale, hreflang, sitemap i robots.txt.
- [ ] Skonfigurować domenę i HTTPS.
- [ ] Opublikować stronę produkcyjną.

**Rezultat etapu:** SITEOWNIA ma publiczną, profesjonalną stronę PL/EN z działającym procesem kontaktu.

## Etap 3 — Oferta, sprzedaż i obsługa pierwszych klientów

**Cel:** móc przyjąć i zrealizować pierwsze zamówienie bez budowania własnego CRM-u.

- [ ] Przygotować 2–3 czytelne pakiety stron lub prosty model wyceny.
- [ ] Opisać, co dokładnie zawiera każdy pakiet.
- [ ] Określić, co jest dodatkowo płatne.
- [ ] Określić liczbę rund poprawek i sposób zgłaszania zmian.
- [ ] Przygotować formularz briefu klienta.
- [ ] Przygotować checklistę materiałów: logo, zdjęcia, usługi, ceny, lokalizacje, dane kontaktowe, godziny, opinie, certyfikaty i preferencje.
- [ ] Przygotować szablon oferty/propozycji.
- [ ] Przygotować szablon zakresu prac i harmonogramu.
- [ ] Przygotować umowę/warunki współpracy i procedurę akceptacji.
- [ ] Ustalić zasady zaliczki, płatności końcowej i opóźnień.
- [ ] Przygotować onboarding klienta.
- [ ] Przygotować checklistę startową projektu.
- [ ] Przygotować checklistę akceptacji projektu.
- [ ] Przygotować checklistę publikacji i przekazania strony.
- [ ] Przygotować instrukcję dla klienta dotyczącą domeny, hostingu, edycji treści i zgłaszania problemów.
- [ ] Wybrać proste narzędzie do faktur i ewidencji płatności.
- [ ] Wybrać proste narzędzie do zarządzania zadaniami i projektami.
- [ ] Ustalić jedno miejsce do rejestrowania zapytań i statusu rozmów.
- [ ] Przygotować szablony odpowiedzi na typowe pytania.

**Rezultat etapu:** firma może obsłużyć klienta od pierwszego zapytania do płatności i przekazania strony.

## Etap 4 — Minimalny system produkcji stron

**Cel:** skracać czas realizacji i utrzymywać jakość bez budowania Website Engine.

- [ ] Utworzyć repozytorium bazowe lub starter projektu strony klienta.
- [ ] Zdefiniować prostą strukturę folderów.
- [ ] Przygotować bazowe komponenty: Header, Navigation, Hero, CTA, Services, Pricing, Gallery, Reviews, FAQ, Contact, Footer.
- [ ] Przygotować warianty tych komponentów, ale nie jeden uniwersalny wygląd dla każdej firmy.
- [ ] Ustalić wspólny system tokenów: kolory, typografia, odstępy, szerokości i breakpointy.
- [ ] Przygotować prostą strukturę danych firmy, np. SiteData.
- [ ] Przygotować checklistę analizy konkurencji i inspiracji wizualnych.
- [ ] Przygotować checklistę art direction dla każdej marki.
- [ ] Przygotować checklistę pisania treści po angielsku.
- [ ] Przygotować checklistę SEO dla nowej witryny.
- [ ] Przygotować checklistę dostępności i responsywności.
- [ ] Przygotować checklistę testów formularzy i integracji.
- [ ] Przygotować proces tworzenia prywatnego preview.
- [ ] Przygotować proces zbierania uwag i akceptacji.
- [ ] Przygotować proces podłączenia domeny i publikacji.
- [ ] Przygotować proces backupu i przekazania projektu.
- [ ] Używać Claude Code do planowania i implementacji na podstawie briefu, a nie do bezrefleksyjnego generowania tych samych stron.

**Ważne:** komponenty mają przyspieszać development. Każda witryna nadal powinna mieć odrębny kierunek artystyczny, strukturę i treści dopasowane do konkretnej firmy.

**Rezultat etapu:** można szybciej wykonywać kolejne projekty, bez kosztu budowy platformy.

## Etap 5 — Fundamenty SEO dla SITEOWNIA

**Cel:** od początku umożliwić wyszukiwarkom poprawne rozumienie, indeksowanie i ocenianie witryny.

- [ ] Przeprowadzić analizę słów kluczowych dla usług SITEOWNIA w UK.
- [ ] Rozdzielić frazy według intencji: zakupowe, porównawcze, informacyjne i lokalne.
- [ ] Wybrać główne frazy dla strony głównej i każdej strony usługi.
- [ ] Przygotować mapę słów kluczowych do adresów URL.
- [ ] Unikać kanibalizacji — jedna główna intencja nie powinna być przypadkowo rozproszona po wielu podobnych stronach.
- [ ] Ustawić title i meta description dla każdej podstrony.
- [ ] Sprawdzić H1 i hierarchię nagłówków.
- [ ] Ustawić canonicale.
- [ ] Wygenerować sitemap XML.
- [ ] Przygotować robots.txt.
- [ ] Dodać odpowiednie dane strukturalne Schema.org.
- [ ] Dodać breadcrumbs, jeżeli pasują do struktury.
- [ ] Sprawdzić linkowanie wewnętrzne.
- [ ] Sprawdzić obrazy i teksty alternatywne.
- [ ] Sprawdzić wydajność i Core Web Vitals.
- [ ] Skonfigurować Google Search Console.
- [ ] Skonfigurować Bing Webmaster Tools.
- [ ] Zgłosić sitemap.
- [ ] Ustawić podstawowy monitoring błędów i indeksowania.
- [ ] Przygotować dashboard lub prosty arkusz wyników.

**Rezultat etapu:** techniczne i on-page SEO jest gotowe do dalszego wzrostu.

## Etap 6 — Strategia treści SEO i publikacja

**Cel:** budować topical coverage na tematy, które mogą doprowadzić do zapytania o usługę.

### 6.1. Strony usługowe

- [ ] Przygotować szczegółową stronę Website Design.
- [ ] Przygotować stronę Small Business Website Design.
- [ ] Przygotować stronę One Page Website Design.
- [ ] Przygotować stronę Website Redesign.
- [ ] Przygotować stronę Website Maintenance.
- [ ] Przygotować stronę SEO Services.
- [ ] Przygotować stronę Local SEO.
- [ ] Przygotować stronę GEO / AI Search Visibility.
- [ ] Dodać wyraźne CTA i odpowiedzi na pytania zakupowe.

### 6.2. Strony branżowe

Tworzyć je etapami, zaczynając od branż z wyraźnym popytem i dobrym dopasowaniem do procesu produkcji:

- [ ] Website Design for Plumbers.
- [ ] Website Design for Electricians.
- [ ] Website Design for Builders / Construction Companies.
- [ ] Website Design for Roofers.
- [ ] Website Design for Landscapers / Gardeners.
- [ ] Website Design for Cleaning Companies.
- [ ] Website Design for Painters and Decorators.
- [ ] Website Design for Flooring Companies.
- [ ] Website Design for Plasterers.
- [ ] Website Design for Bathroom and Kitchen Fitters.
- [ ] Website Design for Locksmiths.
- [ ] Website Design for Pest Control Companies.
- [ ] Website Design for Removals Companies.
- [ ] Website Design for Automotive Businesses.
- [ ] Website Design for Beauty and Hair Businesses.
- [ ] Website Design for Restaurants and Cafes.
- [ ] Website Design for Professional Services.
- [ ] Website Design for Property Services.

Każda strona branżowa musi mieć własną wartość: branżowe problemy, właściwe funkcjonalności, przykładową strukturę, pytania klientów i konkretne korzyści. Nie publikować cienkich, zamienionych tylko nazwą miasta/branży kopii.

### 6.3. Artykuły i materiały informacyjne

- [ ] Przygotować listę pytań właścicieli małych firm o strony internetowe.
- [ ] Przygotować listę pytań o ceny, hosting, domeny i utrzymanie.
- [ ] Przygotować poradniki dotyczące przebudowy i migracji stron.
- [ ] Przygotować poradniki o Local SEO i Google Business Profile.
- [ ] Przygotować poradniki o formularzach i pozyskiwaniu zapytań.
- [ ] Przygotować materiały o SEO i GEO bez obietnic nierealnych wyników.
- [ ] Przygotować porównania rozwiązań, gdy są poparte aktualnymi informacjami.
- [ ] Opracować kalendarz publikacji możliwy do utrzymania.
- [ ] Aktualizować artykuły, które zdobywają wyświetlenia.
- [ ] Łączyć artykuły z odpowiednimi stronami usług.

### 6.4. Zasady jakości treści

- [ ] Każdy materiał ma określoną intencję i grupę odbiorców.
- [ ] Treść odpowiada na pytanie lepiej niż ogólnikowy tekst konkurencji.
- [ ] Informacje techniczne i prawne są weryfikowane przed publikacją.
- [ ] Nie publikujemy zmyślonych danych, opinii, statystyk ani case studies.
- [ ] Treści tworzone z pomocą AI przechodzą redakcję merytoryczną.
- [ ] Strony PL i EN są napisane naturalnie dla danego języka.
- [ ] Artykuły mają sensowne linki do usług i innych materiałów.

**Rezultat etapu:** rośnie liczba użytecznych stron odpowiadających na konkretne potrzeby wyszukiwania.

## Etap 7 — GEO dla SITEOWNIA

**Cel:** tworzyć wiarygodną, dobrze uporządkowaną obecność marki i monitorować jej widoczność w systemach AI.

- [ ] Określić grupę systemów AI monitorowanych przez firmę.
- [ ] Przygotować zestaw pytań zakupowych i informacyjnych związanych ze stronami, SEO, Local SEO i GEO w UK.
- [ ] Ustalić bazowy pomiar: czy SITEOWNIA pojawia się w odpowiedziach i jakie źródła są cytowane.
- [ ] Uporządkować informacje o firmie na własnej stronie.
- [ ] Przygotować czytelne strony usług, FAQ i poradniki.
- [ ] Zapewnić spójność informacji o firmie w wiarygodnych źródłach.
- [ ] Zdobywać prawdziwe wzmianki, referencje i linki z odpowiednich branżowych źródeł.
- [ ] Publikować oryginalne przykłady i materiały eksperckie.
- [ ] Monitorować wybrane pytania okresowo.
- [ ] Zapisywać źródła cytowań i zmiany widoczności.
- [ ] Nie traktować `llms.txt`, Schema ani jednego technicznego ustawienia jako gwarancji obecności w AI.
- [ ] Nie kupować masowych, niskiej jakości wzmianek ani linków.

**Rezultat etapu:** powstaje stały proces monitorowania i poprawiania widoczności GEO, bez obiecywania konkretnego wyniku.

## Etap 8 — Wiarygodność, reputacja i lokalna obecność

**Cel:** wzmocnić zaufanie do marki i ułatwić jej weryfikację.

- [ ] Sprawdzić, czy model działalności SITEOWNIA kwalifikuje się do Google Business Profile.
- [ ] Jeżeli firma kwalifikuje się do profilu, skonfigurować go zgodnie z aktualnymi zasadami Google.
- [ ] Uzupełnić profil o prawdziwe dane i właściwą kategorię.
- [ ] Uporządkować profil Bing Places, jeżeli ma zastosowanie.
- [ ] Uporządkować Apple Business Connect, jeżeli ma zastosowanie.
- [ ] Przygotować profile w odpowiednich katalogach UK.
- [ ] Utrzymywać spójne dane kontaktowe.
- [ ] Zdobywać autentyczne opinie od rzeczywistych klientów, bez kupowania ich i bez selekcjonowania prośby według zadowolenia.
- [ ] Publikować prawdziwe realizacje i referencje za zgodą klientów.
- [ ] Przygotować stronę About z prawdziwymi informacjami o firmie i sposobie pracy.
- [ ] Dodać informacje o autorach lub osobach odpowiedzialnych za treści, gdy to właściwe.
- [ ] Budować relacje i wzmianki w odpowiednich, jakościowych źródłach.

**Rezultat etapu:** SITEOWNIA ma spójną i możliwą do zweryfikowania obecność w sieci.

## Etap 9 — Dostarczanie usług i pierwsze case studies

**Cel:** zamienić pierwsze realizacje w dowód jakości i materiał do dalszego SEO/GEO.

- [ ] Przeprowadzić onboarding pierwszego klienta według checklisty.
- [ ] Zebrać kompletny brief i materiały.
- [ ] Uzgodnić zakres, cenę, terminy i odpowiedzialności.
- [ ] Przeanalizować branżę, konkurencję i grupę docelową.
- [ ] Opracować strukturę strony.
- [ ] Opracować kierunek wizualny.
- [ ] Przygotować angielskie treści strony.
- [ ] Zbudować stronę z użyciem komponentów i rozwiązań bazowych.
- [ ] Wdrożyć podstawowe SEO techniczne i on-page.
- [ ] Wdrożyć formularze i integracje uzgodnione w umowie.
- [ ] Przetestować stronę na urządzeniach i w głównych przeglądarkach.
- [ ] Przekazać preview i zebrać uporządkowane uwagi.
- [ ] Wprowadzić uzgodnione poprawki.
- [ ] Otrzymać akceptację i płatność zgodnie z warunkami.
- [ ] Opublikować stronę.
- [ ] Przekazać dane, dokumentację i instrukcje.
- [ ] Ustalić opiekę techniczną, jeżeli klient ją zamawia.
- [ ] Poprosić o opinię w neutralny sposób po zakończeniu projektu.
- [ ] Uzyskać osobną zgodę na publikację projektu i danych klienta w portfolio.
- [ ] Przygotować case study wyłącznie na podstawie prawdziwych informacji.

**Rezultat etapu:** pierwsze dowody wykonanej pracy, referencje i materiały wspierające kolejne konwersje.

## Etap 10 — Optymalizacja SEO/GEO na podstawie danych

**Cel:** rozwijać to, co pokazuje rzeczywisty potencjał, zamiast publikować treści bez końca.

Co miesiąc:

- [ ] Sprawdzić kliknięcia i wyświetlenia w Google Search Console.
- [ ] Sprawdzić zapytania, na które wyświetla się SITEOWNIA.
- [ ] Sprawdzić strony z największą liczbą wyświetleń.
- [ ] Znaleźć strony z wysokimi wyświetleniami i słabym CTR.
- [ ] Sprawdzić strony na pozycjach blisko pierwszej strony wyników.
- [ ] Poprawić tytuły i opisy tam, gdzie uzasadniają to dane.
- [ ] Rozbudować treści, które mają wyświetlenia i potencjał.
- [ ] Usunąć lub połączyć strony bez odrębnej wartości.
- [ ] Sprawdzić linkowanie wewnętrzne.
- [ ] Sprawdzić błędy indeksowania i wydajności.
- [ ] Sprawdzić źródła zapytań ofertowych.
- [ ] Sprawdzić, które usługi i branże przyciągają najbardziej wartościowe zapytania.
- [ ] Powtórzyć pomiar GEO na ustalonym zestawie pytań.
- [ ] Zarejestrować wnioski i priorytety na kolejny miesiąc.

**Rezultat etapu:** rozwój opiera się na danych o widoczności i zapytaniach, a nie na samej liczbie podstron.

## Etap 11 — Rozszerzanie oferty

**Cel:** dodawać usługi, które zwiększają wartość klienta i przychód powtarzalny, bez odciągania uwagi od głównej oferty.

Kolejność rekomendowana:

1. [ ] Website Care / Maintenance.
2. [ ] Podstawowe SEO i miesięczna optymalizacja.
3. [ ] Local SEO.
4. [ ] Formularze i systemy pozyskiwania leadów.
5. [ ] Konfiguracja gotowego CRM.
6. [ ] Automatyzacje e-mail i podstawowych procesów.
7. [ ] Reputation / Reviews Management.
8. [ ] Rezerwacje, wyceny i płatności przez gotowe systemy.
9. [ ] GEO monitoring i optymalizacja treści.
10. [ ] Zaawansowane automatyzacje i AI.
11. [ ] Kampanie reklamowe dla klientów.
12. [ ] E-commerce, portale i aplikacje na zamówienie.

Każdą nową usługę należy uruchomić dopiero po przygotowaniu procesu, cennika, zakresu odpowiedzialności, checklisty, narzędzi i sposobu raportowania.

## Etap 12 — Skalowanie firmy i automatyzacja wewnętrzna

**Cel:** zwiększać liczbę projektów bez proporcjonalnego zwiększania chaosu.

- [ ] Mierzyć czas realizacji każdego typu strony.
- [ ] Mierzyć marżę i koszty narzędzi dla projektów.
- [ ] Identyfikować powtarzalne zadania, które warto automatyzować.
- [ ] Automatyzować onboarding i kompletowanie materiałów.
- [ ] Automatyzować checklisty i przypomnienia projektowe.
- [ ] Automatyzować testy, buildy i kontrole jakości.
- [ ] Ustandaryzować raporty i przekazanie strony.
- [ ] Ustandaryzować opiekę techniczną.
- [ ] Dodać CRM lub bardziej zaawansowane narzędzie dopiero wtedy, gdy prosty system przestanie wystarczać.
- [ ] Rozważyć portal klienta dopiero wtedy, gdy liczba klientów i powtarzalne potrzeby uzasadnią jego budowę.
- [ ] Rozważyć oddzielne repozytoria dopiero wtedy, gdy skala i granice odpowiedzialności tego wymagają.
- [ ] Delegować zadania lub współpracować z podwykonawcami, gdy obłożenie i marża to uzasadnią.

**Warunek budowy własnego systemu:** musi istnieć powtarzalny problem biznesowy, którego nie da się rozsądnie rozwiązać prostym gotowym narzędziem. Sam fakt, że można coś zaprogramować, nie jest powodem do budowania tego.

---

# CZĘŚĆ IV — ORGANICZNY SYSTEM POZYSKIWANIA KLIENTÓW

## 16. Zasada kanałowa

SITEOWNIA nie prowadzi własnego pozyskiwania klientów przez cold outreach ani płatne kampanie. Głównym mechanizmem wzrostu jest połączenie:

1. **SEO:** strony usługowe, branżowe, poradniki, techniczna jakość, linkowanie i autorytet.
2. **GEO:** użyteczne treści, jednoznaczne informacje o firmie, wiarygodne źródła, wzmianki i monitoring odpowiedzi AI.

Katalogi, profile firmy, opinie, publikacje eksperckie i partnerstwa mogą wspierać te dwa filary, ale muszą być traktowane jako element budowania organicznej obecności, a nie osobny outboundowy kanał sprzedaży.

## 17. Priorytet stron i treści

Kolejność tworzenia treści:

1. Strona główna i najważniejsze strony usług.
2. Strony odpowiadające na intencję zakupową.
3. Najważniejsze strony branżowe.
4. Strony opisujące proces, zakres, ceny i współpracę.
5. FAQ i poradniki odpowiadające na pytania przed zakupem.
6. Case studies po zdobyciu prawdziwych realizacji.
7. Porównania i bardziej zaawansowane treści eksperckie.
8. Dalsze branże i lokalizacje tylko tam, gdzie istnieje realny popyt i możliwość dostarczenia wartości.

Nie tworzymy setek lokalnych stron z podmienioną nazwą miasta. Strona lokalizacyjna musi mieć rzeczywistą treść i uzasadnienie.

## 18. Mierniki wzrostu

### SEO

- Kliknięcia organiczne.
- Wyświetlenia organiczne.
- CTR.
- Pozycje i widoczność dla wybranych fraz.
- Liczba zaindeksowanych, wartościowych stron.
- Ruch na stronach usługowych.

### GEO

- Liczba monitorowanych pytań.
- Wzmianki o SITEOWNIA.
- Cytowania i źródła, gdy są widoczne.
- Porównanie obecności z konkurencją.
- Zmiana wyników w czasie, przy zachowaniu tej samej metody pomiaru.

### Biznes

- Liczba organicznych zapytań ofertowych.
- Liczba zapytań kwalifikowanych.
- Liczba wysłanych ofert.
- Współczynnik wygranych ofert.
- Przychód z organicznie pozyskanych klientów.
- Średnia wartość projektu.
- Przychód powtarzalny z opieki i usług miesięcznych.
- Czas realizacji i marża.

**Najważniejsza zasada:** wzrost ruchu jest pośrednim wskaźnikiem. Ostatecznym wynikiem jest liczba właściwych zapytań i rentownych klientów.

---

# CZĘŚĆ V — STANDARDY JAKOŚCI, BEZPIECZEŃSTWA I ZGODNOŚCI

## 19. Standard realizacji każdej strony klienta

- [ ] Umówiony zakres i kryteria akceptacji.
- [ ] Uzgodniony właściciel domeny i kont hostingowych.
- [ ] Legalne prawa do użytych zdjęć, fontów i materiałów.
- [ ] Treści zatwierdzone przez klienta.
- [ ] Responsywność przetestowana na kilku rozmiarach ekranu.
- [ ] Formularze i integracje przetestowane.
- [ ] Linki, telefony i e-maile sprawdzone.
- [ ] Podstawowe SEO on-page i techniczne sprawdzone.
- [ ] Przekierowania przygotowane przy migracji.
- [ ] Dane strukturalne zgodne z rzeczywistą treścią.
- [ ] Podstawowe zabezpieczenia i ochrona antyspamowa.
- [ ] Prywatność i cookies sprawdzone pod kątem użytych narzędzi.
- [ ] Kopia/plan odtworzenia zgodny z platformą.
- [ ] Akceptacja klienta udokumentowana.
- [ ] Przekazanie dostępu i instrukcji.

## 20. Dane, prywatność i bezpieczeństwo

- Minimalizować zbierane dane.
- Zabezpieczać formularze i integracje.
- Nie umieszczać kluczy API ani haseł w repozytorium.
- Używać odpowiednich uprawnień kont.
- Nie przechowywać danych klientów dłużej, niż jest to uzasadnione.
- Określić role SITEOWNIA i klienta w przetwarzaniu danych.
- Przy usługach przetwarzających dane klienta przygotować odpowiednie warunki i umowy.
- Sprawdzać wymagania UK GDPR i PECR dla danego procesu.
- Weryfikować zasady dotyczące cookies, analityki, e-maili, SMS i automatyzacji przed wdrożeniem.
- Stosować kontrolę dostępu i logowanie działań tam, gdzie jest to potrzebne.
- Przy AI nie wysyłać do dostawcy danych poufnych bez odpowiedniej podstawy, zabezpieczeń i zgody/uzgodnienia z klientem.

Ten dokument nie zastępuje porady prawnej, księgowej ani podatkowej. Umowy, polityki i procesy przetwarzania danych należy dopasować do faktycznego modelu działalności i aktualnych wymagań UK.

## 21. Zasady uczciwego marketingu

SITEOWNIA nie będzie:

- Gwarantować pierwszej pozycji w Google.
- Gwarantować określonej liczby leadów lub sprzedaży bez podstaw.
- Gwarantować pojawienia się w ChatGPT, Gemini lub Google AI Overviews.
- Tworzyć fikcyjnych opinii, klientów, certyfikatów ani case studies.
- Obiecywać, że migracja nie wpłynie na pozycje.
- Gwarantować usunięcia negatywnych opinii.
- Masowo publikować niskiej jakości stron tylko dla słów kluczowych.
- Kupować spamowych linków ani korzystać z automatycznych sieci linków.
- Wdrażać nieuzgodnionych trackerów lub automatyzacji komunikacyjnych.

---

# CZĘŚĆ VI — CO ŚWIADOMIE ODKŁADAMY

## 22. Funkcje i systemy, których nie budujemy na starcie

Poniższe elementy są wyłączone z pierwszej wersji planu, nawet jeśli mogą być interesujące technicznie:

- [ ] Website Engine / kreator stron.
- [ ] Edytor wizualny drag-and-drop.
- [ ] Automatyczny generator całych stron jako platforma.
- [ ] Własny wielodostępny CRM.
- [ ] Własny panel klienta.
- [ ] Własny system fakturowania i księgowości.
- [ ] Własny system płatności lub subskrypcji.
- [ ] Własny system rezerwacji.
- [ ] Własny system SMS/WhatsApp.
- [ ] Własny system monitorowania pozycji SEO.
- [ ] Własny crawler i platforma do analizy słów kluczowych.
- [ ] Własna platforma do automatyzacji porównywalna z Make/Zapier/n8n.
- [ ] Mikroserwisy i rozbudowana architektura wielorepozytoryjna bez realnej potrzeby.
- [ ] Rozbudowana aplikacja mobilna.

Można korzystać z istniejących komponentów, bibliotek, narzędzi i usług zewnętrznych. Nie należy jednak przepisywać ich funkcjonalności tylko po to, aby mieć własny produkt.

## 23. Kiedy wrócić do odłożonych pomysłów

Do budowy większego systemu wracamy dopiero wtedy, gdy spełnione są wszystkie istotne warunki:

1. Firma ma płacących klientów i powtarzalny popyt.
2. Problem występuje regularnie, a nie tylko w jednym projekcie.
3. Gotowe narzędzia są zbyt drogie, ograniczone lub nie pasują do procesu.
4. Istnieje realistyczny koszt budowy, utrzymania, bezpieczeństwa i wsparcia.
5. Budowa nie odciągnie nieproporcjonalnie zasobów od sprzedaży i realizacji.
6. Własne rozwiązanie daje mierzalną korzyść biznesową.

---

# CZĘŚĆ VII — KOLEJNOŚĆ PRIORYTETÓW

## 24. Co jest najważniejsze

| Priorytet | Obszar | Dlaczego |
|---|---|---|
| P0 | Oferta i zasady współpracy | Bez tego nie da się bezpiecznie sprzedawać |
| P0 | Strona SITEOWNIA PL/EN | Główne miejsce prezentacji firmy i konwersji |
| P0 | Formularz i obsługa zapytań | Musi działać od pierwszego dnia |
| P0 | Proces realizacji stron | Pozwala dostarczyć usługę pierwszym klientom |
| P0 | Podstawy SEO technicznego | Warunek poprawnego indeksowania i dalszego wzrostu |
| P1 | Strony usługowe i branżowe | Trafiają w intencje zakupowe |
| P1 | Content SEO | Buduje pokrycie tematów i widoczność |
| P1 | GEO monitoring i treści | Rozwija drugi filar organicznej obecności |
| P1 | Portfolio i case studies | Zwiększają wiarygodność po realnych realizacjach |
| P2 | Local SEO i reputacja SITEOWNIA | Wzmacniają lokalną obecność, jeśli profil jest kwalifikowany |
| P2 | Utrzymanie stron i usługi miesięczne | Budują powtarzalny przychód |
| P3 | CRM, automatyzacje i AI dla klientów | Rozszerzają ofertę po uruchomieniu podstaw |
| P3 | Portale, aplikacje i e-commerce | Projekty wymagające większych zasobów |

## 25. Pierwsza wersja SITEOWNIA — definicja ukończenia

SITEOWNIA jest gotowa do rozpoczęcia działalności, gdy:

- [ ] Istnieje jasna i realistyczna oferta startowa.
- [ ] Działa własna strona po angielsku i polsku.
- [ ] Strona ma prawidłową strukturę techniczną i podstawowe SEO.
- [ ] Formularz kontaktowy działa i dostarcza wiadomości.
- [ ] Istnieje profesjonalny adres e-mail.
- [ ] Istnieją warunki współpracy, wycena i procedura płatności.
- [ ] Istnieje brief klienta i checklista materiałów.
- [ ] Istnieje proces realizacji strony od briefu do publikacji.
- [ ] Istnieje repozytorium bazowe lub starter, który przyspiesza pracę.
- [ ] Istnieje checklista testów i przekazania strony.
- [ ] Jest skonfigurowane monitorowanie SEO.
- [ ] Jest przygotowany plan pierwszych treści SEO.
- [ ] Jest przygotowany bazowy zestaw pytań do monitorowania GEO.
- [ ] Firma nie obiecuje usług ani funkcji, których nie jest jeszcze gotowa dostarczyć.

## 26. Codzienna zasada podejmowania decyzji

Przed rozpoczęciem nowego zadania zadajemy sobie pięć pytań:

1. Czy to pomaga zdobyć organiczną widoczność lub zapytanie od klienta?
2. Czy to pomaga dostarczyć i rozliczyć usługę dla klienta?
3. Czy rozwiązuje problem, który już występuje w realnym projekcie?
4. Czy można osiągnąć ten sam rezultat gotowym narzędziem lub prostszym procesem?
5. Czy wykonanie tego teraz jest ważniejsze niż uruchomienie oferty, SEO albo realizacja płatnego projektu?

Jeśli zadanie nie wspiera żadnego z pierwszych trzech punktów, a jednocześnie nie jest konieczne do bezpieczeństwa lub jakości, odkładamy je.

---

# Podsumowanie strategii

SITEOWNIA ma wystartować jako niewielka, sprawna agencja cyfrowa, a nie jako firma budująca własną platformę. Jej podstawą są profesjonalne strony internetowe, a rozwój oferty obejmuje SEO, Local SEO, GEO, opiekę techniczną, pozyskiwanie leadów, automatyzacje i rozwiązania biznesowe.

Własna witryna działa w dwóch językach: angielskim i polskim. Strony tworzone dla klientów są po angielsku. Pozyskiwanie klientów SITEOWNIA opiera się wyłącznie na organicznym SEO i GEO. Claude Code wspiera cały proces techniczny, ale nie zastępuje kontroli jakości, weryfikacji treści ani odpowiedzialności za wdrożenie.

**Najpierw uruchamiamy ofertę, stronę i proces realizacji. Następnie systematycznie budujemy widoczność SEO/GEO i zdobywamy pierwsze realizacje. Dopiero potem automatyzujemy i rozbudowujemy firmę.**
