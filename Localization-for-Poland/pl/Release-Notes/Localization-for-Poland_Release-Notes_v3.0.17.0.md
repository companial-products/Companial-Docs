# Polska Lokalizacja – Informacje o wydaniu 3.0.17.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.17.0 – 13 maja 2026](#wersja-30170--13-maja-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.17.0 – 13 maja 2026

Niniejsze wydanie Polskiej Lokalizacji dostarcza ukierunkowany zestaw usprawnień funkcjonalnych oraz poprawek w obszarach KSeF, rozliczeń VAT / VAT‑UE oraz JPK, wynikających przede wszystkim z informacji zwrotnych od partnerów oraz rzeczywistych scenariuszy regulacyjnych.

Aktualizacja wzmacnia zgodność z obowiązującymi przepisami w Polsce, poprawia spójność pomiędzy Deklaracją VAT‑UE a raportowaniem JPK_VAT oraz zwiększa niezawodność procesów KSeF, w tym obsługi korekt, sesji oraz importu dokumentów. Wybrane mechanizmy zostały doprecyzowane lub przeprojektowane w celu zapewnienia bardziej przewidywalnego działania systemu, szczególnie w złożonych scenariuszach korekt i transakcji wielowalutowych.

Dodatkowo wersja 3.0.17 wprowadza nowe zdarzenia integracyjne, które rozszerzają możliwości partnerów w zakresie kwalifikacji VAT‑UE oraz przetwarzania dokumentów KSeF, umożliwiając implementację logiki niestandardowej bez ingerencji w kod bazowy aplikacji.

Całościowo wydanie to podnosi jakość danych, przejrzystość statusów przetwarzania oraz rozszerzalność rozwiązania, przy jednoczesnym zachowaniu kompatybilności wstecznej i ograniczeniu potrzeby stosowania ręcznych obejść.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywna funkcjonalność KSeF w Business Central

- Włączone Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **JPK – rozszerzony domyślny filtr tekstu oraz zmienione działanie pola „Filtr tekstu”**

  Domyślny filtr tekstu używany przy generowaniu plików JPK został rozszerzony o obsługę wszystkich znaków specjalnych alfabetów łacińskich stosowanych w językach europejskich, a także cyfr i typowych znaków interpunkcyjnych. Zapewnia to poprawne przenoszenie znaków diakrytycznych i znaków specjalnych do plików JPK bez konieczności dodatkowej konfiguracji po stronie użytkownika.

  Dodatkowo zmieniono sposób działania pola Filtr tekstu w ustawieniach JPK:

  - domyślny filtr jest zawsze stosowany,

  - wartość wprowadzona przez użytkownika rozszerza filtr domyślny, zamiast go zastępować.

  Dzięki temu użytkownicy mogą bezpiecznie dodawać własne znaki lub reguły filtrowania, bez ryzyka utraty domyślnego zestawu dozwolonych znaków, a generowane pliki JPK zachowują poprawność danych tekstowych.

  <u>Domyślna formuła filtra tekstu:</u>

  ^\[A-Za-zÀÁÂÃÄÅĀĂĄÆÇĆĈĊČÐÈÉÊËĒĔĖĘĚĜĞĠĢĤĦÌÍÎÏĨĪĬĮİĲĴĶĹĻĽĿŁÑŃŅŇÒÓÔÕÖØŌŎŐŒŔŖŘŚŜŞŠŢŤŦÙÚÛÜŨŪŬŮŰŲŴÝŶŸŹŻŽÞàáâãäåāăąæçćĉċčðèéêëēĕėęěĝğġģĥħìíîïĩīĭįıĳĵķĺļľŀłñńņňòóôõöøōŏőœŕŗřśŝşšţťŧùúûüũūŭůűųŵýŷÿźżžþ0-9 ,.\\-\\/'()\]+\$

- **Deklaracja VAT‑UE – zaktualizowana logika kwalifikacji transakcji oraz przetwarzania numeru VAT**

  Zaktualizowano mechanizm określający, które transakcje są uwzględniane w Deklaracji VAT‑UE, wprowadzając jednolitą, spójną i przejrzystą logikę kwalifikacji, zgodną z raportowaniem JPK_VAT.

  Nowy proces standaryzuje sposób przetwarzania numerów VAT i informacji o kraju:

  - system identyfikuje kontrahenta i ustawia numer EORI, jeśli ma to zastosowanie,

  - numer VAT jest normalizowany poprzez usunięcie znaków innych niż cyfry,

  - kraj jest domyślnie ustawiany na PL,

  - jeżeli ustalony kraj nie jest PL, system – na podstawie konfiguracji kraju oraz/lub prefiksu numeru VAT:

    - kwalifikuje transakcję jako VAT‑UE i przypisuje kod kraju UE, albo

    - traktuje identyfikator jako TAX ID,

  - kolidujące prefiksy oraz wzajemnie wykluczające się pola identyfikacyjne są automatycznie czyszczone, aby zapewnić jedną, spójną ścieżkę kwalifikacji.

  Dodatkowo logika kwalifikacji:

  - weryfikuje, czy kraj jest traktowany jako kraj UE na podstawie jego konfiguracji,

  - wykorzystuje prefiks numeru VAT jako główne kryterium kwalifikacji do VAT‑UE,

  - nie opiera się już pośrednio wyłącznie na kodach krajów.

- **Rozszerzalność VIES / VAT‑UE dla partnerów**

  W celu obsługi niestandardowych lub specyficznych scenariuszy biznesowych dodano nowe eventy integracyjne w module Localization for Poland Extended, umożliwiające partnerom dostosowanie logiki kwalifikacji VAT‑UE.

  Nowe eventy:

  - OnBeforeCheckVATEntryForVIES

  - OnAfterCheckVATEntryForVIES

  - OnBeforeDetermineEUCountryCode

  - OnAfterDetermineEUCountryCode

  Zdarzenia te umożliwiają:

  - implementację własnej logiki kwalifikacji VAT‑UE,

  - rozszerzanie lub nadpisywanie standardowych reguł w kontrolowany sposób.

  W efekcie:

  - kwalifikacja VAT‑UE przebiega według jednego, przewidywalnego schematu,

  - ograniczono niespójności pomiędzy Deklaracją VAT‑UE a raportowaniem JPK VAT (JPK_VAT),

  - partnerzy zyskują większą elastyczność bez konieczności modyfikowania logiki bazowej.

- **KSeF – obsługa korekt opisowych w fakturach korygujących sprzedaży (typ korekty „Document Data”)**

  Dodano wsparcie dla korekt opisowych (zmian danych nagłówkowych, takich jak dane nabywcy) realizowanych bezpośrednio poprzez faktury korygujące sprzedaży, zgodnie z aktualnymi wymogami KSeF.

  Dostępny jest nowy Typ korekty = „Document Data” dla faktur korygujących sprzedaży:

  - dokumenty tego typu mogą być księgowane bez generowania zapisów finansowych,

  - system bezpośrednio tworzy zaksięgowaną fakturę korygującą sprzedaży,

  - dane opisowe kontrahenta (nazwa, adres, kraj, GLN) są aktualizowane w zapisach VAT faktury pierwotnej,

  - dokument jest wysyłany do KSeF z użyciem danych Entity K2 z faktury pierwotnej,

  - nie jest możliwe dodawanie wierszy korekty typu „przed/po”.

  Dodatkowo:

  - wszystkie korekty – zarówno wartościowe, jak i opisowe – są realizowane wyłącznie jako faktury korygujące sprzedaży,

  - noty korygujące nie są już wykorzystywane w procesach KSeF,

  - po nadaniu numeru KSeF jest on widoczny również na zaksięgowanej fakturze korygującej sprzedaży (w tym jako wartość zapasowa z nagłówka KSeF).

- **KSeF – obsługa rachunków bankowych dla mechanizmu podzielonej płatności w XML KSeF**

  Dodano obsługę scenariuszy, w których na jednej fakturze wymagane jest użycie dwóch rachunków bankowych w ramach mechanizmu podzielonej płatności, np.:

  - rachunku walutowego (np. EUR) dla kwoty netto,

  - rachunku w PLN przeznaczonego dla kwoty VAT.

  W ramach nowej funkcjonalności:

  - możliwe jest przypisanie do jednego dokumentu rachunku walutowego oraz rachunku w PLN,

  - system automatycznie rozpoznaje rachunek w PLN jako rachunek split payment,

  - oba rachunki są uwzględniane w XML KSeF,

  - oba rachunki są drukowane w stopce faktur sprzedaży i usług oraz faktur korygujących, jeśli kwota VAT jest różna od zera.

  Na kartotece rachunku bankowego dostępne jest nowe pole „Rachunek do podzielonej płatności”, wykorzystywane przez system do automatycznej determinacji.

- **KSeF – obsługa numeru zamówienia w strukturze XML**

  Doprecyzowano i ustabilizowano obsługę danych zamówienia w strukturze XML KSeF dla węzła Fa/WarunkiTransakcji/Zamowienia/NrZamowienia.

  Aktualne działanie:

  - numer zamówienia jest pobierany z dokumentów WZ, z pola External Document No.,

  - data zamówienia jest polem opcjonalnym i:

    - nie jest generowana w XML, jeśli nie została uzupełniona,

    - jej brak nie powoduje błędów walidacji,

  - numer zamówienia i data zamówienia są traktowane jako pola niezależne.

  Dostępne są eventy integracyjne umożliwiające partnerom nadpisanie źródła lub logiki uzupełniania numeru zamówienia.

- **KSeF Import – rozszerzalność obsługi wierszy korekt typu „przed/po”**

  Dodano nowe zdarzenie integracyjne umożliwiające partnerom dostosowanie obsługi wierszy korekt typu „przed/po” podczas importu faktur korygujących zakupu z KSeF.

  Nowe zdarzenie:

  - OnAfterParseCompleteInfo

  Zdarzenie jest wywoływane po przetworzeniu zawartości XML KSeF i umożliwia:

  - przechwycenie sparsowanych danych korekty,

  - implementację własnej logiki obsługi wierszy „przed/po”,

  - nadpisanie domyślnego zachowania, w którym wiersze te są pomijane, a tworzony jest wyłącznie nagłówek dokumentu.

- **KSeF – rozszerzalność obsługi sesji, generowania XML i przetwarzania dokumentów**

  W celu zwiększenia kontroli partnerów nad procesami KSeF dodano nowe zdarzenia integracyjne, pozwalające przechwycić kluczowe etapy cyklu życia dokumentu KSeF.

  <u>Nowe zdarzenia:</u>

  - OnBeforeProcessAndSendDocuments – przed przetwarzaniem i wysyłką dokumentów do KSeF,

  - OnBeforeCreateKSeFXMLFile – przed generowaniem pliku XML KSeF,

  - OnAfterParseCompleteInfo – po przetworzeniu przychodzącego XML KSeF.

  Zdarzenia te umożliwiają:

  - implementację logiki przed wysyłką dokumentów,

  - modyfikację lub rozszerzenie generowania XML,

  - reakcję na dane zwrotne z KSeF i ich dalsze przetwarzanie.

- **JPK KR – nowy XMLPort KR2**

  Plik JPK KR jest obecnie generowany przy użyciu nowego schematu KR2 XMLPort.

  W ramach tej zmiany:

  - zastąpiono dotychczasowy mechanizm eksportu KR,

  - przed wygenerowaniem pliku wymagane jest ręczne uruchomienie akcji „Aktualizuj dane rejestru KR” w ustawieniach JPK,

  - krok aktualizacji nie jest już wykonywany automatycznie podczas generowania pliku.

#### Poprawki błędów

- **KSeF Import – poprawiona obsługa faktur korygujących zakupu z wierszami „przed/po”**

  Zmieniono sposób importu faktur korygujących zakupu z KSeF w celu zapewnienia poprawnych wartości netto, VAT i brutto w przypadku dokumentów zawierających wiersze korekty typu „przed/po”.

  Aktualne zachowanie:

  - jeśli faktura korygująca zawiera sparowane wiersze „przed/po”, wiersze dokumentu nie są tworzone,

  - w Business Central tworzony jest wyłącznie nagłówek dokumentu,

  - użytkownik uzupełnia wiersze księgowe ręcznie na podstawie kwoty korekty.

  Dla pozostałych scenariuszy korekt wiersze dokumentu są importowane standardowo.

- **KSeF – ulepszona obsługa sesji i statusów dokumentów**

  Ulepszono mechanizm obsługi sesji KSeF oraz przypisywania statusów dokumentów:

  - dodano akcję „Zamknij sesję” dla aktywnych sesji,

  - akcja Pobierz UPO jest niedostępna dla aktywnych sesji,

  - sesje bez przetworzonych dokumentów nie są już błędnie oznaczane jako zakończone,

  - statusy dokumentów i sesji odzwierciedlają rzeczywisty przebieg przetwarzania.

- **Deklaracja VAT – poprawione wyliczanie pola P_62**

  Poprawiono sposób wyliczania pola P_62 w deklaracji VAT w przypadku przekierowania zwrotu podatku na przyszłe zobowiązania podatkowe (pola P_59–P_60).

  Aktualne działanie:

  - pole P_54 zawiera pełną kwotę zwrotu VAT,

  - P_62 = P_53 – P_54,

  - kwota przekierowana w P_60 jest traktowana jako część P_54 i nie jest odejmowana podwójnie.

  Zmiana zapewnia zgodność z wytycznymi Ministerstwa Finansów i eliminuje przypadki nieprawidłowego wyliczania pola P_62.
