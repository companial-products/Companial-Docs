# Polska Lokalizacja – Informacje o wydaniu 3.0.19.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.19.0 – 12 czerwca 2026](#wersja-30190--12-czerwca-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Poprawki i usprawnienia](#poprawki-i-usprawnienia)

## Wersja 3.0.19.0 – 12 czerwca 2026

To wydanie wprowadza usprawnienia w integracji z KSeF, koncentrując się na spójności danych oraz zgodności plików XML z wymaganiami. Kluczowe zmiany obejmują poprawioną obsługę długich numerów dokumentów, skorygowane formatowanie wartości liczbowych w XML oraz częściowe usprawnienia dla scenariuszy z bardzo małymi wartościami. Dalsze prace nad obsługą małych wartości są obecnie w toku.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywacja funkcjonalności KSeF w Business Central

- Włączona opcja Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Poprawki i usprawnienia

- **KSeF – długość numeru dokumentu**

  W integracji z KSeF występował problem, w wyniku którego długie numery dokumentów były przycinane podczas przetwarzania. Prowadziło to do niespójności pomiędzy zawartością XML a wartościami zapisanymi w Microsoft Dynamics 365 Business Central (Polska Lokalizacja).

  W rezultacie numery dokumentów dłuższe niż 20 znaków były skracane, mechanizm wykrywania duplikatów mógł działać nieprawidłowo, część dokumentów nie mogła zostać pobrana lub zaimportowana, a system zwracał komunikat związany z duplikatem.

  Przyczyną było skracanie numeru dokumentu w momencie kopiowania go do nagłówka dokumentu zakupu, mimo że pole źródłowe obsługuje dłuższe wartości.

  Problem został rozwiązany poprzez zapewnienie zachowania pełnych numerów dokumentów, usunięcie logiki przycinania oraz usprawnienie mechanizmu wykrywania duplikatów.

  W efekcie długie numery dokumentów są obsługiwane prawidłowo, dokumenty z KSeF mogą być pobierane i importowane bez błędów, a problemy związane z duplikatami zostały wyeliminowane.

- **KSeF FA(3) – formatowanie wartości liczbowych poniżej 1**

  W generowanych plikach XML wartości z zakresu (-1, 1) były zapisywane bez zera wiodącego. Problem dotyczył wielu pól kwotowych, takich jak P_11, P_13, P_14 i P_15, i mógł powodować odrzucenie dokumentów podczas walidacji KSeF.

  Nieprawidłowa logika formatowania liczb, niezależna od ustawień regionalnych, powodowała usunięcie zera wiodącego oraz niepoprawną obsługę wartości ujemnych w części scenariuszy.

  Problem został rozwiązany poprzez zapewnienie prawidłowego formatowania wartości liczbowych, poprawę obsługi wartości dziesiętnych poniżej 1, w tym zakresów brzegowych takich jak 0.01–0.09, zapewnienie prawidłowego stosowania znaku minus podczas formatowania oraz zastosowanie poprawki we wszystkich odpowiednich polach XML.

  W rezultacie dokumenty przechodzą walidację w KSeF, generowany XML jest zgodny z wymaganiami schemy, małe i ujemne wartości dziesiętne są eksportowane prawidłowo, a błędy walidacji wynikające z formatowania liczb zostały wyeliminowane.

- **KSeF – generowanie XML dla małych wartości**

  Zidentyfikowano problemy podczas generowania XML dla dokumentów zawierających bardzo małe wartości (0.01–0.09). W rezultacie generowanie XML może być niekompletne, wartości w XML mogą różnić się od wartości zapisanych w Microsoft Dynamics 365 Business Central (Polska Lokalizacja), a dokumenty mogą nie przechodzić walidacji KSeF.

  Przyczyną źródłową jest niespójne przetwarzanie i formatowanie małych wartości dziesiętnych.

  Wprowadzono częściowe rozwiązanie poprzez usprawnienie logiki formatowania wartości liczbowych oraz ujednolicenie zachowania dla wybranych scenariuszy.

  **Aktualny stan**: problem nie został jeszcze w pełni rozwiązany, może nadal występować w wersji 3.0.19.0, a dalsze usprawnienia są w toku. Osiągnięto częściową poprawę, niektóre przypadki brzegowe mogą nadal prowadzić do nieprawidłowych wartości XML, a problem dotyczy wyłącznie generowania XML – dane w systemie pozostają poprawne.
