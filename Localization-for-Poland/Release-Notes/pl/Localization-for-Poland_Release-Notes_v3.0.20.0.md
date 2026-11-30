# Polska Lokalizacja – Informacje o wydaniu 3.0.20.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.20.0 – 6 lipca 2026](#wersja-30200--6-lipca-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.20.0 – 6 lipca 2026

To wydanie wprowadza zmiany w obszarze przetwarzania KSeF, obsługi faktur korygujących sprzedaży, raportowania JPK oraz rozliczania różnic kursowych. Zakres obejmuje zarówno nowe funkcjonalności, jak i poprawki dotychczasowego działania.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywacja funkcjonalności KSeF w Business Central

- Włączona opcja Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **KSeF – automatyczne tworzenie nagłówków dokumentów zakupu z dokumentów przychodzących**

  Dodano możliwość automatycznego tworzenia nagłówków dokumentów zakupu na podstawie dokumentów przychodzących z KSeF.

  Na stronie Ustawienia KSeF dodano nowe pole określające sposób przetwarzania dokumentów przychodzących z trzema wariantami działania:

  - Ręcznie – bez automatycznego tworzenia dokumentów

  - Wszystkie – automatyczne przetwarzanie wszystkich dokumentów przychodzących

  - Według ustawień dostawcy – automatyczne przetwarzanie wyłącznie dla dostawców objętych odpowiednią konfiguracją na kartotece dostawcy

  Na kartotece dostawcy dodano pole pozwalające określić, czy nagłówki dokumentów mają być tworzone ręcznie, czy automatycznie. Automatyczne tworzenie jest uruchamiane po zmianie statusu e-dokumentu na W toku. Dodano również nową akcję na liście e-dokumentów, która umożliwia ręczne utworzenie dokumentów zakupu.

- **Faktury korygujące sprzedaży – nowe typy korekt i obsługa rabatu zagregowanego**

  Dodano dwa nowe typy korekt w konfiguracji powodów korekt sprzedaży:

  - rabat zagregowany

  - inny zakres danych dokumentu, poza scenariuszem KSeF 2K

  Dotychczasowy typ korekty dotyczący danych dokumentu został przemianowany tak, aby jednoznacznie wskazywał korektę danych nabywcy w scenariuszu KSeF 2K.

  W ustawieniach ogólnych księgowania dodano nowe pole służące do wskazania konta używanego dla faktur korygujących dotyczących rabatu. Pole jest dostępne zarówno na liście, jak i na karcie ustawień.

  Dla korekt typu rabat zagregowany wiersze faktury korygującej są łączone według konta K/G oraz grupy księgowej VAT. Wybór konta księgowania odbywa się w następującej kolejności:

  1.  konto faktury korygującej dla rabatu

  2.  konto faktury korygującej z cennika sprzedaży

  3.  standardowe konto faktury korygującej sprzedaży

  Dla tego typu korekty nie są tworzone wiersze „przed/po”. Rozszerzono również walidację oraz obsługę komunikatów błędów dla zbiorczych korekt sprzedaży, aby rabat zagregowany był traktowany jako obsługiwany scenariusz.

- **Różnice kursowe – podgląd księgowania**

  W raporcie różnic kursowych dodano opcję Podgląd księgowania. Po jej wybraniu system uruchamia podgląd księgowania i pokazuje wynik bez tworzenia zapisów księgowych.

- **KSeF – obsługa korekt opisowych w fakturach korygujących sprzedaży**

  Dodano obsługę korekt, które dotyczą wyłącznie danych nagłówka i nie powodują zmiany wartości dokumentu. Umożliwia to wystawianie faktur korygujących dla zmian takich jak daty lub oznaczenia, bez konieczności dodawania wierszy dokumentu.

  Taka korekta może zostać zaksięgowana jako faktura korygująca o zerowej wartości. Po wybraniu tego typu korekty istniejące wiersze są usuwane, a do pliku XML trafiają wyłącznie wartości końcowe po korekcie.

- **KSeF – dodatkowe usprawnienia w zakresie przetwarzania i integracji**

  Wprowadzono również dodatkowe zmiany związane z KSeF:

  - zaktualizowano logikę przypisywania Podmiotu 3 dla klientów korzystających z roli Partner 3 KSeF wraz z konfiguracją jednostki samorządu terytorialnego lub grupy VAT

  - dodano publiczne procedury służące do pobierania UPO oraz zamykania sesji

  - zabezpieczono generowanie kodu QR II przez sprawdzenie dostępności interfejsu użytkownika

  - rozszerzono walidację typów korekt, aby prawidłowo obsługiwała także scenariusz obejmujący inny zakres danych dokumentu

- **JPK – usprawnienia techniczne przetwarzania**

  Wprowadzono usprawnienia techniczne w obszarze JPK:

  - pola liczbowe używane w wybranych procedurach obsługują teraz większe wartości, co zapobiega przepełnieniu podczas przetwarzania

  - zabezpieczono odczyt wymiaru VDEK w scenariuszach, w których brakuje powiązania pomiędzy VAT a kontem księgowym

#### Poprawki błędów

- **KSeF – prawidłowa obsługa kodu kraju dla transakcji spoza UE**

  Poprawiono sposób wyznaczania wartości KodKraju w pliku XML KSeF. Wartość ta jest teraz ustalana na podstawie numeru identyfikacji podatkowej, a nie kodu kraju lub regionu z kartoteki nabywcy.

  Zmiana usuwa przypadki, w których w sekcji identyfikacyjnej pojawiał się kod kraju niezgodny z numerem VAT lub innym identyfikatorem podatkowym. Poprawiono także obsługę polskiego numeru NIP i rozszerzono logikę dla transakcji spoza Unii Europejskiej przy zachowaniu dotychczasowego sposobu uzupełniania danych adresowych.

- **KSeF FA(3) – prawidłowa numeracja wierszy na fakturach korygujących**

  Poprawiono eksport XML FA(3) dla faktur korygujących, które wykorzystują wiersze typu „przed/po”. W tym scenariuszu numeracja pola NrWierszaFa musi być zgodna z wymaganiami KSeF FA(3), w których wiersz „po” otrzymuje ten sam numer co odpowiadający mu wiersz „przed”, z którego wynika korekta.

  Eksport wyznacza teraz wartość NrWierszaFa na podstawie powiązanego wiersza korekty, co zapewnia spójną numerację dla par wierszy „przed/po”. Dodane pole numeru wiersza faktury korygującej przechowuje to odniesienie i jest wykorzystywane do prawidłowego uzupełniania numeracji dla dokumentów typu KOR, KOR_ROZ oraz KOR_ZAL.

- **Id KSeF – synchronizacja pomiędzy zapisami VAT a nagłówkiem dokumentu zakupu**

  Zmiana dotyczy wyłącznie strony zakupowej, dla której synchronizacja była dotychczas niepełna. Synchronizacja dla strony sprzedażowej działała już poprawnie.

  Po zmianie identyfikatora KSeF na zapisie VAT wartość jest teraz synchronizowana z powiązanym dokumentem zakupu. Zaktualizowana wartość trafia do:

  - wszystkich powiązanych zapisów VAT dla tego samego dokumentu i tej samej daty księgowania

  - nagłówka faktury zakupu

  - nagłówka korekty faktury zakupu

- **KSeF – automatyczna wysyłka faktur korygujących sprzedaży przez kolejkę zadań**

  Poprawiono scenariusz, w którym faktury korygujące sprzedaży bez wierszy „przed/po” nie były prawidłowo przetwarzane przez kolejkę zadań. Usunięto wywołania interfejsu użytkownika, które nie są obsługiwane podczas pracy w tle. Dzięki temu dokumenty tego typu mogą być teraz automatycznie wychwytywane i przetwarzane bez błędów.

- **JPK KR_PD – nieprawidłowe dane w sekcjach ZOiS i RPD**

  Poprawiono obliczenia i mapowanie pól S_4–S_11 w sekcji ZOiS pliku JPK KR_PD. Skorygowano przypisanie wartości Winien i Ma dla pól S6/S7 oraz S8/S9. Dla okresów innych niż koniec roku pola K_1–K_8 w sekcji RPD są teraz wypełniane zerami.

  Poprawiono również filtr daty salda otwarcia poprzez zastosowanie daty zamknięcia dla poprzedniego roku oraz usunięto ryzyko przepełnienia przy przetwarzaniu większych wartości.

- **Różnice kursowe – brak części zapisów w wycenie**

  Poprawiono logikę wyceny różnic kursowych, aby uwzględniała zapisy, które na dzień bilansowy pozostawały otwarte, nawet jeśli zostały zamknięte przed uruchomieniem procesu wyceny.

- **JPK – brak polskich tłumaczeń w historii i archiwum deklaracji**

  Uzupełniono polskie tłumaczenia w funkcjonalności historii i archiwum deklaracji JPK. Zmiana obejmuje strony, tabele, akcje, podpowiedzi oraz komunikaty systemowe związane z tą funkcjonalnością.
