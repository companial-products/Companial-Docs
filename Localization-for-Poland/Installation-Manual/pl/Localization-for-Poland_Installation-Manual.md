# Polska Lokalizacja – Instrukcja instalacji

<figure>
<img src="images/Localization-for-Poland_Installation-Manual/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wprowadzenie](#wprowadzenie)
  - [Instalacja aplikacji](#instalacja-aplikacji)
  - [Aktywacja klucza licencyjnego](#aktywacja-klucza-licencyjnego)
    - [Włączenie kontroli licencji online](#włączenie-kontroli-licencji-online)
    - [Aktywacja licencji](#aktywacja-licencji)
  - [Aktualizacje aplikacji](#aktualizacje-aplikacji)
    - [Ręczna aktualizacja rozszerzenia](#ręczna-aktualizacja-rozszerzenia)
    - [Aktualizacje typu major w Business Central](#aktualizacje-typu-major-w-business-central)
    - [Aktualizacje typu minor w Business Central](#aktualizacje-typu-minor-w-business-central)

**Nota prawna:** Niniejszy dokument jest przeznaczony wyłącznie do użytku wewnętrznego przez partnerów i użytkowników Microsoft Dynamics 365 Business Central. Companial jest autorem i posiada wyłączne prawa autorskie do tego materiału. Nieautoryzowane kopiowanie, modyfikowanie lub sprzedaż treści bez uprzedniej pisemnej zgody autora jest surowo zabronione.

## Wprowadzenie

Niniejsza instrukcja została przygotowana, aby pomóc w szybkim i prawidłowym skonfigurowaniu Polskiej Lokalizacji dla Dynamics 365 Business Central, zapewniając sprawny start dla Twojej organizacji lub organizacji Twojego Klienta. Niezależnie od tego, czy instalujesz aplikację po raz pierwszy, czy aktualizujesz ją do najnowszej wersji, ten przewodnik zawiera jasne instrukcje krok po kroku dla każdego etapu procesu - od instalacji aplikacji po aktywację licencji. Naszym celem jest maksymalne uproszczenie procesu instalacji, abyś mógł skupić się na korzystaniu z funkcji Polskiej Lokalizacji w Microsoft Dynamics 365 Business Central.

### Instalacja aplikacji

Aby rozpocząć instalację Polskiej Lokalizacji, zaloguj się do środowiska Microsoft Dynamics 365 Business Central, w którym zamierzasz zainstalować rozszerzenie. Upewnij się, że używasz konta z niezbędnymi uprawnieniami do instalowania aplikacji i zarządzania rozszerzeniami. Zazwyczaj wymaga to przypisania użytkownikowi zestawu uprawnień **„SUPER”** albo **„Extension Management”**.

Znajdź nazwę **„Środowisko”** tego środowiska. Nazwa ta jest dostępna po przejściu do **„?”**, a następnie do strony **„Pomoc i obsługa techniczna”** w aplikacji Business Central:

<img src="images/Localization-for-Poland_Installation-Manual/image2.png" />

Miejsce, w którym można znaleźć nazwę środowiska, zostało wyróżnione na poniższym obrazie:

<img src="images/Localization-for-Poland_Installation-Manual/image3.png" />

W wiadomości e-mail z potwierdzeniem subskrypcji Polskiej Lokalizacji powinien znajdować się link instalacyjny, który wskazuje licencjonowany Microsoft Tenant ID. Wklej otrzymany link do paska adresu przeglądarki, w której otwarte jest Twoje środowisko Business Central. Upewnij się, że jesteś zalogowany kontem użytkownika z wymaganymi uprawnieniami do zarządzania rozszerzeniami, jak wspomniano wcześniej. Ta czynność otworzy stronę „Instalacja rozszerzenia”.

Udostępniony link instalacyjny aplikacji zainstaluje 4 aplikacje – Localization for Poland, Localization for Poland Extended, Polish Language oraz aplikację Companial Feature Telemetry.

Dokładnie przejrzyj informacje przedstawione na stronie instalacji i wybierz odpowiednio zidentyfikowane środowisko. Gdy będziesz gotowy, kliknij **„Install”**, aby rozpocząć proces instalacji. Po zakończeniu instalacji i potwierdzeniu powodzenia możesz zamknąć okno przeglądarki.

<img src="images/Localization-for-Poland_Installation-Manual/image4.png" />

### Aktywacja klucza licencyjnego

Po zainstalowaniu rozszerzenia Localization for Poland uruchom środowisko Business Central przy użyciu konta z odpowiednimi uprawnieniami administracyjnymi.

#### Włączenie kontroli licencji online

Od wersji rozszerzenia Localization for Poland 3.0.23.1 (28 września 2026 r.) dotychczasowa kontrola licencji jest wycofywana. Do 1 kwietnia 2027 r., aby licencjonować aplikację, przejdź do strony „Polska lokalizacja - zarządzanie funkcjami” i włącz funkcję *PL License Service*:

<img src="images/Localization-for-Poland_Installation-Manual/image5.png" />

<img src="images/Localization-for-Poland_Installation-Manual/image6.png" />

#### Aktywacja licencji

Aby aktywować licencję, należy ją zweryfikować licencję, wprowadzić klucz licencyjny dla identyfikatora Microsoft Tenant ID, zaakceptować powiązaną umowę licencyjną użytkownika końcowego (EULA), ponownie zweryfikować licencję oraz przypisać użytkowników, którzy będą korzystać z aplikacji.

1.  Przejdź do strony „Zarządzanie rozszerzeniami”.

    <img src="images/Localization-for-Poland_Installation-Manual/image7.png" />

2.  Wyszukaj i wybierz aplikację *Companial License Management*.

    <img src="images/Localization-for-Poland_Installation-Manual/image8.png" />

3.  Włącz opcję „Zezwalaj na żądania HttpClient” dla tej aplikacji.

    <img src="images/Localization-for-Poland_Installation-Manual/image9.png" />

4.  Po włączeniu opcji HttpClient Requests przejdź do strony „Companial Licenses”.

    <img src="images/Localization-for-Poland_Installation-Manual/image10.png" />

5.  Kliknij akcję „Validate License”.

    <img src="images/Localization-for-Poland_Installation-Manual/image11.png" />

6.  Zostanie wyświetlone okno „End User Agreement License”. Zapoznaj się z warunkami, zaznacz „I accept the terms and conditions” i kliknij OK.

    <img src="images/Localization-for-Poland_Installation-Manual/image12.png" />

7.  Wprowadź klucz licencyjny otrzymany w wiadomości powitalnej.

    <img src="images/Localization-for-Poland_Installation-Manual/image13.png" />

8.  Na stronie „Companial Licenses” zostanie utworzony następujący rekord.

    <img src="images/Localization-for-Poland_Installation-Manual/image14.png" />

9.  Kliknij akcję „User Assignments”.

    <img src="images/Localization-for-Poland_Installation-Manual/image15.png" />

10. Zostanie wyświetlona strona „App User Assignment”. Kliknij „Add All Users”.

    <img src="images/Localization-for-Poland_Installation-Manual/image16.png" />

11. Lista „App User Assignment” zostanie wypełniona dostępnymi użytkownikami, a w komunikacie pojawi się informacja o liczbie dodanych użytkowników.

    <img src="images/Localization-for-Poland_Installation-Manual/image17.png" />

12. Ustaw fokus na rekordzie użytkownika i kliknij „Enable/Disable License”.

    <img src="images/Localization-for-Poland_Installation-Manual/image18.png" />

13. Użytkownik zostanie włączony. Po przypisaniu użytkowników będą oni mieli dostęp do funkcjonalności rozszerzenia.

### Aktualizacje aplikacji

#### Ręczna aktualizacja rozszerzenia

Aby ręcznie zaktualizować Localization for Poland do najnowszej wersji, zapoznaj się z oficjalnymi [instrukcjami firmy Microsoft dotyczącymi zarządzania aplikacjami](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/tenant-admin-center-manage-apps).

Przejdź do the Business Central Admin Center i wybierz środowisko, w którym jest zainstalowana Polska Lokalizacja:

<img src="images/Localization-for-Poland_Installation-Manual/image19.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

*Należy pamiętać, że zawsze zdecydowanie zaleca się przeprowadzenie aktualizacji najpierw w środowisku Sandbox i wykonanie testów przed aktualizacją środowiska produkcyjnego.*

Następnie przejdź do **„Apps”** -\> **„Manage Apps”** i wybierz **„App Type: Global”**:

<img src="images/Localization-for-Poland_Installation-Manual/image20.png" />

<img src="images/Localization-for-Poland_Installation-Manual/image21.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

Znajdź rozszerzenie Localization for Poland na liście zainstalowanych aplikacji. Jeśli aktualizacja jest dostępna, wybierz Localization for Poland i użyj akcji „Update”. Postępuj zgodnie z instrukcjami wyświetlanymi na ekranie, aby ukończyć proces aktualizacji.

#### Aktualizacje typu major w Business Central

Polska Lokalizacja jest aktualizowana automatycznie przy każdej aktualizacji głównej wersji (major) Microsoft Dynamics 365 Business Central jako ustawienie domyślne. Zapewnia to pełną zgodność Polskiej Lokalizacji oraz możliwość korzystania z najnowszych funkcji platformy bez konieczności podejmowania jakichkolwiek działań ręcznych.

#### Aktualizacje typu minor w Business Central

Domyślnie Polska Lokalizacja nie jest aktualizowana wraz z pomniejszymi aktualizacjami (minor) Business Central. Business Central oferuje jednak również opcję włączenia automatycznych aktualizacji rozszerzeń przy wydawaniu pomniejszych wersji platformy. Można to skonfigurować w widoku zarządzania środowiskiem, wybierając **„App Update Cadence: Default (<u>Modify</u>)”** i zmieniając harmonogram aktualizacji na **„With minor and major updates”:**

<img src="images/Localization-for-Poland_Installation-Manual/image22.png" alt="A screenshot of a computer AI-generated content may be incorrect." />
