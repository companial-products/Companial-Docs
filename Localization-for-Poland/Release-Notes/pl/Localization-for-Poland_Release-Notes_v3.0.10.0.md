# Polska Lokalizacja – Informacje o wydaniu 3.0.10.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.10.0 – 23 stycznia 2026](#wersja-30100--23-stycznia-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.10.0 – 23 stycznia 2026

To wydanie Polskiej Lokalizacji wprowadza szereg nowych funkcji, poprawek błędów oraz aktualizacji dokumentacji. W szczególności to wydanie wprowadza funkcjonalność KSeF zgodną z legislacją w Polsce na dzień wydania. W celu korzystania z funkcjonalności KSeF, należy ją uprzednio uruchomić na stronie **Polska lokalizacja - zarządzanie funkcjami** w Business Central.

Szczegóły zmian zostały opisane poniżej oraz w dokumentacji.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 27

- Aktywacja funkcjonalności KSeF w Business Central

### Lista zmian

#### Funkcjonalności

- **Refaktoryzacja funkcjonalności KSeF do modułu E‑Dokumenty**

  Pierwotna funkcjonalność KSeF (polski system e‑fakturowania) w trybie Preview została dostarczona jako całkowicie niestandardowe rozszerzenie Business Central.\
  Obecnie dostępna funkcjonalność została oparta na standardowym module E‑Dokumenty w Business Central i rozszerzona o elementy wymagane przez KSeF (np. eksport plików XML oraz integrację z usługą KSeF jako rozwiązania niestandardowe). Rozwiązanie bazuje na standardzie BC wszędzie tam, gdzie jest to możliwe. Zmiana nie wpływa na główne procesy biznesowe istniejącej funkcjonalności KSeF, a jej celem było maksymalne zbliżenie do standardu Business Central, co zmniejsza ryzyko, ogranicza nakład pracy przy przyszłych aktualizacjach, upraszcza utrzymanie systemu.

- **Funkcjonalność KSeF – ogólne**

  Dodano stronę konfiguracji KSeF, dodatkowe pola związane z KSeF na dokumentach (np. fakturach sprzedaży) oraz w grupach księgowań. Wprowadzono nowy typ dokumentu: Dokument KSeF – tworzony na podstawie zaksięgowanego dokumentu Business Central i zawierający wszystkie informacje wymagane przez KSeF. Część danych może być uzupełniana ręcznie. Aktualna funkcjonalność KSeF obsługuje wszystkie typy dokumentów, które mogą być wysyłane do KSeF, w tym m.in.: faktura sprzedaży, faktura korygująca sprzedaży, faktura zaliczkowa, oraz inne obsługiwane dokumenty sprzedażowe.

- **Eksport dokumentów sprzedaży do KSeF**

  Na bazie modułu E‑Dokumenty dodano niestandardowy mechanizm eksportu XML, umożliwiający generowanie plików XML w wymaganej przez KSeF strukturze FA(3). Pliki mogą być wysyłane do KSeF automatycznie lub ręcznie – w zależności od konfiguracji lub decyzji użytkownika.

- **Integracja z API KSeF**

  Dodano niestandardową integrację z API KSeF, obsługującą wszystkie trzy środowiska: Produkcyjne, Testowe, Demo. Wymagana jest poprawna konfiguracja certyfikatów po stronie Business Central oraz w aplikacji podatnika KSeF na stronie Ministerstwa Finansów.

- **Generowanie kodów QR KSeF**

  Dodano obsługę generowania kodów QR KSeF dla dokumentów sprzedaży zgodnie ze scenariuszami Ministerstwa Finansów:

  <u>Tryb online KSeF</u>: (1) Numer KSeF istnieje, (2) Numer KSeF nie istnieje;

  <u>Tryb offline KSeF</u>: (1) Numer KSeF istnieje, (2) Numer KSeF nie istnieje i nabywca posiada polskiego NIPu, (3) Numer KSeF nie istnieje i nabywca nie posiada Polskiego NIPu.

  Nie jest wymagane żadne dodatkowe zewnętrzne rozwiązanie do generowania kodów QR.\
  Warunkiem poprawnego działania jest właściwa konfiguracja certyfikatów KSeF w Business Central.

- **Nowe dedykowane wydruki dokumentów sprzedaży (QR, numer KSeF)**

  Dodano dedykowane szablony wydruków dla wszystkich dokumentów sprzedaży wysyłanych do KSeF. Układy zawierają odpowiednie kody QR, numer KSeF oraz pozostałe wymagane informacje zgodnie z przepisami. Nowe układy KSeF dodano dla dokumentów: faktura sprzedaży, faktura korygująca sprzedaży, faktura sprzedaży serwisu, faktura korygująca sprzedaży serwisu.

- **Dodatkowe dane w procesie korekty kursów walut**

  Typ źródła oraz Nr źródła zostały dodane do procesu korekty kursów walut. Są one wykorzystywane wyłącznie wtedy, gdy parametr „Koryguj wg zapisu” ma wartość „Prawda” podczas generowania raportu korekty kursów walut. Do tabeli TempExchRateAdjmtBuffer dodano dwa dodatkowe pola, które są wypełniane w trakcie wykonywania procedury ExchRateAdjmtBufferUpdate. Procedura PostAdjmt została rozszerzona o te dwa parametry (Typ źródła oraz Nr źródła) i są one wykorzystywane podczas tworzenia wierszy Dziennika głównego.

- **Event Publisher dodany w fakturze korygującej**

  Dodano nowy event publisher w procedurze InsertSalesCorQtyValueLines (CU EXW Create Sales Cr. Memo Lines), wywoływany przed każdym SalesLine.Insert. Event publisher posiada 4 parametry: SalesHeader, var SalesLine, BeforeLine, AfterLine.

#### Poprawki błędów

- **Dodano brakujące uprawnienia do zestawu uprawnień EXW Base**

  Podczas uzyskiwania dostępu do strony Konto bankowe brakowało następującego uprawnienia: 72271597 – EXW PL Feature Mgmt. Dodatkowo, podczas księgowania faktury sprzedaży za pomocą Case Card w Przewodniku fakturowania brakowało następującego uprawnienia: 72271581 – Detailed VAT Entry. Oba uprawnienia zostały dodane do zestawu uprawnień EXW Base.

- **Nieprawidłowe polskie tłumaczenie słowa „Credit” na wydruku raportu Zestawienie obrotów i sald K/G**

  Nieprawidłowe tłumaczenie zostało poprawione.

- **Korekta filtrów raportów finansowych**

  W niektórych scenariuszach w raportach finansowych prezentowane były nieprawidłowe wartości. Dotyczyło to głównie kwoty Wn dla dostawców. Wszystkie filtry zostały ponownie sprawdzone i skorygowane w celu prawidłowej prezentacji wartości we wszystkich kolumnach.

- **Pobieranie danych z usługi REGON na karcie kontaktu – nieprawidłowe zachowanie po aktualizacji**

  Podczas korzystania z akcji „Pobierz dane z REGON” na karcie kontaktu system wyświetlał nieprawidłową kartę kontaktu po zaktualizowaniu danych wybranego kontaktu. Zostało to poprawione i obecnie po aktualizacji danych z wykorzystaniem połączenia z usługą REGON wyświetlana jest właściwa karta kontaktu.

- **Strona Szczegółowe zapisy VAT – problemy z otwieraniem zapisów VAT**

  Na stronie Szczegółowe zapisy VAT możliwe powinno być otwarcie konkretnego zapisu poprzez kliknięcie jego numeru. Występowały sytuacje, w których podczas próby otwarcia zapisu pojawiał się błąd. Zostało to poprawione i obecnie nie występują błędy podczas otwierania zapisów.

- **Obsługa numeru opakowania przy włączonym śledzeniu w fakturze korygującej sprzedaży**

  Występowało nieprawidłowe zachowanie systemu, gdy śledzenie numeru opakowania było aktywne na fakturze korygującej sprzedaży. Zostało to naprawione i obecnie działa poprawnie.

- **Język wydruku faktury sprzedaży**

  Podczas generowania wydruku zaksięgowanej faktury sprzedaży (raport ID 72271580), gdy Kod języka na dokumencie był ustawiony na język angielski, wydruk był nieprawidłowo generowany w języku ustawionym w Ustawieniach użytkownika. Zostało to poprawione i obecnie wydruk jest generowany w języku określonym w Kodzie języka dokumentu.

- **Inne drobne poprawki**
