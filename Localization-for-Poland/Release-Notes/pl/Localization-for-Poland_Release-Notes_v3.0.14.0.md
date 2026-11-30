# Polska Lokalizacja – Informacje o wydaniu 3.0.14.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.14.0 – 30 marca 2026](#wersja-30140--30-marca-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.14.0 – 30 marca 2026

To wydanie Polskiej Lokalizacji wprowadza zestaw usprawnień oraz poprawek związanych przede wszystkim z obsługą KSeF, funkcjonalnościami E‑Documents oraz zgodnością systemu z najnowszą wersją Business Central (BC28).

Zakres zmian obejmuje zarówno poprawki merytoryczne wynikające z realnych scenariuszy partnerów, jak i rozszerzenia mające na celu zwiększenie stabilności, kompletności danych oraz zgodności z wymogami polskich przepisów.

W tej wersji poprawiono szereg kluczowych procesów związanych z integracją KSeF - w szczególności obsługę importu dokumentów zakupowych, poprawność generowanych struktur FA(3), zarządzanie błędami, mapowanie danych oraz mechanizmy pobierania dokumentów. Wprowadzono również usprawnienia w obszarze rejestrów VAT, księgi głównej, wydruków, jak i funkcji pomocniczych (np. przeksięgowanie na dostawcę).

W ramach zgodności technologicznej wersja 3.0.14.0 zapewnia pełną kompatybilność z Microsoft Dynamics 365 Business Central 28, obejmując zmiany aplikacyjne, platformowe oraz rozszerzenia frameworków E‑Documents i API.

Celem tego wydania jest zapewnienie stabilnego działania systemu w środowiskach produkcyjnych i przygotowanie partnerów oraz klientów do dalszego rozwoju funkcjonalności związanych z KSeF i polskimi regulacjami podatkowymi.

Szczegóły zmian zostały opisane poniżej oraz w dokumentacji.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywacja funkcjonalności KSeF w Business Central

- Włączona opcja Allow HttpClient Requests dla rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E‑Document Core

### Lista zmian

#### Funkcjonalności

- **Kompatybilność z wersją Business Central 28**

  Polska Lokalizacja została dostosowana do współpracy z wersją Microsoft Dynamics 365 Business Central 28, obejmując zmiany wprowadzone w warstwie aplikacyjnej i platformowej.

  W ramach dostosowania uwzględniono:

  - analizę i aktualizację obiektów zależnych od zmian w standardzie BC28,

  - dostosowanie integracji z E‑Documents oraz mechanizmami rozszerzalności wprowadzonymi w tej wersji,

  - weryfikację i dostosowanie funkcjonalności KSeF, JPK oraz pozostałych elementów lokalizacji PL do nowych interfejsów oraz zmian w modelu danych BC,

  - zapewnienie pełnej kompatybilności z procesem aktualizacji środowisk do wersji BC28.

  Zmiana gwarantuje poprawne działanie lokalizacji na najnowszej wersji systemu i umożliwia partnerom oraz klientom bezproblemową migrację do BC28.

- **KSeF - Pobieranie faktur zakupu oraz integracja ze standardem E‑Dokumentów**

  Dodano pełną obsługę importu faktur zakupu i korekt zakupu z KSeF. Funkcjonalność oparta jest na standardowym mechanizmie E‑Dokumentów w Business Central, który odpowiada za rejestrowanie dokumentów przychodzących i ich dalsze przetwarzanie.\
  Rozszerzenia przygotowane w ramach lokalizacji Polski obejmują:

  - obsługę połączenia API KSeF wykorzystywaną również do dokumentów wychodzących,

  - pobieranie plików FA(3) i ich przekazywanie do standardowego przepływu E‑Dokumentów,

  - mapowanie danych z FA(3) do nagłówków faktury zakupu oraz korekty faktury zakupu,

  - automatyczne tworzenie nagłówków dokumentów zakupu z danych KSeF,

  - wizualizację zawartości faktury poprzez podgląd HTML/PDF z KSeF oraz transformację XSLT FA(3).

  Funkcjonalność umożliwia użytkownikom przeglądanie, weryfikację oraz dalsze przetwarzanie dokumentów zakupowych pobranych z KSeF bez opuszczania systemu Business Central.

- **KSeF - Zdarzenia umożliwiające rozszerzanie procesu tworzenia dokumentów zakupu**

  Dodano zdarzenia wywoływane przed utworzeniem nagłówków i wierszy dokumentów zakupu podczas importu z KSeF. Zdarzenia te pozwalają rozszerzać logikę tworzenia dokumentów, modyfikować wartości w nagłówkach i wierszach oraz wpływać na sposób generowania dokumentów na podstawie XML FA(3).

  Udostępniono między innymi zdarzenie z parametrem TempPurchLine oraz zdarzenie OnBeforeInsertEDocumentTempPurchHeader.

- **KSeF - Konfiguracja pomijania linii komentarzy**

  Dodano nowe ustawienie w Ustawieniach KSeF umożliwiające kontrolę, czy linie komentarzy mają być uwzględniane podczas generowania dokumentów KSeF.

  Mechanizmy tworzenia wierszy dokumentów sprzedaży i dokumentów usługowych zostały rozszerzone tak, aby respektowały nową konfigurację.

- **Faktury zaliczkowe - polskie układy wydruków**

  Dodano polskie układy dokumentów wydruku dla faktur zaliczkowych (ROZ) oraz korekt faktur zaliczkowych (KOR_ROZ). Układy są zgodne z wymaganiami ustawy o VAT, w tym:

  - prezentują wymagane informacje na dokumentach zaliczkowych,

  - zapewniają prawidłowe prezentowanie numerów faktur zaliczkowych na fakturze końcowej,

  - obsługują dane wynikające z integracji z KSeF, w tym numery KSeF powiązanych dokumentów.

- **REGON - Udostępnienie publicznej funkcji pobierania danych kontrahenta z usług rządowych**

  W ramach rozszerzenia integracji z rejestrem REGON dodano możliwość wywoływania usługi pobierania danych kontrahenta z poziomu rozszerzeń partnerów.

  Dotychczas mechanizm pobierania danych REGON był dostępny wyłącznie wewnętrznie – w codeunit 72271788 „EXW PLX Regon Svc. Connector”, który miał typ dostępu internal i nie pozwalał na użycie go poza dodatkiem lokalizacyjnym.

  W celu umożliwienia tworzenia własnych procesów automatyzacji oraz integracji, dodano nową publiczną funkcję w codeunit 72271787 „EXW PLX Regon Svc. Mgt.”, która udostępnia pobieranie danych kontrahenta na podstawie numeru NIP oraz wypełnia strukturę danych przekazywaną referencjami.

  Nowa funkcja umożliwia pobieranie:

  - numeru REGON,

  - pełnej nazwy kontrahenta,

  - kodu pocztowego,

  - adresu,

  - miasta,

  - kodu kraju.

  Funkcjonalność ta umożliwia partnerom i użytkownikom tworzenie własnych rozszerzeń opartych o dane pozyskiwane bezpośrednio z usług rządowych, bez konieczności opierania się na wewnętrznych obiektach lokalizacji.

- **KSeF - Zdarzenia umożliwiające ingerencję w tworzenie wierszy dokumentów przychodzących (CU 72271650)**

  W odpowiedzi na potrzeby partnerów rozszerzono mechanizm importu dokumentów zakupu z KSeF o możliwość ingerencji w proces tworzenia wierszy dokumentu.

  W codeunit 72271650 „EXW KSeF Incoming XML Parser” dodano nowe zdarzenie wywoływane w funkcji CreateSinglePurchaseLine przed utworzeniem wiersza dokumentu (sekcja przed wstawieniem rekordu do tabeli tymczasowej).

  Udostępnione zdarzenie przekazuje parametr TempPurchLine, co pozwala rozszerzeniom modyfikować lub uzupełniać dane wiersza przed jego zapisaniem.

  Dodatkowo wprowadzono zdarzenie OnBeforeInsertEDocumentTempPurchHeader, umożliwiające wpływ na sposób tworzenia nagłówka dokumentu zakupu importowanego z FA(3).

  Zmiana zapewnia elastyczność integracji i umożliwia partnerom dostosowanie logiki tworzenia wierszy oraz nagłówków dokumentów zakupu zgodnie ze specyficznymi potrzebami biznesowymi.

#### Poprawki błędów

- **KSeF - Mapowanie daty dostawy (P_6) w imporcie faktur zakupu**

  Logika importu dokumentów zakupowych KSeF została rozszerzona tak, aby prawidłowo interpretować i przenosić wartość pola P_6 z pliku FA(3) do pola EXW Data dostawy towaru/usługi na dokumencie zakupu.

  Zmiana zapewnia automatyczne wypełnienie wymaganych pól lokalizacyjnych oraz umożliwia księgowanie wsadowe bez konieczności ręcznej korekty danych.

- **KSeF - Poprawne przypisanie danych kontrahenta w przypadkach Sell‑to ≠ Customer**

  Zaktualizowano mechanizm mapowania danych kontrahenta podczas generowania dokumentów KSeF.

  Jeżeli kontrahent Sell‑to różni się od głównego kontrahenta dokumentu sprzedaży, pola Partner 3 są teraz poprawnie wypełniane danymi Sell‑to, dzięki czemu dokument KSeF odzwierciedla rzeczywiste strony transakcji zgodnie ze strukturą dokumentu w Business Central.

- **KSeF - Umożliwienie tworzenia dostawcy podczas importu (VendorNIP)**

  Dodano zdarzenie udostępniające wartość VendorNIP podczas analizy danych kontrahenta przy imporcie dokumentów zakupowych z KSeF.

  Pozwala to rozszerzeniom automatycznie tworzyć lub aktualizować karty dostawców na podstawie danych odczytanych z pliku FA(3).

- **KSeF - Korekta nazwy węzła XML**

  Poprawiono generowanie struktury FA(3) tak, aby węzeł XML odpowiedzialny za numer klienta miał nazwę zgodną ze schemą FA(3) (\<NrKlienta\>).

  Zastępuje to używaną wcześniej nieprawidłową nazwę i zapewnia zgodność dokumentów z wymogami walidacyjnymi KSeF.

- **KSeF - Precyzja pola ilości (Quantity) w FA(3)**

  Pole Quantity w tabeli KSeF Line zostało zaktualizowane o odpowiednią liczbę miejsc dziesiętnych, co zapobiega obcinaniu wartości ilości podczas generowania FA(3).

  Zapewnia to zgodność z dokumentem źródłowym i poprawne odwzorowanie danych w KSeF.

- **KSeF - Sterowanie ponownym pobieraniem dokumentów po błędzie**

  Mechanizm importu dokumentów przychodzących z KSeF został zmodyfikowany tak, aby dokumenty, które zakończyły się błędem przetwarzania, nie były automatycznie pobierane ponownie.

  W przypadku błędu tworzony jest pojedynczy wpis e‑dokumentu, który użytkownik może ponownie przetworzyć ręcznie.

  Zapobiega to nadmiernemu przyrostowi danych oraz ułatwia analizę i obsługę błędnych dokumentów.

- **KSeF - Wydruk faktury sprzedaży gdy KSeF jest wyłączony**

  Zaktualizowano logikę wydruków faktur sprzedaży i korekt tak, aby nie wymagały istnienia konfiguracji KSeF, jeżeli funkcjonalność KSeF jest wyłączona.

  Dodano warunkową obsługę walidacji, co umożliwia poprawne generowanie wydruków niezależnie od ustawień KSeF.

- **KSeF - Integracja z Document Capture – kolejność weryfikacji VAT**

  Poprawiono sekwencję działań wykonywanych podczas rejestracji dokumentów w Continia Document Capture.

  Weryfikacja VAT jest teraz uruchamiana dopiero po utworzeniu rekordu zamówienia sprzedaży, co eliminuje błędy wynikające z prób walidacji danych przed powstaniem dokumentu w Business Central.

- **KSeF - Obsługa pobierania więcej niż 10 dokumentów**

  Mechanizm pobierania dokumentów z KSeF został rozszerzony o pełne wykorzystanie parametrów PageSize i PageOffset, umożliwiając pobranie całego zestawu dokumentów z KSeF, a nie tylko pierwszych 10 wyników zwracanych domyślnie przez API.

- **Przełożony VAT - Odwrotne obciążenie**

  Rozszerzono obsługę pola Przełożony VAT tak, aby działała poprawnie również w przypadku faktur objętych mechanizmem Reverse Charge.

  Po zaznaczeniu flagi VAT jest księgowany na konta przełożone zgodnie z konfiguracją VAT Posting Setup, co zapewnia spójność z krajową logiką VAT przełożonego.

- **JPK_VAT - Wyodrębnianie kodów kraju z numerów VAT/TIN**

  Udoskonalono mechanizm interpretacji prefiksów w numerach VAT/TIN, aby zapobiegać nieprawidłowemu przypisywaniu kodów kraju.

  Prefiksy, które nie są oficjalnymi kodami państw (np. „EU”), nie są już traktowane jako kody krajów przy generowaniu struktur JPK.

- **Wydruk faktury sprzedaży - prezentacja danych Sell‑to**

  Zaktualizowano układ wydruku faktury sprzedaży tak, aby zawierał pełne dane Sell‑to Customer obok danych Bill‑to Customer, zapewniając kompletną prezentację stron transakcji.

- **Przeksięgowanie na dostawcę - przypisywanie kodu źródłowego**

  Funkcjonalność przeksięgowania zobowiązań między dostawcami została rozszerzona o możliwość nadawania kodu źródłowego dla generowanych zapisów księgowych.

  Dodano nowe ustawienie w konfiguracji kodów źródłowych i zmodyfikowano logikę księgowania tak, aby kod był automatycznie przekazywany również do pola D_5 w strukturze JPK.

- **JPK_V7M – Nieprawidłowa struktura XML korekty z powodu pustego węzła**

  Podczas generowania korekty JPK_V7M dla części ewidencyjnej, mechanizm tworzył w pliku XML pusty węzeł , mimo że korekta dotyczyła wyłącznie danych ewidencyjnych i nie zawierała sekcji deklaracyjnej.

  Obecność pustego węzła powodowała niezgodność ze schematem JPK_V7M oraz błąd walidacji pliku w narzędziach zewnętrznych.

  Zaktualizowano mechanizm generowania korekt JPK_V7M w taki sposób, aby węzeł był dodawany wyłącznie wtedy, gdy korekta faktycznie obejmuje część deklaracyjną.

  Dla korekt dotyczących samej części ewidencyjnej węzeł nie jest obecnie generowany, dzięki czemu plik XML jest zgodny z oficjalną strukturą i przechodzi walidację bez konieczności ręcznej edycji.

- **Post Back w wycenie różnic kursowych – nieprawidłowe grupowanie zapisów i brak rozdzielenia transakcji w JPK KR_PD**

  W procesie wyceny różnic kursowych, podczas wykonania operacji Post Back, system generował jeden zbiorczy zapis księgi głównej obejmujący wiele odrębnych operacji wynikających z wyceny.

  To powodowało:

  - nieprawidłowe grupowanie transakcji w księdze głównej,

  - wygenerowanie tylko jednego węzła Zapis w pliku JPK KR_PD,

  - brak możliwości jednoznacznego odwzorowania transakcji w strukturze CIT.

  Mechanizm został rozszerzony tak, aby:

  - każda operacja wyceny była księgowana jako osobny zapis K/G,

  - w JPK KR_PD generowany był oddzielny węzeł Zapis dla każdej transakcji,

  - zachowana była pełna identyfikowalność operacji w raportach CIT.

  Zmiany zapewniają prawidłową prezentację i zgodność transakcji z wymaganiami logicznymi struktury KR_PD.

- **JPK CIT – poprawa struktury KR_PD (ZOiS, obowiązkowe pola, źródła operacji, D5/D10)**

  W trakcie testów JPK CIT wykryto szereg niezgodności w generowanym pliku JPK KR_PD:

  - brak obowiązkowego węzła ZOiS pomiędzy sekcjami Kontrahent i Dziennik,

  - brak walidacji wymaganych pól Powiat i Gmina dla Podmiotu 1,

  - brak przekazywania numeru źródła operacji dla FIFO wyceny kont bankowych,

  - nieuzupełnianie pól D_5 oraz D_10 dla wyceny i dokumentów zakupu,

  - niepoprawne przekazywanie opisu księgowania w polu D_10.

  Wprowadzono następujące zmiany:

  - Dodano węzeł ZOiS zgodny ze schemą JPK CIT.

  - Wprowadzono walidację obowiązkowych pól Powiat i Gmina podczas generowania pliku.

  - Dodano przekazywanie numeru źródła przy wycenie FIFO kont bankowych, co umożliwia prawidłowe uzupełnienie pól D_5 i D_10.

  - Rozszerzono logikę generowania pól D_5 i D_10, tak aby odzwierciedlały źródło operacji oraz opis księgowania.

  - Dodano nowe pole w JPK Setup, umożliwiające konfigurację sposobu generowania identyfikatorów.

  - Poprawiono obsługę opisu dla faktur zakupu, tak aby pole D_10 odzwierciedlało opis księgowania dokumentu.

  Zmiany zapewniają pełną zgodność pliku KR_PD z aktualną strukturą JPK CIT.

- **KSeF - Nieprawidłowa struktura XML w dokumentach wychodzących z powodu braku atrybutu XmlName**

  W procesie generowania dokumentów KSeF w formacie FA(3) wykryto nieprawidłową strukturę XML polegającą na braku atrybutu XmlName = 'NrKlienta' w definicji elementu odpowiedzialnego za numer klienta.

  W efekcie zamiast oczekiwanego węzła, w pliku XML pojawiał się element techniczny wynikający z nazwy pola w aplikacji, co powodowało:

  - niezgodność struktury z wymaganiami FA(3),

  - odrzucenie dokumentu lub błąd przetwarzania po stronie KSeF,

  - brak możliwości poprawnego powiązania danych kontrahenta w systemach zewnętrznych.

  Mechanizm generowania XML został rozszerzony tak, aby:

  - element odpowiedzialny za numer klienta posiadał jawnie ustawiony atrybut XmlName = 'NrKlienta',

  - struktura XML generowanych dokumentów FA(3) była zgodna z obowiązującą specyfikacją KSeF,

  - puste wartości były prawidłowo pomijane poprzez zastosowanie istniejącego wywołania currXMLport.Skip().

  Zmiana eliminuje problem niepoprawnej nazwy elementu i zapewnia pełną zgodność generowanych dokumentów z wymaganiami systemu KSeF.

- **KSeF - Nieprawidłowa nazwa węzła XML w eksporcie FA(3)**

  W module generującym strukturę FA(3) poprawiono definicję węzła XML odpowiedzialnego za numer klienta.

  W XML Port powiązanym z codeunit EXW KSeF Management element był generowany jako \<Partner3NrKlienta\>, podczas gdy zgodnie ze schemą FA(3) powinien nazywać się \<NrKlienta\>.

  Zmieniono definicję węzła w XML Porcie tak, aby używał poprawnej nazwy \<NrKlienta\>, dzięki czemu dokumenty FA(3) są zgodne ze strukturą wymaganą przez KSeF.

- **Odwrotne obciążenie – nieprawidłowe wartości w rejestrach VAT przy 50% VAT nieodliczalnym**

  Dla faktur zakupu z mechanizmem odwrotnego obciążenia, w konfiguracji obejmującej częściową nieodliczalność VAT (np. 50%), system poprawnie tworzył księgowania w księdze głównej, jednak w rejestrach VAT pojawiały się nieprawidłowe wartości dla wiersza Sprzedaż – VAT należny.

  Podstawa i kwota VAT w rejestrze były obliczane jedynie od części netto podlegającej odliczeniu, podczas gdy w przypadku odwrotnego obciążenia podstawą do wyliczenia VAT należnego powinna być pełna wartość netto dokumentu.

  Zmieniono logikę generowania zapisów VAT tak, aby przy odwrotnym obciążeniu wartości w rejestrach VAT były obliczane od pełnej podstawy netto, niezależnie od procentu VAT nieodliczalnego.

  Aktualne działanie zapewnia spójność pomiędzy zapisami VAT i księgą główną oraz prawidłowe odwzorowanie części odliczalnej i nieodliczalnej VAT.

- **KSeF – Obsługa zadań wysyłki w sytuacji braku dokumentów (CU EXW KSeF Sales Job)**

  W przypadku uruchomienia zadania wysyłki dokumentów do KSeF, gdy brak jest dokumentów oczekujących na wysyłkę, proces kończył się błędem, mimo że brak danych jest scenariuszem prawidłowym.

  Logikę w codeunit EXW KSeF Sales Job dostosowano tak, aby sytuacja braku dokumentów nie powodowała błędu.

  Zadanie kończy się teraz prawidłowo ze statusem „Completed”, bez prób aktualizowania statusów e‑dokumentów dla pustego zestawu.
