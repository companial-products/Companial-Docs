# Polska Lokalizacja – Podręcznik użytkownika

<figure>
<img src="images/Localization-for-Poland_User-Manual/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

companial.com

## Contents

- [Polska Lokalizacja](#polska-lokalizacja)
  - [Zestawy uprawnień](#zestawy-uprawnień)
  - [Zarządzanie Funkcjami w Polskiej Lokalizacji](#zarządzanie-funkcjami-w-polskiej-lokalizacji)
    - [Uprawnienia](#uprawnienia)
    - [Strona Zarządzanie funkcjami w Polskiej Lokalizacji](#strona-zarządzanie-funkcjami-w-polskiej-lokalizacji)
    - [Włączanie funkcji](#włączanie-funkcji)
    - [Cykl życia funkcji](#cykl-życia-funkcji)
    - [Dobre praktyki](#dobre-praktyki)
  - [Księga główna](#księga-główna)
    - [Różnice kursowe w bankach](#różnice-kursowe-w-bankach)
    - [Konfiguracja](#konfiguracja)
    - [Kalkulacja, księgowanie i raportowanie różnic kursowych](#kalkulacja-księgowanie-i-raportowanie-różnic-kursowych)
    - [Wycena bilansowa](#wycena-bilansowa)
    - [Zestawienie obrotów i sald kont Księgi Głównej](#zestawienie-obrotów-i-sald-kont-księgi-głównej)
    - [Bilans/Rachunek Zysków i Strat](#bilansrachunek-zysków-i-strat)
    - [Szablony dzienników zapasów](#szablony-dzienników-zapasów)
  - [VAT – obsługa i sprawozdawczość](#vat--obsługa-i-sprawozdawczość)
    - [Data VAT](#data-vat)
    - [Data wykonania usługi/dostawy towaru](#data-wykonania-usługidostawy-towaru)
    - [Szczegółowe zapisy VAT](#szczegółowe-zapisy-vat)
    - [Mechanizm Odwrotnego Obciążenia VAT](#mechanizm-odwrotnego-obciążenia-vat)
      - [Konfiguracja](#konfiguracja-1)
      - [Księgowanie](#księgowanie)
    - [Księgowanie pełnego VAT](#księgowanie-pełnego-vat)
      - [Konfiguracja](#konfiguracja-2)
      - [Księgowanie](#księgowanie-1)
    - [Przełożenie VAT](#przełożenie-vat)
      - [Konfiguracja](#konfiguracja-3)
      - [Księgowanie](#księgowanie-2)
    - [Arkusz przełożonego VAT](#arkusz-przełożonego-vat)
    - [Księgowanie VAT z poziomu dzienników K/G (Kontrahenci Incydentalni)](#księgowanie-vat-z-poziomu-dzienników-kg-kontrahenci-incydentalni)
    - [Ulga za złe długi](#ulga-za-złe-długi)
  - [Należności i zobowiązania](#należności-i-zobowiązania)
    - [Obowiązkowa data otrzymania dokumentu](#obowiązkowa-data-otrzymania-dokumentu)
    - [Faktury korygujące sprzedaży](#faktury-korygujące-sprzedaży)
      - [Domyślna przyczyna korekty przy anulowaniu i korygowaniu faktury sprzedaży](#domyślna-przyczyna-korekty-przy-anulowaniu-i-korygowaniu-faktury-sprzedaży)
      - [Tworzenie faktury korygującej sprzedaży](#tworzenie-faktury-korygującej-sprzedaży)
      - [Korekta części](#korekta-części)
      - [Korekta danych nabywcy](#korekta-danych-nabywcy)
      - [Korekty opisowe dokumentów sprzedaży](#korekty-opisowe-dokumentów-sprzedaży)
      - [Zbiorcze korekty sprzedaży z tytułu rabatów](#zbiorcze-korekty-sprzedaży-z-tytułu-rabatów)
      - [Faktury zwiększające (korekty in plus)](#faktury-zwiększające-korekty-in-plus)
    - [Stawka VAT na fakturach zaliczkowych sprzedaży](#stawka-vat-na-fakturach-zaliczkowych-sprzedaży)
    - [Wydruki dokumentów sprzedaży](#wydruki-dokumentów-sprzedaży)
    - [Wydruk numeru konta K/G na dokumentach sprzedaży](#wydruk-numeru-konta-kg-na-dokumentach-sprzedaży)
    - [Uzgodnienie salda nabywcy i Uzgodnienie salda dostawcy](#uzgodnienie-salda-nabywcy-i-uzgodnienie-salda-dostawcy)
    - [Mechanizm podzielonej płatności (MPP)](#mechanizm-podzielonej-płatności-mpp)
    - [Polska Klasyfikacja Wyrobów i Usług (PKWiU)](#polska-klasyfikacja-wyrobów-i-usług-pkwiu)
  - [Jednolite Pliki Kontrolne (JPK)](#jednolite-pliki-kontrolne-jpk)
    - [Konfiguracja JPK](#konfiguracja-jpk)
      - [Rozszerzenie filtra tekstu i obsługa znaków specjalnych](#rozszerzenie-filtra-tekstu-i-obsługa-znaków-specjalnych)
    - [Ustawienia deklaracji VAT](#ustawienia-deklaracji-vat)
      - [Obsługa kontrahentów zagranicznych i kodów krajów VAT](#obsługa-kontrahentów-zagranicznych-i-kodów-krajów-vat)
    - [Środki trwałe](#środki-trwałe)
    - [Przykłady wymiarów VAT](#przykłady-wymiarów-vat)
    - [Grupy księgowe](#grupy-księgowe)
    - [Ustawienia księgowe VAT](#ustawienia-księgowe-vat)
    - [Zapisy VAT](#zapisy-vat)
    - [Generowanie pliku JPK VAT](#generowanie-pliku-jpk-vat)
    - [Archiwizacja plików JPK](#archiwizacja-plików-jpk)
      - [Tworzenie archiwum](#tworzenie-archiwum)
      - [Zakres archiwizowanych danych](#zakres-archiwizowanych-danych)
      - [Struktura archiwum](#struktura-archiwum)
      - [Przeglądanie archiwum](#przeglądanie-archiwum)
      - [Ponowny eksport i przywracanie danych JPK](#ponowny-eksport-i-przywracanie-danych-jpk)
    - [Wizualizacja/edycja pliku JPK](#wizualizacjaedycja-pliku-jpk)
    - [Konfiguracja dla deklaracji JPKKRPD oraz JPKSTKR](#konfiguracja-dla-deklaracji-jpkkrpd-oraz-jpkstkr)
      - [Prefiksy D i N w numerach kontrahentów w JPKKRPD](#prefiksy-d-i-n-w-numerach-kontrahentów-w-jpkkrpd)
      - [Konto nadrzędne (pole S3) w zestawieniu obrotów i sald JPKKRPD](#konto-nadrzędne-pole-s3-w-zestawieniu-obrotów-i-sald-jpkkrpd)
    - [Generowanie pozostałych plików JPK](#generowanie-pozostałych-plików-jpk)
- [KSeF](#ksef)
  - [Lista kontrolna kroków konfiguracji](#lista-kontrolna-kroków-konfiguracji)
  - [Wymagania wstępne i ogólna konfiguracja KSeF](#wymagania-wstępne-i-ogólna-konfiguracja-ksef)
    - [Dane firmy](#dane-firmy)
    - [Zarządzanie funkcjami](#zarządzanie-funkcjami)
    - [Dostęp HTTP Client](#dostęp-http-client)
  - [Zestawy uprawnień](#zestawy-uprawnień-1)
  - [Konfiguracja](#konfiguracja-4)
    - [Ustawienia KSEF](#ustawienia-ksef)
      - [Zakładki zawierające dane widoczne w fakturze ustrukturyzowanej](#zakładki-zawierające-dane-widoczne-w-fakturze-ustrukturyzowanej)
      - [Zakładki systemowe KSeF i pola konfiguracyjne](#zakładki-systemowe-ksef-i-pola-konfiguracyjne)
      - [Import wizualizacji KSeF z XLS](#import-wizualizacji-ksef-z-xls)
      - [Dodatkowe informacje w wizualizacji KSeF](#dodatkowe-informacje-w-wizualizacji-ksef)
    - [Mapowanie stawek VAT KSeF](#mapowanie-stawek-vat-ksef)
    - [KSeF - odwrotne obciążenie](#ksef---odwrotne-obciążenie)
      - [Logika wypełniania pola P18](#logika-wypełniania-pola-p18)
    - [Ustawienia krajów/regionów](#ustawienia-krajówregionów)
    - [Konfiguracja kont bankowych i opis mechanizmu](#konfiguracja-kont-bankowych-i-opis-mechanizmu)
      - [Rachunek bankowy dla mechanizmu podzielonej płatności (MPP)](#rachunek-bankowy-dla-mechanizmu-podzielonej-płatności-mpp)
    - [Konfiguracja połączenia z KSeF](#konfiguracja-połączenia-z-ksef)
    - [Generowanie i konwertowanie certyfikatów KSeF](#generowanie-i-konwertowanie-certyfikatów-ksef)
    - [Zarządzanie sesjami połączeń z KSeF i UPO](#zarządzanie-sesjami-połączeń-z-ksef-i-upo)
    - [Uwagi dotyczące danych tekstowych](#uwagi-dotyczące-danych-tekstowych)
  - [Generowanie i wysyłka dokumentów do KSeF](#generowanie-i-wysyłka-dokumentów-do-ksef)
    - [Dodatkowe pola na zaksięgowanych fakturach sprzedaży](#dodatkowe-pola-na-zaksięgowanych-fakturach-sprzedaży)
    - [Utworzenie dokumentu KSEF](#utworzenie-dokumentu-ksef)
    - [Podgląd dokumentu KSeF i weryfikacja pliku XML przed zaksięgowaniem faktury](#podgląd-dokumentu-ksef-i-weryfikacja-pliku-xml-przed-zaksięgowaniem-faktury)
    - [Pominięcie wysyłki do KSeF dla faktury sprzedaży](#pominięcie-wysyłki-do-ksef-dla-faktury-sprzedaży)
    - [Korekta danych nabywcy w KSeF](#korekta-danych-nabywcy-w-ksef)
      - [Wykonanie korekty](#wykonanie-korekty)
    - [Korekty opisowe w KSEF](#korekty-opisowe-w-ksef)
      - [Wykonanie korekty](#wykonanie-korekty-1)
    - [Lista dokumentów KSEF](#lista-dokumentów-ksef)
    - [KSeF – Lista faktur – QR Code II](#ksef--lista-faktur--qr-code-ii)
    - [Wysyłka wsadowa dokumentów do KSeF](#wysyłka-wsadowa-dokumentów-do-ksef)
  - [Automatyczna wysyłka dokumentów do KSeF](#automatyczna-wysyłka-dokumentów-do-ksef)
    - [Mechanizm automatycznej wysyłki - architektura logiczna](#mechanizm-automatycznej-wysyłki---architektura-logiczna)
    - [Konfiguracja Job Queue dla wysyłki do KSeF](#konfiguracja-job-queue-dla-wysyłki-do-ksef)
    - [Zakres dokumentów przetwarzanych przez Job Queue](#zakres-dokumentów-przetwarzanych-przez-job-queue)
    - [Tryb tworzenia faktur KSeF](#tryb-tworzenia-faktur-ksef)
    - [Sposób przetwarzania dokumentu KSeF](#sposób-przetwarzania-dokumentu-ksef)
    - [Relacja Job Queue i statusów dokumentów](#relacja-job-queue-i-statusów-dokumentów)
    - [Monitorowanie wysyłki](#monitorowanie-wysyłki)
  - [Odbieranie i przetwarzanie dokumentów z KSeF](#odbieranie-i-przetwarzanie-dokumentów-z-ksef)
    - [Ustawienia połączenia KSeF – odbieranie faktur zakupu](#ustawienia-połączenia-ksef--odbieranie-faktur-zakupu)
    - [Wysłanie zapytania do MF](#wysłanie-zapytania-do-mf)
    - [Import paczkowy faktur zakupu z KSeF](#import-paczkowy-faktur-zakupu-z-ksef)
    - [Przetwarzanie faktur zakupu](#przetwarzanie-faktur-zakupu)
    - [Korekty z wierszami „przed/po” – zachowanie przy imporcie z KSeF](#korekty-z-wierszami-przedpo--zachowanie-przy-imporcie-z-ksef)
    - [Utworzenie nagłówka faktury zakupu](#utworzenie-nagłówka-faktury-zakupu)
    - [Automatyczne tworzenie nagłówków dokumentów zakupu](#automatyczne-tworzenie-nagłówków-dokumentów-zakupu)
    - [Wizualizacja faktury KSeF](#wizualizacja-faktury-ksef)
    - [Podgląd dokumentu KSeF na fakturze zakupu](#podgląd-dokumentu-ksef-na-fakturze-zakupu)
    - [Podgląd dokumentu KSeF na zaksięgowanej fakturze zakupu](#podgląd-dokumentu-ksef-na-zaksięgowanej-fakturze-zakupu)
    - [Monitorowanie importu dokumentów KSeF](#monitorowanie-importu-dokumentów-ksef)
      - [Włączenie logowania importu KSeF](#włączenie-logowania-importu-ksef)
      - [Logi KSeF](#logi-ksef)
    - [Automatyzacja cyklicznego importu dokumentów KSeF](#automatyzacja-cyklicznego-importu-dokumentów-ksef)
    - [Podmiot 3 - identyfikator wewnętrzny](#podmiot-3---identyfikator-wewnętrzny)
    - [Nieprawidłowe aktywne sesje](#nieprawidłowe-aktywne-sesje)
      - [Nieprawidłowy status faktury (Wysłane zamiast Błąd)](#nieprawidłowy-status-faktury-wysłane-zamiast-błąd)
- [Polska Lokalizacja – rozszerzenie](#polska-lokalizacja--rozszerzenie)
  - [Obsługa księgi głównej](#obsługa-księgi-głównej)
    - [Zestawienie obrotów i sald (Nabywcy, Dostawcy)](#zestawienie-obrotów-i-sald-nabywcy-dostawcy)
    - [Import kursów walut z NBP](#import-kursów-walut-z-nbp)
    - [Roczny plan amortyzacji](#roczny-plan-amortyzacji)
  - [VAT – obsługa i sprawozdawczość](#vat--obsługa-i-sprawozdawczość-1)
    - [Weryfikacja statusu VAT](#weryfikacja-statusu-vat)
    - [Weryfikacja konta bankowego (Biała lista)](#weryfikacja-konta-bankowego-biała-lista)
    - [Deklaracja VAT EU](#deklaracja-vat-eu)
      - [Konfiguracja](#konfiguracja-5)
      - [Uwzględnianie transakcji w deklaracji VAT-UE](#uwzględnianie-transakcji-w-deklaracji-vat-ue)
      - [Generowanie deklaracji VAT EU](#generowanie-deklaracji-vat-eu)
    - [Generowanie pliku XML dla korekty deklaracji VAT-UE](#generowanie-pliku-xml-dla-korekty-deklaracji-vat-ue)
      - [Opis działania](#opis-działania)
      - [Dodatkowe pola w wierszach deklaracji](#dodatkowe-pola-w-wierszach-deklaracji)
  - [Obsługa należności i zobowiązań](#obsługa-należności-i-zobowiązań)
    - [Pobieranie danych z bazy REGON – kartoteki kontaktów, nabywców, dostawcóworaz kontrahentów incydentalnych](#pobieranie-danych-z-bazy-regon--kartoteki-kontaktów-nabywców-dostawcóworaz-kontrahentów-incydentalnych)
      - [Nabywcy i dostawcy](#nabywcy-i-dostawcy)
      - [Kontrahenci incydentalni](#kontrahenci-incydentalni)
      - [Kontakty](#kontakty)
    - [Przeksięgowanie zapisu zobowiązania na innego dostawcę](#przeksięgowanie-zapisu-zobowiązania-na-innego-dostawcę)
    - [Generowanie raportów Intrastat](#generowanie-raportów-intrastat)

Ścieżki dostępu do opisywanych funkcji lub ustawień w systemie są zawsze prezentowane w niniejszym podręczniku w następujący sposób:

→ nazwa miejsca w systemie

Dokument "Polska Lokalizacja dla Microsoft Dynamics 365 Business Central" jest podręcznikiem, który szczegółowo opisuje rozwiązania dostosowujące system Microsoft Dynamics 365 Business Central do polskiego prawa. Zawiera opis funkcji, dostosowań oraz ustawień i jest oparty na wieloletnim doświadczeniu w zakresie wdrażania i serwisowania rozwiązań dla Business Central.

**Nota prawna:** Niniejszy dokument jest przeznaczony wyłącznie do użytku wewnętrznego przez partnerów i użytkowników Microsoft Dynamics 365 Business Central. Companial jest autorem dokumentu i posiada wyłączne prawa autorskie do jego treści. Nieautoryzowane kopiowanie, zmiany lub sprzedaż dokumentu bądź jego treści jest surowo zabronione bez uzyskania wcześniejszej pisemnej zgody autora.

# Polska Lokalizacja

## Zestawy uprawnień

W celu umożliwienia korzystania z przygotowanych modyfikacji zostały stworzone specjalne zestawy uprawnień. Każdy zestaw pokrywa pewien obszar z zakresu Polskiej funkcjonalności. 

<img src="images/Localization-for-Poland_User-Manual/image2.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

- **EXW ALL** – zawiera wszystkie uprawnienia potrzebne do korzystania z Polskiej funkcjonalności (jak zestaw SUPER)

- **EXW BASE** – podstawowe uprawnienia, konieczne do korzystania z Polskiej funkcjonalności

- **EXW EXCHANGE RATES** – kursy wymiany i dostosowywanie kursów wymiany

- **EXW SAFT** – funkcjonalność JPK (bez ustawień)

- **EXW SALES** – faktury korygujące i raporty sprzedaży

- **EXW SETUP** – ustawienia JPK

## Zarządzanie Funkcjami w Polskiej Lokalizacji

Zarządzanie Funkcjami w Polskiej Lokalizacji to dedykowane rozwiązanie służące do zarządzania nowymi oraz udostępnionymi w trybie podglądu funkcjami (tzw. wersje preview) Polskiej Lokalizacji w Business Central, jak również ich aktualizacjami. Pozwala administratorom stopniowo wdrażać nowe funkcje, kontrolować ich aktywację oraz zarządzać migracjami danych, zapewniając bezpieczne i zaplanowane przejścia dla wszystkich użytkowników.

Kluczowe korzyści:

- **Stopniowe wdrażanie funkcji:** Możliwość włączenia funkcji w trybie podglądu, testowania w środowisku sandbox i przeniesienia do produkcji po weryfikacji.

- **Kontrolowana aktywacja:** Tylko użytkownicy z odpowiednimi uprawnieniami (SUPER) mogą włączać nowe funkcje.

- **Automatyczna migracja danych:** Migracje danych są uruchamiane automatycznie w momencie włączenia funkcji.

- **Planowanie zmian:** Jasna informacja, kiedy funkcje staną się obowiązkowe.

### Uprawnienia

Aby włączyć funkcję, użytkownik musi posiadać jeden z poniższych zestawów uprawnień:

- **SUPER:** pełny dostęp administratora systemu.

### Strona Zarządzanie funkcjami w Polskiej Lokalizacji

Aby zarządzać funkcjami, przejdź do strony Polska lokalizacja - zarządzanie funkcjami.

<img src="images/Localization-for-Poland_User-Manual/image3.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

1. Wyjaśnienie wyświetlanych pól:

- **Nazwa funkcji:** Unikalny identyfikator funkcji.

- **Włączona:** Informacja, czy funkcja jest obecnie aktywna.

- **Opis:** Przystępny opis funkcji oraz modułu, którego dotyczy.

- **Data włączenia:** Data aktywacji funkcji.

- **Automatyczne włączenie od:** Przyszła wersja/data, od której funkcja stanie się obowiązkowa.

- **Dowiedz się więcej:** Link do szczegółowej dokumentacji.

### Włączanie funkcji

Kroki:

1.  **Wybierz funkcję:** Zaznacz funkcję, którą chcesz włączyć.

2.  **Akcja „Włącz funkcję”:** Kliknij przycisk Włącz funkcję.

3.  **Potwierdzenie:** Wyświetli się komunikat ostrzegawczy:

*„Po włączeniu tej funkcji dla wszystkich użytkowników nie można jej ponownie wyłączyć. Wynika to z faktu, że funkcja może zawierać zmiany w danych i może zainicjalizować uaktualnienie niektórych tabel bazy danych zaraz po jej włączeniu.*

*Zdecydowanie zalecamy, aby najpierw włączyć i przetestować tę funkcję w środowisku* *piaskownicy, które zawiera kopię danych produkcyjnych, dopiero wtedy można to zrobić to w środowisku produkcyjnym.*

*Aby uzyskać szczegółowe informacje na temat wpływu włączenia tej funkcji, wybierz Nie i użyj linku Dowiedz się więcej.*

*Czy na pewno chcesz włączyć tę funkcję?”*

4.  **Potwierdź:** Jeśli potwierdzisz, funkcja zostanie włączona, a wszelkie związane z nią procesy migracji danych zostaną uruchomione automatycznie.

5.  **Komunikat potwierdzający:** Po zakończeniu zobaczysz komunikat potwierdzający pomyślne włączenie funkcji.

**Uwaga:** Po włączeniu funkcji nie można jej wyłączyć – w celu uniknięcia błędów związanych z danymi.

### Cykl życia funkcji

- **Okres podglądu:** Nowe funkcje są opcjonalne i mogą być testowane w środowisku sandbox. Po przetestowaniu mogą być aktywowane w środowisku produkcyjnym.

- **Obowiązkowa aktywacja:** Po zakończeniu okresu podglądu, funkcje stają się obowiązkowe i są automatycznie włączane we wszystkich środowiskach. Termin ten jest widoczny w polu „Automatyczne włączenie od”.

### Dobre praktyki

- **Testuj w sandboxie:** Zawsze testuj nowe funkcje na środowisku testowym z danymi produkcyjnymi przed wdrożeniem ich w środowisku produkcyjnym.

- **Przeczytaj dokumentację:** Korzystaj z linku „Dowiedz się więcej”, aby uzyskać więcej informacji i zrozumieć znaczenie danej funkcji.

- **Planuj obowiązkowe funkcje:** Sprawdzaj pole „Automatyczne włączenie od”, aby odpowiednio przygotować się do nadchodzących zmian.

## Księga główna

### Różnice kursowe w bankach

W ramach polskiej funkcjonalności działa mechanizm pozwalający na automatyczne obliczanie, księgowanie i raportowanie różnic kursowych zrealizowanych na rachunkach bankowych i kasach, działający zgodnie z metodą wyceny FIFO oraz przygotowuje wycenę bilansową środków pieniężnych. 

Dodatkowa funkcjonalność w Microsoft Dynamics 365 Business Central to możliwość wyświetlenia ***Szczegółowych zapisów różnic kursowych*** utworzonych po obliczeniu różnic – prezentowane są powiązania zapisów (wejściowy - wyjściowy wraz z prezentacją kwot, kursów walut oraz wyliczonych różnic) oraz rozbudowanie mechanizmu księgującego o opcję księgowania różnic kursowych do częściowo rozliczonych kwot transz wejściowych. Dodatkowo zaimplementowana została obsługa rachunków o saldach kredytowych – odwrócony mechanizm naliczania różnic kursowych, tj. wyzwalany w momencie wpływu środków na rachunek, czyli częściowej lub całkowitej spłaty salda kredytowego. 

### Konfiguracja

**→ Ustawienia księgi głównej → Bank i dzienniki**

- ***Seria numeracji bankowych różnic kursowych –*** dla księgowań automatycznych pole to pozawala na wybranie serii numeracji, według której system będzie generował numery księgowań.

- ***Opis księgowania bankowych różnic kursowych –*** opis, który będzie się pojawiał na zaksięgowanych zapisach różnic kursowych.

- ***Księgowanie na podstawie szczegółowych zapisów różnic kursowych -*** jest polem opcjonalnym, które należy ustawić jednorazowo podczas wdrożenia systemu. Zaznaczenie tego pola skutkuje księgowaniem różnic kursowych do tabeli ***Szczegółowych zapisów różnic kursowych***, czyli listy, która w szczegółowy sposób wskazuje naliczone kwoty różnic i informacje z czego one wynikają. Brak zaznaczenia tego pola powoduje, że system księguje różnice kursowe na podstawie standardowej listy ***Zapisów księgi kont bankowych***, co z kolei może skutkować brakiem szczegółowości zapisów i utrudnioną analizą obliczonych różnic.

<img src="images/Localization-for-Poland_User-Manual/image4.png" alt="Pole tekstowe" />

<img src="images/Localization-for-Poland_User-Manual/image5.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

### Kalkulacja, księgowanie i raportowanie różnic kursowych

**→ Konta bankowe**

Do kalkulacji, księgowania i generowania raportu różnic kursowych służy funkcja znajdująca się na kartotece ***Kont bankowych***. Aby do nich przejść należy z wykazu istniejących kont bankowych wybrać jedno konkretne i przejść do jego kartoteki. W zakładce należy wybrać ***Raport różnic kursowych***. 

- ***Raport różnic kursowych –*** podgląd i księgowanie skalkulowanych różnic kursowych. Różnice są obliczane w oparciu o metodę wyceny FIFO. System bierze pod uwagę kurs, po którym zostały zaksięgowane środki wchodzące na rachunek bankowy (kurs wejściowy) oraz kurs, po którym został zaksięgowany przelew wychodzący środków (kurs wyjściowy).

<img src="images/Localization-for-Poland_User-Manual/image6.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

**Przed uruchomieniem raportu, który automatycznie jest** zafiltrowany do wybranego konta bankowego, należy **wskazać daty** dla których ma zostać wygenerowany raport.  

**Jeśli nie zostanie wskazana data początkowa** lub istnieją transakcje z datą wcześniejszą niż podana data początkowa, raport automatycznie przyjmie jako datę początkową:

- datę **najstarszej zaksięgowanej korekty** lub

- **pierwszy dzień miesiąca**, w którym wystąpiła taka transakcja.

**Gdy użytkownik uruchomi raport ponownie dla tego samego okresu**, wskazując datę początkową, raport pokaże **tylko zapisy mieszczące się w wybranym zakresie dat**.\
Dzieje się tak, ponieważ niezaksięgowane korekty sprzed tego okresu zostały już zaksięgowane podczas pierwszego uruchomienia raportu.

**Jeśli użytkownik uruchomi raport ponownie bez wskazania daty początkowej**, raport pokaże **tylko transakcje z jednego dnia**, czyli z **daty końcowej**.

<img src="images/Localization-for-Poland_User-Manual/image7.png" />

Przed zaksięgowaniem dokumentu istnieje możliwość zweryfikowania poprawności wygenerowanych zapisów za pomocą funkcji **Podgląd księgowania**.

<img src="images/Localization-for-Poland_User-Manual/image8.png" />

Po zaksięgowaniu różnic kursowych pojawiają się one w raporcie oraz w tabeli **Zapisy kursów wymiany**.

<img src="images/Localization-for-Poland_User-Manual/image9.png" />

Raport różnic kursowych można wygenerować w systemie, wydrukować go lub wyeksportować do pliku. 

### Wycena bilansowa

Funkcjonalność umożliwia kalkulację różnic kursowych, powstałych na otwartych rozrachunkach nabywców i dostawców według kursu waluty z dnia przeprowadzenia wyceny oraz zaksięgowanie powstałych różnic na odpowiednich kontach z dokładnością do konkretnego dokumentu (także możliwość wyksięgowania różnic kursowych z datą kolejnego okresu). Dodatkowo funkcjonalność umożliwia także prezentację danych w postaci raportu. Istnieje możliwość uruchomienia funkcji w trybie testowym i sprawdzenia poprawności kalkulacji bez księgowania różnic na kontach, a także możliwość uruchomienia kalkulacji osobno dla konta nabywcy czy dostawcy. Aby uzyskać łatwy dostęp do danych historycznych powstała nowa tabela - ***Rejestr korekt kursów wymiany.*** 

  **→ Korekta kursów wymiany**

- ***Data początkowa** i **Data końcowa*** – określają przedział czasu, dla którego obliczane są różnice kursowe. Pozostawienie pustego pola ***Data początkowa*** oznacza, że skorygowane zostaną wszystkie zapisy z okresu przed datą określoną w polu ***Data końcowa ***włącznie. Wypełnienie pola ***Data końcowa jest obowiązkowe.***

- ***Opis księgowania*** – opis, jaki zostanie przeniesiony do zapisów księgi głównej po wykonaniu skryptu. Pole wypełniane jest automatycznie przez system, w razie potrzeby można ręcznie zmienić jego zawartość.

- ***Data księgowania*** – data, z jaką zostaną zaksięgowane zapisy w wyniku uruchomienia skryptu. Pole jest wypełniane automatycznie przez system w oparciu o ***Datę końcową***, w razie potrzeby, można ją ręcznie zmienić na inną datę w okresie od ***Daty początkowej*** do ***Daty końcowej***.

- ***Nr dokumentu*** – możliwość wpisania numeru dokumentu, z jakim system zaksięguje wycenę.

- ***Koryguj nabywców*** – zaznaczenie tej opcji skutkuje zaksięgowaniem różnic kursowych na kontach nabywców.

- ***Koryguj dostawców*** – zaznaczenie tej opcji skutkuje zaksięgowaniem różnic kursowych na kontach dostawców.

- **Skoryguj pracowników**– zaznaczenie tej opcji skutkuje zaksięgowaniem różnic kursowych na kontach pracowników.

- ***Koryguj konta bankowe*** – zaznaczenie tej opcji skutkuje zaksięgowaniem różnic kursowych na kontach bankowych (ta opcja nie jest konieczna do uruchamiania, naliczanie różnic kursowych na kontach bankowych następuje podczas wyceny bilansowej FIFO).

- ***Koryguj konta K/G dla dodatkowej waluty raportowania*** – zaznaczenie pola skutkuje tym, że podczas uruchomienia raportu skorygowane zostają kwoty na kontach K/G dla dodatkowej waluty raportowania.

- **Koryguj wg zapisu** – zaznaczenie określa, czy korekta powinna być zaksięgowana dla każdego zapisu księgi nabywców lub księgi dostawców, którego dotyczą wahania kursu wymiany walut.

- ***Wycofaj korektę kursu wymiany*** – zaznaczenie tej pozycji skutkuje automatycznym wyksięgowaniem różnic kursowych w dacie wskazanej w polu Data księgowania wycofania korekty.

- ***Data księgowania*** **wycofania korekty** – określa datę, pod którą zostanie zaksięgowane wycofanie korekty kursu wymiany..

- ***Podgląd księgowania*** – pole jest zaznaczane wówczas, gdy użytkownik chce w sposób próbny sprawdzić, jak system naliczy różnice kursowe; po jego zaznaczeniu i uruchomieniu raportu generuje się symulacja zapisów z kalkulacji różnic, nie powstają jednak żadne księgowania na kontach.

<img src="images/Localization-for-Poland_User-Manual/image10.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

Uruchomienie raportu następuje poprzez wybranie ***OK.*** 

Po uruchomieniu raportu zostaną wygenerowane zapisy. Jeśli generujemy raport dla różnych rodzajów kont, jest on podzielony na części – różnice obliczone dla zapisów ksiąg nabywców oraz dostawców. Każda obliczona kwota zysku lub straty jest powiązana z konkretnym dokumentem oraz dołączone są dodatkowe informacje o dokumencie i obliczonej różnicy.  

Po uruchomieniu raportu bez włączonego ***Podglądu Księgowania***, system utworzy odpowiednie księgowania na kontach Księgi Głównej. Brak zaznaczenia pola ***Podgląd księgowania*** powoduje, że korekty kursów wymiany podczas wykonywania skryptu zostaną automatycznie zaksięgowane. 

Oprócz księgowań na planie kont, system tworzy także zapisy w **Rejestrze korekt kursów wymiany.** 

**→ Rejestry korekty kursu wymiany** 

<img src="images/Localization-for-Poland_User-Manual/image11.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

### Zestawienie obrotów i sald kont Księgi Głównej

Funkcjonalność umożliwia wygenerowanie raportów ustawowych (art. 18 Ustawy o Rachunkowości), które należy obowiązkowo przygotowywać na koniec każdego okresu sprawozdawczego, nie rzadziej niż na koniec miesiąca. Raporty zawierają informacje o saldzie początkowym, obrotach okresu, obrotach narastająco od początku okresu finansowego oraz saldzie na dzień sporządzania raportu, dla wszystkich kont księgi głównej. Dodatkowo raporty mogą być generowane w języku angielskim i z opisami kont w obcym języku.

Wszystkie trzy raporty działają na podobnych zasadach – stanowią zestawienie obrotów i sald dla wybranej grupy kont oraz dla wybranego w polu ***Filtr daty*** zakresu dat.

**→ Zestawienie obrotów i sald K/G**

<img src="images/Localization-for-Poland_User-Manual/image12.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

**→ Obroty i saldo K/G**

<img src="images/Localization-for-Poland_User-Manual/image13.png" alt="A table with numbers and lines Description automatically generated with medium confidence" />

Dodatkowo istnieje możliwość zestawienia obrotów i sald w układzie opartym na planie kont. Należy uzupełnić daty początku i końca. Funkcjonalność ta umożliwia również przesłanie danych do Excela. Listę i sumy można filtrować według różnych kryteriów. Ponieważ w oknie tym przedstawione są konta w układzie zestawienia obrotów i sald, kolumny nie mają podsumowań. 

<img src="images/Localization-for-Poland_User-Manual/image14.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

### Bilans/Rachunek Zysków i Strat

Podstawowym narzędziem dla sprawozdawczości finansowej jest funkcjonalność Bilansu i Rachunku wyników. Oba dokumenty mają strukturę ściśle określoną w Ustawie o Rachunkowości. Wprowadzenie struktury tych raportów ustawowych do systemu jest jednorazowe, a konfiguracja uproszczona. Dzięki tej funkcjonalności możliwe jest stworzenie Bilansu oraz Rachunku Zysków i Strat dla danego okresu sprawozdawczego, których wartości powstają w oparciu o plan kont zdefiniowany w Business Central.  

W celu skonfigurowania raportów finansowych należy poprawnie określić typ konta. Jest to możliwe po przejściu na ***Plan Kont***, a następnie na kartotekę odpowiedniego konta. W tym miejscu należy wybrać, czy konto ma się zawierać w ***Bilansie*** czy w ***Rachunku wyników***. 

<img src="images/Localization-for-Poland_User-Manual/image15.png" alt="Obraz zawierający tekst, linia, numer, Wykres Opis wygenerowany automatycznie" />

**→ Bilans**

Dodana modyfikacja pozwala skonfigurować bilans w oparciu o tylko zapisy kredytowe lub tylko zapisy debetowe. Źródłem danych będą wtedy księgi pomocnicze dostawców i nabywców. Zgodnie z obowiązującymi przepisami konieczna jest możliwość prezentowania kont księgi głównej zarówno w aktywach jak i pasywach. Zależne jest to od typu wykazywanych sald.

W celu poprawnego skonfigurowania bilansu należy przejść na ***Raporty Finansowe*** i wybrać ***Bilans***.

<img src="images/Localization-for-Poland_User-Manual/image16.png" alt="Obraz zawierający tekst, numer, oprogramowanie, linia Opis wygenerowany automatycznie" />

**→ Definicje → Definicje wiersza**

<img src="images/Localization-for-Poland_User-Manual/image17.png" alt="Obraz zawierający tekst, linia, Czcionka, zrzut ekranu Opis wygenerowany automatycznie" />

Zostaną wtedy wyświetlone informacje w jaki sposób wyliczane są wartości w poszczególnych wierszach. Należy wybrać: 

- ***Typ sumowania*** – określa jakiego typu będą wartości wprowadzane do komórki ***Sumowanie***

- ***Sumowanie*** – w zależności od typu konieczne jest wprowadzenie źródła danych. Przykładowo dla ***Kont księgowych*** należy wpisać numery kont, z których wartości będą sumowane w danym wierszu raportu.

- Typ wiersza – określa, czy kwoty będą podawane jako Obroty netto, Obroty na dzień czy Saldo początkowe.

- ***Typ kwoty*** – gdzie określane zostaną jakiego typu zapisy będą podliczane w danym wierszu. Oprócz trzech, które zawierają się w standardowej wersji systemu: ***Kwota netto, Kwota debet, Kwota kredyt*** w ramach Polskiej lokalizacji zostały dodane:

- ***Nabywca debet* –** określa saldo transakcji z nabywcami, wyświetla kwotę debet

- ***Nabywca kredyt* –** określa saldo transakcji z nabywcami, wyświetla kwotę **kredyt  **

- ***Dostawca debet* –** określa saldo transakcji z dostawcami, wyświetla kwotę debet

- ***Dostawca kredyt* -** określa saldo transakcji z dostawcami, wyświetla kwotę kredyt

<img src="images/Localization-for-Poland_User-Manual/image18.png" alt="Obraz zawierający tekst, linia, numer, zrzut ekranu Opis wygenerowany automatycznie" />

Modyfikować również można definicję kolumn.

<img src="images/Localization-for-Poland_User-Manual/image19.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

Można skonfigurować, jak ma się nazywać kolumna – ***Nagłówek kolumny, Typ kolumny,*** ***Typ zapisu księgi*** czy ***Typ kwoty***.

<img src="images/Localization-for-Poland_User-Manual/image20.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

Po prawidłowym skonfigurowaniu ***Bilansu*** można wrócić na stronę ***Raportu finansowego*** i dzięki funkcji ***Oblicz ponownie*** przeliczyć sumy na raporcie, które pokażą użytkownikowi wynik skonfigurowanego bilansu.

<img src="images/Localization-for-Poland_User-Manual/image21.png" alt="Obraz zawierający tekst, linia, zrzut ekranu, Czcionka Opis wygenerowany automatycznie" />

**→ Rachunek zysku i strat**

Drugim obligatoryjnym sprawozdaniem jest ***Rachunek zysków i strat***. Do niego brane będą konta księgi głównej określone typem ***Rachunek wyników***. Proces jego tworzenia jest podobny do Bilansu. Po przejściu na Raporty finansowe należy wybrać ***RZIS***, a w kolejnych krokach zdefiniować definicję kolumn oraz wierszy. Po ponownym obliczeniu ukaże się wyliczony ***Rachunek zysków i strat***. 

<img src="images/Localization-for-Poland_User-Manual/image22.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

### Szablony dzienników zapasów

Funkcjonalność ta przypisuje ustawioną ***Główną grupę księgową*** do wybranej instancji, a następnie przypisuje ją na wierszach tworzonych w ***Dziennikach zapasów***, co pozwala uniknąć uzupełniania tego pola każdorazowo manualnie przez użytkownika.

**→ Instancje dzienników zapasów**

<img src="images/Localization-for-Poland_User-Manual/image23.png" />

**→ Dziennik zapasów**

<img src="images/Localization-for-Poland_User-Manual/image24.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

## VAT – obsługa i sprawozdawczość

### Data VAT

W systemie Microsoft Dynamics 365 Business Central wprowadzona została funkcjonalność obsługująca ***Datę VAT***. Pole to zostało dodane do dokumentów i dzienników, aby spełnić wymagania przepisów polskiego prawa, które wskazują, że możliwe jest rozliczenie podatku VAT w innym okresie niż data księgowania dokumentu. Dlatego też w dokumentach i dziennikach pojawiło się pole ***Data VAT***, które może być ustawiane niezależnie od daty księgowania. ***Data VAT*** przenoszona jest do zapisów VAT i na podstawie tej daty tworzony jest wydruk rejestru VAT oraz obliczana deklaracja VAT.

Przed rozpoczęciem księgowań, które skutkują tworzeniem zapisów wykazywanych w rejestrach i deklaracjach VAT, należy skonfigurować VAT w ***Ustawieniach VAT***.

**→ Ustawienia VAT → Data VAT**

W zakładce ***Data VAT*** znajdują się pola 

- ***Dozwolona data VAT*** od wskazuje datę początkową definiowanego okresu, w którym dozwolone będzie księgowanie VAT. Próba zaksięgowania VAT poza tym okresem spowoduje pojawienie się błędu podczas księgowania i uniemożliwi zrobienie tego księgowania.

- ***Dozwolona data VAT do*** wskazuje datę końcową zdefiniowanego okresu, w którym dozwolone będzie księgowanie VAT. Próba zaksięgowania VAT poza tym okresem spowoduje pojawienie się błędu podczas księgowania i uniemożliwi zrobienie tego księgowania.

<img src="images/Localization-for-Poland_User-Manual/image25.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Opis wygenerowany automatycznie" />

Pole ***Data VAT*** zostało dodane zarówno dla wprowadzanych nowych faktur sprzedażowych, faktur zakupowych, jak również w dziennikach, gdzie tworzone są zapisy na kontach K/G, kontach nabywców i dostawców.

Po zaksięgowaniu transakcji, ***Data VAT*** jest przenoszona do ***Zapisów VAT***.

**→ Zapisy VAT**

Oprócz ***Daty VAT*** w ***Zapisach VAT*** dodano także pola dotyczące kontrahenta: nazwa, adres, kod pocztowy, miasto. Wszystkie te dane są widoczne w generowanym później ***Rejestrze VAT Sprzedaży i Zakupu***.

<img src="images/Localization-for-Poland_User-Manual/image26.png" alt="Obraz zawierający tekst, numer, Czcionka, linia Opis wygenerowany automatycznie" />

**→ Rejestr VAT Sprzedaży i Zakupu**

Wybierając zakres dat generujemy ***Rejestr VAT Sprzedaży i Zakupu*** dla zadanego okresu.

Jest to podstawowy raport do kalkulacji kwoty podatku VAT należnego i naliczonego za wybrany okres rozliczeniowy. Aby dostosować raport do wymagań polskiej Ustawy o podatku od towarów i usług w raporcie możliwe jest filtrowanie rejestru VAT według daty rozliczenia VAT (***Data VAT***). Ponadto, w zakładce ***Filtr: Zapis VAT*** możemy ustawiać wydruk raportu według wielu innych filtrów, m.in. kod kraju, gosp. grupa księgowa VAT czy też gł. tow. grupa księgowa VAT. W zakładce ***Ogólne*** wybieramy czy chcemy wygenerować raport dla sprzedaży, zakupu, czy też obu rodzajów transakcji. W raporcie wyświetlana jest kwota podstawy VAT, kwota VAT, kwota VAT niezrealizowanego oraz szczegółowe informacje o nabywcy lub dostawcy dla każdego dokumentu.

<img src="images/Localization-for-Poland_User-Manual/image27.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image28.png" alt="A screenshot of a document Description automatically generated" />

### Data wykonania usługi/dostawy towaru

Stosując się do przepisów polskiego prawa na fakturach dokumentujących sprzedaż należy umieszczać datę dokonania dostawy towarów lub wykonania usługi. W systemie Microsoft Dynamics 365 Business Central data ta została dodana do kartotek dokumentów zakupu oraz sprzedaży oraz do wydruków dokumentów, a także jest przenoszona do **Rejestru VAT**. Dodatkowo istnieje możliwość wskazania ustawień, które będą pobierały kurs wymiary waluty bądź automatycznie ustawiały datę VAT względem daty wykonania usługi/dostawy towaru.

<img src="images/Localization-for-Poland_User-Manual/image29.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

### Szczegółowe zapisy VAT

Na potrzeby polskiej księgowości, w celu dokładniejszej analizy i większej kontroli nad zmianami podatku VAT i okresu w jakim ma być rozliczany, do systemu Microsoft Dynamics 365 Business Central dodano funkcjonalność ***Szczegółowe zapisy VAT***.

Szczegółowe zapisy VAT tworzone są podobnie jak szczegółowe zapisy w innych księgach pomocniczych, takich jak szczegółowe zapisy księgi nabywców czy dostawców. Suma szczegółowych zapisów VAT znajduje odzwierciedlenie w ***Zapisach VAT.***

W ***Szczegółowych Zapisach VAT*** należy zwrócić uwagę przede wszystkim na dwie istotne informacje:

- **Typ zapisu –** określa pochodzenie zapisu VAT. W systemie wyróżnione zostały następujące typy zapisów:

    - ***Zapis wstępny -*** jest to początkowy (pierwszy) szczegółowy zapis VAT dla danego zapisu VAT lub odwrócenie tego zapisu;

    - ***Przełożony VAT -*** oznacza, że w tym szczegółowym zapisie VAT został zarejestrowany fakt przełożenia VAT lub odwrócenie tego zapisu;

    - ***Zrealizowany VAT*** - oznacza, że w tym szczegółowym zapisie VAT został zarejestrowany fakt realizacji przełożonego VAT w danym zapisie VAT lub odwrócenie tego zapisu;

    - ***Zmiana daty obowiązku VAT*** - oznacza, że dla tego szczegółowego zapisu VAT zmieniona została data obowiązku VAT lub odwrócenie tego zapisu;

    - ***Korekta odwrotnego obciążenia*** - oznacza, że ten szczegółowy zapis VAT zarejestrował kwotę podstawy i podatku VAT z tytułu odwrotnego obciążenia przeliczoną według innego kursu, niż zostało dokonane przeliczenie kwot zakupu i zobowiązania;

    - ***Zmiana pominięcia w ewidencji VAT*** - oznacza, że dla tego szczegółowego zapisu VAT dokonana została zmiana w polu Pomiń w ewidencji VAT;

    - ***Zmiana atrybutów VAT*** - oznacza, że dla tego szczegółowego zapisu VAT dokonana została zmiana atrybutów VAT.

- ***Nr zapisu VAT –*** określa numer zapisu powiązanego dla tego konkretnego zapisu VAT.

<img src="images/Localization-for-Poland_User-Manual/image30.png" alt="A screenshot of a computer Description automatically generated" />

### Mechanizm Odwrotnego Obciążenia VAT

Zgodnie z przepisami polskiego prawa, Wewnątrzwspólnotowe Nabycie Towarów (WNT) i Usług, a także Import Usług podlegają opodatkowaniu VAT. W związku z tym transakcje te wraz z obliczonym podatkiem VAT należy wykazywać w rejestrach VAT. W tym celu stosuje się mechanizm odwrotnego obciążenia. Dzięki niemu, wszystkie transakcje WNT i zakupu/importu usług wykazywane są zarówno w rejestrze VAT sprzedaży jak i rejestrze VAT zakupu. Dodatkowo polska funkcjonalność pozawala na kalkulację podatku VAT w walucie lokalnej według kursu wymiany z innego dnia niż data przeliczenia wartości zakupu i zobowiązań na potrzeby ksiąg rachunkowych. W tym celu podaje się dodatkową datę do ustalenia odrębnego kursu wymiany waluty do obliczenia kwoty podatku VAT w walucie lokalnej. 

#### Konfiguracja

**→ Ustawienia księgowe VAT**

Aby możliwe było poprawne zaksięgowanie faktur zakupu dotyczących wewnątrzwspólnotowego nabycia towarów lub importu usług należy dokonać odpowiednich ustawień w oknie ***Ustawienia księgowe VAT***.

- W tym miejscu, dla każdego wiersza (każdej kombinacji **Gosp. grupy księgowej VAT** i **Tow. grupy księgowej VAT**), które zostaną użyte podczas księgowania faktur, należy ustawić **Typ kalkulacji VAT.**

<!-- -->

- Dla każdej kombinacji, dla której zasadne jest zastosowanie mechanizmu odwrotnego obciążenia, w polu **Typ kalkulacji VAT** należy ustawić **Odwrotne obciążenie** oraz określić numery kont K/G w kolumnach **Konto odwrotnego obciążenia VAT** oraz **Konto odwrotnego obciążenia VAT niezr**.

- Na **Konto odwrotnego obciążenia VAT** będzie księgowana kwota podatku VAT należnego obliczona dla transakcji wewnątrzwspólnotowego nabycia towarów i usług oraz importu usług.

- Na **Konto odwrotnego obciążenia VAT niezrealizowanej** będzie księgowana niezrealizowana kwota podatku VAT należnego obliczona dla transakcji wewnątrzwspólnotowego nabycia towarów i usług oraz importu usług.

- Dzięki powyższym ustawieniom system podczas księgowania dokumentu/wiersza dziennika utworzy dwa wiersze VAT: należny i naliczony. Oba zapisy VAT widoczne będą także w **Rejestrze VAT**.

<img src="images/Localization-for-Poland_User-Manual/image31.png" alt="Obraz zawierający tekst, numer, linia, zrzut ekranu Opis wygenerowany automatycznie" />

#### Księgowanie

Księgowanie faktur zakupu za towary i usługi nabyte na terenie Unii Europejskiej oraz za usługi nabyte poza Unią Europejską odbywa się z typem kalkulacji VAT ***Odwrotne obciążenie***. Księgowania te powodują obliczanie i księgowanie podatku VAT należnego i naliczonego, nie wpływają jednak na wartość zakupów i wysokość zobowiązań wobec dostawców. 

- Faktura zakupu jest w standardowy sposób wprowadzana do systemu.  Jeśli transakcja gospodarcza spełnia warunki do kalkulacji VAT zgodnie z mechanizmem odwrotnego obciążenia, należy sprawdzić, czy dla tej faktury zostały prawidłowo wybrane **Gosp. grupa księgowa VAT i Tow. grupa księgowa VAT**;

- Należy wprowadzić wartość do pola ***Data VAT***, jeśli jest różna od daty wystawienia dokumentu. Data ta przenosi się do pola ***Data dostawy towaru/wykonania usługi***, które z kolei jest wykazywana w pliku JPK_VAT z deklaracją w dacie sprzedaży dla podatku VAT należnego.

- Kurs wymiany waluty do przeliczenia na walutę lokalną wartości zakupu i zobowiązań z faktury zakupu pobierany jest z tabeli kursów według daty w polu ***Data dokumentu lub Data księgowania lub Data VAT*** (w zależności od ustawień w **Ustawieniach zakupów i zobowiązań**), a kurs wymiany waluty do przeliczenia na walutę lokalną kwoty podatku VAT pobierany jest z tabeli kursów według daty w polu ***Data VAT***.

### Księgowanie pełnego VAT

Realizując wymogi polskiego prawa utworzona została funkcja księgowania pełnego VAT, która umożliwia wprowadzenie kwoty podstawy VAT manualnie przez użytkownika, odnośnie księgowań, które obejmują wyłącznie kwotę podatku VAT.  

Ta funkcjonalność ma szczególne znaczenie dla ewidencji zakupów spoza UE. W przypadku takich transakcji muszą być zaksięgowane 2 dokumenty: 

- faktura zakupu, na której wykazana została wartość netto zakupów, będąca zobowiązaniem wobec dostawcy;

- Poświadczone Zgłoszenie Celne (PZC), które uwzględnia podatek VAT i inne dodatkowe koszty celne obciążające dostawę spoza terytorium UE.

Ponieważ wartość netto stanowiąca podstawę kalkulacji podatku VAT jest zaksięgowana na podstawie faktury zakupu, nie może być zaksięgowana ponownie na podstawie dokumentu PZC podczas księgowania podatku VAT. Z tego względu księgowanie dokumentu PZC obejmuje jedynie kwotę podatku, natomiast podstawa kalkulacji podatku VAT podawana jest wyłącznie informacyjnie, co zapewnia poprawność wydruku transakcji zakupu w rejestrze VAT.

#### Konfiguracja

Aby możliwe było księgowanie wyłącznie podatku VAT na podstawie dokumentu zakupu, konieczne jest zdefiniowanie właściwych ustawień.

**→ Ustawienia księgowe VAT**

Należy zdefiniować właściwą kombinację Gospodarczej grupy księgowej VAT i Gł. towarowej grupy księgowej VAT, dla której w polu ***Typ kalkulacji VAT*** będzie wybrana opcja **Pełny VAT**, natomiast konto K/G wybrane w polu ***Konto naliczonego VAT*** będzie miało przypisaną Gł. towarową grupę księgową VAT taką samą jak ta, która użyta została w definiowanych właśnie ustawieniach. 

<img src="images/Localization-for-Poland_User-Manual/image32.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image33.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

#### Księgowanie

Dokument Poświadczenia Zlecenia Celnego wprowadzany jest analogicznie, jak zwykła faktura zakupu lub też poprzez księgowanie przez dziennik. 

**→ poprzez fakturę zakupu**

Jako dostawcę wybiera się kartotekę urzędu celno-skarbowego. Na wierszach wprowadzamy: 

- **Typ** – Konto K/G

- **Nr konta** – numer konta zdefiniowanego jako konto VAT-u naliczonego w Ustawieniach księgowania VAT

- **Ilość** – należy wprowadzić cyfrę 1

- **Bezpośr. koszt jedn. bez VAT** – należy wprowadzić kwotę podatku VAT wykazaną na dokumencie PZC

- **Kwota podstawy VAT** – należy wprowadzić kwotę będącą podstawą do obliczenia podatku VAT, wykazaną na dokumencie PZC

Pozostałe pola należy uzupełnić standardowo i zaksięgować dokument. 

Zaksięgowanie dokumentu spowoduje powstanie w księgach kwoty podatku VAT na wskazanym koncie VAT-u naliczonego, a także zobowiązania wobec urzędu celno-skarbowego w tej samej wysokości. Ręcznie wprowadzona kwota podstawy VAT zostanie wykazana w Zapisach VAT powiązanych z zaksięgowaną fakturą zakupu (dokumentem Poświadczenia Zlecenia Celnego) oraz pojawi się w rejestrze VAT zakupu.  

**→ poprzez dziennik główny**

W wierszu dziennika głównego wprowadzamy: 

- **Data księgowania** - data powstania zobowiązania

- **Typ dokumentu** – należy wybrać: ***Faktura***

- **Nr dokumentu** - numer pod jakim transakcja ma być ewidencjonowana

- **Typ** **konta** - należy wybrać: ***Konto K/G***

- **Nr konta** – numer konta zdefiniowanego jako konto VAT-u naliczonego w Ustawieniach księgowania VAT

- **Główny typ księgowania** - należy wybrać: ***Zakup***

- **Gosp. grupa księgowa VAT** - należy wprowadzić odpowiednią Gosp. Grupę księgową VAT

- **Tow. grupa księgowa VAT** - należy wprowadzić odpowiednią Tow. Grupę księgową VAT, dla której skonfigurowany jest pełny VAT

- **Kwota** – należy wprowadzić kwotę podatku VAT wykazaną na dokumencie PZC

- **Kwota podstawy pełnego VAT** - należy kliknąć w pole ***Kwota VAT***, a następnie rozwinąć menu kontekstowe („...” widoczne przy polu) i w nowo otwartym oknie odnaleźć pole ***Kwota podstawy pełnego VAT*** oraz uzupełnić w nim wartość

- **Typ konta przeciwstawnego** - należy wybrać: ***Konto K/G***

- **Nr konta przeciwstawnego** – należy wpisać numer bilansującego konta K/G

Następnie należy zaksięgować dziennik.

Zaksięgowanie dziennika spowoduje powstanie w księgach kwoty podatku VAT na wskazanym koncie VAT-u naliczonego. Ręcznie wprowadzona kwota podstawy VAT zostanie wykazana w **Zapisach VAT** powiązanych z zaksięgowanym wierszem dziennika.  

### Przełożenie VAT

Funkcjonalność pozwalająca odroczyć rozliczenie VAT należnego i naliczonego w sytuacji, kiedy nie ma możliwości rozliczenia kwoty VAT w danej chwili. Mechanizm umożliwia także zaksięgowanie kwot odroczonego podatku VAT na odrębne konta księgi głównej. Dzięki temu suma obrotów w rejestrze VAT w danym okresie jest zgodna z sumą obrotów kont księgi głównej, na których rejestrowany jest bieżący VAT naliczony i należny. Dodatkowo funkcjonalność umożliwia zarządzanie odroczonym podatkiem VAT. 

System ponadto posiada kontrolę księgowania VAT – jeśli aktywowana jest funkcjonalność **Przełożonego VAT** to zabronione jest księgowanie VAT do innego okresu, jeśli w dokumencie nie została zaznaczona opcja ‘**Przełożony VAT**’. 

#### Konfiguracja

**→ Ustawienia VAT**

<img src="images/Localization-for-Poland_User-Manual/image34.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

Aby umożliwić użytkownikom korzystanie z tej modyfikacji na **Ustawieniach VAT** należy włączyć opcję **Korzystaj z przełożonego VAT**.

**→ Ustawienia księgowe VAT**

Należy również skonfigurować dedykowane konta do przełożonego VATu w kartotece odpowiedniego ***Ustawienia księgowego VAT***: 

- Konto przełożonego należnego VAT

- Konto przełożonego naliczonego VAT

<img src="images/Localization-for-Poland_User-Manual/image35.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, diagram Opis wygenerowany automatycznie" />

#### Księgowanie

Zarówno w dokumentach sprzedaży jak i zakupu pole **Przełożony VAT** jest widoczne w nagłówku. Jeśli zostanie zaznaczone VAT będzie traktowany jako przełożony i księgowany na kontach uzupełnionych w ustawieniach księgowych VAT. 

<img src="images/Localization-for-Poland_User-Manual/image36.png" alt="A screenshot of a computer Description automatically generated" />

### Arkusz przełożonego VAT

W sytuacji, gdy już faktura jest zaksięgowana i użytkownik chce przełożyć zaksięgowany na niej VAT, należy skorzystać z ***Arkusza przełożonego VAT***.  

**→ Arkusz przełożonego VAT**

<img src="images/Localization-for-Poland_User-Manual/image37.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

Wybierz wiersz faktury, którego VAT ma zostać przełożony i użyj funkcji ***Aktywuj przełożony VAT***, a następnie wybierz ***Datę księgowania***. Znacznik ***Przełożony VAT*** zaznaczy się w wybranym wierszu, wartość z ***Podstawy VAT*** przejdzie do ***Podstawy przełożonego VAT***, a wartość z ***Kwoty VAT*** przesunie się do ***Kwoty przełożonego VAT.***

Dodatkowo, dzięki polom **Dok. z przeł. VAT otwarty** oraz **Data rozl. dok. z przeł. VAT** użytkownik widzi czy i kiedy dany dokument został w całości opłacony.

Przed opłaceniem:

<img src="images/Localization-for-Poland_User-Manual/image38.png" />

Po opłaceniu:

<img src="images/Localization-for-Poland_User-Manual/image39.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

**Data rozl. dok. z przeł. VAT** to data zaksięgowania płatności.

W celu zakończenia procesu przełożonego VAT należy skorzystać z funkcji ***Realizuj przełożony VAT***, a następnie wprowadzić ***Nową datę raportowania VAT***. Po potwierdzeniu operacji ***Data VAT*** na zapisach się zaktualizuje.

<img src="images/Localization-for-Poland_User-Manual/image40.png" alt="Obraz zawierający tekst, linia, zrzut ekranu, numer Opis wygenerowany automatycznie" />

### Księgowanie VAT z poziomu dzienników K/G (Kontrahenci Incydentalni)

Funkcjonalność, która umożliwia uproszczone ewidencjonowanie zdarzeń gospodarczych, bez konieczności tworzenia faktur zakupu oraz zakładania osobnych kartotek dostawcom, z którymi nawiązaliśmy tylko jednorazową transakcję. Lista kontrahentów incydentalnych zawiera podstawowe dane o podmiotach, dla których nie chcemy zakładać kartotek w systemie, a z której można korzystać podczas księgowania VAT z poziomu dzienników. Funkcjonalność powstała jako odpowiedź na wymagania polskiego prawa odnośnie obowiązku przedsiębiorców do umieszczania danych kontrahentów w rejestrze VAT zakupu i sprzedaży.

Utworzona została lista Kontrahentów incydentalnych, którą można uzupełnić danymi kontrahentów z którymi firma prowadzi sporadyczne transakcje i nie chce tworzyć dla takich podmiotów kartoteki w systemie.

**→ Kontrahenci incydentalni**

<img src="images/Localization-for-Poland_User-Manual/image41.png" />

W stworzonym wierszu ***Dziennika głównego***, aby wskazać informacje do rejestru VAT należy określić wartość w kolumnie ***Główny typ księgowania***. 

W kolumnie Kwota VAT należy rozwinąć wartość (poprzez przycisk asysty) i uzupełnić dodatkowe informacje, które mają trafić do rejestru VAT. Jeśli użytkownik chce wskazać kontrahenta incydentalnego z listy, należy użyć listy rozwijanej w polu NIP lub wpisać dane kontrahenta manualnie. 

<img src="images/Localization-for-Poland_User-Manual/image42.png" alt="A screenshot of a computer Description automatically generated" />

### Ulga za złe długi

Funkcjonalność umożliwia ewidencjonowanie ulgi za złe długi zgodnie z obowiązującymi przepisami ustawy o podatku od towarów i usług.

Jej celem jest zapewnienie prawidłowego rozliczenia podatku VAT w przypadku nieuregulowanych należności lub zobowiązań, z zachowaniem zgodności z wymogami prawnymi i sprawozdawczymi obowiązującymi w Polsce.

Konfiguracja funkcjonalności polega na przygotowaniu odpowiednich Tow. grup księgowych VAT, a także ustawień księgowych VAT, dzięki czemu, po zaksięgowaniu dziennika głównego, zapisy związane z ulgą za złe długi zostaną poprawnie zaewidencjonowane w systemie, a także pojawią się we właściwych pozycjach deklaracji JPK VAT.

Na stronie Ustawienia księgowe VAT dodane zostały dwa znaczniki związane z ulgą za złe długi: **Pokaż nr dokumentu zewn. sprzedaży** oraz **Złe długi**. Należy je aktywować przy kombinacjach gosp. grupy księgowej VAT i tow. grupy księgowej VAT związanych z ulgą za złe długi i zmniejszeniem bądź zwiększeniem podatku VAT należnego.

<img src="images/Localization-for-Poland_User-Manual/image43.png" />

## Należności i zobowiązania

### Obowiązkowa data otrzymania dokumentu

W ustawieniach VAT została dodana funkcja, która wymusza na użytkownikach wypełnienie pola ***Data wpływu dokumentu*** na dokumentach zakupu.

**→ Ustawienia VAT → Data VAT**

Należy włączyć opcję Obowiązkowa data wpływu dokumentu.

<img src="images/Localization-for-Poland_User-Manual/image44.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

Gdy ta opcja jest włączona system nie pozwoli zaksięgować dokumentu zakupu bez uzupełnionej ***Daty wpływu dokumentu***.

<img src="images/Localization-for-Poland_User-Manual/image45.png" alt="A screenshot of a computer Description automatically generated" />

### Faktury korygujące sprzedaży

Często w firmach zachodzi konieczność skorygowania sprzedaży, a co za tym idzie, faktur sprzedaży. Wówczas do wystawionej wcześniej faktury sprzedaży wystawiana jest ***Faktura korygująca sprzedaży***. Aby ułatwić i usprawnić proces tworzenia ***Faktury korygującej sprzedaży*** wprowadzono kilka funkcjonalności:

- tworzenie ***Wierszy korekty*** (przed/po) do wcześniej wskazanej faktury sprzedaży

- tworzenie różnych ***Typów korekt*** (cenowa, ilościowa itp.)

- wskazanie Przyczyny korekty

- korygowanie ilości (możliwe zwiększenie ilości zapasu), cen, stawek VAT, rabatów

- wystawianie jednej faktury korygującej sprzedaży do:

    - faktur nieistniejących w systemie Business Central (przydatne po wdrożeniu i zasileniu systemu Bilansem Otwarcia)

    - pojedynczej faktury

    - wielu faktur sprzedaży (korekty zbiorcze)

Dla korekt zbiorczych istnieje możliwość pobrania wierszy korygowanych dla zadanego okresu czasu oraz automatycznego narzucenia rabatu procentowego lub rabatu kwotowego (kluczem wartościowym) dla pobranych wierszy. Funkcje te są szczególnie przydatne przy generowaniu korekt z tytułu udzielonych bonusów okresowych.

W wersji Microsoft Dynamics 365 Business Central dodane zostały kontrole dotyczące: kopiowania cen zapasu z wierszy przed/po, a nie z cennika zapasu oraz dodatkowo podczas korekty typu ***Anuluj*** nie ma możliwości pobrania tylko części wierszy pierwotnej faktury lub usunięcia kilku wierszy po pobraniu. System wymusza pobranie wszystkich wierszy z dokumentu pierwotnego i ich anulowanie. Usunięcie wierszy jest możliwe tylko podczas zmiany numeru dokumentu korygowanego (pierwotnego).

Dodatkową funkcjonalnością są ***Przyczyny korekty***, czyli lista edytowalna w której możliwe jest zdefiniowanie przyczyn korekt, wskazania przyczyny w dokumencie oraz wyświetlenia przyczyny na wydruku faktury korygującej.

#### ***Domyślna przyczyna korekty przy anulowaniu i korygowaniu faktury sprzedaży***

**→ Zaksięgowane faktury sprzedaży**

Zaksięgowaną fakturę sprzedaży, która nie została jeszcze zapłacona, można anulować lub skorygować bezpośrednio z jej karty. Na karcie ***Strona główna***, w menu ***Koryguj***, dostępne są akcje ***Koryguj*** i ***Anuluj***. Obie akcje tworzą fakturę korygującą sprzedaży, która odwraca fakturę pierwotną, i od razu ją księgują. Użytkownik nie otwiera tej faktury korygującej przed zaksięgowaniem, więc nie wskazuje na niej przyczyny korekty.

<img src="images/Localization-for-Poland_User-Manual/image46.png" />

Przyczyna korekty jest elementem wymaganym w strukturze KSeF dla faktury korygującej. Aby dla takiej korekty można było wygenerować dokument KSeF, Polska Lokalizacja automatycznie uzupełnia w nim przyczynę korekty wartością „Korekta”. Nie trzeba niczego ustawiać.

**→ KSeF - Lista faktur**

Na stronie ***KSeF - Faktura***, w części ***Korekta***, pole ***Przyczyna korekty*** ma wartość „Korekta”.

<img src="images/Localization-for-Poland_User-Manual/image47.png" />

Jeżeli korekta wymaga innej przyczyny, na przykład typu DANE przy korekcie danych nabywcy, należy użyć akcji ***Utwórz fakturę korygującą*** z tego samego menu. Akcja tworzy fakturę korygującą bez księgowania, więc przed zaksięgowaniem można wybrać właściwą przyczynę korekty w części ***Szczegóły korekty***

#### ***Tworzenie faktury korygującej sprzedaży***

Standardową fakturę korygującą sprzedaży można utworzyć na dwa sposoby: z poziomu zaksięgowanej faktury sprzedaży albo bezpośrednio z listy faktur korygujących.

**→ Zaksięgowane faktury sprzedaży**

Otwórz zaksięgowaną fakturę sprzedaży, której dotyczy korekta. Na karcie ***Strona główna***, w menu ***Koryguj***, wybierz akcję ***Utwórz fakturę korygującą***. Akcja tworzy fakturę korygującą sprzedaży bez księgowania, dzięki czemu przed zaksięgowaniem można uzupełnić dane korekty, w tym przyczynę korekty.

Fakturę korygującą można też utworzyć na stronie listy Zaksięgowane faktury sprzedaży. W tym celu należy zaznaczyć fakturę, którą użytkownika chce skorygować, a następnie w menu ***Koryguj***, wybierz akcję ***Utwórz fakturę korygującą*.**

**Dalsze kroki są takie same w obu przypadkach.→ Faktura korygująca sprzedaży**

- W części ***Ogólne*** należy wypełnić wszystkie wymagane oraz istotne pola dotyczące ***faktury korygującej***,

- W części ***Szczegóły korekty*** należy zaznaczyć pole ***Korekta***, wybrać ***Typ, Numer*** (faktury pierwotnej, do której odnosi się korekta), a także ***Kod,*** który wskazuje na przyczynę korekty.

<img src="images/Localization-for-Poland_User-Manual/image48.png" alt="A screenshot of a computer Description automatically generated" />

- W kolejnym kroku należy przejść do funkcjonalności ***Pobierz wiersze Przed/Po***, znajdującej się na wstążce w zakładce ***Strona główna***.

<img src="images/Localization-for-Poland_User-Manual/image49.png" alt="A screenshot of a computer Description automatically generated" />

- Następnie w nowo otwartym oknie dialogowym należy wybrać funkcję „***Pobierz wiersze korekty***”.

<img src="images/Localization-for-Poland_User-Manual/image50.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

- W oknie ***Wiersze korekty sprzedaży*** pojawiają się po dwa wierze do każdego wiersza z pierwotnej faktury sprzedaży: wiersz ***Przed***, który pozostaje bez zmian, oraz wiersz ***Po***, na którym należy odpowiednio skorygować dane, zgodnie wprowadzoną wcześniej przyczyną korekty (na przykład ilość czy kwota). Wprowadzone zmiany zatwierdzamy przyciskiem ***OK***.

- Po zatwierdzeniu program wraca do kartoteki, gdzie w wierszach ***faktury korygującej*** pojawiają się dwa wiersze ***Przed i Po*** – jeśli korekta dotyczyła ceny, była związana z udzielonym rabatem lub ze stawką VAT. Jeśli korekta dotyczyła ilości, po powrocie do kartoteki pojawia się tylko jedna linia na różnicę ilości (różnicę między ilością wykazaną na pierwotnej fakturze sprzedaży a ilością poprawną). Również dla anulacji faktury sprzedaży nie pojawiają się wiersze ***Przed i Po***, pojawia się analogiczna ilość wierszy jak na fakturze pierwotnej z takimi samymi danymi, które po zaksięgowaniu faktury korygującej odwracają zapisy z pierwotnej faktury sprzedaży.

- Jeżeli w typie dokumentu zostanie wybrana opcja ***Zaksięgowane faktury (zbiorczo)*** to nie korzystamy z pola ***Nr***, wybieramy natomiast ***Przyczynę korekty***, a następnie przechodzimy do opcji ***Pobierz wiersze Przed/Po*** ***dla okresu*** oraz ***Pobierz wiersze korekty*** i z listy wybieramy numery faktur oraz konkretne linie wierszy z tych faktur, które mają zostać skorygowane.

- Ułatwienie dla generowania korekt bonusowych/związanych z udzielonym rabatem, np. z tytułu przekroczenia obrotów za dany okres, dostępne jest tylko dla opcji ***Zaksięgowane faktury (zbiorczo)***. Należy wówczas wybrać przyczynę korekty ***Udzielony rabat***:

    - Opcja pobierania wierszy ***Przed/Po*** dla wszystkich faktur z zadanego okresu;

    - Automatyczne ***alokowanie na wiersze korekty Przed/Po*** rabatu w ujęciu procentowym lub rabatu w ujęciu kwotowym - alokacja kwoty rabatu kluczem wartościowym na pozycje korekty – przekładana na kwotę rabatu na każdej pozycji ***Przed/Po***.

- Aby wydrukować dokument sprzedaży do pliku PDF należy przejść na wstążce do zakładki ***Drukuj/Wyślij*** a następnie Załącz jako PDF.

#### ***Korekta części***

W przypadku korekty sprzedaży części, jeżeli zmianie nie ulega ilość ani wartość, wiersze korekty nie generują się. Jeżeli użytkownik chce, aby takie wiersze pojawiły się na dokumencie, należy na stronie **Ustawienia sprzedaży i należności** włączyć znacznik „**Zawsze twórz wiersze korekty**”.

<img src="images/Localization-for-Poland_User-Manual/image51.png" />

Wiersze korekty sprzedaży (zmianie nie uległa ani ilość, ani cena jednostkowa):

<img src="images/Localization-for-Poland_User-Manual/image52.png" />

Wiersze dokumentu bez włączonego znacznika:

<img src="images/Localization-for-Poland_User-Manual/image53.png" />

Wiersze dokumentu z włączonym znacznikiem:

<img src="images/Localization-for-Poland_User-Manual/image54.png" />

#### ***Korekta danych nabywcy***

Korekta danych nabywcy jest dokumentem służącym do poprawy danych identyfikacyjnych nabywcy wskazanych na fakturze pierwotnej.

Korekta obejmuje wyłącznie dane formalne, takie jak nazwa nabywcy, adres nabywcy i nie wpływa na wartości finansowe dokumentu.

Aby wykonać korektę danych nabywcy, zaktualizuj dane na kartotece klienta i utwórz fakturę korygującą:

- z poziomu zaksięgowanej faktury sprzedaży

- lub na stronie listy → Faktury korygujące sprzedaży

Na dokumencie wybierz przyczynę korekty o typie: **DANE**.

<img src="images/Localization-for-Poland_User-Manual/image55.png" />

Przyczyna ta jest wymagana do prawidłowego wygenerowania sekcji **Podmiot2K** w strukturze KSeF.

<img src="images/Localization-for-Poland_User-Manual/image56.png" />

Po zaksięgowaniu i wygenerowaniu dokumentu KSeF, system utworzy strukturę XML zawierającą sekcję Podmiot2K, prezentującą dane nabywcy zgodnie z wymaganiami KSeF.

Więcej informacji dotyczących elementu **Podmiot2K** oraz sposobu jego prezentacji w strukturze XML znajduje się w podręczniku KSeF w rozdziale **Korekta danych nabywcy w KSeF**.

#### ***Korekty opisowe dokumentów sprzedaży***

Funkcjonalność umożliwia wystawianie faktur korygujących służących do zmiany danych opisowych dokumentu sprzedaży bez wpływu na jego wartość. Korekty tego typu są obsługiwane również w procesie generowania dokumentów KSeF.

Użytkownik ma możliwość:

- wystawiania korekt opisowych niezwiązanych ze zmianą danych nabywcy, dla których nie jest generowana sekcja **Podmiot2K**,

- zmiany daty dostawy lub wykonania usługi,

- zmiany terminu płatności,

- zmiany adnotacji dokumentu, np. Mechanizmu Podzielonej Płatności (MPP),

- księgowania korekt bez wpływu na wartości dokumentu,

- tworzenia korekt bez konieczności dodawania pozycji dokumentu,

- generowania dokumentów KSeF dla korekt opisowych z prezentacją aktualnych danych po zmianie.

Aby wykonać korektę danych opisowych faktury, należy utworzyć fakturę korygującą:

- z poziomu zaksięgowanej faktury sprzedaży

- lub na stronie listy → Faktury korygujące sprzedaży

Następnie na dokumencie wybrać przyczynę korekty o typie: **Dodatkowe dane dokumentu (nie KSeF 2K).**

Przyczyna korekty tego typu służy do wprowadzania zmian danych opisowych dokumentu innych niż dane nabywcy. W przeciwieństwie do przyczyny korekty typu DANE, nie powoduje ona wygenerowania sekcji Podmiot2K w strukturze KSeF.

<img src="images/Localization-for-Poland_User-Manual/image57.png" />

<img src="images/Localization-for-Poland_User-Manual/image59.png" />

Po zaksięgowaniu i wygenerowaniu dokumentu KSeF, system utworzy strukturę XML zawierającą zaktualizowane dane opisowe dokumentu zgodnie z wymaganiami KSeF.

#### ***Zbiorcze korekty sprzedaży z tytułu rabatów***

Jeżeli rabat potransakcyjny jest udzielany nabywcy do wszystkich dostaw dokonanych na jego rzecz w danym okresie, firma może wystawić zbiorczą fakturę korygującą.

Aby taki dokument został poprawnie zaprezentowany w formie ustrukturyzowanej, na tworzonej korekcie należy wskazać dedykowaną przyczynę korekty o typie **Rabat zbiorczy:**

<img src="images/Localization-for-Poland_User-Manual/image60.png" />

W celu poprawnej prezentacji w księdze głównej, w Głównych Ustawieniach księgowania należy wskazać **Konto faktury korygującej rabatu** - będzie ono używane w przypadku rabatu dla zapasów:

<img src="images/Localization-for-Poland_User-Manual/image61.png" />

Na fakturze korygującej sprzedaży należy wybrać właściwą przyczynę korekty, a także wskazać informacje o dokumentach korygowanych:

- Typ - Zaksięgowane faktury (zbiorczo)

- Filtr daty księgowania - okres, za który chce się udzielić rabatu

- Opis okresu korekty - wartość przenoszona do struktury KSeF

- Rabat % korekty lub Rabat kwotowy korekty

<img src="images/Localization-for-Poland_User-Manual/image62.png" />

Następnie należy pobrać wiersze Przed/Po dla okresu faktur, do których chce się naliczyć rabat, nie wprowadzać w nich modyfikacji i wybrać OK:

<img src="images/Localization-for-Poland_User-Manual/image63.png" />

Po powrocie na korektę wybrać **Alokuj % rabatu korekty** lub **Alokuj kwotę rabatu korekty** w zależności od tego, jaki rabat chce się udzielić:

![](images/Localization-for-Poland_User-Manual/image65.png)

Wygenerowane zostaną zbiorcze wiersze faktury korygującej- dla pozycji z zapasami pod numerem konta K/G wskazanego w ustawieniach:

Wygenerowane zostaną zbiorcze wiersze faktury korygującej - dla pozycji z zapasami pod numerem konta K/G wskazanego w ustawieniach:

<img src="images/Localization-for-Poland_User-Manual/image66.png" />

#### ***Faktury zwiększające (korekty in plus)***

Faktura zwiększająca (korekta in plus) to faktura korygująca sprzedaży, która podnosi wartość faktury pierwotnej, na przykład przy podwyższeniu ceny, zwiększeniu ilości albo korekcie wcześniejszej korekty. Stosuje się ją także wtedy, gdy nabywca wymaga dokumentu korygującego zamiast nowej faktury.

**→ Ustawienia księgi głównej**

**Na karcie *Ogólne* włącz pole *Pomiń sprawdzanie typu dokumentu*. Pole jest domyślnie ukryte i można je dodać na stronę za pomocą personalizacji. Włączenie parametru pozwala zaksięgować dokument korygujący, który zwiększa wartość faktury pierwotnej, bez blokady wynikającej z kontroli typu dokumentu. Ustawienie wykonuje się jednorazowo i obowiązuje w całej firmie.→ Faktury korygujące sprzedaży**

<img src="images/Localization-for-Poland_User-Manual/image67.png" />

- Utwórz fakturę korygującą tak, jak opisano w sekcji Faktury korygujące sprzedaży. W części ***Szczegóły korekty*** wskaż ***Typ*** i ***Nr*** dokumentu korygowanego oraz przyczynę korekty.

- Użyj akcji ***Pobierz wiersze Przed/Po*** i w wierszu ***Po*** wpisz wyższą cenę lub ilość.

- Przed zaksięgowaniem upewnij się, że w części Szczegóły korekty, pola***Typ dok. rozliczającego*** i ***Nr dok. rozliczającego*** są puste. Pola te służą do rozliczania dokumentu z innym zapisem klienta, np. faktury korygującej z fakturą pierwotną. Faktura zwiększająca podnosi należność od nabywcy tak samo jak faktura pierwotna, dlatego nie rozlicza się jej z tą fakturą. Jeżeli pola są wypełnione, w polu ***Typ dok. rozliczającego*** wybierz pustą wartość. Pole ***Nr dok. rozliczającego*** powinno wtedy wyczyścić się automatycznie. Jeżeli nadal zawiera wartość, usuń ją ręcznie.

<img src="images/Localization-for-Poland_User-Manual/image68.png" />

Jeżeli pola rozliczenia pozostaną wypełnione, przy księgowaniu pojawi się komunikat „Wartość pola Dodatni musi być równa „Nie” w tabeli Zapis księgi nabywców…”. W takim przypadku wyczyść pola rozliczenia i zaksięguj dokument ponownie.

### Stawka VAT na fakturach zaliczkowych sprzedaży

W ramach standardowego działania Microsoft Dynamics 365 Business Central stawka VAT na fakturze zaliczkowej jest ustalana na podstawie towarowej grupy księgowej VAT przypisanej do konta Księgi głównej przedpłat sprzedaży wskazanego w ustawieniach księgowania, a nie na podstawie wierszy zamówienia sprzedaży. W przypadku zamówień zawierających pozycje z różnymi stawkami VAT faktura zaliczkowa otrzymywałaby więc stawkę niezgodną z dokumentem źródłowym.

W ramach Polskiej Lokalizacji ***Tow. grupa księgowa VAT*** na wierszach faktury zaliczkowej jest pobierana z wierszy zamówienia sprzedaży, a nie z kartoteki konta przedpłat. Dzięki temu każdy wiersz zaliczki otrzymuje stawkę VAT zgodną z odpowiadającym mu wierszem zamówienia. Ta sama grupa i stawka (pola ***VAT %*** oraz ***Identyfikator VAT***) są przenoszone na wiersze odliczenia zaliczki na fakturze końcowej oraz do ***Zapisów VAT***.

Jeżeli wiersze zamówienia sprzedaży zawierają różne stawki VAT, zaliczka nie może być kompresowana. Na karcie zamówienia, w zakładce **Przedpłata**, znacznik ***Kompresuj przedpłatę*** musi być wyłączony.

<img src="images/Localization-for-Poland_User-Manual/image69.png" />

Na wydruku faktury końcowej wiersze odliczenia zaliczki prezentowane są ze stawką VAT z faktury zaliczkowej. W tabeli podsumowania VAT kwoty odliczenia zaliczki (ujemne) i kwoty sprzedaży (dodatnie) dla tej samej stawki wykazywane są w osobnych wierszach. Jest to standardowe działanie wydruku.

<img src="images/Localization-for-Poland_User-Manual/image70.png" />

### Wydruki dokumentów sprzedaży

Wydruki związane ze sprzedażą w systemie zostały poprawione wizualnie oraz dostosowane do wymagań polskiego prawa. Są to: Potwierdzenie zamówienia sprzedaży, Zamówienie sprzedaży, Faktura proforma sprzedaży, Faktura sprzedaży, Faktura serwisu, Faktura korygująca sprzedaży, Potwierdzenie wydania sprzedaży, Przyjęcie zwrotu sprzedaży.

Aby przypisać nowe wydruki do poszczególnych typów dokumentów należy przejść do strony **Wybór raportów – sprzedaż**, a następnie wybrać z listy odpowiednie numery ID raportów do odpowiednich typów dokumentów.

<img src="images/Localization-for-Poland_User-Manual/image71.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Opis wygenerowany automatycznie" />

### Wydruk numeru konta K/G na dokumentach sprzedaży

Aby umożliwić użytkownikom decydowanie czy numer konta K/G ma być widoczny na wydrukach dokumentów sprzedaży, na stronie **Ustawienia sprzedaży i należności** dodano znacznik ***<u>Drukuj nr konta K/G na fakturze</u>***:

→ **Ustawienia sprzedaży i należności**

<img src="images/Localization-for-Poland_User-Manual/image72.png" />

Jego aktywacja powoduje, że numer konta K/G będzie widoczny w wierszu dokumentu na wydrukach: faktury pro-forma, zaksięgowanej faktury sprzedaży, zaksięgowanej faktury korygującej sprzedaży oraz zaksięgowanej faktury sprzedaży serwisu.

<img src="images/Localization-for-Poland_User-Manual/image73.png" alt="A blue and white rectangular object with black text AI-generated content may be incorrect." />

### Uzgodnienie salda nabywcy i Uzgodnienie salda dostawcy

Jedną z zasad inwentaryzacji jest uzgodnienie salda należności od odbiorców i zobowiązań wobec dostawców. W Microsoft Dynamics użytkownik ma możliwość wygenerowania dokumentów wzywających do uzgodnienia stanu salda wraz z wykazem poszczególnych transakcji oraz innymi niezbędnymi informacjami.

**→ Uzgodnienie salda nabywcy I Uzgodnienie salda dostawcy**

<img src="images/Localization-for-Poland_User-Manual/image74.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

**→ Uzgodnienie salda dostawcy**

<img src="images/Localization-for-Poland_User-Manual/image75.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

Wybierając „Podgląd” generują nam się raporty z wszystkimi otwartymi pozycjami zaksięgowanymi na koncie kontrahenta na dany dzień uzgodnienia, gotowe do wysłania do kontrahenta w celu potwierdzenia salda.

Jeśli dokumenty są wystawiane w różnych walutach, zaznaczenie znacznika ***Drukuj kwoty w walucie*** spowoduje, że na raporcie zostaną wygenerowane sumy dla poszczególnych walut.

### Mechanizm podzielonej płatności (MPP)

Funkcjonalność umożliwia zastosowanie mechanizmu podzielonej płatności *(*Split Payment Mechanism*)* na dokumentach sprzedaży, zgodnie z przepisami ustawy o podatku od towarów i usług.

Jej celem jest zapewnienie zgodności z obowiązkami podatkowymi wynikającymi z polskich regulacji prawnych oraz umożliwienie prawidłowego oznaczenia transakcji objętych obowiązkowym lub dobrowolnym zastosowaniem mechanizmu podzielonej płatności.

Mechanizm można aktywować bezpośrednio na fakturze sprzedaży włączając znacznik ***Mechanizm podzielonej płatności*** znajdujący się w zakładce **Szczegóły faktury**:

<img src="images/Localization-for-Poland_User-Manual/image76.png" />

Alternatywnie, można go przypisać do wybranych metod płatności poprzez włączenie znacznika ***Mechanizm podzielonej płatności*** dostępnego na stronie **Metody płatności**:

<img src="images/Localization-for-Poland_User-Manual/image77.png" alt="A close-up of a postcard AI-generated content may be incorrect." />

Aktywacja znacznika spowoduje automatyczne włączenie się MPP po wybraniu danej metody płatności na fakturze sprzedaży.

Wartość znacznika można zmienić także na **zaksięgowanej fakturze sprzedaży** - jest on widoczny w zakładce **Szczegóły faktury**.

<img src="images/Localization-for-Poland_User-Manual/image78.png" />

Jeśli mechanizm podzielonej płatności jest włączony na fakturze sprzedaży, to **informacja o tym będzie również widoczna na wydruku** zaksięgowanej faktury sprzedaży w polu ***Metoda płatności***.

<img src="images/Localization-for-Poland_User-Manual/image79.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

**Mechanizm podzielonej płatności jest dostępny także na** **fakturach korygujących sprzedaży** i działa w analogiczny sposób jak na fakturach sprzedaży. 

### Polska Klasyfikacja Wyrobów i Usług (PKWiU)

PKWiU ma zastosowanie w statystyce, ewidencji, dokumentacji, rachunkowości oraz w urzędowych rejestrach i systemach informacyjnych administracji publicznej.

W ramach Polskiej Lokalizacji została dodana możliwość wprowadzenia do systemu różnych kodów PKWiU wraz z opisem, przypisanie ich do kartotek zapasów, a następnie ich używanie na wierszach dokumentów sprzedaży.

**→ PKWiU**

Należy otworzyć stronę **PKWiU** i uzupełnić ją kodami i opisami zgodnymi z rozporządzeniem Rady Ministrów.

<img src="images/Localization-for-Poland_User-Manual/image80.png" />

Następnie należy przypisać kody do zapasów na ich kartotekach w polu **Kod PKWiU**.

<img src="images/Localization-for-Poland_User-Manual/image81.png" />

Tworząc dokument sprzedaży, kod PKWiU pobierze się z kartoteki zapasu i pojawi w kolumnie **Kod PKWiU.** Jeżeli kod nie został uzupełniony wcześniej, można go również wybrać bezpośrednio na dokumencie. Nie spowoduje to jednak automatycznej aktualizacji na kartotece zapasu.

## Jednolite Pliki Kontrolne (JPK)

W związku z tym, że od stycznia 2018 roku obowiązują nowe zasady kontroli podatkowej, przedsiębiorstwa są zobowiązane do składania do urzędów kontroli skarbowej danych podatkowych w postaci pliku w formie XML, tzw. Jednolitego Pliku Kontrolnego.

Dzięki rozszerzeniom wprowadzonym w ramach Polskiej Lokalizacji pliki JPK można generować bezpośrednio z Business Central.

### Konfiguracja JPK

**→ Ustawienia JPK**

W poniższych polach należy ustawić wymiary, które będą nośnikiem kodów JPK: 

Aby rozpocząć uzupełnianie należy kliknąć + w nagłówku strony: 

- **Kod urzędu** skarbowego – zawiera kod urzędu skarbowego w plikach JPK

- **Województwo firmy** – określa nazwę województwa, w którym znajduje się siedziba firmy

- **Dzielnica firmy** – określa nazwę dzielnicy, w której znajduje się siedziba firmy

- **Gmina firmy** – określa nazwę gminy, w której znajduje się siedziba firmy

- **Ulica firmy** – określa nazwę ulicy, przy której ma znajduje się siedziba firmy

- **Nr domu i nr mieszkania firmy** – określają nr domu i lokalu właściwego dla siedziby firmy

- **Poczta firmy** – określa nazwę urzędu pocztowego właściwego dla siedziby firmy

- **Email** – zawiera adres e-mail umieszczany w plikach JPK

- **Wymiar zakupu** – dotyczy dokumentów zakupu

- **Wymiar sprzedaży 1, 2, 3** – dotyczy dokumentów sprzedaży

- **Filtr tekstu** – zawiera znaki, które mogą wystąpić w polach tekstowych

- **Filtr tekstowy kwoty** – zawiera dopuszczone znaki, które mogą wystąpić w polach liczbowych

- **Rozszerzenie pliku JPK** – zawiera znaki, które są dopisywane w nazwach generowanych plików

<img src="images/Localization-for-Poland_User-Manual/image82.png" alt="A screenshot of a computer Description automatically generated" />

#### ***Rozszerzenie filtra tekstu i obsługa znaków specjalnych***

Pole Filtr tekstu określa, jakie znaki mogą występować w polach tekstowych w generowanych plikach XML (np. JPK). W danych kontrahentów (np. nazwa, adres) mogą występować znaki specjalne oraz znaki diakrytyczne używane w różnych językach.

W aktualnej wersji rozwiązania system domyślnie obsługuje znaki alfabetów łacińskich (w tym znaki diakrytyczne), cyfry, podstawowe znaki interpunkcyjne, domyślny filtr tekstu jest stosowany automatycznie i nie wymaga dodatkowej konfiguracji przez użytkownika.

W przypadku wystąpienia znaków niestandardowych, które nie są objęte filtrem domyślnym, użytkownik może rozszerzyć filtr. Wprowadzone znaki **rozszerzają domyślny filtr,** **nie zastępują go,** **są uwzględniane podczas generowania plików XML** (np. KSeF).

Poprawna konfiguracja pola Filtr tekstu ma wpływ na poprawność generowanych plików XML,

zgodność danych z wymaganiami struktur JPK, uniknięcie problemów z pomijaniem lub niepoprawnym przetwarzaniem znaków specjalnych.

Aktualna domyślna formuła filtra tekstu w przypadku pozostawienia pustego pola **Filtr tekstu**:

^\[A-Za-zÀÁÂÃÄÅĀĂĄÆÇĆĈĊČÐÈÉÊËĒĔĖĘĚĜĞĠĢĤĦÌÍÎÏĨĪĬĮİĲĴĶĹĻĽĿŁÑŃŅŇÒÓÔÕÖØŌŎŐŒŔŖŘŚŜŞŠŢŤŦÙÚÛÜŨŪŬŮŰŲŴÝŶŸŹŻŽÞàáâãäåāăąæçćĉċčðèéêëēĕėęěĝğġģĥħìíîïĩīĭįıĳĵķĺļľŀłñńņňòóôõöøōŏőœŕŗřśŝşšţťŧùúûüũūŭůűųŵýŷÿźżžþ0-9 ,.\\-\\/'()\]+\$

### Ustawienia deklaracji VAT

W tabeli z ustawieniami deklaracji VAT znajdują się rekordy grupujące wartości deklaracji w poszczególne sekcje. Tabela ustawień deklaracji VAT powinna zostać wygenerowana automatycznie podczas instalacji rozszerzenia Polska Lokalizacja. Gdyby jednak tak się nie stało, należy zainicjować domyślne ustawienia poprzez wybór opcji **Wygeneruj słownik ustawień deklaracji**.

<img src="images/Localization-for-Poland_User-Manual/image83.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

#### ***Obsługa kontrahentów zagranicznych i kodów krajów VAT***

Funkcjonalność umożliwia automatyczne ustalanie kodu kraju kontrahenta na potrzeby struktur elektronicznych na podstawie numeru identyfikacji podatkowej (VAT Registration No.). W przypadku kontrahentów zagranicznych system analizuje prefiks numeru VAT i wykorzystuje go jako źródło kodu kraju wykorzystywanego podczas generowania danych podatkowych.

<img src="images/Localization-for-Poland_User-Manual/image84.png" />

<img src="images/Localization-for-Poland_User-Manual/image85.png" />

Dzięki temu możliwe jest poprawne rozpoznawanie kraju identyfikacji podatkowej nawet wtedy, gdy kraj adresowy kontrahenta różni się od kraju, w którym został nadany numer VAT.

**Uwagi**

- Kraj adresowy kontrahenta nadal wykorzystywany jest do prezentacji danych adresowych.

- Kraj identyfikacji podatkowej ustalany jest na podstawie numeru VAT kontrahenta.

- Funkcjonalność ma zastosowanie dla kontrahentów krajowych, unijnych oraz poza unijnych

### Środki trwałe

W sekcji środków trwałych należy wybrać odpowiednią księgę amortyzacji podatkową i bilansową. Ustawienia te są wymagane na potrzeby JPK CIT.

<img src="images/Localization-for-Poland_User-Manual/image86.png" alt="Obraz zawierający tekst, linia, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

### Przykłady wymiarów VAT

Wartościami wymiaru zakupu i sprzedaży są kody JPK, które mogą być użyte w dokumentach zakupu oraz sprzedaży.

Aby zobaczyć wartości utworzonych kodów, edytować je, usuwać lub dodawać nowe należy wyszukać:

**→ Wymiary**

Należy zaznaczyć interesujący nas wiersz i na wstążce w opcji ***Wymiar*** wybrać ***Wartości wymiaru***. Wartości wymiaru należy przed pierwszym użyciem uzupełnić kodami VAT zgodnie z obowiązującymi przepisami prawa. W czasie księgowań dokumentów zakupu i sprzedaży, wymiary przenoszą się do zapisów ksiąg, a następnie są przetwarzane i przenoszone do zapisów VAT. Zdefiniowane kody muszą pojawić się w pliku JPK.

<img src="images/Localization-for-Poland_User-Manual/image87.png" />

<img src="images/Localization-for-Poland_User-Manual/image88.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image89.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

### Grupy księgowe

Na potrzeby polskiej funkcjonalności do grup księgowych zostało dodane dodatkowe pole: ***Kod VDEK***. Analogicznie do wymiarów, dla których definiuje się kody, ***Kod VDEK***, który jest przypisany do danej grupy księgowej, zostanie pobrany do generowania pliku JPK.

**→ Grupy księgowe nabywców**

<img src="images/Localization-for-Poland_User-Manual/image90.png" alt="Obraz zawierający tekst, numer, linia, Czcionka Opis wygenerowany automatycznie" />

W tym miejscu można definiować nowe grupy księgowe nabywców i przypisywać im kody VDEK.

Jeśli w przedsiębiorstwie istnieje oddzielna grupa klientów – klienci powiązani/grupowi, warto utworzyć dla nich osobną grupę księgową i przypisać osobny kod VDEK, np. TP (transakcje powiązane), który zostanie automatycznie podstawiony przez system dla wszystkich tego rodzaju klientów, dla których będą robione dokumenty.

Należy pamiętać, że przy tworzeniu nowego nabywcy, w jego kartotece w zakładce **Fakturowanie** należy wybrać grupę księgową nabywcy, dzięki czemu odpowiedni kod VDEK będzie się zaciągał przy wszystkich księgowaniach na tym kliencie w przyszłości.

<img src="images/Localization-for-Poland_User-Manual/image91.png" alt="A screenshot of a computer Description automatically generated" />

Analogicznie do grup księgowych nabywców można definiować grupy księgowe dostawców i przypisywać im kody VDEK, które następnie będą się pobierały przy generowaniu plików JPK.

Na takiej samej zasadzie kody VDEK przypisywane są dla innych grup księgowych:

**→ Grupy księgowe nabywców**

<img src="images/Localization-for-Poland_User-Manual/image92.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, numer Opis wygenerowany automatycznie" />

**→ Główne towarowe grupy księgowe**

<img src="images/Localization-for-Poland_User-Manual/image93.png" />

**→ Towarowe grupy księgowe VAT**

<img src="images/Localization-for-Poland_User-Manual/image94.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, numer Opis wygenerowany automatycznie" />

**→ Główne gospodarcze grupy księgowe**

<img src="images/Localization-for-Poland_User-Manual/image95.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

**→ Gospodarcze grupy księgowe VAT**

<img src="images/Localization-for-Poland_User-Manual/image96.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

### Ustawienia księgowe VAT

W kartotece ustawień księgowych VAT należy przypisać odpowiednie wartości dla poniższych pól. Aby to zrobić należy zaznaczyć wiersz wybranej gospodarczej grupy księgowej VAT i na wstążce wybrać opcję ***Widok***. Następnie w zakładce ***JPK*** należy przypisać ustawienia poszczególnym polom. Każde z pól w zakładce ***JPK*** ma też swoje odzwierciedlenie w kolumnach znajdujących się na widoku głównym ustawień księgowych VAT.

**→ Ustawienia księgowe VAT**

<img src="images/Localization-for-Poland_User-Manual/image97.png" alt="Obraz zawierający tekst, numer, Równolegle, zrzut ekranu Opis wygenerowany automatycznie" />

- ***Pole sprzedaży w deklaracji*** – w tym polu można przypisać pozycję do konkretnych kolumn części sprzedażowej deklaracji. Przykładowe przypisanie:

    - Wybierając K_19 – podstawa trafi do kolumny 19 deklaracji

    - Wybierając K_20 – VAT trafi do kolumny 20 deklaracji

    - Wybierając K_19_20 – Podstawa trafi do kolumny 19 a VAT do kolumny 20

- ***Pole zakupu w deklaracji*** – w tym polu można przypisać pozycję do konkretnych kolumn części zakupowej deklaracji.

- ***Kod VDEK*** – w tym polu można wpisać domyślny kod VAT – analogicznie jak w powyższych grupach księgowych.

- ***Pokaż w sprzedaży Nr dok. Zewnętrznego*** - zaznaczenie tego pola oznacza, że jeśli w dokumentach sprzedaży podany jest numer dokumentu zewnętrznego, to zostanie on wpisany do pliku JPK.

- ***Złe długi*** – pole to należy zaznaczyć, jeśli konfiguracja VAT dotyczy ulgi na złe długi. Kwoty te będą wykazane w plikach JPK w dodatkowych kolumnach związanych ze złymi długami.

### Zapisy VAT

Podczas generowania pliku JPK istotną rolę odgrywają informacje zawarte w poniższych kolumnach, które można znaleźć w zapisach VAT.

**→ Zapisy VAT**

- ***Pomiń w JPK_FA*** – to pole powinno być zaznaczony jeśli nie chcemy, aby dany dokument został pokazany w pliku JPK.

- ***Kod VDEK*** – pole to jest aktualizowane przed eksportem danych do plików JPK, i po aktualizacji wszystkie kody z grup księgowych oraz wymiarów zostaną wpisane w pola tej kolumny i rozdzielone przecinkami. Jeśli dany kod został wpisany, nie będzie on drugi raz wyznaczany. Natomiast jeśli w polu kodu VDEK wpisany został wyraz BRAK, to system dla danego dokumentu nie będzie wyznaczał kodów.

- ***Pole sprzedaży w deklaracji i Pole zakupu w deklaracji*** – w tych polach można zmienić przypisanie poszczególnych kwot do kolumn na poziomie zapisu VAT. Na przykład w przypadku błędnego określenia grupy i zaksięgowania zakupu zwykłego, który powinien być w środkach trwałych, w polu ***Raport zakupu*** na wierszu dotyczącym tej faktury należy zmienić przypisany w tej kolumnie kod na taki, który jest właściwy dla środków trwałych.

<img src="images/Localization-for-Poland_User-Manual/image98.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

### Generowanie pliku JPK VAT

Pliki JPK VAT generowane są i wysyłane do Urzędu Skarbowego co miesiąc i bez wezwania. Składają się one z dwóch części – deklaracji oraz wierszy wchodzących w skład tej deklaracji.

**→ Ustawienia JPK**

<img src="images/Localization-for-Poland_User-Manual/image99.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Opis wygenerowany automatycznie" />

Aby wygenerować plik JPK:

- uzupełnić ***daty*** określające okres, za który generowany jest plik

- wybrać odpowiednie funkcje w zależności od etapu pracy / rodzaju deklaracji:

    - etap 1 – przygotowanie

        - ***Aktualizuj kody VAT*** – aktualizowane są kody VAT z wymiarów i grup księgowych. Aktualizację tę robi się tylko raz, przed wygenerowaniem deklaracji;

        - ***Oblicz raport*** – wybranie tej funkcji powoduje, że do zapisów pliku JPK wpisywane są poszczególne dokumenty w rozbiciu na grupy/kolumny, które w polu deklaracji powinny się pojawić;

        - ***Pokaż zagregowany raport*** – tworzona jest symulacja zapisów, które pojawią się w wygenerowanym pliku.

    <img src="images/Localization-for-Poland_User-Manual/image100.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

    - etap 2 – generowanie pliku JPK

        - ***Utwórz plik JPK*** – generowany jest plik JPK w oparciu o przeprowadzoną wcześniej aktualizację kodów i symulację raportu.

    <img src="images/Localization-for-Poland_User-Manual/image101.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

    - Złożenie kolejnej deklaracji za ten sam miesiąc / korekty deklaracji

        - ***Korekta raportu*** – funkcja wybierana w sytuacji, gdy potrzebne jest złożenie kolejnej deklaracji / korekty deklaracji za ten sam miesiąc.

    - Złożenie deklaracji kwartalnej

        - ***Raport kwartalny*** – funkcja, która służy do generowania deklaracji kwartalnej.

    - Tworzenie deklaracji z pominięciem nagłówka

        - ***Pomiń eksport nagłówka raportu*** – funkcja, która służy do generowania deklaracji z pominięciem nagłówka. Zmiany są wprowadzane jedynie na wierszach, na przykład kiedy konieczne jest skorygowanie dokumentu dostawcy.

    - Tworzenie deklaracji z pominięciem wierszy

        - ***Pomiń eksport wierszy raportu –*** funkcja, która służy do generowania deklaracji z pominięciem wierszy, na przykład w przypadku prośby o zwrot pieniędzy.

<u>Przykładowe zapisy pliku JPK</u>: wygenerowany plik zawiera poszczególne dokumenty wraz z ich numerami, oznaczeniem czy dotyczą zakupu, czy sprzedaży, daty, numery NIP kontrahentów jak również wskazanie do jakiej kolumny trafiły kwoty. Ostatni wiersz jest Nagłówkiem, który zawiera pola z deklaracji VAT. 

<img src="images/Localization-for-Poland_User-Manual/image102.png" alt="A screenshot of a computer Description automatically generated" />

<img src="images/Localization-for-Poland_User-Manual/image103.png" alt="Obraz zawierający tekst, zrzut ekranu, numer Opis wygenerowany automatycznie" />

### Archiwizacja plików JPK

Funkcjonalność archiwum JPK umożliwia przechowywanie historii wygenerowanych plików JPK wraz z pełnymi danymi źródłowymi wykorzystanymi do ich utworzenia.

Zapewnia to możliwość odtworzenia deklaracji, weryfikacji danych oraz analizowania zmian pomiędzy kolejnymi wersjami raportów.

#### ***Tworzenie archiwum***

Podczas generowania pliku JPK użytkownik może uzupełnić pole **Opis archiwum**.

<img src="images/Localization-for-Poland_User-Manual/image104.png" />

Wprowadzenie wartości w tym polu powoduje zapisanie danych w archiwum.

Jeśli pole Opis archiwum nie zostanie uzupełnione, archiwum nie jest tworzone.

Każde wygenerowanie pliku z opisem tworzy nową wersję archiwum powiązaną z danym okresem i deklaracją (np. deklaracja pierwotna lub korekta).

#### ***Zakres archiwizowanych danych***

Po wygenerowaniu pliku JPK system zapisuje w archiwum:

- wygenerowany plik XML (np. VDEK),

- dane źródłowe wykorzystane do jego utworzenia (zapisy VAT),

- informacje opisowe dotyczące deklaracji, takie jak:

    - opis archiwum,

    - wersja archiwum,

    - zakres dat (okres deklaracji),

    - wersja struktury JPK,

    - nazwa pliku XML.

Archiwum przechowuje szczegółowe dane odpowiadające zapisom JPK, m.in.:

- numer zapisu oraz typ zapisu (np. w okresie, nagłówek),

- numer zapisu VAT,

- typ transakcji (np. sprzedaż / zakup),

- numer dokumentu,

- daty (Data VAT, Data księgowania),

- numer rejestracji VAT,

- identyfikator KSeF,

- numer dokumentu zewnętrznego,

- wartości przypisane do pól deklaracji VAT.

Dzięki temu archiwum zawiera pełny obraz danych wykorzystanych do wygenerowania deklaracji.

#### ***Struktura archiwum***

Dane archiwalne są przechowywane w dwóch poziomach:

- **Nagłówek archiwum** – zawiera informacje o deklaracji (okres, wersja, plik XML),

- **Pozycje archiwum** – zawierają szczegółowe zapisy VAT wykorzystane do utworzenia pliku.

#### ***Przeglądanie archiwum***

Archiwum dostępne jest z poziomu dedykowanych stron:

- **Lista archiwów JPK** – lista archiwów (nagłówki),

- **Pozycje archiwum JPK** – szczegóły danych dla wybranego archiwum.

Z poziomu listy archiwum dostępne są akcje:

- **Otwórz pozycje archiwum JPK** – przejście do szczegółowych zapisów,

- **Eksportuj plik XML** – ponowne pobranie wygenerowanego pliku,

- **Przywróć zapis JPK z archiwum** – przywrócenie danych archiwalnych do systemu.

#### ***Ponowny eksport i przywracanie danych JPK***

Archiwum umożliwia wykonanie operacji na danych historycznych bez konieczności ponownego generowania pliku JPK.

Dostępne funkcje obejmują:

- **ponowny eksport pliku XML** – umożliwia pobranie wcześniej wygenerowanego pliku,

- **przegląd danych źródłowych** – analiza zapisów VAT wykorzystanych do deklaracji,

- **przywracanie danych z archiwum** – odtworzenie zapisów wykorzystanych podczas generowania deklaracji.

Funkcjonalność ta pozwala na:

- odtworzenie historycznego stanu danych JPK,

- weryfikację danych wykorzystanych w raportowaniu,

- analizę zmian pomiędzy kolejnymi wersjami deklaracji,

- obsługę procesów korekt.

### Wizualizacja/edycja pliku JPK

W trakcie obliczania raportu, do tabeli zapisów JPK trafiają rekordy, na podstawie których w kolejnym etapie generowany jest plik XML. Przed wygenerowaniem pliku XML istnieje możliwość wizualizacji i edycji deklaracji VAT.

**→ Deklaracja VAT7**

Dokument deklaracji został podzielony na 5 sekcji: Nagłówek, Sprzedaż, Zakup, Stopka oraz Parametry deklaracji. Rekordy w sekcji Sprzedaż, Zakup i Stopka generowane są na podstawie ustawień deklaracji VAT. Dane w sekcji **Parametry deklaracji** są edytowalne i należy je uzupełnić przed wygenerowaniem pliku XML.

<img src="images/Localization-for-Poland_User-Manual/image105.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, Ikona komputerowa Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image106.png" alt="Obraz zawierający tekst, numer, Czcionka, linia Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

Po dokonaniu edycji deklaracji można ją wyeksportować korzystając z funkcji na wstążce Akcje 🡪 Utwórz plik JPK.

<img src="images/Localization-for-Poland_User-Manual/image107.png" alt="Obraz zawierający tekst, Czcionka, zrzut ekranu, linia Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

### Konfiguracja dla deklaracji JPK_KR_PD oraz JPK_ST_KR

Od 1 stycznia 2025 roku weszły w życie przepisy ustawy o CIT, które wprowadzają nowe obowiązki dla wybranych podmiotów, w tym spółek należących do podatkowych grup kapitałowych. Zgodnie z nowymi regulacjami firmy będą zobowiązane do prowadzenia ksiąg rachunkowych za pomocą oprogramowania komputerowego. Takie księgi będą przesyłane do właściwego naczelnika urzędu skarbowego w formie elektronicznej, przy czym pliki te muszą spełniać określone wymagania dotyczące struktury logicznej.

**→ Znaczniki konta**

Tabela ze słownikiem znaczników konta wykorzystywana jest w celu odpowiedniego skategoryzowania kont K/G na potrzeby JPK CIT. Tabela ta generuje się automatycznie podczas instalacji rozszerzenia Polska Lokalizacja. Gdyby jednak tak się nie stało, należy uruchomić funkcję **Wygeneruj słownik znaczników konta**, dostępną na wstążce.

<img src="images/Localization-for-Poland_User-Manual/image108.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, Ikona komputerowa Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Kartoteka konta K/G**

Klasyfikację konta K/G na potrzeby JPK CIT należy wybrać bezpośrednio na kartotece konta w sekcji **Raportowanie 🡪 JPK KR_PD**.

<img src="images/Localization-for-Poland_User-Manual/image109.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Kartoteka środka trwałego**

Na kartotece ŚT można uzupełnić informacje o nabyciu i/lub likwidacji środka trwałego, które nie wynikają bezpośrednio z zapisów księgowych. W przypadku wprowadzenia środka trwałego bilansem otwarcia, w systemie nie ma informacji o rzeczywistej dacie i dokumencie nabycia ŚT. W takim przypadku, konieczne jest uzupełnienie wymaganych informacji w sekcji **JPK** na kartotece ŚT.

<img src="images/Localization-for-Poland_User-Manual/image110.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Księga amortyzacji ŚT**

W księdze amortyzacji środka trwałego należy uzupełnić informacje na temat metody i rodzaju amortyzacji środka trwałego.

<img src="images/Localization-for-Poland_User-Manual/image111.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Klasy ŚT**

Do każdej klasy środka trwałego należy przypisać odpowiedni kod klasy ŚT na potrzeby JPK CIT (Symbol klasyfikacji środków trwałych (KŚT)).

<img src="images/Localization-for-Poland_User-Manual/image112.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Grupy księgowe ŚT**

Każdej grupie księgowej ŚT należy przypisać odpowiedni typ grupy księgowej ŚT na potrzeby JPK CIT.

<img src="images/Localization-for-Poland_User-Manual/image113.png" />

**→ Kody źródłowe**

Czasami konieczne jest wskazanie przyczyny powstania konkretnego zapisu w systemie, na przykład określenie, czy został on utworzony w wyniku zaksięgowania dziennika głównego, czy też faktury zakupu lub sprzedaży. Kod źródłowy identyfikuje miejsce, w którym zapis został wygenerowany. Zapisy powstają w trakcie księgowania dzienników, faktur oraz realizacji określonych zadań wsadowych. Każdy typ księgowania posiada przypisany kod źródłowy, który automatycznie nadawany jest podczas tworzenia danego zapisu.

Na potrzeby JPK KR PD dodana została możliwość przypisania kodu źródła oraz domyślnego typu i opisu dokumentu JPK do danego kodu źródłowego. Wartości należy wprowadzić na stronie Kody źródłowe:

<img src="images/Localization-for-Poland_User-Manual/image114.png" />

Wprowadzone wartości pojawią się w utworzonym pliku JPK KR PD w odpowiednich polach.

#### ***Prefiksy D i N w numerach kontrahentów w JPK_KR_PD***

W pliku JPK_KR_PD (JPK CIT) wszyscy kontrahenci są wykazywani na jednej wspólnej liście, bez podziału na dostawców i nabywców. Jeżeli dostawca i nabywca mają w systemie ten sam numer (np. 10000), dane w pliku są niejednoznaczne. Aby temu zapobiec, w ustawieniach JPK dodano pole, które pozwala poprzedzić numer kontrahenta literą określającą jego rolę.

**→ Ustawienia JPK**

Na karcie Filtry włącz pole ***Dodaj prefix kontrahenta KR PD***.

<img src="images/Localization-for-Poland_User-Manual/image115.png" />

Gdy pole jest włączone, podczas tworzenia pliku JPK_KR_PD numer kontrahenta w dzienniku (pole D_3) oraz w sekcji Kontrahent (pole T_1) jest poprzedzony literą:

- D - gdy kontrahent występuje jako dostawca (zakup),

- N - gdy kontrahent występuje jako nabywca (sprzedaż).

Przykład: dostawca o numerze 10000 pojawi się w pliku jako D10000, a nabywca o tym samym numerze jako N10000. Ten sam kontrahent może więc wystąpić w sekcji Kontrahent dwukrotnie, raz jako dostawca i raz jako nabywca.

Gdy pole jest wyłączone, numer kontrahenta jest eksportowany bez prefiksu, dokładnie tak, jak jest zapisany na kartotece dostawcy lub nabywcy. Ten sam kontrahent trafia wtedy do pliku tylko raz, bez rozróżnienia na D i N. Takie ustawienie jest właściwe dla firm, które stosują unikalną numerację dostawców i nabywców.

#### ***Konto nadrzędne (pole S_3) w zestawieniu obrotów i sald JPK_KR_PD***

W pliku JPK_KR_PD zestawienie obrotów i sald (sekcja ZOiS) zawiera dla każdego konta numer konta (pole S_1), nazwę konta (pole S_2) i numer konta nadrzędnego (pole S_3). Dzięki polu S_3 w pliku widać strukturę planu kont, czyli powiązanie kont analitycznych z kontami syntetycznymi.

**→ Ustawienia JPK**

Na karcie ***ZOiS*** należy ustawić:

- w polu ***Ilość znaków dla konta nadrzędnego*** wartość 0,

- pole ***Pokaż tylko konta księgowe*** jako wyłączone, aby w zestawieniu były ujęte również konta syntetyczne.

<img src="images/Localization-for-Poland_User-Manual/image116.png" />

**→ Kartoteka konta K/G**

Konto nadrzędne wskazuje się na kartotece konta, w sekcji ***Raportowanie***, w grupie ***JPK KR_PD***, w polu ***SAFT Parent*** ***Account***. Można wybrać konto typu ***Księgowalne*** lub ***Suma***. Numer wybranego konta trafia do pola S_3 w pliku JPK_KR_PD.

<img src="images/Localization-for-Poland_User-Manual/image117.png" />

Jeżeli pole ***SAFT Parent*** ***Account*** jest puste, system podpowiada jako konto nadrzędne najbliższe wcześniejsze konto typu ***Początek sumy*** w planie kont.

Przykład dla planu kont o strukturze 40 → 400 → 400-01. W pliku JPK_KR_PD w polu S_3 (konto nadrzędne) pojawią się wartości:

- dla konta 400-01 Budynki: 400,

- dla konta 400 Amortyzacja środków trwałych i WNiP: 40,

- dla konta 40: 40. Jest to konto najwyższego poziomu, bez konta nadrzędnego, więc w polu S_3 podawany jest jego własny numer.

### Generowanie pozostałych plików JPK

Oprócz JPK VAT przedsiębiorcy mogą generować inne pliki JPK, na przykład JPK dla ksiąg rachunkowych, magazynu, banku czy faktur. Wówczas, tak jak poprzednio, należy uzupełnić daty oraz wybrać jedną z poniższych opcji. Plik JPK zostanie wygenerowany automatycznie, bez dodatkowych ingerencji. Takie pliki dodatkowe generowane są na żądanie Urzędu Skarbowego.

<img src="images/Localization-for-Poland_User-Manual/image118.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

# KSeF

## Lista kontrolna kroków konfiguracji

**Krok 1 – Sprawdzenie i uzupełnienie danych firmy**

**→ Informacje o firmie**

Uzupełnij co najmniej następujące dane:

- Pełna nazwa firmy

- Adres siedziby (ulica, kod pocztowy, miasto, kraj)

- Kod kraju/regionu = PL

- Numer NIP (bez prefiksu kraju)

Jeżeli firma korzysta z numeru GLN, ustaw parametr Użyj GLN w dokumentach elektronicznych na wartość True.

**Krok 2 – Włączenie wymaganych funkcji**

**→ Zarządzanie funkcjami**

Upewnij się, że wszystkie funkcje związane z Usługami e-dokumentów są włączone.

**→ Zarządzanie funkcjami – Polska Lokalizacja**

Upewnij się, że funkcjonalność KSeF jest aktywna.

**Krok 3 – Zezwolenie na komunikację HTTP (API MF)**

**→ Zarządzanie rozszerzeniami / konfiguracja środowiska**

Zezwól na wychodzącą komunikację HTTP dla aplikacji:

- Localization for Poland

- Localization for Poland Extended

- E-Documents Core

pozostałych aplikacji E Documents używanych do komunikacji z KSeF

**Krok 4 – Nadanie uprawnień użytkownikom**

Użytkownikom pracującym z dokumentami KSeF nadaj zestaw uprawnień:

- EXW KSeF

Dodatkowe standardowe uprawnienia Business Central mogą być wymagane w zależności od konfiguracji VAT i E-dokumentów.

**Krok 5 – Konfiguracja Ustawień KSeF**

**→ Ustawienia KSeF**

Uzupełnij dane w zakładkach przenoszonych do faktury ustrukturyzowanej XML (dane ogólne, adresowe, kontaktowe, stopka – zgodnie z wymaganiami firmy).

**→ Ustawienia KSeF → zakładka KSeF**

Skonfiguruj kluczowe parametry systemowe, w tym:

- Numery dokumentów KSeF

- Tryb tworzenia faktur KSeF

- Datę rozpoczęcia KSeF

- Dozwoloną edycję numeru, typu i statusu dokumentu

- Parametry dodatkowe (np. pomijanie wierszy komentarzy, okres wsteczny wysyłki do KSeF)

**Krok 6 – Mapowanie stawek VAT dla KSeF**

**→ Ustawienia księgowe VAT**

Dla kombinacji księgowych przypisz właściwą Stawkę VAT KSeF.

Wybór wartości Brak oznacza, że dana kombinacja nie będzie eksportowana do KSeF.

**Krok 7 – Konfiguracja krajów i regionów**

**→ Kraje/regiony**

Dla krajów należących do UE uzupełnij pole Kod kraju/regionu UE, aby zapewnić poprawną kwalifikację kraju w generowanych dokumentach XML.

**Krok 8 – Konfiguracja rachunków bankowych dla KSeF**

**→ Kartoteka konta bankowego**

Na zakładce KSeF uzupełnij dla rachunków wykorzystywanych na fakturach:

- Nazwa konta bankowego KSeF

- Typ własnego konta bankowego KSeF

Dane te są przekazywane do KSeF zamiast standardowej nazwy rachunku.

**Krok 9 – Konfiguracja usługi e dokumentu (eksport do KSeF)**

**→ Usługa e dokumentu**

Utwórz nową usługę dla KSeF i ustaw:

- Format dokumentu = KSeF FA(3)

- Integracja usługi = KSeF – Polski system e faktur

Następnie wybierz Konfiguracja integracji usługi i wskaż środowisko (Test / Demo / Produkcyjne). System automatycznie uzupełni adres API.

**Krok 10 – Certyfikat KSeF: generowanie, konwersja i import**

Wygeneruj certyfikat w Aplikacji Podatnika KSeF i pobierz pliki .crt oraz .key.

Przekonwertuj plik .key do formatu .pem przy użyciu OpenSSL.

W systemie Business Central przejdź do:

**→ Usługa e dokumentu → usługa KSeF → Konfiguracja integracji usługi → Kreator konfiguracji**

Zaimportuj certyfikat (.crt) oraz klucz prywatny (.pem), a następnie pobierz certyfikaty publiczne.

**Krok 11 – Konfiguracja połączenia KSeF dla odbioru dokumentów zakupowych**

**→ Ustawienia połączenia KSEF**

- Wklej token autoryzacyjny

- W sekcji Odbieranie wybierz Podmiot 2

- Ustaw Dni początkowej synchronizacji

- Ustaw Rozmiar strony zapytania zgodnie z potrzebami

**Krok 12 – Weryfikacja połączenia (test importu)**

**→ Usługa e dokumentu → Odbierz**

lub

**→ E dokumenty → Pobierz dokumenty KSeF**

Pobrane dokumenty powinny pojawić się na stronie Dokumenty przychodzące.

## Wymagania wstępne i ogólna konfiguracja KSeF

Przed rozpoczęciem jakiejkolwiek konfiguracji związanej z KSeF należy spełnić następujące ogólne wymagania wstępne.

### Dane firmy

**→ Informacje o firmie**

Poniższe dane muszą zostać poprawnie uzupełnione, ponieważ są one przenoszone do faktury ustrukturyzowanej (pliku XML) i podlegają walidacji po stronie KSeF.

Minimalny zakres wymagany do wysyłki faktur do KSeF:

- Nazwa firmy

- Adres siedziby (ulica, kod pocztowy, miasto, kraj)

- Kod kraju/regionu = PL

- Numer NIP – bez prefiksu kraju

Dane wymagane warunkowo (w zależności od scenariusza):

- Numer rejestracyjny

- Numer GLN

- **Użyj GLN w dokumentach elektronicznych** – parametr ten musi być ustawiony na „True”, jeśli firma chce, aby numer GLN był widoczny na fakturach wysyłanych do KSeF.

Jeżeli wymagane dane nie zostaną uzupełnione, walidacja KSeF zakończy się niepowodzeniem i faktury nie zostaną wysłane do KSeF.

### Zarządzanie funkcjami

**→ Zarządzanie funkcjami**

Należy upewnić się, że wszystkie funkcje związane z Usługami e‑dokumentów są włączone.

**→ Zarządzanie funkcjami – Polska Lokalizacja**

Należy upewnić się, że wszystkie funkcje związane z Polską Lokalizacją są włączone (np. KSeF).

### Dostęp HTTP Client

**→ Zarządzanie rozszerzeniami / konfiguracja środowiska**

Ponieważ komunikacja z KSeF oparta jest na wywołaniach API do Ministerstwa Finansów, należy zezwolić na wychodzącą komunikację HTTP dla następujących aplikacji:

- Localization for Poland

- Localization for Poland Extended

- E‑Document Core

- Wszystkie pozostałe aplikacje E‑Documents wykorzystywane przez firmę do komunikacji z KSeF

## Zestawy uprawnień

Dla użytkowników pracujących z dokumentami KSeF wymagany jest następujący zestaw uprawnień:

- EXW KSeF – pełny zestaw uprawnień wymaganych do tworzenia i przetwarzania dokumentów KSeF, generowania plików XML oraz wysyłki dokumentów do rządowej aplikacji KSeF. Zapewnia dostęp do wszystkich tabel związanych z funkcjonalnością KSeF – w tym do Ustawień KSeF.

Dodatkowe uprawnienia (np. w ramach Usług e‑dokumentów) są wymagane do poprawnej konfiguracji połączenia z KSeF oraz do ustawienia innych elementów Business Central – np. Ustawień księgowych VAT. Są one dostępne w standardowych tabelach Business Central i dlatego nie są objęte dedykowanym zestawem uprawnień KSeF.

## Konfiguracja

### Ustawienia KSEF

**→ Ustawienia KSeF**

Strona umożliwia wprowadzenie danych identyfikacyjnych firmy oraz ustawień związanych z integracją z Krajowym Systemem e-Faktur (KSeF). Poprawne wypełnienie pól na tej stronie jest warunkiem prawidłowego działania pozostałych procesów: generowania, wysyłki i odbioru faktur w KSeF.

<img src="images/Localization-for-Poland_User-Manual/image119.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

#### ***Zakładki zawierające dane widoczne w fakturze ustrukturyzowanej***

Strona Ustawień KSeF zawiera zakładki, z których wartości są przenoszone do pliku XML faktury ustrukturyzowanej i są widoczne zarówno dla odbiorcy, jak i dla organów podatkowych. Pola, których nazwy zostały poniżej wyróżnione pogrubieniem, są obowiązkowe dla poprawnej walidacji w KSeF i muszą zostać uzupełnione. Należy pamiętać, że pozostałe pola, choć opcjonalne z punktu widzenia walidacji KSeF, **mogą być wymagane dla określonych firm lub scenariuszy biznesowych. Odpowiedzialność za zapewnienie przekazania do KSeF wszystkich prawnie wymaganych danych spoczywa wyłącznie na firmie.**

**Ogólne**

- **Pełna nazwa** – pełna, zarejestrowana nazwa firmy

- **Kod kraju** – kraj siedziby firmy

- **Prefiks podatnika** – opcjonalny

- **Adres** – bez wymaganego formatowania, minimum jeden znak; zazwyczaj ulica i numer

- **Adres 2** – opcjonalny; zazwyczaj kod pocztowy i miasto

- **Numer EORI** – opcjonalny

- **Status podatnika** – należy pozostawić „Brak” lub wybrać odpowiednią opcję z listy

- **Numer KRS** – opcjonalny, walidowany przez KSeF, jeśli zostanie uzupełniony

- **Numer BDO** – opcjonalny

- **Metoda kasowa** – informacja o stosowaniu metody kasowej (True/False)

- **Domyślna jednostka miary** – nie jest bezwzględnie wymagana do wysyłki faktur do KSeF, jednak zalecane jest jej uzupełnienie. Wartość z tego pola jest stosowana dla pozycji faktury, dla których nie wskazano jednostki miary podczas wysyłki faktury do KSeF. KSeF nie zaakceptuje faktury, jeśli na pozycji faktury nie zostanie określona żadna jednostka miary.

**Adres korespondencyjny**

Zakładka ta może zostać uzupełniona danymi adresowymi wykorzystywanymi do korespondencji – w tym krajem/regionem, adresem, dodatkową linią adresu oraz numerem GLN. Żadne z tych pól nie jest obowiązkowe, jednak mogą być wymagane dla niektórych firm i specyficznych scenariuszy.

**Kontakt**

Zakładka ta może zostać uzupełniona danymi kontaktowymi firmy: adresami e‑mail oraz numerami telefonów. Żadne z tych pól nie jest obowiązkowe, jednak mogą być wymagane dla niektórych firm i specyficznych scenariuszy.

**Stopka**

Zakładka ta może zostać uzupełniona informacjami, które firma chce wyświetlać w stopce faktury. Mogą to być standardowe informacje umieszczane w stopce wydruku faktury – np. dane rejestrowe firmy, adres strony internetowej itp. KSeF nie narzuca żadnych szczególnych wymagań w tym zakresie.

<img src="images/Localization-for-Poland_User-Manual/image120.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Zawartość wygenerowana przez AI może być niepoprawna." />

#### ***Zakładki systemowe KSeF i pola konfiguracyjne***

**KSeF**

Zakładka ta umożliwia konfigurację parametrów specyficznych dla komunikacji z KSeF oraz zarządzania dokumentami przekazywanymi do KSeF.

- **Bieżąca wersja KSeF** – wybór wersji schemy KSeF, z której system ma korzystać podczas generowania i wysyłki faktur

- **Numery dokumentów KSeF** – dla dokumentów wychodzących KSeF należy przypisać oddzielną serię numeracji. Seria ta będzie używana dla nowego typu dokumentu (wprowadzonego przez Polską Lokalizację) – faktur KSeF. Dotyczy wyłącznie dokumentów sprzedaży.

- **Tryb tworzenia faktur KSeF** – ustaw wartość „Automatycznie”, jeśli faktury KSeF mają być tworzone automatycznie w momencie księgowania faktury sprzedaży. Jeśli ustawiono „Twórz ręcznie”, wówczas po zaksięgowaniu faktury sprzedaży użytkownik musi ręcznie utworzyć fakturę KSeF lub zostanie ona utworzona automatycznie w momencie uruchomienia kolejki zadań do wysyłki dokumentów do KSeF.

- **Dozwolona edycja numeru KSeF** – umożliwia ręczną edycję numeru dokumentu KSeF. Może to być wymagane w sytuacji, gdy faktura została poprawnie wysłana do KSeF, lecz z jakiegoś powodu (np. problemów z połączeniem) numer KSeF ID nie został zwrócony.

- **Dozwolona edycja sposobu przetwarzania dokumentu** – umożliwia zmianę sposobu przetwarzania dokumentu w KSeF. Jeśli pole to ustawione jest na „True”, użytkownik może edytować sposób przetwarzania na kartotece klienta oraz na dokumencie (przed zaksięgowaniem). Jeśli ustawione jest na „False”, użytkownik może ustawić sposób przetwarzania wyłącznie na poziomie Grupy księgowej odbiorcy, w polu Przetwarzanie dokumentu KSeF. Wartość z tego pola jest następnie automatycznie przenoszona na kartoteki klientów oraz dokumenty sprzedaży.

- **Dozwolona edycja typu faktury** – umożliwia zmianę typu dokumentu KSeF, np. z faktury VAT (VAT) na fakturę zaliczkową (ZAL). Typ faktury jest uzupełniany automatycznie na podstawie typu dokumentu utworzonego w Business Central. Przy ustawieniu tego pola na „True” użytkownik może ręcznie zmienić typ faktury dla konkretnego dokumentu.

- **Dozwolona edycja statusu dokumentu KSeF** – umożliwia ręczną zmianę statusu faktury KSeF.

- **Data rozpoczęcia KSeF** – ustawia datę początkową dla dokumentów objętych systemem KSeF. Dokumenty wystawione przed tą datą nie będą poprawnie funkcjonować w KSeF. Odpowiednie układy wydruków dokumentów są również stosowane w zależności od tej daty.

- **Używaj wierszy przed/po** – określa sposób prezentowania i przesyłania wierszy korekty typu „przed” i „po” dla faktur korygujących wysyłanych do KSeF. Ustawienie to wpływa na strukturę danych przekazywanych do KSeF oraz na sposób, w jaki faktura korygująca jest prezentowana odbiorcy w aplikacji rządowej KSeF.

  Jeżeli wartość pola Używaj wierszy przed/po jest ustawiona na Prawda:

    - faktury korygujące są wysyłane do KSeF z wierszami typu „przed” i „po”,

    - wiersze te odzwierciedlają:

    - stan danych przed korektą,

    - stan danych po korekcie,

    - odbiorca dokumentu widzi w aplikacji KSeF szczegółowe porównanie wartości przed i po korekcie.

  Jeżeli wartość pola Używaj wierszy przed/po jest ustawiona na Fałsz:

    - faktury korygujące są wysyłane do KSeF bez wierszy typu „przed” i „po”,

    - do KSeF przekazywane są wyłącznie wartości wynikowe korekty,

    - dokument prezentowany jest w uproszczonej formie, bez rozbicia na stan przed i po korekcie.

Uwaga

W przypadku importu faktur zakupu z KSeF zawierających wiersze „przed/po” sposób tworzenia dokumentów zakupu różni się od standardowego. Szczegóły opisano w sekcji dotyczącej przetwarzania faktur zakupu.

- **Pomiń wiersze komentarzy –** określa, czy linie oznaczone jako komentarze są pomijane podczas wysyłania dokumentu do KSeF.

- **Okres wsteczny wysyłki do KSeF (dni)** – określa, z jakiego okresu czasowego Kolejka zadań (Job Queue) ma wyszukiwać dokumenty oczekujące i kwalifikujące się do wysłania do Krajowego Systemu e‑Faktur (KSeF).

  Wartość tego pola jest interpretowana jako liczba dni wstecz od momentu uruchomienia kolejki zadań, w ramach których system analizuje dokumenty sprzedażowe pod kątem wysyłki do KSeF.

  Jeżeli pole nie jest uzupełnione (puste lub równe 0), Kolejka zadań:

  - analizuje wyłącznie dokumenty z ostatnich 24 godzin,

  - wysyła dokumenty wystawione w tym okresie, które spełniają warunki wysyłki do KSeF.

  Jeżeli pole zawiera wartość większą od 0, Kolejka zadań:

  - analizuje dokumenty wystawione od daty uruchomienia kolejki minus wskazana liczba dni,

  - wyszukuje wszystkie dokumenty z tego okresu, które:

    - nie zostały jeszcze wysłane do KSeF,

    - nie są oznaczone jako Pomiń w KSeF,

    - posiadają sposób przetwarzania oraz status umożliwiający wysyłkę.

- **Użyj własnego pliku XSL wizualizacji** –określa, czy system ma korzystać z niestandardowego pliku XSL do wizualizacji faktury KSeF.

Włączone – system wykorzystuje zdefiniowany przez użytkownika plik XSL do transformacji danych XML faktury KSeF do postaci wizualnej,Wyłączony – system korzysta z domyślnej wizualizacji dostarczonej w ramach rozwiązania.

- **Plik XSL wizualizacji KSeF** - pole służy do wskazania pliku XSL wykorzystywanego do wizualizacji faktury KSeF. Plik XSL definiuje reguły transformacji danych z formatu XML (ustrukturyzowana faktura KSeF) do czytelnej formy wizualnej. Pole jest aktywne wyłącznie w przypadku włączenia parametru Użyj własnego pliku XSL wizualizacji.

#### ***Import wizualizacji KSeF z XLS***

Funkcjonalność umożliwia import własnej wizualizacji zawartej w pliku XLS:

Aby zaimportować plik, wybierz Akcje → **Użyj własnego pliku XSL wizualizacji**

<img src="images/Localization-for-Poland_User-Manual/image121.png" />

#### ***Dodatkowe informacje w wizualizacji KSeF***

- W przypadku korzystania z wizualizacji (zarówno domyślnej, jak i własnej), system prezentuje rozszerzony zakres danych z dokumentu KSeF, obejmujący m.in.:sekcję „Podmiot 2K” dla korekt danych nabywcy,

- typ oraz powód korekty,

- listę faktur korygowanych,

- informacje o fakturach zaliczkowych,

- sekcję „Podmiot 3” (w wizualizacji prezentowany jest jeden wpis, mimo że w strukturze może występować wiele),

- informacje o umowie (numer, data),

- informacje o zamówieniu (numer, data, wartość),

- wiersze zamówienia.

Dodatkowo wizualizacja dostępna jest bezpośrednio na dokumencie KSeF (faktury sprzedaży), co umożliwia podgląd danych XML przed ich wysłaniem. Funkcjonalność ta znacząco ułatwia weryfikację i testowanie dokumentów.

**Ustawienia wersji KSeF**

Zakładka ta umożliwia zarządzanie użyciem wersji struktur logicznych KSeF zgodnie z wymaganiami Ministerstwa Finansów.

<img src="images/Localization-for-Poland_User-Manual/image122.png" />

### Mapowanie stawek VAT KSeF

**→ Ustawienia księgowe VAT**

W polu **Stawka VAT KSeF** należy przypisać stawki VAT do odpowiednich kombinacji księgowych, które mają być eksportowane do KSeF w fakturach ustrukturyzowanych.

- Każda kombinacja kont księgowych powinna mieć przypisaną odpowiednią **stawkę VAT KSeF**, która będzie wysyłana do KSeF.

- Wybranie opcji **Brak** oznacza, że dana kombinacja **nie będzie eksportowana** do KSeF.

Poprawne przypisanie stawek VAT jest niezbędne, aby generowane faktury były zgodne z wymaganiami KSeF

<img src="images/Localization-for-Poland_User-Manual/image123.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Zawartość wygenerowana przez AI może być niepoprawna." />

- Można zdefiniować pola Domyślny status KSeF zakupu oraz Domyślny status KSeF sprzedaży dla odpowiednich kombinacji. Wartość z tych pól będzie stosowana dla dokumentów, dla których status nie został określony. Mogą to być np. dokumenty nieistniejące w KSeF. Dla takich dokumentów można wybrać np. „BFK Faktura poza KSeF” lub „DI Inny dokument”. **Jeśli dokument nie będzie miał przypisanego żadnego statusu KSeF oraz nie będzie posiadał numeru KSeF ID, mogą wystąpić błędy podczas tworzenia deklaracji JPK VAT (SAFT).**

- Aby zdefiniować przepis prawny stanowiący podstawę zwolnienia z VAT i wpływający na uzupełnienie pól P_19_A/B/C w KSeF, jego nazwę należy wprowadzić w odpowiedniej kolumnie dla danej kombinacji w **Ustawieniach księgowych VAT**.

<img src="images/Localization-for-Poland_User-Manual/image124.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

### KSeF - odwrotne obciążenie

Pole P_18 w fakturze ustrukturyzowanej KSeF informuje, czy dana faktura podlega mechanizmowi odwrotnego obciążenia.

Jeżeli to nabywca jest zobowiązany do rozliczenia VAT (lub podatku o podobnym charakterze), pole P_18 musi przyjąć wartość„1”. W pozostałych przypadkach przekazywana jest wartość„2”.

Polska Lokalizacja obsługuje to pole w pełni i może je wypełnić na podstawie konfiguracji albo automatycznie, zgodnie z logiką systemową.

Pole P_18 – Adnotacja „odwrotne obciążenie” należy wypełnić:

- wartość „1” – jeżeli faktura dokumentuje dostawę towarów lub świadczenie usług, dla których nabywca rozlicza VAT,

- wartość „2” – we wszystkich pozostałych przypadkach.

Pole to dotyczy zarówno:

- transakcji międzynarodowych, jak i

- krajowych przypadków odwrotnego obciążenia, w tym wynikających z art. 145e ustawy o VAT, gdzie faktura musi zawierać adnotację „odwrotne obciążenie” (art. 106e ust. 1 pkt 18 ustawy).

><u>Uwaga</u>: obejmuje to również „historyczne” odwrotne obciążenie na podstawie art. 17 ust. 1 pkt 7 lub 8 ustawy (w brzmieniu sprzed 1.11.2019 r.).

Pole P_18 jest w pełni obsługiwane w strukturze FA(3) KSeF. Polska Lokalizacja zawsze przekazuje do KSeF wartość„1” lub „2”, zgodnie z obowiązującymi przepisami.

#### ***Logika wypełniania pola P_18***

**Priorytet: konfiguracja VAT**

**→ Ustawienia księgowania VAT**

Jeżeli w **Ustawieniach księgowania VAT,** na poziomie kombinacji księgowych VAT, pole „KSeF Reverse Charge” ma wartość *Prawda*, to system respektuje to ustawienie i bezwarunkowo używa go przy generowaniu faktury KSeF.

<img src="images/Localization-for-Poland_User-Manual/image125.png" />

Oznacza to, że użytkownik może wymusić zachowanie P_18 dla konkretnych scenariuszy.

Jeżeli pole„KSeF Reverse Charge” ma wartość *Fałsz* w konfiguracji, wówczas Polska Lokalizacja automatycznie wylicza, czy transakcja spełnia warunki odwrotnego obciążenia, na tej podstawie ustawia:

- P_18 = „1” – gdy VAT rozlicza nabywca,

- P_18 = „2” – w pozostałych przypadkach.

Logika ta opiera się na:

- rodzaju transakcji (krajowa / zagraniczna),

- statusie podatkowym stron,

- konfiguracji VAT i kraju/regionu.

### Ustawienia krajów/regionów

**→ Kraje/Regiony**

Strona **Kraje/regiony** musi być poprawnie skonfigurowana, aby funkcjonalność KSeF mogła prawidłowo określić, czy dany kraj powinien zostać zaklasyfikowany jako państwo członkowskie UE, kraj krajowy (Polska) czy kraj spoza UE. Jest to niezbędne do zapewnienia poprawności struktury generowanych plików XML.

Dla każdego kraju UE znajdującego się na liście należy ustawić odpowiedni kod w kolumnie **Kod kraju/regionu UE**.

<img src="images/Localization-for-Poland_User-Manual/image126.png" />

### Konfiguracja kont bankowych i opis mechanizmu

**→ Kartoteka konta bankowego**

Na kartotece konta bankowego dostępna jest dodatkowa zakładka dedykowana dla KSeF. Powinna być ona uzupełniona wyłącznie dla rachunków bankowych wykorzystywanych na fakturach wysyłanych do KSeF. Dla takich rachunków należy uzupełnić pola **Nazwa konta bankowego KSeF** oraz **Typ własnego konta bankowego KSeF**. Pozostałe pola są opcjonalne. Nazwa rachunku bankowego oraz opis z tej zakładki KSeF są przesyłane do KSeF zamiast wartości z pola Nazwa w zakładce ogólnej.

Aby uniknąć błędów walidacji KSeF podczas eksportu faktur do KSeF, funkcjonalność Polskiej Lokalizacji wprowadza mechanizm określający rachunek bankowy używany w fakturach KSeF na podstawie priorytetów i dostępnych danych. Mechanizm ten działa w następujący sposób:

- Rachunek bankowy wskazany bezpośrednio na fakturze sprzedaży jest przekazywany do KSeF.

- Jeśli na fakturze sprzedaży nie wskazano rachunku bankowego, system stosuje rachunek bankowy w tej samej walucie co dokument, ale tylko wtedy, gdy pola **Nazwa konta bankowego KSeF** oraz **Typ własnego konta bankowego KSeF** są uzupełnione dla tego rachunku.

- Jeśli nie zostanie znaleziony taki rachunek bankowy, system zastosuje domyślny rachunek bankowy wskazany na stronie **Informacje o firmie** dla danej faktury sprzedaży i prześle go do KSeF.

Jeżeli żaden rachunek bankowy nie będzie dostępny, walidacja KSeF może zakończyć się niepowodzeniem.

#### ***Rachunek bankowy dla mechanizmu podzielonej płatności (MPP)***

Polska Lokalizacja umożliwia wskazanie dedykowanego rachunku bankowego wykorzystywanego dla mechanizmu podzielonej płatności (MPP), który następnie może być używany na fakturach sprzedaży oraz przekazywany do dokumentu KSeF.

><u>Ważne</u>: aby możliwe było wskazanie rachunku MPP, należy najpierw utworzyć taki rachunek jako osobną kartotekę konta bankowego w Business Central. Dopiero istniejące konto bankowe może zostać wybrane w polu Konto bankowe dla MPP na >kartotekach innych rachunków.

Rachunek bankowy dla mechanizmu podzielonej płatności wskazuje się na kartotece konta bankowego:

**→ Kartoteka konta bankowego → zakładka Ogólne**

**→ pole „Konto bankowe dla MPP”**

W polu tym wybierany jest inny, wcześniej zdefiniowany rachunek bankowy, który pełni rolę rachunku MPP.

Po wskazaniu rachunku MPP:

- system automatycznie podpowiada ten rachunek na fakturach sprzedaży, dla których stosowany jest mechanizm podzielonej płatności,

- jeżeli rachunek MPP zostanie użyty na fakturze, zostanie on:

    - uwzględniony na dokumencie sprzedaży,

    - przekazany do dokumentu KSeF jako rachunek płatności.

Wskazanie rachunku MPP nie zastępuje standardowych ustawień KSeF na kartotece konta bankowego (pola Nazwa konta bankowego KSeF oraz Typ własnego konta bankowego KSeF).

Do KSeF zawsze przekazywany jest rachunek faktycznie użyty na fakturze, w tym – jeżeli dotyczy – rachunek oznaczony jako MPP.

### Konfiguracja połączenia z KSeF

Strona **Usługa e-dokumentu** służy m in. do wyboru ustawień eksportu i importu plików do i z KSeF. Po otwarciu strony należy utworzyć nową usługę do celów **KSeF** poprzez dodanie nowego wiersza.

<img src="images/Localization-for-Poland_User-Manual/image127.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Zawartość wygenerowana przez AI może być niepoprawna." />

W polu **Format dokumentu** należy wskazać KSeF FA(3) oraz wybrać KSeF - Polski system e-faktur w polu **Integracja usługi**.

<img src="images/Localization-for-Poland_User-Manual/image128.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

Po wybraniu opcji **Konfiguracja integracji usługi**, możliwy jest wybór środowiska: Testowego, Demo lub Produkcyjnego używając opcji **Środowisko**. Na podstawie wybranego środowiska KSeF automatycznie wybierany jest adres API w pozycji **API Base URL**.

Można też pobrać certyfikaty publiczne za pomocą opcji **Pobierz certyfikaty publiczne**. Nie jest to jednak konieczne na tym etapie, ponieważ jest to jeden z kroków w ramach Kreatora konfiguracji KSeF, co zostało opisane w kolejnych rozdziałach tego podręcznika. Certyfikaty publiczne można pobierać wielokrotnie i są one nadpisywane.

<img src="images/Localization-for-Poland_User-Manual/image129.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, oprogramowanie Zawartość wygenerowana przez AI może być niepoprawna." />

**→ Usługa e-dokumentu**

Na karcie **Importowanie** znajduje się pole **Automatyczne przetwarzanie**. Określa ono, czy system po odebraniu dokumentu z KSeF od razu tworzy z e-dokumentu dokument zakupu.

Jeżeli w polu **Automatyczne przetwarzanie** wybrano wartość **Yes**, system bezpośrednio tworzy z e-dokumentu fakturę zakupu lub zamówienie zakupu, o ile rozpozna dane dokumentu i zmapuje jego wiersze. Jeżeli wybrano wartość **No**, system tworzy tylko e-dokument, a dokument zakupu tworzy się w kolejnym kroku, zgodnie z opisem w sekcji Przetwarzanie faktur zakupu.

<img src="images/Localization-for-Poland_User-Manual/image130.png" />

Pole **Automatyczne przetwarzanie** działa niezależnie od ustawień automatycznego tworzenia nagłówków dokumentów zakupu na stronie **Ustawienia KSeF** i na kartotece dostawcy (pole **Utwórz nagłówki KSeF**), opisanych w sekcji Automatyczne tworzenie nagłówków dokumentów zakupu. Jeżeli dokumenty zakupu mają być tworzone wyłącznie zgodnie z tymi ustawieniami, w polu **Automatyczne przetwarzanie** należy wybrać wartość **No**.

### Generowanie i konwertowanie certyfikatów KSeF

Aby poprawnie korzystać z funkcjonalności KSeF, które wymagają certyfikatu KSeF, certyfikat musi zostać najpierw wygenerowany w Aplikacji Podatnika KSeF, z nadaniem mu nazwy oraz hasła.

<img src="images/Localization-for-Poland_User-Manual/image131.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

Po wygenerowaniu certyfikatu należy go pobrać. Zostaną pobrane dwa pliki - jeden w formacie .crt oraz drugi w formacie .key.

<img src="images/Localization-for-Poland_User-Manual/image132.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Zawartość wygenerowana przez AI może być niepoprawna." />

**\*Poniższe kroki powinny być wykonywane przez administratora IT lub z jego pomocą.**

- Certyfikat pobrany z KSeF wymaga konwersji, aby działał poprawnie w Microsoft Business Central.

- W pierwszej kolejności należy upewnić się, że na komputerze użytkownika jest zainstalowane oprogramowanie **OpenSSL**.

- Jeśli **OpenSSL** jest już zainstalowany, należy otworzyć narzędzie **Windows PowerShell**.

<img src="images/Localization-for-Poland_User-Manual/image133.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- Po otwarciu narzędzia **Windows PowerShell** użytkownik będzie mógł wprowadzać polecenia.

<img src="images/Localization-for-Poland_User-Manual/image134.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- Aby poprawnie przekonwertować certyfikat, należy wpisać odpowiednie polecenie w narzędziu, a następnie nacisnąć ENTER:

**.\openssl.exe pkcs8 -in \<ścieżka do certyfikatu do konwersji\> -out \<ścieżka do certyfikatu wyjściowego\>.pem**

- Na przykład dla certyfikatu o nazwie „Testowy1”, zapisanego w folderze o ścieżce „C:\CertyfikatyKSeF”, polecenie powinno wyglądać następująco:

**.\openssl.exe pkcs8 -in C:\CertyfikatyKSeF\Testowy1.key -out C:\CertyfikatyKSeF\Testowy1.pem**

- Następnie użytkownik zostanie poproszony o wprowadzenie hasła. W tym miejscu należy wpisać hasło certyfikatu – takie samo, jakie zostało podane w Aplikacji Podatnika KSeF podczas generowania certyfikatu – a następnie nacisnąć ENTER.

- <u>Należy pamiętać, że podczas wpisywania hasła nie będzie ono widoczne w żadnej formie</u>: ani jako litery, cyfry czy znaki specjalne, ani jako kropki, gwiazdki czy inne symbole, które zwykle pojawiają się w polach wprowadzania hasła.

<img src="images/Localization-for-Poland_User-Manual/image135.png" alt="Obraz zawierający tekst, Czcionka, zrzut ekranu, Grafika Zawartość wygenerowana przez AI może być niepoprawna." />

- Po wykonaniu powyższych kroków w folderze, w którym użytkownik wcześniej zapisał pliki certyfikatu pobrane z Aplikacji Podatnika KSeF, pojawi się dodatkowy plik w formacie .pem.

<img src="images/Localization-for-Poland_User-Manual/image136.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- Następnie w Microsoft Business Central należy przejść do strony **Usługi e‑dokumentu**, wybrać usługę utworzoną wcześniej dla KSEF, a następnie wybrać opcję **Konfiguracja integracji usługi**, po czym uruchomić **Kreator konfiguracji**.

<img src="images/Localization-for-Poland_User-Manual/image137.png" />

<img src="images/Localization-for-Poland_User-Manual/image138.png" />

<img src="images/Localization-for-Poland_User-Manual/image139.png" />

- W **Kreatorze konfiguracji środowiska KSeF** należy przejść do kroku „Importuj certyfikat podpisujący ECDSA”. W polu Akcja certyfikatu należy wybrać **Importuj nowy certyfikat**, a następnie kliknąć Dalej.

<img src="images/Localization-for-Poland_User-Manual/image140.png" />

<img src="images/Localization-for-Poland_User-Manual/image141.png" />

- W kolejnym kroku należy wybrać **Kliknij tutaj, aby załadować plik certyfikatu** i wskazać plik certyfikatu z rozszerzeniem .crt, a następnie wybrać Dalej.

- W następnym kroku należy użyć opcji **Kliknij tutaj, aby załadować plik klucza prywatnego**, wskazać plik certyfikatu w formacie .pem, a następnie wybrać Dalej.

<img src="images/Localization-for-Poland_User-Manual/image142.png" />

<img src="images/Localization-for-Poland_User-Manual/image143.png" />

- Użytkownik zostanie poinformowany, że certyfikat został pomyślnie zaimportowany.

<!-- -->

- Następnie należy pobrać certyfikaty publiczne, klikając \>\> **Pobierz certyfikaty publiczne**. Po wykonaniu tej czynności użytkownik zostanie poinformowany, że certyfikaty publiczne zostały pomyślnie pobrane.

<img src="images/Localization-for-Poland_User-Manual/image144.png" />

- W ostatnim kroku użytkownik musi potwierdzić zakończenie konfiguracji. Zostanie wyświetlony komunikat informujący, że środowisko KSeF zostało pomyślnie skonfigurowane.

<img src="images/Localization-for-Poland_User-Manual/image145.png" />

### Zarządzanie sesjami połączeń z KSeF i UPO

Użycie przycisku **Zarządzanie sesjami** przenosi użytkownika do widoku menedżera sesji, gdzie można zobaczyć wszystkie sesje łączenia oraz ich statusy. System w czasie wysyłki pliku KSeF nawiązuje sesję, w oparciu o te sesję wysyłka pliki, pobiera UPO i zapisuje ją w tym widoku. Widok ten umożliwia sprawdzenie m.in. środowisko sesji, typ sesji, status sesji i kod statusu sesji, ile plików razem zostało wysłanych w ramach tej sesji, ile zostało wysłanych skutecznie, ile nieskutecznie, czy sesja została zakończona.

<img src="images/Localization-for-Poland_User-Manual/image146.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Zawartość wygenerowana przez AI może być niepoprawna." />

Aby uzyskać dostęp do podglądu UPO należy w widoku **Zarządzanie sesjami KSeF** zaznaczyć odpowiednią sesję i wybrać opcję **Wyświetl UPO.**

<img src="images/Localization-for-Poland_User-Manual/image147.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image148.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Zawartość wygenerowana przez AI może być niepoprawna." />

UPO dla wysłanych dokumentów KSeF można też sprawdzić z poziomu konkretnego dokumentu w widoku **KSeF – Faktura** w sekcji **UPO**. Znajdują się tam informacje o tym, czy UPO zostało przeprocesowane, kiedy zostało wysłane oraz zakodowany numer UPO.

W sekcji **Sesja** użytkownik może sprawdzić numer sesji, w której został wysłany dany dokument oraz datę i godzinę wysyłki.

<img src="images/Localization-for-Poland_User-Manual/image149.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Zawartość wygenerowana przez AI może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image150.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

W przypadku gdy sekcje **UPO** i **Sesja** nie są widoczne dla użytkownika, należy dodać je przy pomocy opcji **Personalizuj**.

Dokumenty wysłane akcją **Wyślij wsadowo** są przesyłane w sesjach, które mają w kolumnie **Typ sesji** wartość **Wsadowa**. Dla takich sesji można przejść do wysłanych paczek akcją **Nawiguj** → **Paczka wsadowa**. Szczegóły opisano w sekcji Wysyłka wsadowa dokumentów do KSeF.

### Uwagi dotyczące danych tekstowych

Poprawność danych tekstowych przekazywanych do KSeF (np. nazwy kontrahentów, adresy) zależy od konfiguracji filtra tekstu.

W przypadku wystąpienia niestandardowych znaków należy upewnić się, że zostały one uwzględnione w ustawieniach:

**→ Ustawienia JPK → Filtr tekstu**

Szczegółowy opis działania filtra znajduje się w rozdziale dotyczącym konfiguracji JPK.

<img src="images/Localization-for-Poland_User-Manual/image151.png" />

## Generowanie i wysyłka dokumentów do KSeF

Proces generowania i wysyłki dokumentów do Krajowego Systemu e-Faktur (KSeF) rozpoczyna się od wystawienia faktury sprzedaży lub faktury korygującej. Dokument można utworzyć z poziomu stron: **Zaksięgowana faktura sprzedaży**, **Zaksięgowane faktury sprzedaży**, **KSeF - Lista faktur,** **Zamówienie sprzedaży**, **Zamówienie zwrotu sprzedaży** lub **Faktura korygująca sprzedaży**. Faktura wystawiana jest w standardowy sposób, poprzez uzupełnienie wszystkich wymaganych pól i zaksięgowanie dokumentu. Samo zaksięgowanie dokumentu nie powoduje automatycznego przesłania do KSeF, chyba że skonfigurowano automatyczną wysyłkę do KSeF każdorazowo po zaksięgowaniu faktury. Jednak w każdym przypadku księgowanie i wysyłka do KSeF są całkowicie odrębnymi procesami w Business Central.

<img src="images/Localization-for-Poland_User-Manual/image152.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Zawartość wygenerowana przez AI może być niepoprawna." /><img src="images/Localization-for-Poland_User-Manual/image153.png" />

<img src="images/Localization-for-Poland_User-Manual/image154.png" />

### Dodatkowe pola na zaksięgowanych fakturach sprzedaży

Na zaksięgowanych fakturach sprzedaży znajdują się dodatkowe pola związane z KSeF:

- **Id KSeF** – unikalny numer nadawany przez Ministerstwo Finansów. Numer ten pojawia się automatycznie na zaksięgowanej fakturze po wysłaniu dokumentu i pozytywnej weryfikacji w KSeF. Numer ID KSeF po jego nadaniu jest widoczny na stronach **KSef – Faktura**, **Zaksięgowana Faktura sprzedaży**, **Zaksięgowana faktura korygująca sprzedaży, Zaksięgowana** **faktura zakupu, Zaksięgowana faktura korygująca zakupu**, **Zapisy VAT**.

- **Przetwarzanie dokumentu KSeF** – określa sposób przetwarzania dokumentu po jego utworzeniu. Pole to jest domyślnie ukryte – aby korzystanie z niego było możliwe należy je dodać za pomocą opcji **Personalizuj.** Możliwe jest wybranie następujących opcji:

    - **Utwórz i wyślij** – faktura jest przeznaczona do automatycznej wysyłki do KSeF, bez dodatkowych działań użytkownika. Faktyczna wysyłka jest realizowana przez procesy działające w tle (Kolejka zadań). Jeżeli wymagane wpisy w kolejce zadań nie są skonfigurowane lub nie są uruchomione, dokument NIE zostanie wysłany automatycznie po zaksięgowaniu. Opcja ta powoduje zaksięgowanie faktury, utworzenie dokumentu KSeF oraz jego wysłanie do KSeF.

    - **Utwórz i edytuj** – dokument otrzymuje status „Nowy” i oczekuje na ręczną aktualizację statusu, którymusi zostać zmieniony na „Gotowy do wysłania”, aby dokument został wysłany do KSeF. Kolejka zadań wysyła do KSeF wyłącznie dokumenty ze statusem „Gotowy do wysłania”.

    - **Utwórz** **i ustaw Gotowy do wysłania** - opcja powoduje zaksięgowanie faktury oraz utworzenie dokumentu KSeF ze statusem „Gotowy do wysłania”. Kolejka zadań wyśle dokument do KSeF.

    - **Pomiń w KSeF** – faktura nie zostanie wysłana do KSeF.

<!-- -->

- **Typ faktury KSeF** – typ faktury wybierany jest automatycznie. W razie potrzeby istnieje możliwość zmiany typu faktury również po zaksięgowaniu, ale przed wysyłką do KSeF.

### Utworzenie dokumentu KSEF

Po zaksięgowaniu faktury należy utworzyć dokument KSeF. W tym celu z zaksięgowanej faktury sprzedaży lub faktury korygującej wybiera się opcję:

**Powiązane → KSeF**

<img src="images/Localization-for-Poland_User-Manual/image155.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

- **Otwórz dokument KSeF** – jeśli dokument KSeF został już wcześniej utworzony, zostaje on wyświetlony.

- **Utwórz dokument KSeF** – jeśli dokument KSeF nie istnieje, należy go wygenerować za pomocą tej opcji. W przypadku gdy dokument KSeF już istnieje, uruchomienie tej akcji utworzy nowy dokument jednocześnie kasując poprzedni, o ile dokument nie został jeszcze wysłany.

Po wybraniu akcji Otwórz/Utwórz dokument KSeF otwiera się strona **KSeF - Faktura**, która prezentuje dane dokumentu przygotowanego do wysyłki do KSeF. Formularz zawiera informacje pobrane z faktury źródłowej oraz dodatkowe elementy ze struktury XML wysyłanej do KSeF.

Do strony **KSeF – Faktura** można również uzyskać dostęp poprzez stronę **KSeF – Lista faktur**, wybierając dany dokument poprzez kliknięcie na jego numer w kolumnie Nr.

<img src="images/Localization-for-Poland_User-Manual/image156.png" />

Na stronie **KSeF – Faktura** możliwe jest edytowanie wybranych pól przed wysyłką dokumentu. Zawarte tam dane odpowiadają strukturze pliku XML, który zostanie przekazany do systemu KSeF.

Jeżeli dla zaksięgowanej faktury został wybrany typ wysyłki **Utwórz i edytuj**, dokument KSeF otrzymuje początkowy status **Nowy**. W takiej sytuacji użytkownik ma możliwość zmiany statusu dokumentu na **Gotowy do wysyłki** lub **Anulowany** po wybraniu **Akcje → Status**.

<img src="images/Localization-for-Poland_User-Manual/image157.png" />

Dodatkowo z poziomu KSeF – Faktura dostępne są operacje związane z plikiem XML, takie jak: utworzenie dokumentu XML, eksport pliku, import pliku zewnętrznego, weryfikacja poprawności struktury oraz podgląd pliku XML.

<img src="images/Localization-for-Poland_User-Manual/image158.png" />

### Podgląd dokumentu KSeF i weryfikacja pliku XML przed zaksięgowaniem faktury

Dokument KSeF i plik XML faktury sprzedaży można sprawdzić jeszcze przed zaksięgowaniem faktury. Służy do tego akcja **Podgląd księgowania**, która oprócz zapisów, jakie powstaną po zaksięgowaniu, pokazuje również dokument KSeF przygotowany na podstawie danych z faktury. Pozwala to wykryć i poprawić błędy w danych wymaganych przez KSeF, zanim faktura zostanie zaksięgowana.

Aby sprawdzić dokument KSeF przed zaksięgowaniem:

- na stronie **Faktura sprzedaży**, na karcie **Strona główna**, należy rozwinąć menu **Księguj** i wybrać **Podgląd księgowania**,

<img src="images/Localization-for-Poland_User-Manual/image159.png" />

- otwiera się strona **Podgląd księgowania**. Pod zapisami K/G i zapisami VAT znajduje się część **Powiązane zapisy**, w której jest wiersz **Nagłówek KSeF**. Należy kliknąć liczbę w kolumnie **Liczba zapisów** w tym wierszu,

<img src="images/Localization-for-Poland_User-Manual/image160.png" />

- otwiera się strona **Faktura KSeF (podgląd)** z danymi dokumentu KSeF, które trafią do pliku XML. W menu **Akcje → XML** dostępne są akcje:

    - **Pokaż plik XML** - wyświetla plik XML faktury,

    - **Podgląd** - wyświetla wizualizację faktury KSeF na podstawie pliku XML,

    - **Weryfikuj XML** - sprawdza, czy plik XML jest zgodny ze schematem struktury FA(3).

<img src="images/Localization-for-Poland_User-Manual/image161.png" />

Akcja **Podgląd** otwiera okno **Podgląd dokumentu KSeF** z wizualizacją faktury przygotowaną na podstawie danych z pliku XML. Jest to wizualizacja pomocnicza - dokumentem o mocy prawnej pozostaje plik XML. Wizualizację można zapisać jako plik PDF przyciskiem **Pobierz PDF** na dole okna.

<img src="images/Localization-for-Poland_User-Manual/image162.png" />

Weryfikacja nie uruchamia się automatycznie przy podglądzie księgowania - należy ją wybrać ręcznie akcją **Weryfikuj XML**. Jeżeli plik jest poprawny, system wyświetla komunikat „Wynik walidacji - OK”.

<img src="images/Localization-for-Poland_User-Manual/image163.png" />

Jeżeli plik zawiera błędy, system wyświetla komunikat **Błąd walidacji XML** z opisem elementu, którego dotyczy błąd. W takim przypadku należy zamknąć podgląd, poprawić dane na fakturze sprzedaży lub w miejscu, z którego są pobierane (np. **Dane firmy**, kartoteka nabywcy, **Ustawienia KSEF**) i ponownie uruchomić **Podgląd księgowania**.

Dokument KSeF i plik XML widoczne w podglądzie księgowania są tymczasowe. Po zamknięciu podglądu nie zostaje zapisany ani dokument KSeF, ani plik XML, a faktura sprzedaży pozostaje niezaksięgowana. Dokument KSeF przeznaczony do wysyłki powstaje dopiero po zaksięgowaniu faktury, zgodnie z ustawieniem pola **Przetwarzanie dokumentu KSeF**.

Weryfikacja przed zaksięgowaniem nie zastępuje weryfikacji w KSeF. Po wysłaniu dokument jest sprawdzany przez KSeF, a ewentualny błąd jest widoczny na stronie **KSeF - Faktura** w sekcji **Szczegóły błędu**.

### Pominięcie wysyłki do KSeF dla faktury sprzedaży

- Jeżeli w **Ustawieniach KSeF** zaznaczona jest **Dozwolona edycja sposobu przetw. dok.**, wówczas z poziomu faktury sprzedaży lub zaksięgowanej faktury sprzedaży (ale jeszcze nie wysłanej do KSeF) w polu **Przetwarzanie dokumentu KSeF** dostępna jest opcja **Pomiń w KSeF**. Pozwala ona pominąć dany dokument w procesie wysyłki do KSeF.

<img src="images/Localization-for-Poland_User-Manual/image164.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image165.png" alt="Obraz zawierający tekst, numer, oprogramowanie, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

Możliwe jest także zdefiniowanie sposobu przetwarzania faktur na kartotece Nabywcy. Dla wybranego kontrahenta można określić, że jego dokumenty mają być pomijane w KSeF – wówczas opcja Pomiń w KSeF przenosi się automatycznie na wszystkie wystawiane dla niego faktury.

### Korekta danych nabywcy w KSeF

Korekta danych nabywcy stanowi szczególny rodzaj korekty opisowej, służący do zmiany danych identyfikacyjnych kontrahenta bez wpływu na wartości dokumentu.

W przeciwieństwie do pozostałych korekt opisowych, takich jak zmiana terminu płatności, daty dostawy czy adnotacji dokumentu, korekta danych nabywcy wymaga prezentacji aktualnych danych kontrahenta w dedykowanej sekcji **Podmiot2K** struktury KSeF FA(3).

Sekcja ta jest generowana wyłącznie dla korekt danych nabywcy wystawionych z przyczyną korekty typu **DANE**.

Pozostałe korekty opisowe, takie jak zmiana terminu płatności, daty dostawy lub adnotacji dokumentu, nie powodują wygenerowania sekcji Podmiot2K.

Sekcja **Podmiot2K**:

- prezentuje dane nabywcy przed korektą, pobrane z faktury pierwotnej,

- jest generowana wyłącznie dla korekt danych nabywcy,

- zapewnia zgodność dokumentu z wymaganiami struktury KSeF FA(3).

<img src="images/Localization-for-Poland_User-Manual/image166.png" />

#### ***Wykonanie korekty***

Szczegółowy sposób utworzenia korekty danych nabywcy (w tym aktualizacji danych klienta i wystawienia faktury korygującej) opisano w podręczniku głównym Polskiej Lokalizacji:

**→ Podręcznik użytkownika Polska Lokalizacja → Faktury korygujące sprzedaży → Korekta danych nabywcy**

***Uwagi***

- brak odpowiedniego typu przyczyny korekty skutkuje brakiem sekcji Podmiot2K w strukturze XML,

- korekta danych nabywcy nie wpływa na wartości finansowe dokumentu.

### Korekty opisowe w KSEF

Funkcjonalność umożliwia wystawianie faktur korygujących służących do zmiany danych opisowych dokumentu sprzedaży bez wpływu na jego wartość, np. termin płatności, data dostawy. Korekty tego typu są obsługiwane również w procesie generowania dokumentów KSeF.

#### ***Wykonanie korekty***

Szczegółowy sposób utworzenia korekty opisowej opisano w podręczniku głównym Polskiej Lokalizacji:

**→ Podręcznik użytkownika Polska Lokalizacja → Faktury korygujące sprzedaży → Korekty opisowe dokumentów sprzedaży**

### Lista dokumentów KSEF

Strona **KSeF – Lista faktur** prezentuje wszystkie dokumenty przygotowane lub przesłane do KSeF.

Widok listy umożliwia szybkie sprawdzenie statusów dokumentów i zawiera m.in. następujące informacje:

- **Nr** – numer wewnętrzny dokumentu KSeF,

- **ID KSeF** – unikalny numer nadany przez Ministerstwo Finansów po przyjęciu dokumentu,

- **Status** – bieżący stan dokumentu (np. *Nowy*, *Gotowy do wysyłki*, *Wysłany*, *Anulowany*),

- **Typ dokumentu źródłowego** – typ dokumentu źródłowego w systemie (np. *Faktura sprzedaży*, *Faktura korygująca sprzedaży*),

- **Typ faktury** – rodzaj faktury (np. *VAT – faktura sprzedaży*, *ZAL – faktura zaliczkowa*, *KOR – korekta faktury*),

- **Nr dokumentu** – numer dokumentu źródłowego,

- **Data dokumentu** – data wystawienia dokumentu,

- **Kod waluty** – waluta dokumentu,

- **P_15** – wartość brutto dokumentu,

- **Nr nabywcy / Nazwa Nabywcy / Adres nabywcy / Kod kraju/regionu nabywcy** – dane kontrahenta.

<img src="images/Localization-for-Poland_User-Manual/image167.png" />

Dzięki temu widokowi można w jednym miejscu monitorować wszystkie faktury zgłoszone do KSeF, kontrolować ich statusy oraz identyfikować dokumenty wymagające wysyłki.

W przypadku, gdy dokument w widoku **KSeF – Lista faktur** ma status *Błąd* *walidacji* oznacza to, że dokument nie przeszedł prawidłowo walidacji i wygenerowany został błąd. Opis tego błędu można sprawdzić po kliknięciu na numerze dokumentu w oknie **KSeF – Faktura** w sekcji **Szczegóły błędu.**

<img src="images/Localization-for-Poland_User-Manual/image168.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image169.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

### KSeF – Lista faktur – QR Code II

Na stronie listy faktur KSeF dodano dodatkową akcję „Generuj Kody QR II dla daty roboczej”. Akcja ta umożliwia jednoczesne wygenerowanie kodów QR II dla wszystkich dokumentów KSeF jednym kliknięciem, na podstawie daty roboczej.

<img src="images/Localization-for-Poland_User-Manual/image170.png" />

W przypadku gdy faktura nie posiada identyfikatora KSeF (tryb offline), należy ją wydrukować ręcznie, ponieważ w przeciwnym razie dokument zostałby wysłany bez kodu QR II.

### Wysyłka wsadowa dokumentów do KSeF

Wysyłka wsadowa pozwala wysłać do KSeF wiele faktur sprzedaży naraz. Zaznaczone dokumenty są wysyłane w jednej paczce, w ramach sesji wsadowej, zamiast każdy osobno. Taki sposób wysyłki sprawdza się przy dużej liczbie dokumentów do wysłania. Jedna paczka może zawierać maksymalnie 10 000 faktur.

Przed pierwszą wysyłką warto sprawdzić ustawienie pola **Przechowuj paczkę wsadową** w sekcji **Wysyłanie**.

**→ Ustawienia połączenia KSeF**

Gdy pole jest włączone, archiwum ZIP wysłane w sesji wsadowej jest zapisywane w bazie danych. Archiwum zawiera plik XML każdej faktury z paczki i można je później pobrać ze strony **Paczki wsadowe KSeF**. Dane o samej paczce i jej częściach są zapisywane niezależnie od tego ustawienia.

<img src="images/Localization-for-Poland_User-Manual/image171.png" />

Aby wysłać dokumenty wsadowo:

- na stronie **KSeF - Lista faktur** należy zaznaczyć dokumenty przygotowane do wysyłki,

- wybrać akcję **Wyślij wsadowo**,

<img src="images/Localization-for-Poland_User-Manual/image172.png" />

- poczekać na zakończenie przetwarzania - w tym czasie otwarte jest okno **Przetwarzanie danych faktury**, którego nie należy zamykać,

<img src="images/Localization-for-Poland_User-Manual/image173.png" />

- po zakończeniu system wyświetla komunikat z wynikiem wysyłki. Jeżeli wszystkie dokumenty zostały przyjęte, pojawia się komunikat „Wszystkie dokumenty wysłano wsadowo i pomyślnie pobrano UPO.”

<img src="images/Localization-for-Poland_User-Manual/image174.png" />

Dokumenty przyjęte przez KSeF otrzymują **Id KSeF** tak samo jak przy wysyłce pojedynczej. Przy wysyłce wsadowej nie jest natomiast uzupełniane pole **Numer referencyjny KSeF** - jego brak na dokumencie wysłanym wsadowo jest prawidłowy.

Jeżeli część dokumentów w paczce nie przejdzie weryfikacji, poprawne dokumenty zostają wysłane, a system wyświetla komunikat „Wysyłka wsadowa zakończona z błędami. Sprawdź statusy poszczególnych dokumentów.”. W takiej sytuacji należy sprawdzić statusy dokumentów na stronie **KSeF - Lista faktur**. Dokumenty odrzucone mają status **Błąd walidacji**, a opis błędu jest widoczny na stronie **KSeF - Faktura** w sekcji **Szczegóły błędu**.

Gdy w jednej paczce jest kilka błędnych dokumentów, w sekcji **Szczegóły błędu** może pojawić się ogólny błąd sesji wsadowej (np. z kodem statusu sesji 445), który nie wskazuje, co trzeba poprawić. Aby poznać dokładną przyczynę, należy wysłać taki dokument pojedynczo akcją **Przetwarzaj i wyślij**. Po poprawieniu danych dokument można wysłać ponownie - pojedynczo albo w kolejnej paczce.

Sesje wsadowe są widoczne na stronie **Zarządzanie sesjami KSeF** z wartością **Wsadowa** w kolumnie **Typ sesji**. Aby zobaczyć paczkę wysłaną w danej sesji, należy zaznaczyć sesję i wybrać **Nawiguj** → **Paczka wsadowa**.

**→ Ustawienia połączenia KSeF → Zarządzanie sesjami**

<img src="images/Localization-for-Poland_User-Manual/image175.png" />

Strona **Paczki wsadowe KSeF** pokazuje m.in. numer referencyjny sesji, środowisko, datę utworzenia paczki i zakończenia przesyłania, liczbę faktur oraz liczbę części paczki i przesłanych części. Szczegóły poszczególnych części są dostępne po wybraniu **Nawiguj** → **Części paczki**.

<img src="images/Localization-for-Poland_User-Manual/image176.png" />

Akcja **Pobierz paczkę wsadową** na karcie **Strona główna** pozwala pobrać archiwum ZIP z plikami XML faktur wysłanych w paczce. Archiwum jest dostępne, jeżeli w momencie wysyłki było włączone pole **Przechowuj paczkę wsadową**.

<img src="images/Localization-for-Poland_User-Manual/image177.png" />

## Automatyczna wysyłka dokumentów do KSeF

Automatyczna wysyłka dokumentów do Krajowego Systemu e‑Faktur (KSeF) umożliwia samoczynne tworzenie i przekazywanie faktur ustrukturyzowanych z systemu Microsoft Dynamics 365 Business Central do systemu KSeF, bez konieczności ręcznej interwencji użytkownika.

Mechanizm automatycznej wysyłki opiera się na:

- konfiguracji Ustawień KSeF,

- określeniu sposobu przetwarzania dokumentu KSeF,

- wykorzystaniu Kolejki zadań (Job Queue) i standardowego mechanizmu E‑Dokumentów,

- umożliwia zarówno bieżącą wysyłkę dokumentów, jak i wysyłkę zaległą z określonego okresu,

- zapewnia pełną kontrolę nad tym, które dokumenty są wysyłane do KSeF.

### Mechanizm automatycznej wysyłki - architektura logiczna

Automatyczna wysyłka realizowana jest przez dedykowaną kolejkę zadań, która cyklicznie:

- identyfikuje dokumenty KSeF spełniające warunki wysyłki,

- generuje pliki XML w strukturze FA(3),

- wysyła dokumenty do KSeF,

- przetwarza odpowiedzi zwrotne z KSeF (status, numer KSeF, UPO).

Cały proces wykorzystuje standardowy mechanizm E‑Documents w Business Central, rozszerzony o logikę wymaganą przez KSeF w ramach Polskiej Lokalizacji.

### Konfiguracja Job Queue dla wysyłki do KSeF

Do automatycznej wysyłki dokumentów sprzedażowych do KSeF wykorzystywany jest następujący codeunit:

- EXW KSeF Sales Job

Codeunit ten odpowiada za przetwarzanie dokumentów sprzedaży objętych KSeF i może być uruchamiany cyklicznie w ramach standardowej kolejki zadań.

Aby uruchomić automatyczną wysyłkę, należy utworzyć wpis w Kolejce zadań:

Typ obiektu: Codeunit

ID obiektu: EXW KSeF Sales Job

Status: Gotowy

Harmonogram: zgodnie z wymaganiami organizacyjnymi

Job Queue może działać w tle i przetwarzać dokumenty bez udziału użytkownika.

### Zakres dokumentów przetwarzanych przez Job Queue

Zakres dokumentów analizowanych podczas uruchomienia Job Queue zależy od konfiguracji w **Ustawieniach KSeF**.

**→ Ustawienia KSeF**

Jeżeli w Ustawieniach KSeF **nie określono liczby dni wstecz**, Job Queue:

- analizuje dokumenty z okresu **ostatnich 24 godzin**,

- uwzględnia dokumenty wystawione w tym czasie, które spełniają warunki wysyłki.

Zakres ten odpowiada standardowemu scenariuszowi bieżącej, niezwłocznej wysyłki dokumentów do KSeF.

Jeżeli w **Ustawieniach KSeF** określono **liczbę dni wstecz**, Job Queue:

- każdorazowo analizuje dokumenty wystawione od daty uruchomienia kolejki **minus wskazana liczba dni**,

- wysyła wszystkie dokumenty z tego okresu, które:

    - nie zostały jeszcze wysłane do KSeF,

    - nie są oznaczone jako *Pomiń w KSeF*,

    - posiadają status umożliwiający wysyłkę.

Mechanizm ten jest wykorzystywany m.in. w przypadku:

- pracy w trybie offline,

- pierwszego uruchomienia automatycznej wysyłki,

- konieczności wysłania zaległych dokumentów z wcześniejszego okresu.

### Tryb tworzenia faktur KSeF

Pole **Tryb tworzenia faktur KSeF** określa moment utworzenia dokumentu KSeF na podstawie dokumentu sprzedaży.

**→ Ustawienia KSeF**

**→ zakładka KSeF**

Dostępne wartości:

**Automatycznie:**

- dokument KSeF tworzony jest automatycznie w momencie księgowania faktury sprzedaży,

- dokument KSeF powstaje niezależnie od tego, czy zostanie wysłany natychmiast, czy przez Job Queue,

- dalsze przetwarzanie dokumentu (wysyłka / wstrzymanie) zależy od sposobu przetwarzania dokumentu KSeF.

**Twórz ręcznie:**

- dokument KSeF nie jest tworzony automatycznie w momencie księgowania,

- dokument KSeF może zostać:

- utworzony ręcznie przez użytkownika z poziomu zaksięgowanego dokumentu sprzedaży (→ Zaksięgowana faktura sprzedaży → Powiązane → KSeF → Utwórz dokument KSeF)

 lub

- utworzony automatycznie w momencie uruchomienia Job Queue.

**W tym trybie Job Queue pełni podwójną rolę:**

- tworzy dokumenty KSeF dla zaksięgowanych faktur,

- wysyła je do KSeF zgodnie z dalszą konfiguracją.

### Sposób przetwarzania dokumentu KSeF

Pole: **Przetwarzanie dokumentu KSeF**

(dostępne na zaksięgowanych dokumentach sprzedaży po personalizacji widoku)

**Dostępne wartości:**

**Utwórz i wyślij**

- dokument KSeF jest tworzony automatycznie,

- dokument jest automatycznie wysyłany do KSeF,

- Job Queue uwzględnia dokument bez dodatkowych warunków.

**Utwórz i edytuj**

- dokument KSeF jest tworzony automatycznie,

- dokument otrzymuje status **Nowy**,

- przed wysyłką wymagane jest ręczne ustawienie statusu **Gotowy do wysyłki**,

- Job Queue wysyła dokument dopiero po zmianie statusu.

**Pomiń w KSeF**

- dokument nie jest wysyłany do KSeF,

- Job Queue pomija dokument niezależnie od zakresu dat.

Wartość *Pomiń w KSeF* może być ustawiona:

- bezpośrednio na dokumencie,

- na kartotece klienta (działa domyślnie dla wszystkich dokumentów tego klienta).

### Relacja Job Queue i statusów dokumentów

Job Queue przetwarza wyłącznie dokumenty, które:

- mieszczą się w analizowanym zakresie dat,

- mają sposób przetwarzania umożliwiający wysyłkę,

- posiadają odpowiedni status dokumentu KSeF – *Gotowy do wysyłki*

Dokumenty oznaczone jako *Pomiń w KSeF* nie są uwzględniane w procesie automatycznej wysyłki.

### Monitorowanie wysyłki

Statusy dokumentów wysyłanych do KSeF można monitorować na stronie **KSeF – Lista** **faktur**, gdzie dostępne są m.in.:

- status dokumentu,

- numer KSeF,

- informacje o sesji wysyłki,

- informacje o UPO.

## Odbieranie i przetwarzanie dokumentów z KSeF

W module odbierania i przetwarzania dokumentów z KSeF, system umożliwia pobieranie faktur zakupu z KSeF do Business Central po wcześniejszym skonfigurowaniu połączenia.

### Ustawienia połączenia KSeF – odbieranie faktur zakupu

Aby móc pobierać faktury zakupu z KSEF, konieczne jest wcześniejsze skonfigurowanie ustawień połączenia na stronie **Ustawienia połączenia KSEF**. Należy tam wkleić wygenerowany token autoryzacyjny. W sekcji **Odbieranie** należy wskazać, dla którego podmiotu będą pobierane faktury – dla faktur zakupu należy wybrać **Podmiot 2**.

<img src="images/Localization-for-Poland_User-Manual/image178.png" /> 

W polu **Dni początkowej synchronizacji** jest opcja określenia liczby dni, od których ma rozpocząć się synchronizacja w przypadku pierwszego pobrania dokumentów. Umożliwia to określenie, ile dni wstecz system sprawdzi i pobierze faktury z KSEF.

Pole **Rozmiar strony zapytania** określa, ile dokumentów zostanie pobranych i sprawdzonych podczas jednego wywołania API. W przypadku uzupełnienia pola wartością 0 – używana jest domyślna ilość 100.

### Wysłanie zapytania do MF

<img src="images/Localization-for-Poland_User-Manual/image179.png" />

Aby wysłać zapytanie o pobranie faktur z KSeF, należy przejść do strony **Usługa e-dokumentu** i wybrać przycisk **Odbierz**.

<img src="images/Localization-for-Poland_User-Manual/image180.png" />

Alternatywnie, można skorzystać z poziomu menu **E-dokumenty** i wybrać opcję **Pobierz dokumenty KSeF**. W obu przypadkach system rozpocznie proces komunikacji z KSeF i pobierze dostępne dokumenty zgodnie z ustawieniami połączenia oraz zakresem synchronizacji określonym w konfiguracji.

Pobrane dokumenty będą widoczne na stronie **Dokumenty przychodzące**.

<img src="images/Localization-for-Poland_User-Manual/image181.png" />

### Import paczkowy faktur zakupu z KSeF

API KSeF ogranicza liczbę dokumentów zwracanych w pojedynczym zapytaniu. Przy dużej liczbie faktur zakupu przycisk **Odbierz** lub opcja **Pobierz dokumenty KSeF** nie zawsze pobiera wszystkie faktury z danego okresu, a pobranie brakujących dokumentów może wymagać ręcznej zmiany pola **Data/godzina ostatniej synchronizacji odbioru**.

Import paczkowy pobiera z KSeF w postaci paczki wszystkie faktury zakupu z podanego zakresu dat i tworzy z nich e-dokumenty. Zakres dat pojedynczego importu paczkowego może obejmować maksymalnie 90 dni. W przypadku potrzeby pobrania dokumentów z dłuższego okresu należy wykonać kilka importów dla kolejnych zakresów dat.

Ustawienia importu paczkowego znajdują się w sekcji **Odbieranie**.

**→ Ustawienia połączenia KSeF**

Pole **Tryb importu pakietów** określa, czy po pobraniu paczki system od razu przetwarza ją na e-dokumenty (wartość **Pobierz i przetwórz**), czy kończy import na etapie pobrania danych, tak aby dalsze przetwarzanie mogło zostać wykonane przez zewnętrzny proces uruchamiany w kolejce (wartość **Tylko pobierz**). Pole **Data i godzina końcowa importu pakietów** uzupełnia system. Pokazuje ono datę i godzinę, do której zaimportowano faktury ostatnim importem paczkowym.

<img src="images/Localization-for-Poland_User-Manual/image182.png" />

Import paczkowy uruchamia się akcją **Odbierz dokumenty KSeF w pakietach**, dostępną na stronie **E-dokumenty** (karta **Strona główna**), na karcie e-dokumentu (w menu akcji **Pobierz dokumenty KSeF**) oraz na stronie **Usługa e-dokumentu**.

<img src="images/Localization-for-Poland_User-Manual/image183.png" />

Po uruchomieniu akcji w oknie **Importuj pakiet KSeF** należy podać zakres dat w polach **Początkowa data i godzina** i **Końcowa data i godzina**. Jeżeli pole **Końcowa data i godzina** pozostanie puste, system zaimportuje wszystkie faktury dostępne w KSeF od daty i godziny początkowej do momentu wysłania takiego żądania importu.

<img src="images/Localization-for-Poland_User-Manual/image184.png" />

Po zakończeniu importu system wyświetla podsumowanie: liczbę przetworzonych paczek, liczbę faktur w paczkach, liczbę nowych e-dokumentów, liczbę faktur zaimportowanych wcześniej oraz liczbę faktur pominiętych z powodu braku pliku XML. Faktury, które zostały już wcześniej zaimportowane jako e-dokumenty, nie są tworzone ponownie.

<img src="images/Localization-for-Poland_User-Manual/image185.png" />

Każdy import jest rejestrowany na stronie **Importy paczek faktur KSeF** wraz z numerem referencyjnym eksportu, statusem, datami rozpoczęcia i zakończenia oraz zakresem dat, którego dotyczył. Z tej strony można również uruchomić nowy import akcją **Importuj paczkę**, a na karcie **Nawiguj** przejść do powiązanych **E-dokumentów** oraz **Części paczki**.

**→ Importy paczek faktur KSeF**

Utworzone e-dokumenty przetwarza się w taki sam sposób jak dokumenty pobrane przyciskiem **Odbierz**, co jest opisane w sekcji Przetwarzanie faktur zakupu.

### Przetwarzanie faktur zakupu

Po otwarciu wybranego dokumentu z poziomu strony **Dokumenty przychodzące**, użytkownik zostaje przeniesiony bezpośrednio do szczegółowego widoku danego **e-dokumentu**.

W tym miejscu prezentowane są kluczowe **dane nagłówkowe** pochodzące z faktury, takie jak: numer dokumentu, numer dokumentu KSeF, data wystawienia, termin płatności, kwota netto, kwota brutto, kod waluty, numer i nazwa dostawcy oraz **wiersze faktury**.

<img src="images/Localization-for-Poland_User-Manual/image186.png" />

Aby przetworzyć całą fakturę – nagłówek i wiersze, konieczne jest stworzenie mapowań opisu pozycji do odpowiednich kont księgowych poprzez funkcję **Mapuj tekst na konto**.

<img src="images/Localization-for-Poland_User-Manual/image187.png" />

Jeżeli któraś z pozycji na fakturze nie zostanie prawidłowo zmapowana, podczas przetwarzania dokumentu pojawi się błąd widoczny w sekcji **Komunikaty o błędzie**.

<img src="images/Localization-for-Poland_User-Manual/image188.png" />

Następnie należy wybrać opcję **Przetwórz dokument** **ponownie**. Jeśli w trakcie ponownego przetwarzania nie zostaną wykryte żadne błędy, system utworzy fakturę zakupu na podstawie przetworzonego e-dokumentu.

<img src="images/Localization-for-Poland_User-Manual/image189.png" />

Po prawidłowym przetworzeniu dokumentu jego status zostanie automatycznie zmieniony na „**przetworzony**”. W widoku dokumentu pojawi się również **odnośnik do utworzonej faktury zakupu** z uzupełnionymi danymi nagłówkowymi oraz wierszami.

<img src="images/Localization-for-Poland_User-Manual/image190.png" />

### Korekty z wierszami „przed/po” – zachowanie przy imporcie z KSeF

W przypadku importu faktur korygujących z KSeF, które zawierają wiersze typu „przed/po”, sposób utworzenia dokumentu zakupu w systemie różni się od standardowego.

Po przetworzeniu e‑dokumentu:

- dane nagłówka dokumentu są poprawnie uzupełniane,

- natomiast sekcja wierszy dokumentu pozostaje pusta.

Zachowanie to wynika z ograniczeń standardowego mechanizmu Business Central, który nie interpretuje poprawnie wierszy typu „przed/po” i traktuje je jako standardowe wiersze i może błędnie sumować wartości.

W celu uniknięcia niepoprawnych kalkulacji kwot, zaburzenia wartości dokumentu, w rozwiązaniu zastosowano mechanizm polegający na pominięciu wierszy przy tworzeniu dokumentu zakupu.

**Uwagi**

- Brak wierszy nie oznacza błędu importu dokumentu.

- Dane dokumentu dostępne są w strukturze KSeF (XML).

- W przypadku konieczności dalszego przetwarzania dokumentu w BC, wiersze należy wprowadzić manualnie posiłkując się przy tym wizualizacją faktury z KSeF.

### Utworzenie nagłówka faktury zakupu

Aby utworzyć tylko nagłówek faktury zakupu bez wierszy, należy na e-dokumencie wybrać opcję **Utwórz nagłówek dokumentu zakupu**. Po jej kliknięciu pojawi się możliwość wyboru typu dokumentu – **faktura zakupu**, **zamówienie zakupu** lub **korekta faktury zakupu**. Po zatwierdzeniu wyboru utworzony zostanie dokument z uzupełnionymi danymi nagłówkowymi.

<img src="images/Localization-for-Poland_User-Manual/image191.png" />

<img src="images/Localization-for-Poland_User-Manual/image192.png" />  

### Automatyczne tworzenie nagłówków dokumentów zakupu

W przypadku dużych wolumenów dokumentów przychodzących, ręczne tworzenie nagłówka dla każdego dokumentu staje się nieefektywne. W celu automatyzacji tego procesu na stronie **Ustawienia KSeF** należy określić sposób przetwarzania importowanych dokumentów:

<img src="images/Localization-for-Poland_User-Manual/image193.png" />

Dostępne są następujące opcje w polu Przetwarzanie:

- **Ręcznie** - dla każdego zaimportowanego dokumentu użytkownik samodzielnie utworzy dokument zakupu.

- **Wszystkie dokumenty** - dla wszystkich importowanych dokumentów będautomatycznie tworzone nagłówki dokumentów zakupu.

- **Według ustawień dostawcy** - sposób przetwarzania dokumentów będzie zależał od konfiguracji określonej na kartotece poszczególnych dostawców.

Jeżeli automatyczne tworzenie dokumentów zakupu ma odbywać się wyłącznie dla wybranych dostawców, należy wybrać opcję **Według ustawień dostawcy**, a następnie na kartotece danego dostawcy ustawić wartość **Automatycznie** w polu **Utwórz nagłówki KSeF**:

<img src="images/Localization-for-Poland_User-Manual/image194.png" />

W celu automatycznego utworzenia nagłówków zakupu dla dokumentów, które zostały już zaimportowane, należy na stronie **E-dokumenty** wybrać akcję **Utwórz dokument zakupu.**

Nagłówki dokumentów zakupu są tworzone zgodnie z powyższymi ustawieniami, jeżeli na stronie **Usługa e-dokumentu** w polu **Automatyczne przetwarzanie** wybrano wartość **No**. Przy wartości **Yes** system tworzy dokument zakupu z każdego e-dokumentu, którego dane rozpozna i którego wiersze zmapuje, niezależnie od ustawienia na stronie **Ustawienia KSeF** i na kartotece dostawcy.

### Wizualizacja faktury KSeF

Na e-dokumencie dostępna jest opcja **Podgląd**, która umożliwia wizualizację faktury KSeF na podstawie danych z faktury ustrukturyzowanej XML. Dodatkowo użytkownik ma możliwość wyświetlenia pliku XML.

<img src="images/Localization-for-Poland_User-Manual/image195.png" /> 

### Podgląd dokumentu KSeF na fakturze zakupu

Podgląd PDF dokumentu KSeF jest również dostępny z poziomu strony faktury zakupu. Aby go otworzyć, przejdź do sekcji „Przygotuj” i wybierz opcję „Podgląd dokumentu KSeF”.

<img src="images/Localization-for-Poland_User-Manual/image196.png" />

### Podgląd dokumentu KSeF na zaksięgowanej fakturze zakupu

Na stronie zaksięgowanej faktury zakupu przejdź do sekcji „Faktura” i wybierz opcję „Podgląd dokumentu KSeF”.

<img src="images/Localization-for-Poland_User-Manual/image197.png" />

### Monitorowanie importu dokumentów KSeF

W celu zwiększenia niezawodności procesu synchronizacji dokumentów z KSeF oraz ułatwienia diagnostyki potencjalnych problemów z importem dokumentów, dostępny jest mechanizm logowania i weryfikacji synchronizacji.

#### ***Włączenie logowania importu KSeF***

**→ Ustawienia KSeF**

Aby włączyć funkcję logowania pobierania z KSeF, należy przejść do strony Ustawienia KSeF i w polu: "Log importu E-Dokumentów" ustawić wartość na Prawda. Po włączeniu tej opcji system rejestruje szczegółowe informacje dotyczące procesu pobierania dokumentów z KSeF.

<img src="images/Localization-for-Poland_User-Manual/image198.png" />

#### ***Logi KSeF***

Na stronie Logi KSeF można śledzić i analizować przebieg synchronizacji dokumentów.

<img src="images/Localization-for-Poland_User-Manual/image199.png" />

Dla każdej operacji rejestrowane są między innymi:

- data i godzina operacji,

- identyfikator użytkownika,

- numer KSeF dokumentu,

- nazwa przetwarzanego pliku,

- komunikaty informacyjne,

- informacje o błędach występujących podczas importu.

- rejestrowane zdarzenia.

W dzienniku zapisywane są następujące zdarzenia:

- data i czas rozpoczęcia procesu synchronizacji,

- liczba przetworzonych metadanych faktur,

- pomyślne pobranie dokumentu,

- błąd pobrania dokumentu,

- błąd przetwarzania metadanych,

- błąd odczytu numeru KSeF,

- błędy autoryzacji lub tokenu dostępowego,

- informacja o dokumencie z numerem KSeF, który już istnieje w systemie.

Przykładowe komunikaty w dzienniku:

- „Rozpoczęcie procesu odbioru dokumentów KSeF od %1 do %2”.

- „Przetworzono %1 metadanych faktur”.

- „Nie udało się pobrać faktury o numerze KSeF”.

- „Dokument o tym samym numerze KSeF już istnieje w systemie”.

### Automatyzacja cyklicznego importu dokumentów KSeF

W przypadku firm przetwarzających dużą liczbę dokumentów zakupowych, ręczny import dokumentów z KSeF może być niewystarczający. W takich scenariuszach dostępny jest mechanizm automatycznego, cyklicznego importu dokumentów KSeF realizowany za pomocą Kolejki zadań.

Automatyczny import umożliwia okresowe sprawdzanie systemu KSeF oraz pobieranie dokumentów przychodzących bez udziału użytkownika. Proces ten może być zaplanowany do uruchamiania w określonych odstępach czasu, w tym również poza godzinami pracy użytkowników systemu.

Do automatyzacji importu dokumentów zakupowych z KSeF wykorzystywany jest następujący codeunit:

- Codeunit 72271608 – EXW KSeF Purchase Job

Codeunit ten jest przeznaczony do uruchamiania w ramach Kolejki zadań i odpowiada za:

- komunikację z systemem KSeF w zakresie dokumentów przychodzących,

- pobieranie dostępnych dokumentów KSeF,

- rejestrację pobranych dokumentów w standardowym mechanizmie E‑Documents w Business Central.

Aby skonfigurować cykliczny import dokumentów KSeF, należy:

**→ Kolejka zadań**

Utworzyć nowy wpis:

- Typ obiektu: Codeunit

- ID obiektu: 72271608 (EXW KSeF Purchase Job)

- Status: Gotowy

- Harmonogram: zgodnie z wymaganiami organizacyjnymi (np. cyklicznie)

Po uruchomieniu wpisu Kolejki zadań system będzie automatycznie pobierał dokumenty zakupowe z KSeF zgodnie z konfiguracją połączenia oraz zakresem synchronizacji określonym w ustawieniach.

### Podmiot 3 - identyfikator wewnętrzny

Pole Partner 3 - identyfikator wewnętrzny na karcie klienta służy do przechowywania wewnętrznego identyfikatora klienta.

Wartość z tego pola jest przenoszona do struktury NSEI, do sekcji \<Podmiot3\>.

<img src="images/Localization-for-Poland_User-Manual/image200.png" />

### Nieprawidłowe aktywne sesje

Aktywne sesje oznaczone jako wysłane, ale nieprzetworzone.

W niektórych przypadkach poszczególne sesje pozostają w stanie „aktywne” i nie są przetwarzane w KSeF:

liczba dokumentów = 0

dokumenty zakończone sukcesem = 0

dokumenty z błędem = 0

Sesje te są błędnie oznaczane statusem „Wysłane”, mimo że żadne dokumenty nie zostały przetworzone ani przekazane do KSeF. W rezultacie wyglądają na „zablokowane” w systemie i nie są przekazywane do KSeF. Wskazuje to na lukę w obsłudze sesji, gdzie puste lub nieprzetworzone sesje nie są poprawnie kończone ani zamykane.

#### ***Nieprawidłowy status faktury (Wysłane zamiast Błąd)***

Niektóre faktury mają status „Wysłane”, mimo że nie zostały poprawnie przetworzone przez KSeF i system nie otrzymał informacji o błędzie.

W przypadku problemów z dalszym przetwarzaniem, na stronie listy sesji dodano akcję „Zamknij sesję”.

# Polska Lokalizacja – rozszerzenie

Dokument Polska Funkcjonalność Microsoft Dynamics 365 Business Central to instrukcja, która przedstawia rozwiązania dostosowujące system Microsoft Dynamics 365 Business Central do standardów polskiego prawa. Dokument ma na celu wskazanie listy udogodnień lub dostosowań systemu wraz z ustawieniami i obsługą danych funkcjonalności. Wiele z nich powstało na bazie wieloletniego doświadczenia we wdrażaniu i serwisowaniu systemu Business Central.

## Obsługa księgi głównej

### Zestawienie obrotów i sald (Nabywcy, Dostawcy)

Funkcjonalność umożliwia wygenerowanie raportów ustawowych (art. 18 Ustawy o Rachunkowości), które należy obowiązkowo przygotowywać na koniec każdego okresu sprawozdawczego, nie rzadziej niż na koniec miesiąca. Raporty zawierają informacje o saldzie początkowym, obrotach okresu, obrotach narastająco od początku okresu finansowego oraz saldzie na dzień sporządzania raportu, dla wszystkich kont nabywców oraz dostawców. Dodatkowo raporty mogą być generowane w języku angielskim i z opisami kont w obcym języku.

Raporty działają na podobnych zasadach – stanowią zestawienie obrotów i sald dla wybranej grupy kont oraz dla wybranego w polu Filtr daty zakresu dat.

**→ Zestawienie obrotów i sald Nabywców**

<img src="images/Localization-for-Poland_User-Manual/image201.png" />

Filtr „**Grupa księgowa nabywcy**” w zakładce „Filtr: **Nabywca**” odnosi się do grup księgowych nabywców przypisanych na ich kartotekach.

Z kolei filtr **„Kod”** w zakładce **„Filtr: Grupa księgowa nabywcy”** dotyczy zapisów powiązanych z konkretną grupą księgową nabywcy.

Oznacza to, że jeżeli zostanie użyty pierwszy filtr, a nabywca ma przypisaną grupę księgową **KRAJ**, lecz w systemie istnieją również zapisy z innymi grupami księgowymi — w raporcie zostaną uwzględnione **wszystkie zapisy nabywcy**.

Natomiast jeśli zostanie użyty drugi filtr, wówczas w raporcie zostaną wyświetlone **wyłącznie zapisy przypisane do grupy KRAJ** (czyli nie wszystkie zapisy danego nabywcy).

<img src="images/Localization-for-Poland_User-Manual/image202.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

**→ Zestawienie obrotów i sald dostawców gg**

<img src="images/Localization-for-Poland_User-Manual/image203.png" />

Filtr **„Grupa księgowa dostawcy”** w zakładce **„Filtr: Dostawca”** odnosi się do grup księgowych dostawców przypisanych na ich kartotekach.

Z kolei filtr **„Kod”** w zakładce **„Filtr: Grupa księgowa dostawcy”** dotyczy zapisów powiązanych z konkretną grupą księgową dostawcy.

Oznacza to, że jeżeli zostanie użyty pierwszy filtr, a dostawca ma przypisaną grupę księgową **KRAJ**, lecz w systemie istnieją również zapisy z innymi grupami księgowymi — w raporcie zostaną uwzględnione **wszystkie zapisy**.

Natomiast jeśli zostanie użyty drugi filtr, wówczas w raporcie zostaną wyświetlone **wyłącznie zapisy przypisane do grupy KRAJ** (czyli nie wszystkie zapisy danego dostawcy).

<img src="images/Localization-for-Poland_User-Manual/image204.png" alt="Obraz zawierający tekst, numer, Równolegle, zrzut ekranu Opis wygenerowany automatycznie" />

### Import kursów walut z NBP

Aby usprawnić i ułatwić użytkownikom systemu Microsoft Dynamics 365 Business Central procesowanie dokumentów zawierających kwoty w obcych walutach stworzona została funkcjonalność importu kursów walut z Narodowego Banku Polskiego. Dzięki temu użytkownik nie traci czasu na ręczne wprowadzanie aktualnego kursu dla danej waluty w określonych dokumentach.

Użytkownik posiada możliwość zaimportowania kursów dla wszystkich walut zdefiniowanych w systemie. Zarówno na bieżący dzień, jak i dla poprzedniego tygodnia, miesiąca, roku, lub od konkretnego dnia.

**→ Waluty**

W oknie pojawiają się wszystkie wprowadzone do systemu waluty.

- Aby zobaczyć szczegóły dotyczące danej waluty, należy zaznaczyć wybraną (kliknąć w wiersz danej waluty) i na wstążce wybrać opcję ***Widok***. Aby edytować – opcję ***Edytuj***, lub też w kartotece waluty kliknąć w ikonę ołówka, który wprowadza opcję edycji.

<img src="images/Localization-for-Poland_User-Manual/image205.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

- W kartotekach walut można znaleźć ich opis, kody, numery kont zysków i strat zrealizowanych i niezrealizowanych, dokładność zaokrągleń i wiele innych informacji.

<img src="images/Localization-for-Poland_User-Manual/image206.png" alt="Obraz zawierający tekst, linia, numer, zrzut ekranu Opis wygenerowany automatycznie" />

- Aby zobaczyć historię kursów wymiany dla danej waluty, należy zaznaczyć linię wybranej waluty (ustawić się na niej kursorem) i na wstążce w opcji ***Strona główna*** wybrać ***Kursy wymiany***. Następnie, sortując je malejąco, otrzymamy listę kursów dla wybranej waluty od bieżącego dnia do najstarszych.

<img src="images/Localization-for-Poland_User-Manual/image207.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image208.png" alt="Obraz zawierający tekst, numer, Równolegle, zrzut ekranu Opis wygenerowany automatycznie" />

- Jeżeli w systemie nie mamy aktualnej listy kursów wymiany walut, możemy ją zaktualizować, wybierając na wstążce opcję Serwis kursów wymiany walut lub ‘…’ i uruchamiając funkcję ***Zaktualizuj kurs wymiany (NBP)***.

<img src="images/Localization-for-Poland_User-Manual/image209.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

- W kolejnym kroku należy wybrać z jakiego przedziału czasu system ma pobrać kursy walut ze strony Narodowego Banku Polskiego – czy ma to być dla bieżącego dnia, ostatniego tygodnia, miesiąca, roku, czy też od danej daty do dnia bieżącego.

<img src="images/Localization-for-Poland_User-Manual/image210.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

- Po zakończonej operacji system poinformuje nas w komunikacie, że import kursów został zakończony.

Możliwe jest też skonfigurowanie kolejki zleceń, która będzie automatycznie aktualizowała kursy walut z dziś na podstawie danych NBP. W tym celu można wykorzystać dedykowany codeunit 72271786 - EXW EX Imp. Curr. Exch. Rates.

<img src="images/Localization-for-Poland_User-Manual/image211.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Opis wygenerowany automatycznie" />

### Roczny plan amortyzacji

Zgodnie z Ustawą o rachunkowości wartość początkową środków trwałych zmniejszają odpisy amortyzacyjne lub umorzeniowe dokonywane w celu uwzględnienia utraty ich wartości, na skutek używania lub upływu czasu.

W celu zaplanowania odpisów amortyzacyjnych na dany rok, jest możliwość wygenerowania rocznego planu amortyzacji. Jest to raport, który uruchamia się na środkach trwałych. Jeśli wskażemy rok, to system policzy jaka będzie amortyzacja w poszczególnych miesiącach dla wyfiltrowanych środków trwałych.

W celu uruchomienia raportu należy wyszukać ***Roczny plan amortyzacji***.

**→ Roczny plan amortyzacji**

W ustawieniach przed wygenerowaniem raportu należy podać rok, którego raport ma dotyczyć. Dodatkowo, w zakładce ***Filtr: Środek trwały*** możemy użyć odpowiednich filtrów do personalizacji raportu. M. in. możemy wygenerować plan amortyzacji dla jednego lub kilku Środków trwałych – filtrując po ich numerze i oddzielając poszczególne numery pionową kreską.

<img src="images/Localization-for-Poland_User-Manual/image212.png" alt="A screenshot of a computer Description automatically generated" />

<img src="images/Localization-for-Poland_User-Manual/image213.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

## VAT – obsługa i sprawozdawczość

### Weryfikacja statusu VAT

Weryfikacji statusu VAT dokonuje się dla danego dostawcy lub nabywcy z poziomu jego kartoteki.

**→ Dostawcy → Kartoteka dostawcy**

Aktualny status, jaki posiada dostawca w księgach jednostki, można sprawdzić w zakładce Fakturowanie, gdzie zostały dodane dwa pola: ***Status VAT*** oraz ***Data statusu VAT***. Wskazują one jaki jest status VAT danego dostawcy na dzień weryfikacji.

<img src="images/Localization-for-Poland_User-Manual/image214.png" alt="A screenshot of a computer Description automatically generated" />

Aby sprawdzić lub zaktualizować status VAT należy wybrać ze wstążki ***Strona główna*** zakładkę ***Zweryfikuj status VAT***.

Status VAT i data zostaną zaktualizowane. Wybierając trzy kropki w linii ***Status VAT*** zostanie wyświetlona lista ostatnich weryfikacji.

Funkcjonalność weryfikacji statusu VAT dostępna jest również z poziomu faktury zakupu i/lub sprzedaży.

Możliwe jest skonfigurowanie kolejki zleceń opartej na codeunit ***EXW EX VAT Status Verify*** ***Vend.*** która na podstawie ustawień automatycznie będzie weryfikowała kartoteki dostawców:

<img src="images/Localization-for-Poland_User-Manual/image215.png" alt="Obraz zawierający tekst, numer, linia, Czcionka Opis wygenerowany automatycznie" />

Analogicznie można weryfikować konta bankowe nabywców. Nie ma tam jednak możliwości automatyzacji tego procesu poprzez kolejki.

### Weryfikacja konta bankowego (Biała lista)

Użytkownikom Business Central została udostępniona możliwość weryfikacji kont bankowych dostawców i nabywców zgodnie z wykazem prowadzonym przez Krajową Administrację Skarbową.

W celu przeprowadzenia weryfikacji należy przejść na kartotekę dostawcy, następnie wejść do zakładki Konta bankowe.

**→ Dostawcy → Kartoteka dostawcy→ Konta bankowe → Kartoteka konta bankowego**

W celu uruchomienia należy wybrać funkcję ***Weryfikuj konto bankowe***.

<img src="images/Localization-for-Poland_User-Manual/image216.png" alt="Obraz zawierający tekst, Czcionka, numer, oprogramowanie Opis wygenerowany automatycznie" />

W polu ***Ostatnia data weryfikacji*** podpowie się aktualna data, a w polu ***Ostatni stan*** pojawi się stan weryfikacji. Podstawowym statusem jest Niezweryfikowane, natomiast po przeprowadzonej weryfikacji może się zmienić na Zgłoszone, Niezgłoszone lub Nie dotyczy w zależności od wyniku weryfikacji.

Użytkownik może sprawdzić historię weryfikacji konta bankowego otwierając ***Rejestr weryfikacji rachunku bankowego***. Wyświetli się lista przeprowadzonych akcji wraz z ich datą i stanem.

<img src="images/Localization-for-Poland_User-Manual/image217.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka Opis wygenerowany automatycznie" />

Podobnie do rozwiązania weryfikacji statusu VAT dostawcy i tutaj istnieje możliwość ustawienia kolejki zleceń, której zadaniem będzie automatyczna weryfikacja statusu konta bankowego dostawców. Kiedy i w jakich odstępach czasu będzie się to odbywało zależy od ustawień na kartotece. Codeunit za to odpowiedzialny to EXW EX VTR Verify Vend. Bank.

<img src="images/Localization-for-Poland_User-Manual/image218.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Opis wygenerowany automatycznie" />

Analogicznie można weryfikować konta bankowe nabywców. Nie ma tam jednak możliwości automatyzacji tego procesu.

### Deklaracja VAT EU

W wersji rozszerzonej Polskiej Lokalizacji dostępna jest funkcjonalność obsługi deklaracji VAT‑UE. Deklaracja ta jest obowiązkowa dla przedsiębiorców dokonujących transakcji wewnątrzwspólnotowych. Funkcjonalność umożliwia:

- przygotowanie deklaracji VAT‑UE na podstawie zapisów VAT,

- analizę transakcji w podziale na kraje,

- eksport deklaracji do pliku XML.

#### ***Konfiguracja***

Przed wygenerowaniem deklaracji konieczne jest skonfigurowanie owej funkcjonalności poprzez ustawienie serii numeracji oraz wskazanie, które grupy księgowe mają być zawierane w deklaracji.

Pierwszym krokiem jest przejście na ***Ustawienia zakupu i zobowiązań*** i przypisanie odpowiedniej serii numeracji. Jeżeli odpowiednia seria nie istnieje, należy ją utworzyć.

**→ Ustawienia zakupu i zobowiązań→ Numeracja → Seria num. deklaracji VAT UE**

<img src="images/Localization-for-Poland_User-Manual/image219.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, numer Opis wygenerowany automatycznie" />

W kolejnym kroku należy przejść do ***Ustawień księgowych VAT***, gdzie użytkownik powinien wskazać, dla których kombinacji ***Gosp. grup księgowych VAT*** i ***Tow. grup księgowych VAT*** zapisy mają wskakiwać do tabeli sprzedaży (***Sprzedaż EU***), zakupu (***Zakup EU***) lub usług (***Usługi EU***) w deklaracji VAT-EU.

**→ Ustawienia księgowe VAT**

<img src="images/Localization-for-Poland_User-Manual/image220.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, diagram Opis wygenerowany automatycznie" />

#### ***Uwzględnianie transakcji w deklaracji VAT-UE***

Uwzględnienie transakcji w deklaracji VAT‑UE zależy nie tylko od konfiguracji grup VAT, ale również od danych kontrahenta. W szczególności transakcje z kodem kraju (np. GB) mogą być widoczne w zapisach VAT, jednak ich ujęcie w deklaracji VAT‑UE zależy od pola Kod kraju/regionu UE.

Jeśli pole Kod kraju/regionu UE jest uzupełnione, wówczas transakcja może zostać uwzględniona w deklaracji VAT‑UE. Jeśli pole pozostaje puste, to transakcja nie zostanie uwzględniona w deklaracji VAT‑UE.

Mechanizm ten jest zgodny z zasadami raportowania VAT‑UE oraz weryfikacją numerów VAT w systemie VIES.

#### ***Generowanie deklaracji VAT EU***

Aby wygenerować deklarację VAT EU należy za pomocą wyszukiwarki przejść do strony ***Deklaracja VAT EU***.

**→ Deklaracja VAT EU**

<img src="images/Localization-for-Poland_User-Manual/image221.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, linia Opis wygenerowany automatycznie" />

Na deklaracji należy wybrać w jaki sposób ma zostać wygenerowana deklaracja:

- **Typ handlowy** - czy przygotowujemy deklarację dla zakupu, sprzedaży czy dla całości

- **Typ deklaracji** - do wyboru jest standardowa deklaracja lub korekta

- **Okres deklaracji** - deklaracja może zostać wygenerowana dla miesiąca lub dla kwartału

- **Nr okresu** - należy określić numer okresu, dla którego zostanie utworzona deklaracja

- **Rok** - określa rok danych branych do deklaracji

<img src="images/Localization-for-Poland_User-Manual/image221.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, linia Opis wygenerowany automatycznie" />

Po wstępnej konfiguracji deklaracji należy wybrać ***Akcje -\> Sugeruj wiersze deklaracji.***

<img src="images/Localization-for-Poland_User-Manual/image222.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

System pobierze dane z zapisów VAT dla wskazanego okresu oraz przypisze je do odpowiednich pozycji deklaracji. Dane prezentowane są w podziale na kraje, co umożliwia ich weryfikację przed wysyłką.

<img src="images/Localization-for-Poland_User-Manual/image223.png" alt="A screenshot of a computer Description automatically generated" />

Po sprawdzeniu poprawności danych należy zwolnić dokument za pomocą ***Zwolnij*** z zakładki Akcje i wygenerować plik XML przy użyciu funkcji ***Wygeneruj*** ***plik XML***.

System umożliwia eksport:

- deklaracji VAT‑UE,

- deklaracji korygujących VAT‑UEK.

Wygenerowany plik XML jest zgodny z obowiązującą strukturą raportowania i może zostać przekazany do odpowiednich systemów raportowania.

### Generowanie pliku XML dla korekty deklaracji VAT-UE

W ramach rozszerzenia funkcjonalności deklaracji VAT-UE istnieje możliwość generowania pliku XML dla deklaracji typu Korekta.

#### ***Opis działania***

Na stronie Nagłówek deklaracji VAT UE po wybraniu w polu Typ deklaracji wartości Korekta użytkownik może wygenerować plik XML za pomocą akcji Wygeneruj plik XML dostępnej w menu Akcje.

Wygenerowany plik XML jest zgodny z wymaganiami dla korekt deklaracji VAT-UE i może zostać wykorzystany do elektronicznego złożenia korekty.

<img src="images/Localization-for-Poland_User-Manual/image224.png" />

#### ***Dodatkowe pola w wierszach deklaracji***

W celu prawidłowego prezentowania wartości korygowanych dostępne są dwie dodatkowe kolumny w sekcjach Dostawa towarów oraz Zakup towarów:

**Kwota (PLN) Przed** - prezentuje wartość transakcji wykazaną w deklaracji przed dokonaniem korekty.

**Handel 3-stronny UE Przed -** wskazuje, czy dana pozycja była oznaczona jako transakcja w ramach handlu trójstronnego UE przed dokonaniem korekty.

<img src="images/Localization-for-Poland_User-Manual/image225.png" />

Te pola umożiwiają użytkownikowi sprawdzenie korekty deklaracji VAT-UE i porównanie wartości pierwotnych z wartościami aktualnymi prezentowanymi w kolumnach Kwota (PLN) oraz Handel 3-stronny UE.

## Obsługa należności i zobowiązań

### Pobieranie danych z bazy REGON – kartoteki kontaktów, nabywców, dostawcóworaz kontrahentów incydentalnych

Jest to funkcjonalność, która ułatwia zakładanie nowych oraz aktualizacje istniejących już kartotek kontaktów, nabywców, dostawców oraz kontrahentów incydentalnych.

#### ***Nabywcy i dostawcy***

Po utworzeniu nowego nabywcy lub dostawcy, albo w celu aktualizacji istniejącego, należy uzupełnić numer NIP w zakładce **Fakturowanie** na kartotece danego kontrahenta, a następnie przejść do funkcji w zakładce **Strona** **główna** na wstążce na górze, gdzie wybieramy akcję **Pobierz dane z bazy REGON**.

<img src="images/Localization-for-Poland_User-Manual/image226.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

Na ekranie pojawia się nowe okno z danymi adresowymi rozpoznanego dostawcy lub nabywcy. Po akceptacji przyciskiem ***OK*** system zapyta, czy zaktualizować dane nabywcy/dostawcy. Po ponownym zatwierdzeniu system zaktualizuje kartotekę kontrahenta danymi pobranymi z serwisu REGON.

<img src="images/Localization-for-Poland_User-Manual/image227.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka Opis wygenerowany automatycznie" />

#### ***Kontrahenci incydentalni***

Funkcjonalność pobierania danych z bazy REGON dostępna jest z poziomu listy **kontrahentów incydentalnych**, po uzupełnieniu numeru NIP i wybraniu opcji **Pobierz dane z bazy REGON**. Zapisywanie i aktualizacja danych odbywają się tak samo, jak w przypadku dostawców i nabywców.

#### ***Kontakty***

Po utworzeniu nowego kontaktu albo w celu aktualizacji istniejącego należy uzupełnić numer NIP w sekcji **Handel zagraniczny** na kartotece kontaktu, a następnie na wstążce na górze w zakładce **Strona** **główna** wybrać akcję **Pobierz dane z bazy REGON**. Zapisywanie i aktualizacja danych odbywają się tak samo, jak w przypadku dostawców i nabywców.

### ***Przeksięgowanie zapisu zobowiązania na innego dostawcę***

Funkcjonalność umożliwia wskazanie na fakturze zakupu płatnika dokonującego rozliczenia z dostawcą towaru/usługi, na którego zostanie przeksięgowany zapis rozrachunku. Dzięki temu można śledzić rozrachunki w historii transakcji pierwotnego dostawcy oraz zapisywać do rejestru VAT informacje wymagane przez ustawę VAT, zaś zobowiązanie automatycznie przeksięgowywać na kartotekę innego dostawcy, w szczególności pracownika. Dzięki tej funkcjonalności można zautomatyzować proces rozliczania zaliczek z pracownikami w zakresie przeksięgowań rozrachunków – nie ma wówczas potrzeby generowania dodatkowych poleceń księgowania.

**→ Faktura zakupu** 

Podczas księgowania faktury zakupu od dostawcy, w zakładce ‘Ogólne’ należy zidentyfikować dodatkowe pole:

- ***Przeksięguj na dostawcę*** - wybieramy z listy zdefiniowanego dostawcę/kartotekę pracownika, na którego ma zostać zaksięgowany zapis rachunku; ewentualnie tworzymy nową kartotekę pracownika jako dostawcy (przy rozliczaniu zaliczek);

Wraz z zaksięgowaniem faktury zobowiązanie zostanie przeksięgowane na konto kontrahenta (pracownika), natomiast na pierwotnym dostawcy rozrachunki zostaną automatycznie rozliczone i jego dane będą figurowały w rejestrze VAT.

### Generowanie raportów Intrastat

Funkcjonalność umożliwia tworzenie raportów Intrastat zgodnych z obowiązującymi w Polsce przepisami prawa, określonymi przez Główny Urząd Statystyczny oraz służby celne.

Raporty te służą do przekazywania danych statystycznych o obrocie towarowym pomiędzy Polską a innymi państwami członkowskimi Unii Europejskiej.

Funkcja dostosowuje standard systemu Business Central do przepisów obowiązujących w Polsce.

W celu odpowiedniej konfiguracji systemu należy w pierwszej kolejności wykonać ustawienia standardowego rozwiązania Intrastat od Microsoft (instrukcja dostępna pod tym linkiem: [Set up Intrastat reporting - Business Central \| Microsoft Learn](https://learn.microsoft.com/pl-pl/dynamics365/business-central/finance-how-setup-report-intrastat)) oraz na stronie Ustawienia raportu Intrastat uzupełnić Kod urzędu celnego. Następnie należy wejść na stronę **Konfiguracja raportów VAT** i dodać nowy wiersz wskazując ***Typ raportu VAT***: “Raport Intrastat” oraz ***Identyfikator jednostki kodu zawartości***: “72271900 EXW PLX Intrastat Export”.

**→ Konfiguracja raportów VAT**

<img src="images/Localization-for-Poland_User-Manual/image228.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

Po przygotowaniu raportu za wybrany okres, należy wybrać na nim **Utwórz plik**, a następnie wskazać dane potrzebne do poprawnego wygenerowania pliku, tj. typ deklaracji, kod urzędu skarbowego oraz dane kontaktowe osoby generującej dokument.

<img src="images/Localization-for-Poland_User-Manual/image229.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

Po wybraniu OK, plik zostanie pobrany na urządzenie użytkownika.
