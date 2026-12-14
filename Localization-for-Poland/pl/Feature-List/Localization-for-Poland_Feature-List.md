# Polska Lokalizacja – Lista funkcjonalności

<figure>
<img src="images/Localization-for-Poland_Feature-List/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Uprawnienia

### Dedykowane zestawy uprawnień dla użytkowników lokalizacji

W celu umożliwienia korzystania z aplikacji zostały stworzone specjalne zestawy uprawnień. Każdy zestaw pokrywa pewien obszar z zakresu Polskiej Lokalizacji potrzebny dla poszczególnych ról w organizacji.

### Zestaw uprawnień KSeF (EXW KSeF)

Dedykowany zestaw uprawnień EXW KSeF przeznaczony dla użytkowników pracujących z dokumentami KSeF, obejmujący dostęp do konfiguracji KSeF, tworzenia dokumentów oraz obszarów przetwarzania KSeF.

## Księga Główna

### Bilans

Dodana modyfikacja pozwala skonfigurować bilans w oparciu o tylko zapisy kredytowe lub tylko zapisy debetowe. Źródłem danych będą wtedy księgi pomocnicze dostawców i nabywców. Do bilansu zostały dodane dodatkowe Typy kwot: Nabywca debet i kredyt oraz Dostawca debet i kredyt.

### Rachunek zysków i strat

Dodatkowy raport w ramach Polskiej Lokalizacji, do którego wyliczenia będą brane pod uwagę konta Księgi Głównej określone typem Rachunek wyników. W tym wypadku również są dostępne dodatkowe Typy kwot, jak w przypadku Bilansu.

### Szablony dzienników zapasów

Funkcjonalność ta przypisuje ustawioną Główną grupę księgową do wybranej instancji Dziennika zapasów, a następnie przypisuje ją na wierszach tworzonych w Dziennikach zapasów, co pozwala uniknąć uzupełniania tego pola każdorazowo manualnie przez użytkownika.

### Wycena i raport różnic kursowych na rachunkach bankowych

Mechanizm pozwalający na automatyczne obliczanie, księgowanie i raportowanie różnic kursowych zrealizowanych na rachunkach bankowych i kasach, działający zgodnie z metodą wyceny FIFO, który przygotowuje wycenę bilansową środków pieniężnych.

### Szczegółowe zapisy różnic kursowych

Dodatkowa tabela prezentująca powiązania zapisów – wejściowy\<\>wyjściowy wraz z prezentacją kwot, kursów walut oraz wyliczonych różnic.

### Rejestr korekt kursów wymiany

Dodatkowa tabela prezentująca dane historyczne korekt kursów wymiany. Zawiera m.in. nr dokumentu źródłowego dla każdego zapisu.

### Wycena bilansowa

Funkcjonalność umożliwia kalkulację różnic kursowych, powstałych na otwartych rozrachunkach nabywców i dostawców według kursu waluty z dnia przeprowadzenia wyceny oraz zaksięgowanie powstałych różnic na odpowiednich kontach z dokładnością do konkretnego dokumentu.

### Dodatkowe funkcje wyceny bilansowej

Istnieje możliwość wygenerowania dedykowanego raportu różnic kursowych podczas uruchamiania wyceny, uruchomienia funkcji w trybie testowym i sprawdzenia poprawności kalkulacji bez księgowania różnic na kontach, a także możliwość uruchomienia kalkulacji osobno dla konta nabywcy czy dostawcy.

### Wycofanie wyceny bilansowej należności/zobowiązań

Funkcjonalność umożliwia wyksięgowanie różnic kursowych z datą kolejnego okresu.

### Import kursów walut z NBP

Gotowy mechanizm importu kursów walut z NBP na żądanie z wybranego dnia lub okresu. Możliwe jest też ustawienie automatycznego importu kursów walut.

### Roczny plan amortyzacji

Raport przedstawiający przewidywane koszty amortyzacji elementów majątku trwałego w okresie roku.

### Zestawienie obrotów i sald (K/G, Nabywcy, Dostawcy)

Zestawienie kont K/G, Dostawców, Nabywców obejmujące wykaz wszystkich kont syntetycznych, ich salda początkowe, obroty debetowe i kredytowe oraz salda końcowe (dla Dostawców i Nabywców z podziałem na grupę księgową).

## Obsługa należności i zobowiązań

### Kreator faktur korygujących sprzedaży

Funkcjonalność do tworzenia faktur korygujących sprzedaży wraz z wierszami przed/po na podstawie wybranej faktury sprzedaży. Wprowadza pole Przyczyna korekty i pozwala na korygowanie ilości, cen, stawek VAT, rabatów. Jest możliwe wystawianie jednej faktury korygującej sprzedaży do: faktur nieistniejących w systemie Business Central (dane z Bilansu Otwarcia), pojedynczej faktury, wielu faktur sprzedaży (korekty zbiorcze).

### Korekty zbiorcze

W ramach kreatora faktur korygujących istnieje funkcja pozwalająca skorygować zbiorczo wiele wybranych faktur sprzedaży. Dzieje się to przez pobranie wierszy korygowanych dla zadanego okresu czasu oraz automatycznego narzucenia rabatu procentowego lub rabatu kwotowego (kluczem wartościowym) dla pobranych wierszy. Funkcja te może być użyta przy generowaniu korekt z tytułu udzielonych bonusów okresowych.

### Konfiguracja korekt wg przyczyny korekty

Funkcjonalność umożliwia konfigurację zachowania „Utwórz wszystkie wiersze zapasu” w scenariuszach korekt sprzedaży osobno dla poszczególnych przyczyn korekty. Pozwala to na bardziej szczegółową kontrolę sposobu tworzenia dokumentów korygujących w zależności od scenariusza biznesowego.

### Przeksięgowanie zapisu zobowiązania na innego dostawcę

Funkcjonalność umożliwia wskazanie na fakturze zakupu płatnika dokonującego rozliczenia z dostawcą towaru/usługi, na którego zostanie przeksięgowany zapis rozrachunku. Dzięki temu można śledzić rozrachunki w historii transakcji pierwotnego dostawcy oraz zapisywać do rejestru VAT informacje wymagane przez ustawę VAT, zaś zobowiązanie automatycznie przeksięgowywać na kartotekę innego dostawcy, w szczególności pracownika.

### Wydruki dokumentów (sprzedaż)

Szablony wydruków dokumentów sprzedaży zostały dostosowane do wymogów polskiego prawa. Dostępne są następujące wydruki: Potwierdzenie zamówienia sprzedaży, Zamówienie sprzedaży, Faktura proforma sprzedaży, Faktura sprzedaży, Faktura serwisu, Faktura korygująca sprzedaży, Potwierdzenie wydania sprzedaży, Przyjęcie zwrotu sprzedaży.

### Wydruki faktur zaliczkowych (PL)

Funkcjonalność zapewnia polskie layouty wydruków dla faktur zaliczkowych oraz korekt faktur zaliczkowych, w tym obsługę powiązanych odwołań do dokumentów zaliczkowych oraz identyfikatorów związanych z KSeF.

### Raporty uzgodnienia sald Nabywców i Dostawców

Raporty Potwierdzenie salda Nabywcy i Potwierdzenie salda Dostawcy, przedstawiają stan należności lub zobowiązań na wybrany dzień.

### Mechanizm podzielonej płatności (MPP / SplitPayment)

Funkcjonalność umożliwia zastosowanie mechanizmu podzielonej płatności na dokumentach sprzedaży – w tym wyświetlanie odpowiedniej informacji o MPP na wydrukach. Jej celem jest zapewnienie zgodności z obowiązkami podatkowymi wynikającymi z polskich regulacji prawnych oraz umożliwienie prawidłowego oznaczenia transakcji objętych obowiązkowym lub dobrowolnym zastosowaniem mechanizmu podzielonej płatności.

### Obowiązkowa data otrzymania dokumentu

Możliwość ustawienia obowiązku wypełnienia pola Data wpływu dokumentu na dokumentach zakupu. Gdy ta opcja jest włączona system nie pozwoli zaksięgować dokumentu zakupu bez uzupełnionej Daty wpływu dokumentu.

### Polska Klasyfikacja Wyrobów i Usług (PKWiU)

PKWiU ma zastosowanie w statystyce, ewidencji, dokumentacji, rachunkowości oraz w urzędowych rejestrach i systemach informacyjnych administracji publicznej. W ramach Polskiej Lokalizacji została dodana możliwość wprowadzenia do systemu różnych kodów PKWiU wraz z opisem, przypisanie ich do kartotek zapasów, a następnie ich używanie na wierszach dokumentów sprzedaży.

### Pobieranie danych z GUS na kartotekach Nabywcy, Dostawcy, Kontaktu

Funkcja pozwala na pobieranie aktualnych danych kontrahenta z Bazy Internetowej REGON, prowadzonej przez Główny Urząd Statystyczny. Funkcjonalność dostępna jest podczas tworzenia nowego kontrahenta (w tym Kontaktu), jak również podczas aktualizacji istniejących rekordów. Funkcjonalność jest również **dostępna dla kontrahentów incydentalnych** oraz udostępniona do rozszerzalności partnerskiej.

### Raportowanie Intrastat dla Polski

Funkcjonalność umożliwia tworzenie raportów Intrastat zgodnych z obowiązującymi w Polsce przepisami prawa, określonymi przez Główny Urząd Statystyczny oraz służby celne. Raporty te służą do przekazywania danych statystycznych o obrocie towarowym pomiędzy Polską a innymi państwami członkowskimi Unii Europejskiej. Funkcja dostosowuje standard systemu Business Central do przepisów obowiązujących w Polsce.

## Obsługa środków pieniężnych

### Kalkulacja i księgowanie różnic kursowych w transakcjach bankowych

Funkcjonalność pozwalająca na obliczenie metodą FIFO stanu rachunku walutowego.

## Obsługa VAT

### Weryfikacja statusu VAT

Usługa umożliwiająca sprawdzenie czy podmiot jest czynnym, zwolnionym czy też niezarejestrowanym podatnikiem w VAT. Weryfikacja statusu VAT jest możliwa z poziomu kartoteki Nabywcy, Dostawcy, Kontaktu oraz dokumentów sprzedaży i zakupu. Na dokumentach ten status jest weryfikowany automatycznie.

### Rejestr weryfikacji statusu VAT

Dodatkowa tabela, w której zapisywane są sprawdzenia statusu VAT z każdego dnia. Rejestrowana jest data sprawdzenia oraz jego wynik.

### Weryfikacja konta bankowego kontrahenta

Weryfikacja numeru konta bankowego kontrahenta w wykazie podmiotów zarejestrowanych jako podatnicy VAT (tzw. Biała Lista). Zawiera też archiwum z listą wykonanych weryfikacji konta, ich datą i wynikiem sprawdzenia.

### Rejestr VAT Sprzedaży i Zakupu

Dodatkowy raport do kalkulacji kwoty podatku VAT należnego i naliczonego za wybrany okres rozliczeniowy. Możliwe jest prezentowanie osobno rejestru dla Sprzedaży, Zakupu lub obu.

### Deklaracja VAT UE

Możliwość konfiguracji i eksportu deklaracji VAT UE do pliku XML, w tym eksportu XML korekty deklaracji z wykorzystaniem dedykowanej oficjalnej struktury korekty. Informacja podsumowująca o dokonanych transakcjach wewnątrzwspólnotowych w danym okresie jest tworzona przy użyciu ulepszonej logiki kwalifikacji transakcji, opartej przede wszystkim na prefiksie kraju w numerze VAT oraz konfiguracji kraju UE.

### Korekta deklaracji VAT UE (VIES) – eksport XML

Funkcjonalność obsługuje eksport XML korekt deklaracji VAT UE (VIES) z wykorzystaniem dedykowanej oficjalnej struktury korekty, w tym generowanie wyłącznie wierszy korekty oraz przechowywanie wartości „przed” wymaganych do prawidłowego raportowania korekt.

### Ulepszona logika kwalifikacji transakcji UE

Wprowadzona została ulepszona logika określania transakcji VAT UE, oparta przede wszystkim na prefiksie kraju w numerze VAT oraz konfiguracji kraju UE. Zapewnia to większą spójność pomiędzy deklaracjami VAT UE a raportowaniem JPK VAT.

### Rozszerzalność VAT UE

Dodane zdarzenia integracyjne umożliwiają partnerom rozszerzenie lub nadpisanie standardowej logiki kwalifikacji transakcji VAT UE oraz określania krajów UE dla scenariuszy specyficznych dla klienta.

### Data wykonania usługi/dostawy towaru

Dodatkowe pole na dokumentach sprzedaży i zakupu oraz na wydrukach tych dokumentów. Data ta jest też przenoszona do Rejestru VAT. Istnieje też możliwość ustawienia pobierania kursu wymiany waluty, bądź automatyczne ustawianie daty VAT względem daty wykonania usługi/dostawy towaru.

### Data VAT - osobny kurs do VAT

Dodatkowe pole w umożliwiające podanie dwóch różnych kursów wymiany waluty w dokumentach zakupu i sprzedaży oraz w dziennikach. W efekcie powstają dwa zapisy na kontach K/G, Dostawców i Nabywców - z podziałem na kwotę VAT i wartość netto. Data VAT przenoszona jest do zapisów VAT i na podstawie tej daty tworzony jest wydruk rejestru VAT oraz obliczana deklaracja VAT.

### Szczegółowe zapisy VAT

W tabeli Zapisy VAT zostały dodane nowe kolumny w celu dokładniejszej analizy i większej kontroli nad zmianami podatku VAT i okresu w jakim ma być rozliczany. Dodano m.in. pola: Podstawa VAT, Kwota VAT oraz informacje potrzebne do plików JPK oraz deklaracji VAT.

### Odwrotne obciążenie VAT

Funkcjonalność określająca typ kalkulacji VAT powodująca księgowanie podatku od strony zakupu i sprzedaży oraz pozwalająca naliczyć wartość podatku z typem odwrotne obciążenie z innym kursem przeliczeniowym niż kurs zastosowany dla kwoty faktury.

### Księgowanie pełnego VAT

Możliwość wprowadzenia kwoty podstawy VAT manualnie przez użytkownika, odnośnie księgowań, które obejmują wyłącznie kwotę podatku VAT.

### VAT przełożony

Funkcjonalność pozwalająca odroczyć rozliczenie VAT należnego i naliczonego w sytuacji, kiedy nie ma możliwości rozliczenia kwoty VAT w danej chwili. Mechanizm umożliwia także zaksięgowanie kwot odroczonego podatku VAT na odrębne konta księgi głównej. Dzięki temu suma obrotów w rejestrze VAT w danym okresie jest zgodna z sumą obrotów kont księgi głównej, na których rejestrowany jest bieżący VAT naliczony i należny. Dodatkowo funkcjonalność umożliwia zarządzanie odroczonym podatkiem VAT poprzez Arkusz przełożonego VAT.

### Pomijanie transakcji w ewidencji VAT

Mechanizm umożliwiający oznaczenie wybranych transakcji, które mają być pominięte w ewidencji VAT.

### VAT niepodlegający odliczeniu

Funkcjonalność pozwalająca odliczyć tylko część VAT naliczonego księgując automatycznie część nie podlegającą odliczeniu w koszty.

### Księgowanie VAT z poziomu dzienników K/G (Kontrahenci Incydentalni)

Funkcjonalność, która umożliwia uproszczone ewidencjonowanie zdarzeń gospodarczych, bez konieczności tworzenia faktur zakupu oraz zakładania osobnych kartotek dostawcom, z którymi firma prowadzi sporadyczne transakcje i nie chce tworzyć dla takich podmiotów kartoteki w systemie. Utworzona została lista Kontrahentów incydentalnych, którą można uzupełnić danymi kontrahentów i z której możemy korzystać podczas księgowania VAT z poziomu dzienników.

## KSeF / Krajowy System e-Faktur

### KSeF – fakturowanie sprzedaży (FA(3))

Umożliwia tworzenie ustrukturyzowanych faktur KSeF dla dokumentów sprzedaży w formacie FA(3) oraz wysyłanie ich do Krajowego Systemu e-Faktur bezpośrednio z Business Central, w tym obsługę faktur sprzedaży, faktur serwisowych, faktur korygujących oraz dedykowanej numeracji dokumentów KSeF.

### Konfiguracja komunikacji z KSeF

Zapewnia dedykowaną konfigurację komunikacji z KSeF, w tym wybór środowiska (Test / Demo / Produkcja), ustawienia połączenia API, import certyfikatu, pobieranie certyfikatu publicznego oraz komunikację sesyjną z usługami Ministerstwa Finansów.

### Tryby przetwarzania dokumentów KSeF

Obsługuje wiele trybów przetwarzania dokumentów KSeF, w tym Create and Send, Create and Edit, Create and set Ready to Send oraz Skip in KSeF. Dzięki temu firmy mogą kontrolować, czy dokumenty są wysyłane automatycznie, przygotowywane do ręcznej weryfikacji, czy wyłączane z przetwarzania KSeF.

### Automatyczna obsługa KSeF (Job Queue)

Funkcjonalność obsługuje automatyczne przetwarzanie KSeF z wykorzystaniem kolejki zadań oraz E-Documents, w tym automatyczne tworzenie dokumentów KSeF, generowanie XML, wysyłkę do KSeF oraz przetwarzanie odpowiedzi wraz ze statusami dokumentów, identyfikatorem KSeF i informacjami UPO.

### Kontrolowane tworzenie dokumentów (KSeF Ready)

Funkcjonalność wprowadza kontrolowane tworzenie dokumentów KSeF z wykorzystaniem znacznika KSeF Ready, aby zapobiegać przedwczesnemu, zduplikowanemu lub wynikającemu z księgowania podglądowego tworzeniu dokumentów KSeF oraz zwiększyć niezawodność zarówno ręcznego, jak i automatycznego przetwarzania KSeF.

### Zarządzanie sesjami KSeF i UPO

Funkcjonalność zapewnia zarządzanie sesjami dla wysłanych plików KSeF, w tym monitorowanie statusu sesji, podgląd UPO, śledzenie dokumentów przetworzonych i zakończonych błędem oraz obsługę zamykania problematycznych sesji.

### Kody QR KSeF i wydruki dokumentów

Funkcjonalność obsługuje generowanie kodów QR KSeF oraz dedykowane layouty wydruków dla polskich dokumentów sprzedaży, w tym scenariusze z identyfikatorem KSeF i bez niego, a także wydruki dostosowane do wymagań prawnych i operacyjnych związanych z KSeF. Kody QR są generowane natywnie w systemie Business Central przy użyciu wbudowanej funkcjonalności Polskiej Lokalizacji, bez konieczności wykorzystania dodatkowych usług lub komponentów zewnętrznych.

### Import faktur zakupu z KSeF

Funkcjonalność obsługuje pobieranie faktur zakupu oraz korekt zakupu z KSeF i ich przetwarzanie przy użyciu standardowego mechanizmu E-Documents w Business Central, w tym pobieranie FA(3), tworzenie dokumentów oraz przetwarzanie przychodzących dokumentów wewnątrz Business Central.

### Podgląd dokumentów KSeF

Umożliwia podgląd i wizualizację zaimportowanych faktur zakupu KSeF bezpośrednio w Business Central, w tym podgląd oparty na XML, prezentację PDF/HTML, akcje podglądu faktury zakupu oraz rozszerzoną prezentację danych FA(3).

### Podgląd oparty o XSL

Umożliwia renderowanie podglądu faktury na podstawie standardowej transformacji XSL lub transformacji XSL dostarczonej przez klienta albo partnera, wspierając niestandardowe scenariusze wizualizacji KSeF wewnątrz Business Central.

### Automatyczny import dokumentów KSeF

Funkcjonalność obsługuje automatyczny, cykliczny import przychodzących dokumentów KSeF z wykorzystaniem kolejki zadań, umożliwiając firmom planowanie pobierania faktur zakupu w tle bez ręcznego działania użytkownika.

### Split Payment w KSeF

Funkcjonalność obsługuje scenariusze mechanizmu podzielonej płatności w KSeF, umożliwiając powiązanie dedykowanego rachunku bankowego MPP z głównym rachunkiem faktury oraz uwzględnienie go w XML KSeF i na wydrukach dokumentów, gdy jest to wymagane.

### Odwrotne obciążenie (P_18)

Funkcjonalność obsługuje uzupełnianie pola KSeF P_18, czyli oznaczenia odwrotnego obciążenia, na podstawie ustawień księgowych VAT lub logiki systemowej, w tym dla scenariuszy krajowego i zagranicznego odwrotnego obciążenia.

### Mapowanie VAT dla KSeF

Funkcjonalność zapewnia mapowanie specyficzne dla KSeF w ustawieniach księgowych VAT, w tym stawkę VAT KSeF, domyślne statusy KSeF dla zakupu i sprzedaży oraz pola podstawy prawnej wykorzystywane podczas generowania ustrukturyzowanych faktur KSeF.

### Obsługa korekt KSeF

Funkcjonalność obsługuje scenariusze korekt KSeF, w tym korekty finansowe oraz opisowe korekty danych dokumentu realizowane przez faktury korygujące sprzedaży, z dedykowaną logiką przetwarzania i zachowaniem wysyłki do KSeF.

### Import korekt zakupu

Funkcjonalność obsługuje import faktur korygujących zakupu z KSeF, w tym kontrolowaną obsługę wierszy przed i po korekcie oraz scenariusze tworzenia wyłącznie nagłówka, gdy automatyzacja wierszy nie jest wiarygodna.

### Rozszerzalność (events)

Funkcjonalność dodaje zdarzenia rozszerzalności dla partnerów w różnych obszarach przetwarzania KSeF, w tym generowania XML, obsługi sesji, tworzenia dokumentów zakupu oraz analizowania przychodzących korekt, umożliwiając kontrolowaną personalizację bez modyfikowania logiki głównej aplikacji.

### Integracja z Continia Document Capture

Funkcjonalność zapewnia opcjonalne rozszerzenie pomostowe, które automatycznie przekazuje dokumenty KSeF zaimportowane przez Polską Lokalizację do Continia Document Capture za pośrednictwem Continia Delivery Network, w tym obsługę logów przesyłania, ustawień retencji oraz śledzenia XML.

## JPK

### Obsługa generowania wymaganych plików JPK

Aplikacja umożliwia gromadzenie danych wymaganych dla wszystkich obsługiwanych plików JPK oraz generowanie tych plików w formacie XML, w strukturze zgodnej z wymogami Ministerstwa Finansów. Obsługiwane pliki obejmują: JPK VAT(3), JPK FA(4), JPK BANK, JPK KR(1), JPK MAG(1), JPK ST_KR oraz JPK KR_PD i ST_PD (JPK CIT).

### Archiwum deklaracji JPK

Funkcjonalność zapewnia historię i archiwum deklaracji JPK, w tym przechowywanie wygenerowanych plików XML wraz z powiązanymi zapisami deklaracji, opisami archiwum, stronami przeglądu archiwum, ponownym eksportem XML oraz odtwarzaniem zarchiwizowanych zapisów na potrzeby weryfikacji lub korekt.

### Obsługa wersji schem JPK

Funkcjonalność obsługuje zarządzanie wersjami schem JPK VAT, w tym domyślne użycie wersji schemy V7x_v3 w bieżącej linii wydań.

### Eksport JPK KR2

Funkcjonalność obsługuje generowanie pliku JPK KR z wykorzystaniem nowego mechanizmu eksportu KR2 XMLPort oraz umożliwia kontrolowane przygotowanie danych rejestru przed eksportem.

### Rozszerzony filtr tekstowy JPK

Funkcjonalność rozszerza domyślną logikę filtrowania tekstu JPK, obsługując szerszy zakres znaków łacińsko-europejskich, cyfr i znaków interpunkcyjnych, a jednocześnie umożliwia filtrom zdefiniowanym przez użytkownika rozszerzanie, a nie zastępowanie domyślnego zestawu znaków.
