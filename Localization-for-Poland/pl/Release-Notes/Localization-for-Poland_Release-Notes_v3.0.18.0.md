# Polska Lokalizacja – Informacje o wydaniu 3.0.18.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.18.0 – 28 maja 2026](#wersja-30180--28-maja-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.18.0 – 28 maja 2026

To wydanie Localization for Poland koncentruje się na stabilności, poprawności oraz zgodności w obszarach KSeF, VAT UE (VIES), JPK/JPK oraz scenariuszy korekt sprzedaży, bezpośrednio bazując na fundamencie funkcjonalnym wprowadzonym w poprzednich wersjach.

Wersja 3.0.18.0 nie wprowadza nowych, istotnych procesów biznesowych, lecz dostarcza konsolidację i doprecyzowanie funkcjonalności dodanych w ostatnim czasie. Znaczna część aktualizacji adresuje przypadki brzegowe, regresje oraz luki użyteczności, zidentyfikowane przez partnerów w trakcie rzeczywistego użytkowania systemu, w szczególności w złożonych scenariuszach korekt i automatyzacji.

Całościowo wersja 3.0.18.0 wzmacnia operacyjną stabilność Localization for Poland, ogranicza ryzyko nieprawidłowego raportowania lub błędów automatyzacji oraz zapewnia bardziej przewidywalną platformę dla partnerów i klientów przygotowujących się na rosnącą presję regulacyjną związaną z KSeF oraz raportowaniem ustawowym.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywacja funkcjonalności KSeF w Business Central

- Włączona opcja Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **Import KSeF – Ulepszona wizualizacja zaimportowanych faktur zakupu (parytet danych FA(3))**

  Wizualizacja faktur zakupu importowanych z KSeF została znacząco ulepszona w celu dokładniejszego odzwierciedlenia pełnej zawartości struktury XML FA(3).\
  Wcześniej podgląd faktury dostępny w Business Central nie prezentował wszystkich prawnie i biznesowo istotnych informacji zawartych w XML KSeF, co wymagało od użytkowników weryfikacji szczegółów faktury bezpośrednio w systemie KSeF.

  W ramach tej aktualizacji:

  - wizualizacja została rozszerzona w celu lepszego dopasowania do oficjalnego widoku faktury w KSeF

  - w Business Central prezentowane są dodatkowe elementy FA(3), co poprawia kompletność i przejrzystość danych użytkownicy mogą wiarygodnie przeglądać zaimportowane faktury zakupu bez konieczności korzystania z portalu KSeF

  Ulepszona wizualizacja obejmuje między innymi:

  - poprawne referencje do faktur oraz kontekst korekt

  - prezentację faktur korygowanych i faktur referencyjnych (w tym scenariuszy zaliczek)

  - obsługę korekt danych nabywcy (Podmiot 2K)

  - prezentację podmiotów trzecich (Podmiot 3, pierwsze wystąpienie)

  - informacje o umowach i zamówieniach (numer, data, wartość)

  - linie zamówień oraz dodatkowe elementy FA(3 istotne dla korekt i scenariuszy specjalnych)

  Dodatkowo w ustawieniach KSeF wprowadzono nową opcję konfiguracji, która umożliwia klientom i partnerom włączenie wizualizacji opartej na własnym pliku XSL oraz przesyłanie i zarządzanie własną transformacją XSL dla podglądu faktur KSeF.\
  Funkcja ta poprawia zgodność z wymogami ustawy o VAT, zwiększa gotowość audytową oraz zapewnia większą elastyczność partnerom i klientom wymagającym dostosowanej wizualizacji faktur KSeF w Business Central.

- **KSeF – Kontrolowane tworzenie dokumentów KSeF przy użyciu flagi KSeF Ready**

  Aby zapobiec przedwczesnemu lub niezamierzonemu tworzeniu dokumentów KSeF, system kontroluje teraz proces tworzenia dokumentów KSeF przy użyciu dedykowanej flagi **KSeF Ready**.

  Wcześniej dokumenty KSeF mogły być tworzone lub przechwytywane przez mechanizmy automatyzacji w trakcie trwania procesu księgowania lub gdy dokumenty były tworzone jedynie tymczasowo (na przykład podczas księgowania w trybie podglądu). Mogło to prowadzić do nieprawidłowych, zdublowanych lub błędnie ponumerowanych dokumentów KSeF.

  W ramach tej aktualizacji:

  - po zaksięgowaniu faktury sprzedaży lub serwisowej bądź faktury korygującej dokument jest oznaczany jako KSeF Ready

  - dokumenty KSeF są tworzone wyłącznie wtedy, gdy flaga KSeF Ready ma wartość true

  - dokumenty utworzone podczas księgowania w trybie podglądu lub przetwarzania pośredniego są wykluczone z tworzenia KSeF

  - w przypadku usunięcia zaksięgowanego dokumentu sprzedaży jest on automatycznie oznaczany jako Pomiń w KSeF

  - dla istniejących danych procedura aktualizacji ustawia KSeF Ready = true dla wszystkich zaksięgowanych dokumentów, które nie są oznaczone jako Pomiń w KSeF

  - ręczne akcje Utwórz dokument KSeF oraz Utwórz i otwórz dokument KSeF na zaksięgowanych fakturach sprzedaży automatycznie ustawiają flagę przed utworzeniem dokumentu.

  Mechanizm ten zwiększa przewidywalność, eliminuje ryzyko przedwczesnych lub zdublowanych wysyłek do KSeF oraz znacząco poprawia niezawodność zarówno ręcznego, jak i automatycznego przetwarzania KSeF.

- **KSeF – Akcja podglądu faktury**

  Na stronie faktury KSeF dodano akcję **Podgląd**. Akcja ta renderuje plik XML KSeF do postaci HTML przy użyciu skonfigurowanej transformacji XSL (standardowej lub niestandardowej).

  Umożliwia to użytkownikom wizualne sprawdzenie dokładnej zawartości dokumentu KSeF bezpośrednio w Business Central, poprawiając użyteczność i ograniczając konieczność weryfikacji dokumentów w zewnętrznym portalu KSeF.

- **KSeF – Ulepszona obsługa kodów krajów VAT**

  Obsługa kodów krajów w dokumentach KSeF została ulepszona w celu zapewnienia poprawności i spójności zarówno dla scenariuszy unijnych, jak i pozaunijnych.

  W ramach tej aktualizacji:

  - Kod kraju VAT klienta oraz Kod kraju VAT Podmiotu 3 są przechowywane bezpośrednio w nagłówku dokumentu KSeF

  - pola te są widoczne na stronie faktury KSeF

  - wykrywanie kraju na podstawie numeru VAT UE zostało scentralizowane i ujednolicone.

  Zmiany te zapewniają, że identyfikacja kraju w XML FA(3) KSeF jest wyprowadzana z właściwego kontekstu identyfikacji podatkowej i pozostaje spójna z logiką VAT UE (VIES) oraz raportowaniem SAFT VAT.

- **VAT UE (VIES) – Ulepszone określanie transakcji unijnych i rozszerzalność dla partnerów**

  Logika odpowiedzialna za określanie, które transakcje są uwzględniane w deklaracji VAT UE (VIES), została ulepszona i doprecyzowana.

  Wcześniej kwalifikacja transakcji opierała się na ograniczonym i nie zawsze jednoznacznym zestawie warunków, co mogło prowadzić do niespójności pomiędzy deklaracjami VAT UE a raportowaniem SAFT VAT, szczególnie w złożonych scenariuszach transgranicznych.

  W ramach tej aktualizacji:

  - prefiks kraju w numerze VAT stanowi podstawowe kryterium kwalifikacji transakcji unijnych

  - walidacja członkostwa w UE jest konsekwentnie stosowana na podstawie konfiguracji kraju/regionu

  - raportowanie VAT UE (VIES) jest spójne z danymi SAFT VAT.

  Dodatkowo wprowadzono nowe event integracyjny, który umożliwia partnerom nadpisywanie lub rozszerzanie domyślnej logiki, implementację reguł specyficznych dla klienta oraz pełną kontrolę nad tworzeniem linii deklaracji VAT UE w sytuacjach, gdy standardowa logika jest niewystarczająca.

- **VAT UE (VIES) – Eksport korekt deklaracji do XML**

  Dla deklaracji VAT UE (VIES) typu **Korekta** system generuje teraz plik XML przy użyciu dedykowanego schematu korekty.

  W ramach tej aktualizacji:

  - pliki XML korekt są generowane w oficjalnym formacie VIE‑K

  - każda linia korekty zawiera wartości z odpowiadającego jej pierwotnego okresu rozliczeniowego

  - linie, w których kwota oraz flaga transakcji trójstronnej UE nie uległy zmianie, są pomijane

  - kolumny Kwota (LCY) – przed oraz Transakcja trójstronna UE – przed są dostępne na liniach deklaracji VIES dla korekt.

  Zapewnia to pełną zgodność raportowania korekt VAT UE z wymogami Ministerstwa Finansów.

- **JPK – Historia i archiwum deklaracji JPK**

  Wprowadzono nowy mechanizm historii i archiwizacji deklaracji SAFT (JPK) w celu poprawy identyfikowalności, gotowości audytowej oraz długoterminowej kontroli nad wygenerowanymi plikami SAFT.

  Wcześniej po wygenerowaniu i wyeksportowaniu pliku SAFT brakowało centralnej historii pokazującej, jakie rekordy zostały użyte, jaki był stan danych oraz jak ponownie wyeksportować wcześniej utworzoną deklarację.

  W ramach tej aktualizacji:

  - wygenerowane pliki SAFT są archiwizowane wraz z bazowymi zapisami deklaracji

  - użytkownicy mogą wprowadzić opis archiwum podczas generowania

  - zarchiwizowane pliki i zapisy mogą być przeglądane na dedykowanych stronach

  - pliki XML mogą być ponownie eksportowane bez ponownego generowania danych

  - zapisy archiwalne mogą być przywracane do celów weryfikacyjnych lub korekt

  - obsługiwane są zarówno miesięczne, jak i kwartalne pliki SAFT

  - domyślna wersja schematu SAFT VAT to V7x_v3.

  Znacząco poprawia to przejrzystość, kontrolę oraz gotowość audytową raportowania SAFT.

- **Faktury korygujące sprzedaży – Tworzenie wszystkich linii pozycji według powodu korekty**

  Ustawienie **Twórz wszystkie linie pozycji**, stosowane w scenariuszach korekt sprzedaży, zostało przeniesione z ustawień Sprzedaży i należności do konfiguracji powodów korekt sprzedaży.

  W ramach tej aktualizacji:

  - ustawienie może być konfigurowane indywidualnie dla każdego powodu korekty

  - zachowanie korekt może być dostosowane do konkretnych scenariuszy biznesowych

  - odpowiedzialność konfiguracyjna jest bardziej przejrzysta i logicznie powiązana z logiką korekt

  - przestarzałe pole w ustawieniach zostało oznaczone jako nieużywane.

  Zmiana ta poprawia czytelność konfiguracji i umożliwia bardziej precyzyjne sterowanie obsługą korekt sprzedaży.

#### Poprawki błędów

- **KSeF – Prawidłowa obsługa sekcji Podmiot2K w XML faktur korygujących**

  Poprawiono generowanie sekcji Podmiot2K w XML FA(3) KSeF dla faktur korygujących sprzedaży.\
  Wcześniej węzeł Podmiot2K był dodawany niezależnie od tego, czy faktura korygująca dotyczyła korekty danych dokumentu.

  Po zmianie:

  - Podmiot2K jest generowany wyłącznie dla korekt typu „Korekta danych dokumentu”,

  - sekcja ta jest pomijana dla pozostałych typów korekt,

  - wynikowy XML FA(3) jest zgodny z wymaganiami semantycznymi i walidacyjnymi KSeF.

  Zapobiega to dodawaniu nieprawidłowych danych Podmiot2K i poprawia zgodność scenariuszy korekt.

- **KSeF – Zapobieżenie wysyłce dokumentów z podglądu księgowania do KSeF przez kolejkę zadań**

  Poprawiono błąd, w wyniku którego dokumenty sprzedaży utworzone podczas księgowania w trybie podglądu mogły zostać niezamierzenie wysłane do KSeF.

  Po zmianie:

  - dokumenty z księgowania podglądowego są jawnie wykluczane z przetwarzania KSeF,

  - dokumenty KSeF mogą być tworzone i wysyłane dopiero po pełnym zakończeniu księgowania,

  - zapobiegnięto duplikatom i błędnym numerom dokumentów w KSeF.

- **VAT UE (VIES) – Prawidłowe generowanie plików XML dla korekt deklaracji**

  Usunięto błąd uniemożliwiający generowanie plików XML dla korekt deklaracji VAT UE.

  Po poprawce:

  - korekty są generowane z użyciem właściwego schematu XML,

  - nagłówki deklaracji są obsługiwane zgodnie z wymaganiami korekt,

  - eksportowane pliki zawierają wyłącznie zmienione wartości.

  Przywraca to pełną obsługę korekt VAT UE.

- **JPK VAT – Poprawny domyślny wybór wersji schematu JPK**

  Poprawiono błąd polegający na domyślnym wyborze nieaktualnej wersji schematu SAFT VAT.

  System domyślnie proponuje teraz aktualną wersję skonfigurowaną w ustawieniach SAFT, eliminując konieczność ręcznych zmian i ograniczając ryzyko generowania plików w nieprawidłowym schemacie.

- **KSeF – Prawidłowe uwzględnianie numeru umowy (Nr Umowy) w XML FA(3)**

  Poprawiono generowanie XML FA(3) KSeF w zakresie numeru umowy.\
  Numer umowy (**Nr Umowy**) jest teraz uwzględniany zawsze, gdy jest wprowadzony, niezależnie od tego, czy uzupełniono datę umowy.

- **KSeF – Niezależne od regionu formatowanie wartości liczbowych w XML FA(3)**

  Usunięto problem zgodności polegający na zależności formatowania liczb w XML FA(3) od ustawień regionu użytkownika.

  Wszystkie wartości liczbowe są teraz serializowane w formacie niezależnym od regionu (kropka jako separator dziesiętny, brak separatorów tysięcy), co zapewnia spójne i zgodne pliki XML.

- **KSeF – Poprawiona obsługa uprawnień dla pełnej automatyzacji wysyłki KSeF (kolejka zadań)**

  Poprawiono problem, w którym użytkownicy korzystający z pełnej automatyzacji wysyłki KSeF (przy ustawionym trybie automatycznego tworzenia dokumentów KSeF i przetwarzaniu realizowanym przez kolejkę zadań) mogli napotykać błędy uprawnień związane z bazowym mechanizmem E‑Documents.

  Proces automatyzacji KSeF opiera się na standardowym frameworku E-Documents w Business Central i jest realizowany przez dedykowaną kolejkę zadań, która generuje XML FA(3), wysyła dokumenty do KSeF oraz przetwarza odpowiedzi zwrotne.

  W niektórych scenariuszach kontekst użytkownika używany przez kolejkę zadań wymagał dostępu, który nie był objęty uprawnieniami specyficznymi dla KSeF, co powodowało niepowodzenie automatyzacji.

  Zachowanie zostało poprawione w taki sposób, że:

  - automatyzacja KSeF może być niezawodnie uruchamiana w tle przez kolejkę zadań bez nieoczekiwanych problemów uprawnień w operacjach związanych z E‑Documents,

  - wymagany zakres uprawnień dla użytkowników pracujących z dokumentami KSeF jest zgodny z udokumentowanym wymogiem przypisania zestawu EXW KSeF, z jednoczesnym uwzględnieniem, że w zależności od konfiguracji E‑Documents mogą być wymagane dodatkowe standardowe zestawy uprawnień Business Central.

  Poprawka ta zwiększa stabilność automatyzacji KSeF end‑to‑end oraz ogranicza ryzyko błędów wynikających z brakujących uprawnień podczas przetwarzania w tle.

- **KSeF – Prawidłowa obsługa kodu kraju dla transakcji spoza UE**

  Poprawiono błąd w generowaniu XML KSeF FA(3), w wyniku którego dla transakcji spoza UE mógł być przypisywany nieprawidłowy kod kraju (Kod Kraju).

  Wcześniej, w scenariuszach, w których nabywca był zarejestrowany poza UE i posługiwał się nieunijnym numerem VAT lub identyfikatorem podatkowym (np. szwajcarskim CHE…), w XML błędnie wypełniane było pole KodKraju w sekcji identyfikacyjnej na podstawie kodu kraju/regionu z kartoteki klienta (np. PT). Prowadziło to do niespójnej lub mylącej identyfikacji kraju w XML KSeF.

  Zachowanie zostało poprawione w taki sposób, że:

  - dla transakcji spoza UE kod kraju w sekcji identyfikacyjnej jest prawidłowo wyznaczany na podstawie kontekstu identyfikacji podatkowej,

  - zapobiega się nieprawidłowemu ponownemu użyciu kodu kraju/regionu klienta dla nieunijnych numerów VAT lub identyfikatorów podatkowych,

  - struktura XML FA(3) poprawnie odzwierciedla informacje o kraju zarówno dla scenariuszy unijnych, jak i pozaunijnych,

  - kody kraju związane z adresem pozostają bez zmian i nadal są poprawnie uzupełniane.

  Poprawka ta zapewnia prawidłową identyfikację kraju w dokumentach KSeF, ujednolica zachowanie KSeF z poprawioną logiką VIES oraz zwiększa zgodność i spójność danych dla transakcji transgranicznych poza UE.

- **Import KSeF – Poprawiona obsługa mechanizmu usuwania wierszy dla faktur korygujących zakupu**

  Poprawiono regresję w logice importu KSeF dotyczącej faktur korygujących zakupu.

  We wcześniejszych wersjach celowo wprowadzono mechanizm pomijania wierszy dokumentu podczas importu korekt zawierających wiersze przed/po, ponieważ takie scenariusze nie mogą być wiarygodnie odwzorowane automatycznie. Zachowanie to zostało udokumentowane i pozostaje bez zmian.

  Jednak w wyniku błędu implementacyjnego mechanizm usuwania wierszy był stosowany zbyt szeroko i usuwał wiersze również w innych scenariuszach korekt zakupu, w których wiersze przed/po nie występowały. W rezultacie:

  - wiersze dokumentu były pomijane także dla korekt, w których powinny zostać utworzone,

  - zaimportowane faktury korygujące zakupu mogły być niekompletne, mimo posiadania obsługiwanej struktury.

  Logika została poprawiona w taki sposób, że:

  - usuwanie wierszy jest stosowane wyłącznie dla faktur korygujących zakupu, które faktycznie zawierają wiersze przed/po,

  - faktury korygujące zakupu bez struktury przed/po poprawnie tworzą wiersze dokumentu podczas importu,

  - wcześniej wprowadzone i udokumentowane zachowanie dla korekt z wierszami przed/po pozostaje bez zmian.

  Poprawka ta przywraca zamierzony zakres działania mechanizmu usuwania wierszy oraz zapewnia prawidłową obsługę wspieranych scenariuszy korekt zakupu podczas importu z KSeF.
