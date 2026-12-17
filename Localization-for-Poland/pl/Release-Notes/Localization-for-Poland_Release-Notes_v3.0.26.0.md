# Polska Lokalizacja – Informacje o wersji 3.0.26.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Spis treści

- Wersja 3.0.26.0 – 14 grudnia 2026 r.
- [Wymagania wstępne](#wymagania-wstępne)
  - [Zmiany](#zmiany)
    - [Nowe funkcjonalności i usprawnienia](#nowe-funkcjonalności-i-usprawnienia)
    - [Poprawki błędów](#poprawki-błędów)
    - [Konfiguracja po aktualizacji](#konfiguracja-po-aktualizacji)

## Wersja 3.0.26.0 – 14 grudnia 2026 r.

Wersja 3.0.26.0 wprowadza nowe funkcje i usprawnienia w obszarach KSeF, raportowania JPK, obsługi VAT, uzgadniania sald oraz księgowania operacji w walutach obcych.

Najważniejsze zmiany obejmują generowanie i dekodowanie identyfikatorów zbiorczych KSeF, ulepszoną diagnostykę połączenia z KSeF, rozszerzenie obsługi struktury faktury FA(3) oraz możliwość wykluczania transakcji z raportowania JPK bezpośrednio na poziomie dokumentu.

W tej wersji wprowadzono również zmieniony proces obliczania danych i eksportu JPK_KR oraz JPK_KR_PD, rozszerzono archiwum JPK o kolejne typy plików, usprawniono przygotowywanie korekt JPK_V7 oraz dodano możliwość łącznego uzgadniania sald nabywcy i dostawcy.

Poprawki dotyczą także uwierzytelniania w KSeF, przetwarzania dokumentów zakupu, faktur korygujących serwisu oraz różnic zaokrągleń przy obliczaniu różnic kursowych na rachunkach bankowych metodą FIFO.

### Wymagania wstępne

- Microsoft Dynamics 365 Business Central w wersji 28.
- Aktywowana funkcjonalność KSeF w Business Central, jeżeli wykorzystywana jest obsługa KSeF.
- Włączona opcja Zezwalaj na żądania HttpClient dla odpowiednich rozszerzeń w przypadku komunikacji z KSeF:
  - Polska Lokalizacja
  - Polska Lokalizacja – rozszerzenie
  - E-Document Core
- Companial License Management w wersji 1.2.0.0 lub nowszej.

### Zmiany

#### Nowe funkcjonalności i usprawnienia

- **KSeF – Generowanie identyfikatorów zbiorczych dla płatności do dostawców**

Wprowadzono obsługę generowania identyfikatorów zbiorczych KSeF.

Identyfikator zbiorczy pozwala wskazać jednym identyfikatorem kilka faktur ustrukturyzowanych wystawionych przez tego samego sprzedawcę. Można go umieścić w tytule przelewu podczas realizacji płatności zbiorczej.

Na stronie **Zapisy księgi dostawców** dostępna jest nowa akcja **Utwórz identyfikatory zbiorcze KSeF**.

Użytkownik może wybrać otwarte faktury zakupu i utworzyć pakiety, dla których zostaną wysłane do KSeF żądania wygenerowania identyfikatorów zbiorczych. System grupuje wybrane zapisy według:

  - dostawcy,
  - NIP sprzedawcy odczytanego z numeru KSeF faktury,
  - waluty.

Każdy pakiet musi zawierać co najmniej dwie kwalifikujące się faktury.

Podczas tworzenia pakietu system weryfikuje wybrane zapisy. Zapisy niespełniające wymaganych warunków są wykluczane, między innymi gdy:

  - zapis nie dotyczy faktury,
  - zapis jest zamknięty lub wstrzymany,
  - nie ma pozostałej kwoty do zapłaty,
  - numer KSeF jest nieobecny lub nieprawidłowy,
  - NIP sprzedawcy zawarty w numerze KSeF nie odpowiada numerowi identyfikacji VAT dostawcy,
  - dostępna kwota została już zarezerwowana w innych identyfikatorach zbiorczych.

System wyświetla podsumowanie tworzenia pakietu, obejmujące wykluczone zapisy i przyczyny ich wykluczenia.

Utworzone pakiety są dostępne na nowej stronie **Identyfikatory zbiorcze KSeF**. Każdy pakiet zawiera odpowiednie faktury oraz informacje o:

  - kwocie otwartej,
  - kwocie zarezerwowanej w innych pakietach,
  - kwocie dostępnej,
  - kwocie,
  - opisie.

Przed wygenerowaniem identyfikatora można zmienić pole **Kwota**, pod warunkiem że wartość nie przekracza kwoty dostępnej. Dla poszczególnych faktur można również wprowadzić opcjonalny **Opis**, przekazywany do KSeF.

Akcja **Generuj** przesyła pakiet do KSeF i pobiera wygenerowany identyfikator zbiorczy. Przed wysłaniem system wyświetla potwierdzenie, ponieważ identyfikatora zbiorczego wygenerowanego w KSeF nie można później usunąć z KSeF.

Proces zarządzania pakietami obsługuje następujące statusy:

  - **Otwarty:** pakiet można edytować i wygenerować identyfikator.
  - **Wysyłanie:** trwa przetwarzanie żądania wygenerowania identyfikatora.
  - **Wygenerowany:** KSeF zwrócił identyfikator zbiorczy.
  - **Niepewny:** nie udało się potwierdzić wyniku żądania.
  - **Wycofany:** pakiet został wycofany w Business Central.

Dodatkowe akcje umożliwiają obsługę sytuacji wyjątkowych.

**Wprowadź wygenerowany numer** pozwala zarejestrować identyfikator pomyślnie wygenerowany w KSeF, jeżeli pierwotne żądanie zakończyło się niepewnym wynikiem. Przed zaakceptowaniem identyfikatora system weryfikuje jego zgodność z danymi pakietu.

**Przywróć status Otwarty** pozwala ponownie otworzyć pakiet o niepewnym statusie. Tej akcji należy używać wyłącznie po potwierdzeniu, że identyfikator nie został wygenerowany w KSeF.

**Wycofaj** pozwala wycofać wygenerowany pakiet po podaniu przyczyny wycofania. Operacja zwalnia kwoty zarezerwowane przez pakiet, ale nie usuwa identyfikatora z KSeF.

System zarządza również rezerwacjami kwot, aby ograniczyć ryzyko uwzględnienia tej samej niezapłaconej kwoty faktury w kilku wygenerowanych pakietach płatności.

**Ważne:** Funkcjonalność generuje identyfikatory zbiorcze KSeF i umożliwia zarządzanie nimi. Nie tworzy przelewów bankowych ani nie eksportuje plików płatności. Wygenerowany identyfikator należy umieścić w tytule przelewu za pomocą odpowiedniego procesu bankowego lub aplikacji płatniczej.

Waluty używane w identyfikatorach zbiorczych muszą mieć na kartotece waluty skonfigurowany prawidłowy kod ISO 4217.

---
- **KSeF – Dekodowanie identyfikatorów zbiorczych dla płatności przychodzących**

Wprowadzono obsługę dekodowania identyfikatorów zbiorczych KSeF.

Funkcjonalność pozwala ustalić, jakie faktury są reprezentowane przez identyfikator zbiorczy otrzymany w tytule przelewu bankowego.

Dostępna jest nowa strona **Zdekodowane identyfikatory zbiorcze KSeF**.

Aby zdekodować identyfikator, użytkownik tworzy nowy rekord, wprowadza **Nr identyfikatora zbiorczego** i wybiera akcję **Pobierz faktury z KSeF**.

System weryfikuje identyfikator i pobiera z KSeF informacje o powiązanych fakturach, w tym:

  - numery KSeF faktur,
  - kwoty płatności,
  - informacje o walucie,
  - opisy faktur, jeżeli są dostępne.

System próbuje dopasować pobrane numery KSeF do dokumentów i zapisów księgi nabywców przechowywanych w Business Central.

Wyniki zawierają informacje o powiązanym nabywcy, dokumencie, zapisie księgi nabywców, zadeklarowanej kwocie płatności i kwocie pozostałej. Użytkownik może otworzyć powiązany zapis księgi nabywców bezpośrednio ze szczegółów zdekodowanego identyfikatora.

Pobrane informacje są przechowywane w Business Central do późniejszej analizy. Funkcjonalność wspiera identyfikowanie i uzgadnianie płatności zbiorczych.

**Ważne:** Dekodowanie identyfikatora zbiorczego nie powoduje automatycznego rozliczenia płatności nabywcy ani uzgodnienia rachunku bankowego. Operacje te pozostają zadaniem odpowiedniej funkcjonalności Business Central lub rozszerzenia bankowego.

---
- **KSeF – Testowanie połączenia i ulepszona diagnostyka uwierzytelniania**

Konfigurację połączenia z KSeF rozszerzono o nową akcję **Testuj połączenie**.

Akcja jest dostępna na stronie **Konfiguracja połączenia KSeF** i pozwala sprawdzić, czy uwierzytelnienie w KSeF przebiega pomyślnie.

Po udanym uwierzytelnieniu system wyświetla komunikat: **Uwierzytelnianie w KSeF zakończone pomyślnie.**

W przypadku niepowodzenia system udostępnia informacje diagnostyczne o błędzie. Informacje są zapisywane w polu **Ostatni błąd** i mogą obejmować:

- datę i godzinę błędu,
- kody błędów KSeF,
- wymagane uprawnienia,
- identyfikator śledzenia (Trace ID),
- szczegóły błędu uwierzytelniania.

Usprawniono także obsługę błędów uwierzytelniania podczas odbierania dokumentów i wysyłania wsadowego. Jeśli problem z uwierzytelnianiem uniemożliwia zakończenie operacji, odpowiednie informacje o błędzie są uwzględniane w wyniku przetwarzania.

W przypadku dokumentów przychodzących nieudane pobranie metadanych faktury jest zgłaszane komunikatem: **Nie udało się pobrać metadanych faktury z KSeF.** W miarę dostępności komunikat zawiera dodatkowe szczegóły diagnostyczne.

Zmieniono również mechanizm określania terminu ważności tokenu dostępowego, tak aby wykorzystywał informacje o wygaśnięciu zwracane przez KSeF.

Zmiany ułatwiają diagnozowanie problemów z połączeniem bez konieczności wielokrotnego wprowadzania danych uwierzytelniających.

---
- **KSeF – Usprawniona obsługa tokenów uwierzytelniających**

Zmieniono obsługę tokenów uwierzytelniających KSeF, aby zapobiec niepotrzebnemu usuwaniu tokenu skonfigurowanego przez użytkownika.

Wcześniej niektóre operacje czyszczenia danych uwierzytelniania mogły również usuwać główny token KSeF, co wymagało jego ponownego wprowadzenia.

Zaktualizowany mechanizm rozróżnia:

- główny token uwierzytelniający KSeF skonfigurowany przez użytkownika,
- tymczasowe tokeny dostępowe i odświeżające uzyskane podczas uwierzytelniania.

Mechanizm czyszczenia tokenów usuwa teraz tymczasowe dane uwierzytelniania i powiązane odwołanie do uwierzytelniania, zachowując skonfigurowany główny token KSeF.

Pozwala to aplikacji nawiązać nową uwierzytelnioną sesję bez konieczności ponownego wprowadzania głównego tokenu. Zmiana usprawnia zarządzanie połączeniem podczas przełączania między skonfigurowanymi środowiskami KSeF lub resetowania tymczasowych danych uwierzytelniania.

**Ważne:** Główny token uwierzytelniający nadal trzeba ręcznie wymienić lub usunąć, jeśli został unieważniony albo utracił ważność. Wyczyszczenie tymczasowych danych uwierzytelniania nie unieważnia tokenu w KSeF.

---
- **KSeF FA(3) – Obsługa sekcji Rozliczenie**

Dodano obsługę sekcji **Rozliczenie** podczas eksportu XML w strukturze FA(3).

Sekcja umożliwia uwzględnienie dodatkowych obciążeń, odliczeń i kwot rozliczenia na fakturach ustrukturyzowanych przesyłanych do KSeF.

Stronę **Faktura KSeF** rozszerzono o grupę **Rozliczenie** zawierającą następujące pola:

- **Suma obciążeń rozliczenia**, eksportowana jako `SumaObciazen`.
- **Suma odliczeń rozliczenia**, eksportowana jako `SumaOdliczen`.
- **Kwota do zapłaty**, eksportowana jako `DoZaplaty`.
- **Kwota do rozliczenia**, eksportowana jako `DoRozliczenia`.

Nowa podstrona **Rozliczenie KSeF** pozwala wprowadzać poszczególne wiersze rozliczenia. Każdy wiersz zawiera:

- **Typ:** Obciążenie lub Odliczenie,
- **Kwota:** kwota rozliczenia,
- **Przyczyna:** opis obciążenia lub odliczenia.

Wartość pola Przyczyna eksportowana do XML jest ograniczona do 250 znaków.

Sekcja Rozliczenie jest uwzględniana w wygenerowanym XML FA(3) tylko wtedy, gdy wprowadzono informacje o rozliczeniu. Pola zawierające wartości zerowe są pomijane.

Elementy `DoZaplaty` i `DoRozliczenia` wzajemnie się wykluczają. Jeżeli oba odpowiadające im pola zawierają wartości, eksport nadaje pierwszeństwo polu Kwota do zapłaty.

Pola rozliczenia i podstrona są domyślnie ukryte i można je wyświetlić za pomocą personalizacji strony.

Informacje o rozliczeniu wprowadza się ręcznie na dokumencie KSeF. Nie są one automatycznie obliczane na podstawie źródłowego dokumentu sprzedaży. Użytkownik odpowiada za poprawność wprowadzonych obciążeń, odliczeń i kwot rozliczenia.

Usprawnienie wspiera scenariusze wymagające dodatkowych informacji o rozliczeniu, w tym obciążenia i odliczenia związane z kaucjami.

---
- **KSeF – Nr dokumentu zewnętrznego jako numer zamówienia**

Do **Konfiguracji KSeF** dodano nowe ustawienie **Nr dokumentu zewnętrznego jako nr zamówienia**.

Po jego włączeniu system może używać numeru dokumentu zewnętrznego z zaksięgowanej faktury sprzedaży lub faktury serwisu jako numeru zamówienia eksportowanego do elementu **NrZamowienia** w XML FA(3).

Ten mechanizm zastępczy jest stosowany, gdy nie można ustalić numeru zamówienia na podstawie powiązanych dokumentów wydania. Dotychczasowy mechanizm pobierania numerów zamówień z informacji o wydaniach pozostaje bez zmian.

Nowe ustawienie stanowi dodatkową możliwość dla firm, które przechowują odpowiedni numer zamówienia w polu Nr dokumentu zewnętrznego.

---
- **KSeF – Usprawnione mapowanie dat dostawy i otrzymania dokumentów przychodzących**

Usprawniono mapowanie pól dat z przychodzących dokumentów KSeF do faktur zakupu i faktur korygujących zakupu.

**Data dostawy towaru/wykonania usługi** jest ustalana na podstawie informacji dostępnych w XML FA(3), w następującej kolejności:

1. **P_6**, jeśli podano datę dostawy lub wykonania usługi.
2. **P_6_Do**, jeśli dostępne są odpowiednie informacje o okresie fakturowania.
3. Data dokumentu jako wartość zastępcza.

Proces importu wypełnia także pola **Data otrzymania faktury** i **Data wpływu dokumentu**.

Zmiany zapewniają bardziej spójne informacje o datach podczas tworzenia dokumentów zakupu z przychodzących e-dokumentów KSeF. Dotyczą faktur zakupu i faktur korygujących zakupu tworzonych za pomocą obsługiwanych mechanizmów przetwarzania dokumentów przychodzących.

---
- **JPK – Pomijanie w JPK na dokumentach sprzedaży, zakupu i serwisu**

Rozszerzono funkcjonalność **Pomiń w JPK**, umożliwiając użytkownikom określenie, czy transakcje mają zostać wykluczone z raportowania JPK jeszcze przed zaksięgowaniem dokumentu.

Wcześniej wykluczenie można było ustawić bezpośrednio na zapisach VAT po zaksięgowaniu.

Nowe pole **Pomiń w JPK** dodano do **Ustawień księgowania VAT** oraz dokumentów sprzedaży, zakupu i serwisu. Pole jest dostępne na poziomie nagłówka i wiersza dokumentu.

W Ustawieniach księgowania VAT można skonfigurować wartość domyślną dla poszczególnych kombinacji gospodarczej grupy księgowej VAT i towarowej grupy księgowej VAT.

Podczas walidacji grup księgowych VAT w wierszu dokumentu odpowiednia wartość Pomiń w JPK jest przypisywana z Ustawień księgowania VAT.

Użytkownicy mogą również sterować wykluczeniem bezpośrednio na dokumencie. Po zmianie pola **Pomiń w JPK** w nagłówku dokumentu wartość jest przenoszona do odpowiednich wierszy. Nowe wiersze dodane później dziedziczą ustawienie nagłówka.

Poszczególne wiersze można następnie dostosować, aby obsługiwać dokumenty zawierające zarówno transakcje podlegające raportowaniu, jak i transakcje wyłączone z raportowania.

Podczas księgowania wartość Pomiń w JPK jest przenoszona do odpowiednich zapisów VAT.

Wiersze dokumentu o różnych wartościach Pomiń w JPK są przetwarzane do oddzielnych zapisów VAT, nawet jeśli korzystają z tych samych grup księgowych VAT. Dzięki temu transakcje wykluczone z JPK pozostają rozróżnialne od transakcji, które należy uwzględnić.

Pole jest również dostępne na zaksięgowanych fakturach i fakturach korygujących sprzedaży, zakupu i serwisu, w tym w ich wierszach.

Nowy mechanizm ogranicza potrzebę ręcznych zmian zapisów VAT po księgowaniu i pozwala podjąć decyzję o raportowaniu podczas przygotowywania dokumentu.

**Ważne:** Nowa funkcjonalność dotyczy dokumentów księgowanych po aktualizacji. Istniejące zaksięgowane dokumenty i zapisy VAT nie są automatycznie modyfikowane.

---
- **JPK – Rozszerzone zarządzanie archiwum**

Rozszerzono archiwizację JPK o dodatkowe typy plików i większą kontrolę nad tym, kiedy wygenerowane pliki są archiwizowane.

Do **Ustawień JPK** dodano nowe pole **Tryb archiwizacji**, oferujące trzy opcje:

- **Tylko z opisem:** plik jest archiwizowany tylko wtedy, gdy wprowadzono opis archiwum. Jest to opcja domyślna.
- **Zawsze:** każdy wygenerowany plik JPK jest archiwizowany.
- **Nigdy:** wygenerowane pliki JPK nie są archiwizowane.

Archiwum obsługuje teraz następujące typy plików:

- JPK_V7
- JPK_KR
- JPK_KR_PD
- JPK_FA
- JPK_MAG
- JPK_MAG(2)
- JPK_WB
- JPK_ST_KR

Plik pobrany przez użytkownika jest identyczny z plikiem zapisanym w archiwum.

Pole **Opis archiwum** przeniesiono na początek strony żądania raportu **Utwórz pliki JPK**. Gdy Tryb archiwizacji ma wartość Nigdy, pole jest ukryte.

Jeśli plik jest archiwizowany bez ręcznie wprowadzonego opisu, system generuje opis na podstawie typu JPK, odpowiedniej lokalizacji lub rachunku bankowego oraz okresu sprawozdawczego.

**Lista archiwum JPK** została rozszerzona o dodatkowe informacje:

- Typ pliku
- Nr źródła
- Korekta
- Wygenerowane przez
- Data i godzina wygenerowania

Akcja **Załączniki** i panel informacyjny Załączniki zapewniają dostęp do zarchiwizowanych plików.

Akcje **Otwórz zarchiwizowane zapisy JPK** i **Przywróć** pozostają dostępne wyłącznie dla plików JPK_V7.

Pola pliku archiwum o wcześniejszych nazwach Nazwa pliku VDEK i Plik VDEK zmieniono odpowiednio na **Nazwa pliku** i **Plik**.

W Ustawieniach JPK dostępna jest nowa akcja **Archiwizuj zapisy JPK**. Podczas aktualizacji aplikacji istniejące wersje archiwum otrzymują odpowiednie odwołania do załączników.

Zmiany rozszerzają zakres archiwum poza raportowanie VAT i ułatwiają dostęp do wcześniej wygenerowanych plików sprawozdawczych.

---
- **JPK_KR i JPK_KR_PD – Oddzielenie obliczania danych od eksportu XML**

Proces generowania JPK_KR i JPK_KR_PD został przebudowany, aby oddzielić obliczanie danych od eksportu XML.

Wcześniej przy każdym eksporcie aplikacja musiała przygotować dane księgowe. W firmach z dużą liczbą zapisów księgi głównej mogło to znacząco wydłużać przetwarzanie, zwłaszcza przy generowaniu wielu plików dla różnych okresów sprawozdawczych.

Zaktualizowany proces wprowadza bufor obliczeń wielokrotnego użytku. Aplikacja przygotowuje dane księgowe wymagane do JPK_KR i JPK_KR_PD oraz przechowuje je do kolejnych eksportów.

W sekcji **JPK KR / KR PD** raportu **Utwórz pliki JPK** dostępne jest nowe pole **Tryb uruchomienia JPK KR / KR PD**.

Dostępne są trzy tryby przetwarzania:

- **Oblicz dane i eksportuj plik:** tryb domyślny. System oblicza wymagane dane księgowe dla wybranego okresu i generuje wybrane pliki JPK. Odpowiada to wcześniejszemu, jednoetapowemu procesowi.
- **Tylko oblicz dane:** system oblicza i zapisuje wymagane dane księgowe bez generowania pliku XML. Tryb służy do wcześniejszego przygotowania danych, zwłaszcza dla dłuższych okresów sprawozdawczych lub firm z dużymi bazami danych księgowych.
- **Tylko eksportuj plik:** system generuje wybrane pliki XML na podstawie wcześniej obliczonych danych. Dane księgowe nie są ponownie obliczane. Pozwala to wygenerować wiele plików z tych samych obliczeń, pod warunkiem że żądane okresy sprawozdawcze mieszczą się w zakresie zapisanych danych.

Bufor obliczeń jest wspólny dla JPK_KR i JPK_KR_PD. Dane przygotowane dla jednego typu pliku można więc wykorzystać do wygenerowania drugiego.

Jeżeli oba pliki zostaną wybrane w jednym uruchomieniu, wspólne dane są obliczane tylko raz.

Nowy proces jest szczególnie przydatny przy generowaniu rocznego JPK_KR_PD oraz miesięcznych JPK_KR na podstawie tych samych danych księgowych.

---
- **JPK_KR i JPK_KR_PD – Status obliczeń i weryfikacja przed eksportem**

Stronę **Ustawienia JPK** rozszerzono o informacje dotyczące aktualnie obliczonych danych JPK_KR i JPK_KR_PD.

Nowe pola obejmują:

- Bufor KR – Data od
- Bufor KR – Data do
- Bufor KR – Data obliczenia
- Bufor KR – Nr ostatniego zapisu

Pola wskazują okres objęty obliczeniami, czas zakończenia obliczeń i numer ostatniego zapisu księgi głównej uwzględnionego w danych.

Przed eksportem pliku na podstawie wcześniej obliczonych danych system przeprowadza dodatkową weryfikację. Eksport jest zatrzymywany, gdy:

- nie są dostępne prawidłowe obliczone dane,
- żądany okres sprawozdawczy wykracza poza obliczony okres,
- od czasu obliczenia zaksięgowano nowe zapisy księgi głównej w żądanym okresie sprawozdawczym.

W takich sytuacjach użytkownik musi ponownie obliczyć dane przed wygenerowaniem pliku. Kontrole te ograniczają ryzyko wygenerowania pliku na podstawie nieaktualnych danych księgowych.

Gdy do obliczeń wybrano JPK_KR_PD, system weryfikuje również wymagane ustawienia ZOiS i adresu w **Ustawieniach JPK** oraz **Informacjach o firmie**.

**Ważne:** Bufor obliczeń jest utrzymywany na poziomie firmy. Nowe obliczenie zastępuje wcześniej zapisane dane. Użytkownicy powinni zatem koordynować obliczenia i eksporty, gdy kilka osób przygotowuje pliki JPK dla tej samej firmy.

---
- **JPK_V7 – Oznaczenie korekty i przyczyna korekty**

Proces przygotowywania deklaracji VAT rozszerzono o czytelniejsze informacje o korektach oraz możliwość wprowadzania przyczyny korekty bezpośrednio na deklaracji.

Na stronie **Deklaracja VAT-7** dostępne są dwa dodatkowe pola:

- **Korekta**
- **Przyczyna korekty**

Pole Korekta wskazuje, czy deklaracja jest korektą. Jego wartość wynika z opcji **Korekta** w raporcie **Utwórz pliki JPK**. Pole jest tylko do odczytu.

Pole Przyczyna korekty umożliwia wprowadzenie wyjaśnienia dotyczącego korekty. Można je edytować wyłącznie wtedy, gdy deklaracja jest oznaczona jako korekta.

Wprowadzony tekst jest eksportowany do elementu **P_ORDZU** w wygenerowanym pliku XML JPK_V7. Przyczyna korekty może mieć maksymalnie 1000 znaków.

Element P_ORDZU jest uwzględniany tylko wtedy, gdy deklaracja jest korektą i wprowadzono przyczynę korekty. Zapobiega to nieprawidłowemu umieszczaniu wyjaśnień dotyczących korekty w deklaracjach pierwotnych.

Podczas ponownego obliczania deklaracji za ten sam okres sprawozdawczy wcześniej wprowadzona przyczyna korekty zostaje zachowana.

Oznaczenie Korekta jest również dostępne w informacjach archiwum JPK. Po przywróceniu zarchiwizowanej deklaracji JPK_V7 status korekty jest odtwarzany z archiwum.

Zmiany zwiększają przejrzystość przygotowywania i weryfikacji korekt JPK_V7.

---
- **Uzgadnianie sald – Łączne salda nabywcy i dostawcy**

Raporty uzgadniania sald nabywców i dostawców rozszerzono o obsługę kontrahentów zarejestrowanych jednocześnie jako nabywcy i dostawcy.

W Business Central ten sam podmiot może być reprezentowany przez oddzielne kartoteki nabywcy i dostawcy. Nowa funkcjonalność pozwala przedstawić należności i zobowiązania takiego kontrahenta łącznie w jednym raporcie uzgodnienia sald.

Dodano następujące opcje:

- **Uwzględnij powiązanego dostawcę** w raporcie uzgadniania salda nabywcy.
- **Uwzględnij powiązanego nabywcę** w raporcie uzgadniania salda dostawcy.

Po włączeniu odpowiedniej opcji system identyfikuje powiązanego nabywcę lub dostawcę na podstawie wspólnego kontaktu.

Jeżeli powiązany kontrahent istnieje, raport obejmuje zarówno należności, jak i zobowiązania. Informacje są przedstawiane w oddzielnych sekcjach:

- zapisy nabywcy reprezentujące należności,
- zapisy dostawcy reprezentujące zobowiązania.

Każda sekcja zawiera odpowiednie zapisy i sumę częściową. Raport przedstawia również wynikowe saldo netto.

Dla zapisów dostawcy wyświetlany jest Nr dokumentu zewnętrznego, jeżeli jest dostępny. Zapisy bez kodu waluty są prezentowane z użyciem kodu waluty lokalnej skonfigurowanego w Ustawieniach księgi głównej.

Rozszerzono także logikę weryfikacji salda, aby podczas oceny salda za okres sprawozdawczy uwzględniała odpowiednie zapisy powiązanego nabywcy lub dostawcy.

Dotychczasowe raporty uzgadniania sald pozostają dostępne, a prezentacja łączna jest opcjonalna.

Funkcjonalność wspiera firmy, które muszą uzgadniać salda z kontrahentami będącymi jednocześnie nabywcami i dostawcami.

---
- **Uprawnienia – Ujednolicenie nazw zestawów uprawnień**

Ujednolicono nazwy wyświetlane zestawów uprawnień dostarczanych z aplikacją Polska Lokalizacja.

Nowa konwencja nazewnictwa to **PL - [Zakres funkcjonalny]**.

Przykłady:

- PL - Wszystkie
- PL - Aplikacja główna
- PL - Konfiguracja
- PL - KSeF
- PL - JPK
- PL - Rejestr VAT
- PL - Kursy walut
- PL - Uzgadnianie sald
- PL - Biała lista VAT
- PL - Środki trwałe

Zaktualizowane nazwy zapewniają spójną konwencję w aplikacji głównej i rozszerzonej.

Zmieniono wyłącznie wyświetlane nazwy. Techniczne identyfikatory zestawów uprawnień pozostają bez zmian, a istniejące przypisania uprawnień nie są modyfikowane.

#### Poprawki błędów

- **Różnice kursowe na rachunkach bankowych – Zaokrąglenia FIFO i zgodność kwot**

Poprawiono obliczanie zrealizowanych różnic kursowych dla rachunków bankowych w walutach obcych przy zastosowaniu metody FIFO.

Wcześniej niewielkie różnice zaokrągleń mogły występować, gdy jedna operacja wpływu lub wypływu na rachunku bankowym była rozliczana przez wiele rozliczeń częściowych. Każde rozliczenie częściowe było obliczane i zaokrąglane niezależnie.

W rezultacie suma kwot obliczonych dla poszczególnych rozliczeń mogła nieznacznie różnić się od pierwotnej kwoty zapisanej w walucie lokalnej.

W niektórych scenariuszach powodowało to różnice w wysokości 0,01 PLN między:

- pierwotnym zapisem księgi kont bankowych,
- zapisami różnic kursowych,
- kwotą różnicy wyświetlaną w zapisie księgi kont bankowych,
- faktycznie zaksięgowaną różnicą kursową.

Zmieniono obliczenia tak, aby ostatnie rozliczenie zapisu wpływu lub wypływu z rachunku bankowego wykorzystywało pozostałą kwotę w walucie lokalnej.

Dzięki temu suma kwot w walucie lokalnej przypisanych do poszczególnych rozliczeń odpowiada pierwotnej kwocie transakcji.

Pole **Kwota różnicy** w zapisie księgi kont bankowych jest teraz zgodne z sumą wartości **Różnica (waluta lokalna)** zapisanych w odpowiednich zapisach różnic kursowych.

Zaokrąglanie księgowanych różnic kursowych dostosowano również do ustawienia **Dokładność zaokrąglania kwoty** w **Ustawieniach księgi głównej**. Dzięki temu różnice kursowe są zaokrąglane zgodnie z walutą lokalną, a nie z dokładnością skonfigurowaną dla waluty obcej.

Podstawowa kolejność alokacji według FIFO pozostaje bez zmian.

Poprawka zwiększa zgodność obliczonych kwot, zapisów różnic kursowych i księgowań.

**Ważne:** Wcześniej zaksięgowane różnice kursowe nie są automatycznie przeliczane. Zaktualizowany mechanizm dotyczy kolejnych operacji przetwarzania.

---
- **KSeF – Kwoty VAT na zaksięgowanych fakturach korygujących serwisu**

Poprawiono tworzenie dokumentów KSeF z zaksięgowanych faktur korygujących serwisu.

Wcześniej podstawa opodatkowania VAT i kwoty VAT powiązane z wierszami faktury korygującej serwisu mogły nie zostać przeniesione do utworzonego dokumentu KSeF.

Proces tworzenia dokumentu przenosi teraz odpowiednią podstawę opodatkowania i kwoty VAT z wierszy zaksięgowanej faktury korygującej serwisu.

Poprawia to kompletność wygenerowanego dokumentu KSeF i spójność informacji używanych do generowania XML FA(3).

---
- **KSeF – Obsługa błędów uwierzytelniania podczas przetwarzania dokumentów**

Usprawniono obsługę błędów uwierzytelniania podczas odbierania dokumentów z KSeF i wysyłania wsadowego.

Wcześniej niektóre błędy związane z uwierzytelnianiem mogły uniemożliwiać zakończenie przetwarzania bez dostarczenia wystarczająco czytelnych informacji o przyczynie problemu.

Aplikacja uwzględnia teraz dostępne szczegóły błędów uwierzytelniania w odpowiednich komunikatach przetwarzania. Informacje diagnostyczne mogą obejmować kody błędów KSeF, wymagane uprawnienia i identyfikatory śledzenia.

Pozwala to użytkownikom i administratorom odróżniać błędy uwierzytelniania od innych problemów z przetwarzaniem dokumentów oraz ułatwia rozwiązywanie problemów.

---
- **KSeF – Obsługa terminu ważności tokenu dostępowego**

Poprawiono określanie terminu ważności tymczasowego tokenu dostępowego KSeF.

Aplikacja wykorzystuje teraz informacje o wygaśnięciu zwracane przez KSeF podczas zarządzania ważnością tokenu dostępowego.

Zwiększa to spójność między informacjami uwierzytelniania przechowywanymi w Business Central a danymi o ważności udostępnianymi przez KSeF.

Zmiana wspiera bardziej niezawodną obsługę uwierzytelniania podczas komunikacji z usługą KSeF.

#### Konfiguracja po aktualizacji

Nie zidentyfikowano obowiązkowych zmian konfiguracji wymaganych do instalacji wersji 3.0.26.0.

Poniższe ustawienia i procesy należy przejrzeć, jeżeli wykorzystywana jest związana z nimi funkcjonalność.

**Identyfikatory zbiorcze KSeF**

- Sprawdź, czy KSeF jest aktywny, a połączenie zostało prawidłowo skonfigurowane.
- Potwierdź, że użytkownicy mają wymagane uprawnienia KSeF.
- Upewnij się, że odpowiednie kartoteki walut zawierają prawidłowe kody ISO 4217.
- Zweryfikuj proces umieszczania wygenerowanych identyfikatorów zbiorczych w tytułach przelewów wychodzących.

**Uwierzytelnianie KSeF**

- Użyj nowej akcji Testuj połączenie, aby sprawdzić uwierzytelnianie.
- W razie niepowodzenia przejrzyj informacje w polu Ostatni błąd.
- Pamiętaj, że czyszczenie tymczasowych danych uwierzytelniania nie usuwa już głównego tokenu KSeF.

**Dane rozliczenia KSeF**

- W razie potrzeby użyj personalizacji strony, aby wyświetlić pola Rozliczenie i podstronę Rozliczenie KSeF.
- Wprowadź i zweryfikuj dane rozliczenia przed przesłaniem dokumentu KSeF.

**Numer zamówienia KSeF**

- Sprawdź ustawienie Nr dokumentu zewnętrznego jako nr zamówienia w Konfiguracji KSeF, jeśli numer dokumentu zewnętrznego ma służyć jako zastępcze źródło numeru zamówienia.

**Pomiń w JPK**

- Sprawdź nowe pole Pomiń w JPK w Ustawieniach księgowania VAT.
- Skonfiguruj odpowiednie wartości domyślne dla kombinacji grup księgowych VAT, jeśli transakcje mają być wykluczane z raportowania JPK.
- Poinformuj użytkowników, że pole można także ustawiać w nagłówkach i poszczególnych wierszach dokumentów.
- Zweryfikuj wynikowe zapisy VAT i pliki JPK dla odpowiednich scenariuszy księgowania.

**Archiwum JPK**

- Sprawdź nowe ustawienie Tryb archiwizacji w Konfiguracji JPK.
- Wybierz odpowiednią politykę archiwizacji: Tylko z opisem, Zawsze lub Nigdy.
- Zweryfikuj dostęp do zarchiwizowanych plików z Listy archiwum JPK.

**JPK_KR i JPK_KR_PD**

- Zapoznaj się z nowymi opcjami pola Tryb uruchomienia JPK KR / KR PD.
- W przypadku dużych zbiorów danych księgowych rozważ oddzielne obliczenie danych przed wygenerowaniem plików XML.
- Przed użyciem trybu Tylko eksportuj plik sprawdź okres obliczeń i znacznik czasu w Konfiguracji JPK.
- Ponownie oblicz dane, jeśli w okresie sprawozdawczym zaksięgowano nowe zapisy księgi głównej.

**Korekty JPK_V7**

- Zweryfikuj oznaczenie Korekta na stronie Deklaracja VAT-7.
- W razie potrzeby wprowadź Przyczynę korekty.
- Potwierdź, że przyczyna korekty jest uwzględniana w wygenerowanym XML wyłącznie dla deklaracji korygujących.

**Uzgadnianie sald**

- Sprawdź powiązania kontaktów nabywców i dostawców, jeśli wymagane są łączne raporty uzgodnienia sald.
- Użyj opcji Uwzględnij powiązanego dostawcę lub Uwzględnij powiązanego nabywcę, aby uwzględnić salda powiązanych kontrahentów.

**Uprawnienia**

- Istniejące przypisania zestawów uprawnień pozostają ważne.
- Administratorzy powinni używać nowych nazw z prefiksem PL podczas identyfikowania zestawów uprawnień.
