# Polska Lokalizacja – Informacje o wydaniu 3.0.24.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.24.0 – 30 października 2026](#wersja-30240--30-października-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności i usprawnienia](#funkcjonalności-i-usprawnienia)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.24.0 – 30 października 2026

Wersja wprowadza istotne rozszerzenia obsługi KSeF, w tym wsadową wysyłkę faktur, paczkowe pobieranie dokumentów przychodzących, dokumenty KSeF w Podglądzie księgowania, możliwość pobierania wizualizacji KSeF w formacie PDF oraz usprawnioną walidację schematów XSD.

Wydanie rozszerza również obsługę korekt sprzedaży i zaliczek, usprawnia wizualizację faktur KSeF oraz zestawy uprawnień, a także usuwa problemy związane z wysyłką wsadową KSeF oraz integracją z Wykazem podatników VAT.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28.

- Aktywowana funkcjonalność KSeF w Business Central, jeżeli wykorzystywana jest obsługa KSeF.

- Włączona opcja Zezwalaj na żądania HttpClient dla rozszerzeń używanych do komunikacji z KSeF:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

- Companial License Management w wersji 1.2.0.0 lub nowszej.

### Lista zmian

#### Funkcjonalności i usprawnienia

- **KSeF – Wsadowa wysyłka faktur**

  Faktury KSeF mogą być teraz wysyłane wsadowo. Na stronie Faktury KSeF użytkownik może zaznaczyć dokumenty o statusie Gotowy do wysłania lub Błąd wysyłania i użyć akcji Wyślij wsadowo, aby przesłać je do KSeF w ramach jednej sesji wsadowej.

  Jedna paczka może zawierać maksymalnie 10 000 faktur. Po zakończeniu przetwarzania nadal dostępne są statusy poszczególnych dokumentów.

  Informacje dotyczące wysłanej paczki można przeglądać z poziomu Zarządzania sesjami KSeF, korzystając z akcji Plik wsadowy, która otwiera stronę Pliki wsadowe KSeF. Strona umożliwia dostęp do paczki oraz plików XML faktur wchodzących w jej skład.

  W Ustawieniach połączenia KSeF dodano nowe ustawienie Przechowuj plik wsadowy, które określa, czy archiwum ZIP paczki jest przechowywane w bazie danych Business Central.

- **KSeF – Paczkowe pobieranie dokumentów przychodzących**

  Proces odbierania dokumentów z KSeF został rozszerzony o paczkowe pobieranie dokumentów. Nowa akcja Odbierz dokumenty KSeF w paczkach jest dostępna na stronach E-Dokumenty, Karta E-Dokumentu oraz Usługa E-Dokumentu i otwiera stronę Importy paczek KSeF.

  Za pomocą akcji Importuj paczkę użytkownik określa zakres Data/godzina od oraz Data/godzina do dla dokumentów pobieranych z KSeF. Pojedyncze żądanie importu paczki może obejmować okres do 90 dni.

  Do Ustawień połączenia KSeF dodano dwa nowe pola:

  - Tryb importu paczki,

  - Import paczki do daty/godziny.

  Tryb importu paczki udostępnia dwa tryby przetwarzania:

  - Pobierz i przetwórz,

  - Tylko pobierz.

  Funkcjonalność importu paczkowego zawiera również dodatkowe akcje techniczne służące do pracy z pobranymi paczkami i ich danymi. Akcje te są ukryte w standardowym interfejsie użytkownika i są przeznaczone do zastosowań technicznych oraz dodatkowych scenariuszy przetwarzania.

  Funkcjonalność usuwa wcześniejsze ograniczenie, w którym synchronizacja większej liczby dokumentów przychodzących z KSeF mogła wymagać wielokrotnego ręcznego uruchamiania synchronizacji ze względu na limit liczby plików XML zwracanych przez endpoint Ministerstwa Finansów.

- **KSeF – Dokument KSeF w Podglądzie księgowania**

  Standardowy Podgląd księgowania Business Central dla faktur sprzedaży i faktur korygujących sprzedaży został rozszerzony o dokument KSeF, który zostałby utworzony podczas księgowania.

  Pozycja Nagłówek KSeF w Podglądzie księgowania otwiera stronę Faktura KSeF (Podgląd), na której użytkownik może przejrzeć wygenerowane dane KSeF oraz skorzystać z akcji Pokaż plik XML, Podgląd i Zweryfikuj XML. Podgląd księgowania obsługuje również korekty danych na fakturach korygujących sprzedaży.

- **KSeF – Rozszerzona wizualizacja faktury FA(3)**

  Domyślna wizualizacja faktury KSeF została zaktualizowana w celu zapewnienia pełniejszej prezentacji informacji zawartych w fakturze ustrukturyzowanej FA(3).

  Zaktualizowana wizualizacja poprawia prezentację informacji, których wcześniej brakowało lub które nie były w wystarczającym stopniu prezentowane w Business Central. Dotyczy to między innymi dodatkowych danych faktury, informacji na poziomie wierszy oraz sekcji Rozliczenia.

  Wizualizacja wykorzystuje arkusz stylów w wersji 1.0.2.

- **KSeF – Pobieranie wizualizacji faktury w formacie PDF**

  Wizualizację faktury KSeF można teraz pobrać bezpośrednio jako plik PDF. Nowa akcja Pobierz PDF zapisuje wizualizację w formacie PDF, wykorzystując numer dokumentu KSeF jako nazwę pliku.

- **KSeF – Usprawniona obsługa zależności schematów XSD**

  Walidacja XML KSeF obsługuje teraz schematy, do których odwołuje się główny plik XSD KSeF.

  Podczas importowania pliku XSD w Ustawieniach wersji KSeF pobierane są również schematy, do których odwołuje się główny schemat.

  Dodano dwie nowe akcje:

  - Pokaż zależności schematu do przeglądania schematów powiązanych z głównym plikiem XSD,

  - Odśwież zależności schematu do ponownego pobrania powiązanych schematów.

  Funkcja Zweryfikuj plik XML sprawdza dokument względem głównego schematu oraz dostępnych schematów zależnych. Akcja Zweryfikuj plik XML na stronie Faktura KSeF jest teraz zawsze dostępna.

- **Korekty sprzedaży – Obsługa faktur korygujących in-plus**

  Został ustalony proces obsługi faktur korygujących sprzedaży zwiększających wartość faktury pierwotnej. Pozwala to wystawić fakturę korygującą zamiast stosowania zwykłej faktury sprzedaży jako obejścia w sytuacji, gdy zwiększenie ceny, ilości lub wartości musi zostać udokumentowane korektą.

  W przypadku korekty in-plus należy włączyć pole Pomiń sprawdzanie typu dokumentu w Ustawieniach księgi głównej, natomiast pola Typ dokumentu rozliczającego i Nr dokumentu rozliczającego na fakturze korygującej sprzedaży powinny pozostać puste.

- **Zaliczki sprzedaży – Stawka VAT na podstawie wierszy zamówienia sprzedaży**

  Usprawniono obsługę VAT na fakturach zaliczkowych sprzedaży. Pole VAT zaliczki % jest teraz ustalane na podstawie Ustawień księgowych VAT właściwych dla Gospodarczej grupy księgowej VAT oraz Towarowej grupy księgowej VAT wiersza zamówienia sprzedaży, zamiast na podstawie konfiguracji VAT konta K/G używanego do księgowania zaliczek.

  Jeżeli włączona jest opcja Kompresuj zaliczkę, wiersze objęte zaliczką muszą mieć tę samą Towarową grupę księgową VAT. Ustawienia Kompresuj zaliczkę nie można zmienić, jeżeli wiersz zawiera wartość w polu Zaliczka %.

- **Import KSeF – Dokumenty w walucie lokalnej**

  W przypadku faktur przychodzących z KSeF wystawionych w walucie lokalnej firmy pole Kod waluty pozostaje teraz puste zarówno na E-Dokumencie, jak i na utworzonym na jego podstawie dokumencie zakupu.

  Zmiana dostosowuje importowane dokumenty KSeF do standardowego sposobu obsługi dokumentów w walucie lokalnej w Business Central.

- **KSeF – Aktualizacja zestawów uprawnień**

  Zestawy uprawnień związane z KSeF zostały zaktualizowane o obiekty wykorzystywane przez istniejącą oraz nowo dodaną funkcjonalność.

  Zestaw uprawnień Polish Functionality Setup obejmuje teraz dostęp do:

  - <span class="mark">KSeF Connection Setup,</span>

  - <span class="mark">KSeF Schema Dependency.</span>

  Nowe tabele i strony KSeF zostały również dodane do odpowiednich zestawów uprawnień KSeF oraz All.

- **Aktualizacja zależności technicznych**

  Localization for Poland wymaga teraz Companial License Management w wersji 1.2.0.0.

#### Poprawki błędów

- **Wykaz podatników VAT – Komunikacja z API**

  Poprawiono adres API używany podczas weryfikacji rachunku bankowego w polskim Wykazie podatników VAT. Wcześniej wygenerowane żądanie mogło zawierać dodatkowy znak / w adresie API, co powodowało błąd HTTP 404 / WL-190. Weryfikacja rachunku bankowego generuje teraz prawidłowe żądanie do API Ministerstwa Finansów.

- **Weryfikacja statusu VAT – Komunikacja z API**

  Poprawiono weryfikację statusu VAT wykonywaną z poziomu Business Central. Wcześniej adres API mógł zawierać dodatkowy znak /, co powodowało odpowiedź HTTP 404 / WL-190 z usługi Ministerstwa Finansów. Do weryfikacji statusu VAT używany jest teraz prawidłowy adres API.
