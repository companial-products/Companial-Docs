# Polska Lokalizacja – Informacje o wydaniu 3.0.23.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.23.0 – 19 września 2026](#wersja-30230--19-września-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.23.0 – 19 września 2026

Wersja 3.0.23.0 wprowadza poprawki i usprawnienia w obszarach JPK_KR_PD, JPK_KR2, KSeF, różnic kursowych na rachunkach bankowych, deklaracji VAT UE oraz integracji ze standardowymi mechanizmami Microsoft Dynamics 365 Business Central.

Najważniejsze zmiany obejmują poprawne uwzględnianie zakresu dat księgowania i wartości w walucie obcej w plikach JPK, opcjonalne rozróżnianie numerów nabywców i dostawców w JPK_KR_PD, poprawione księgowanie częściowych różnic kursowych, uzupełnianie danych korekt KSeF, prawidłowe grupowanie zapisów dziennika oraz poprawki zgodności plików XML deklaracji VAT UE.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28.

- W przypadku korzystania z KSeF: aktywna funkcjonalność KSeF w Business Central.

- Włączona opcja Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **JPK_KR_PD: opcjonalne prefiksy numerów kontrahentów**

  Na stronie Ustawienia JPK dodano pole Dodaj prefiks kontrahenta KR PD, które umożliwia rozróżnienie nabywców i dostawców posiadających taki sam numer kartoteki.

  Po włączeniu ustawienia:

  - numery dostawców są poprzedzane literą D,

  - numery nabywców są poprzedzane literą N,

  - prefiksy są stosowane w numerze kontrahenta w sekcji Kontrahent oraz w odpowiednim polu sekcji Dziennik pliku JPK_KR_PD.

  Przykładowo dostawca o numerze 10000 jest prezentowany jako D10000, a nabywca o tym samym numerze jako N10000.

  Jeżeli ustawienie jest wyłączone, numery kontrahentów są eksportowane bez prefiksu. Pozwala to zachować dotychczasowy sposób prezentacji danych w firmach, które stosują unikalną numerację nabywców i dostawców.

- **JPK_KR2 i JPK_KR_PD: filtrowanie danych według daty księgowania**

  Poprawiono przygotowanie danych transakcyjnych dla eksportów JPK_KR2 i JPK_KR_PD. Eksport uwzględnia transakcje należące do wybranego zakresu dat księgowania.

  Zmiana ogranicza ryzyko ujęcia w pliku zapisów spoza okresu wskazanego przez użytkownika.

- **JPK_KR_PD: wartości i kody walut obcych**

  Rozszerzono eksport zapisów w walutach obcych. Jeżeli dla transakcji dostępne są dane walutowe, w pliku JPK_KR_PD uzupełniane są:

  - kwota zapisu po stronie Wn w walucie operacji i kod waluty,

  - albo kwota zapisu po stronie Ma w walucie operacji i kod waluty.

  Poprawiono również obsługę scenariuszy, w których dla podatku VAT zastosowano inny kurs waluty niż dla pozostałej części dokumentu.

- **JPK_KR: rozdzielanie dokumentów księgowanych z dziennika głównego**

  Poprawiono sposób grupowania zapisów pochodzących z dziennika głównego. Dokumenty z różnymi numerami dokumentów są prezentowane jako odrębne rekordy Dziennik, a powiązane rekordy KontoZapis obejmują wyłącznie zapisy należące do danego dokumentu.

  Opis rekordu KontoZapis jest pobierany z odpowiedniego wiersza dziennika, zamiast z pierwszego dokumentu w grupie.

- **Rozszerzalność weryfikacji statusu VAT**

  Dodano zdarzenia integracyjne związane z aktualizacją statusu VAT na dokumentach sprzedaży i zakupu. Zmiana umożliwia rozszerzeniom partnerskim reagowanie na proces weryfikacji statusu VAT bez modyfikowania standardowego kodu aplikacji.

- **Zgodność z Microsoft Subscription Billing**

  Zmieniono logikę aktualizacji statusu VAT podczas tworzenia dokumentów sprzedaży. Faktury generowane przez Microsoft Subscription Billing mogą być tworzone bez błędu wynikającego z niedozwolonej modyfikacji nagłówka dokumentu pochodzącego z cyklicznego kontraktu sprzedaży.

#### Poprawki błędów

- **Różnice kursowe na rachunkach bankowych przy częściowym rozliczeniu**

  Poprawiono księgowanie różnic kursowych dla zapisów kont bankowych, które zostały rozliczone częściowo albo pozostawały nierozliczone podczas wcześniejszego uruchomienia raportu FIFO.

  System przechowuje kwotę już zaksięgowanej różnicy kursowej w polu Zaksięgowana kwota różnicy na zapisie konta bankowego. Przy kolejnym rozliczeniu księgowana jest pozostała część różnicy.

  Dzięki temu zapis nie jest traktowany jako w pełni przetworzony wyłącznie dlatego, że był objęty wcześniejszym uruchomieniem raportu. Różnice kursowe dla kwot rozliczonych w późniejszym okresie mogą zostać prawidłowo zaksięgowane na kontach bankowych i w księdze głównej.

- **KSeF: domyślny powód korekty**

  Poprawiono tworzenie dokumentów KSeF dla faktur korygujących sprzedaży utworzonych za pomocą funkcji Anuluj/Koryguj.

  Jeżeli użytkownik nie wprowadził powodu korekty, system uzupełnia domyślną wartość Korekta. Zapobiega to błędowi generowania dokumentu KSeF spowodowanemu brakiem obowiązkowego powodu korekty.

- **KSeF: domyślny typ korekty**

  Jeżeli dla faktury korygującej nie wskazano konkretnego typu korekty, system stosuje typ korekty obowiązujący od daty wystawienia faktury. Zapewnia to prawidłowe uzupełnienie danych korekty podczas tworzenia dokumentu KSeF.

- **KSeF: obsługa odpowiedzi przy zamykaniu sesji**

  Poprawiono obsługę odpowiedzi otrzymywanych podczas zamykania sesji KSeF. Odpowiedź z usługi jest prezentowana użytkownikowi w komunikacie, co zwiększa przejrzystość wyniku operacji i ułatwia diagnostykę.

- **Deklaracja VAT UE i VAT UEK: poprawiona struktura XML**

  Poprawiono generowanie elementu PozycjeSzczegolowe w plikach XML deklaracji VAT UE i VAT UEK. Element jest teraz tworzony z wymaganym prefiksem tns: zgodnie ze schematem Ministerstwa Finansów, co eliminuje błędy walidacji pliku.

- **JPK_KR_PD: dane kontrahentów**

  Poprawiono etap przygotowania i przechowywania danych kontrahentów wykorzystywanych w eksporcie JPK_KR_PD. Dane są przygotowywane z uwzględnieniem roli kontrahenta oraz ustawienia prefiksów nabywcy i dostawcy.

- **Techniczne usprawnienia eksportu JPK**

  Zaktualizowano mechanizmy odpowiedzialne za przygotowanie danych dla JPK_KR2, JPK_KR_PD, kontrahentów oraz transakcji księgi głównej.

  Dotychczasowy eksport JPK_KR oraz powiązane akcje aktualizacji rejestru zostały oznaczone jako przeznaczone do wycofania. Eksporty JPK_KR2 i JPK_KR_PD wykorzystują bezpośrednio dane przefiltrowane według daty księgowania.
