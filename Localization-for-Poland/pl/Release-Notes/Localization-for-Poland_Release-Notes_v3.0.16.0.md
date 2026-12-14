# Polska Lokalizacja – Informacje o wydaniu 3.0.16.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.16.0 – 16 kwietnia 2026](#wersja-30160--16-kwietnia-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.16.0 – 16 kwietnia 2026

To wydanie typu hotfix dla Localization for Poland dostarcza szeroki zestaw poprawek związanych z KSeF oraz wybrane usprawnienia w zakresie user experience i rozszerzalności przez Partnerów.

Aktualizacja koncentruje się przede wszystkim na poprawie niezawodności procesów tworzenia, wysyłania, importu oraz mapowania danych dokumentów KSeF, a także na usunięciu problemów dotyczących wydruków faktur, struktur XML związanych z VAT, obsługi faktur korygujących oraz scenariuszy rozszerzeń partnerskich.

Dodatkowo wprowadzono usprawnienia automatyzacji KSeF, w tym filtrowanie zadań kolejki według dat oraz obsługę automatycznego, cyklicznego importu dokumentów KSeF.

Łącznie zmiany te zwiększają stabilność codziennej pracy, ograniczają nakład pracy ręcznej oraz wzmacniają zgodność procesów KSeF w Microsoft Dynamics 365 Business Central z polskimi przepisami.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywna funkcjonalność KSeF w Business Central

- Włączone Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **KSeF – dodatkowy scenariusz przetwarzania dla tworzenia i wysyłki dokumentów**

  Proces KSeF został rozszerzony o dodatkowy scenariusz umożliwiający natychmiastowe utworzenie faktury KSeF po zaksięgowaniu faktury sprzedaży – o ile wybrano odpowiedni tryb przetwarzania dokumentów KSeF. Taka faktura KSeF może być również automatycznie wysłana do KSeF po zaksięgowaniu faktury sprzedaży. W ustawieniach KSeF dodano nowe pole umożliwiające kontrolę działania tego mechanizmu dla wybranych firm. Zwiększa to elastyczność dla klientów, którzy chcą rozdzielić tworzenie dokumentu od jego faktycznego wysłania do KSeF.

- **KSeF – obsługa filtra dat w kolejce zadań**

  Konfiguracja automatyzacji KSeF została rozszerzona o możliwość filtrowania dokumentów według zakresu dat podczas scenariuszy tworzenia i wysyłki. Zapewnia to większą kontrolę nad tym, które dokumenty są wysyłane do KSeF po uruchomieniu odpowiedniej kolejki zadań.

- **Import KSeF – dedykowany codeunit dla automatycznego, cyklicznego importu**

  Dodano dedykowaną jednostkę kodu wspierającą automatyczny import KSeF poprzez kolejkę zadań. Umożliwia to planowanie cyklicznego importu przychodzących dokumentów KSeF bez konieczności ręcznej interwencji użytkownika.

- **KSeF – obsługa korekt „in plus” dla faktur korygujących**

  Proces korekt KSeF został rozszerzony o obsługę korekt „in plus” bezpośrednio z faktur korygujących. Usuwa to wcześniejsze ograniczenie i poprawia obsługę scenariuszy korekt wymagających odniesienia do dokumentu pierwotnego.

- **KSeF – usprawnienie rozszerzalności obsługi rachunków bankowych**

  Logika wstawiania rachunku bankowego w KSeF została poprawiona tak, aby odpowiedni publisher zdarzenia był wywoływany prawidłowo. Umożliwia to rozszerzeniom partnerskim niezawodne reagowanie na przetwarzanie rachunków bankowych w KSeF lub jego rozszerzanie.

#### Poprawki błędów

- **KSeF – poprawiona obsługa Dodatkowych Informacji oraz rozszerzalność**

  Logika tworzenia dokumentów KSeF została zmieniona tak, aby rekordy Dodatkowych Informacji („DodatkowyOpis”) dodane przez rozszerzenia partnerów nie były już nieumyślnie usuwane podczas generowania dokumentu.

- **KSeF – poprawiona rozszerzalność obsługi Dodatkowych Informacji**

  Zmiana ta poprawia możliwości rozszerzeń i pozwala partnerom bezpiecznie wzbogacać dokumenty KSeF o dodatkowe dane za pomocą subscriber event.

- **Import KSeF – poprawne mapowanie dat dostawy i otrzymania**

  Poprawiono mapowanie pól dat FA(3) podczas przetwarzania przychodzących e-dokumentów. Daty dostawy oraz daty dokumentu są teraz bardziej spójnie przypisywane do odpowiednich pól w Business Central.

- **Wydruk faktury sprzedaży – prezentacja danych Bill-to / Sell-to**

  Wydruk faktury sprzedaży został poprawiony tak, aby sekcja Sell-to nie była wyświetlana niepotrzebnie. Jest ona prezentowana wyłącznie wtedy, gdy różni się od danych Bill-to.

- **Wydruk faktury sprzedaży – wiersze komentarzy**

  Wiersze komentarzy na wydrukach faktur i faktur korygujących nie wyświetlają już zbędnych wartości 0,00 w kolumnach kwotowych, co poprawia czytelność dokumentów.

- **Deklaracja VAT UE – poprawka schematu XML**

  Struktura XML wykorzystywana dla deklaracji VAT UE została poprawiona w celu usunięcia problemów ze schematem, które mogły prowadzić do błędów podczas wysyłki lub pobierania potwierdzeń.

- **KSeF – obowiązkowe pola FA(3) P_13 / P_14**

  Generowanie XML FA(3) zostało poprawione, aby zapewnić uwzględnienie obowiązkowych wartości P_13 i P_14, gdy są one wymagane przez dany scenariusz VAT – również w przypadkach, gdy wartość wynosi zero.

- **KSeF – brak numeru KSeF po pomyślnej wysyłce**

  Wprowadzono poprawkę dla scenariuszy, w których dokumenty były poprawnie wysyłane do KSeF, lecz numer KSeF nie był widoczny w Business Central. Zwiększa to przejrzystość śledzenia statusu dokumentów.

- **KSeF – faktury zaliczkowe dla zamówień z wieloma wierszami**

  Logika generowania dokumentów KSeF dla faktur zaliczkowych została poprawiona dla zamówień zawierających więcej niż jeden wiersz. Usuwa to problemy z duplikacją, które wcześniej uniemożliwiały prawidłowe przetwarzanie takich dokumentów.

- **Lista zaksięgowanych faktur sprzedaży – przywrócone łącze do dokumentu KSeF**

  Przywrócono łącze z listy zaksięgowanych faktur sprzedaży do powiązanego dokumentu KSeF, poprawiając nawigację i identyfikowalność dokumentów.

- **KSeF – obsługa Podmiotu 3 dla klienta z UE bez numeru VAT**

  Struktura XML dla Podmiotu 3 została poprawiona dla scenariuszy, w których klient z UE nie posiada numeru VAT. Zapobiega to generowaniu nieprawidłowego XML.

- **KSeF – obsługa alternatywnego NIP**

  Obsługa alternatywnych numerów VAT/NIP została poprawiona tak, aby prefiks kraju oraz numer były przypisywane do właściwych pól KSeF, nawet gdy kraj numeru VAT różni się od kraju adresu.

- **Podstawa VAT na fakturach korygujących**

  Poprawiono obsługę podstawy VAT dla faktur korygujących w scenariuszach, w których dedykowane pole podstawy VAT było wypełnione, lecz wynikowa wartość podstawy VAT pozostawała równa zero.

- **Import KSeF – faktura korygująca importowana jako błędny typ dokumentu**

  Logika importu przychodzących dokumentów KSeF została poprawiona tak, aby faktura korygująca była importowana jako Zakupowa faktura korygująca, a nie jako standardowa faktura zakupu.

- **Zachowanie wydruku kodu QR przy braku identyfikatora KSeF**

  Logika generowania kodu QR została poprawiona dla scenariuszy wydruku, w których identyfikator KSeF nie istnieje jeszcze. Zapobiega to niepotrzebnemu generowaniu dodatkowego kodu QR oraz problemom w procesach wydruku, które powinny działać bez dodatkowej interakcji z certyfikatem.
