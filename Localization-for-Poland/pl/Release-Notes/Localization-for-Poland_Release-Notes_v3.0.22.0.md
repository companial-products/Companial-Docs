# Polska Lokalizacja – Informacje o wydaniu 3.0.22.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.22.0 – 14 sierpnia 2026 r.](#wersja-30220--14-sierpnia-2026-r)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.22.0 – 14 sierpnia 2026 r.

To wydanie wprowadza nowe możliwości KSeF oraz szeroki zestaw usprawnień niezawodności w obszarach przetwarzania KSeF, korekty kursów walut, VAT, dokumentów sprzedaży, raportowania JPK, raportów, zabezpieczeń, uprawnień i rozszerzalności. Najważniejsze aktualizacje obejmują obsługę wielu podmiotów Podmiot 3, automatyczne tworzenie wyłącznie nagłówków dla przychodzących dokumentów KSeF, rozszerzoną diagnostykę odbioru i większą niezawodność synchronizacji, a także poprawki zwiększające dokładność danych, zgodność i stabilność operacyjną.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywacja funkcjonalności KSeF w Business Central

- Włączona opcja Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **Aktualizacje zestawów uprawnień**

  Zaktualizowano następujące zestawy uprawnień:

  - All.PermissionSet.al

  - KSEF.PermissionSet.al

  Aktualizacje zapewniają dostęp do nowo wprowadzonych obiektów KSeF, w tym zarządzania Podmiot 3 i funkcjonalności dziennika odbioru KSeF.

- **Obsługa wielu podmiotów Podmiot 3 w eksporcie KSeF FA(3)**

  Funkcjonalność eksportu KSeF została rozszerzona o obsługę wielu dodatkowych podmiotów Podmiot 3 w ramach jednej faktury sprzedaży KSeF. Dodatkowe rekordy Podmiot 3 są eksportowane jako osobne węzły Podmiot3 w wygenerowanym pliku XML FA(3).

  - Dodano obsługę przechowywania wielu rekordów Podmiot 3 powiązanych z jednym dokumentem KSeF.

  - Dodano nową podstronę Dodatkowy Podmiot 3 na kartotece dokumentu KSeF.

  - Podstrona jest dostarczana z ustawieniem Visible = false i może zostać udostępniona za pomocą personalizacji lub późniejszej konfiguracji.

  - Wybranie numeru Podmiot 3 automatycznie uzupełnia dane Podmiot 3 z kartoteki nabywcy, w tym nazwę, adres, numer NIP, EORI, adres e-mail, numer telefonu i GLN.

  - Dodatkowe rekordy Podmiot 3 są eksportowane do XML FA(3) jako kolejne węzły Podmiot3, oprócz istniejących danych Podmiot 3 przechowywanych bezpośrednio w nagłówku KSeF.

  - Powiązane rekordy Podmiot 3 są usuwane po usunięciu nadrzędnego dokumentu KSeF.

  - Zestawy uprawnień All i KSEF zaktualizowano o nową tabelę i stronę.

  Dodano nowe obiekty

  - Tabela 72271661 EXW KSEF Partner 3

  - Strona EXW KSEF Partner 3 Sub

  - XMLport EXW KSEF Export Version FA3

  Partnerzy mogą programowo uzupełniać dodatkowe dane Podmiot 3. Jednym z odpowiednich punktów integracji jest:

  ```al
  OnAfterFillCustomerData(var KSeFHeader: Record "EXW KSeF Header"; CustomerNo: Code[20])
  ```

- **Automatyczne tworzenie nagłówka dokumentu zakupu dla przychodzących dokumentów KSeF**

  Przetwarzanie przychodzących dokumentów zakupu KSeF rozszerzono o automatyczny tryb tworzenia wyłącznie nagłówka. Obsługuje on scenariusze, w których zamówienia zakupu lub przyjęcia już istnieją, a wiersze faktury nie powinny być tworzone ani mapowane z pliku XML KSeF.

  - Dodano konfigurację automatycznego tworzenia nagłówków dokumentów zakupu bez tworzenia ani mapowania wierszy dokumentu.

  - Dodano opcje ustawień w Ustawieniach KSeF oraz na Kartotece dostawcy.

  - Po włączeniu nowa logika jest wykonywana przed standardowym przetwarzaniem E-Dokumentów.

  - Ręczne przetwarzanie jest dostępne z listy Przychodzące E-Dokumenty dla dokumentów, które nie zostały przetworzone automatycznie.

  Funkcja obsługuje scenariusze tworzenia nagłówków faktur zakupu i faktur korygujących zakupu, w których wiersze są później pobierane z zamówień zakupu lub przyjęć albo uzupełniane ręcznie.

- **Diagnostyka odbioru KSeF i niezawodność synchronizacji**

  Dodano rejestrowanie diagnostyczne usprawniające rozwiązywanie problemów z odbiorem dokumentów KSeF oraz analizę przypadków, w których dokumenty nie zostały pobrane podczas synchronizacji.

  - Dodano opcjonalne rejestrowanie operacji odbioru dokumentów KSeF.

  - Wpisy dziennika odbioru zawierają m.in. identyfikator użytkownika, datę i godzinę, nazwę pliku, numer KSeF oraz komentarz.

  - Dziennik może służyć do weryfikacji zakresu dat synchronizacji i liczby przetworzonych dokumentów.

  - Dodano wywołania rejestrowania w logice odbioru dokumentów KSeF dla rozpoczęcia synchronizacji, błędów analizy metadanych, błędów analizy numeru KSeF, wykrywania duplikatów, błędów tokenu oraz udanego lub nieudanego pobrania pliku.

  - Dodano mechanizm uwzględniania poprzedniego okresu synchronizacji za pomocą pola Before Last Receive Sync DT przy obliczaniu kolejnego zakresu odbioru.

  - Znacznik czasu poprzedniej synchronizacji jest zapisywany przed aktualizacją pola Last Receive Sync DateTime.

  Dodano nowe obiekty

  - Tabela 72271660 EXW KSeF Receive Log

  - Strona 72271654 EXW KSeF Receive Log

  - Codeunit 72271652 EXW KSeF Receive Log Mgt.

  Dodano nowe pola:

  - Log E-Document Import (wartość logiczna, pole nr 13) – w Ustawieniach KSEF

  - Before Last Receive Sync DT (data i godzina, pole nr 405) – w Ustawienia połączenia KSeF

#### Poprawki błędów

- **Czyszczenie danych uwierzytelniających KSeF podczas kopiowania środowiska**

  Dane uwierzytelniające KSeF są teraz usuwane podczas czyszczenia po skopiowaniu firmy lub środowiska, aby skopiowane środowiska piaskownicy lub demonstracyjne nie zachowywały produkcyjnych danych dostępowych KSeF.

  - Tokeny uwierzytelniające i certyfikaty przechowywane w EXW KSeF Environment Setup są usuwane podczas czyszczenia środowiska.

  - Czyszczenie wykorzystuje logikę usuwania, która usuwa również powiązane dane z magazynu izolowanego.

  - Zmniejsza to ryzyko przypadkowego wysłania danych testowych do oficjalnego produkcyjnego środowiska KSeF po skopiowaniu środowiska produkcyjnego.

  Dodano subscriber event:

  ```al
  [EventSubscriber(ObjectType::Codeunit, Codeunit::"Environment Cleanup", 'OnClearCompanyConfig', '', false, false)]
  local procedure EXWEnvironmentCleanupOnClearCompanyConfig(
      CompanyName: Text;
      SourceEnv: Enum "Environment Type";
      DestinationEnv: Enum "Environment Type")
  ```

- **Walidacja braku identyfikatora podatkowego dla Podmiot 3**

  Poprawiono generowanie XML dla scenariuszy wykorzystujących wewnętrzne identyfikatory nabywców oraz rekordy Podmiot 3 bez numerów identyfikacji podatkowej.

- **Generowanie KSeF dla faktury korygującej**

  Poprawiono błąd dzielenia przez zero występujący podczas tworzenia dokumentu KSeF z dokumentów faktury korygującej, gdy włączono opcję Kwota z VAT.

- **Logika wyceny na dzień bilansowy**

  Poprawiono logikę wyceny w raporcie 72271584 EXW Exch. Rate Adjustment. Zapisy rozliczone po dniu bilansowym, lecz przed uruchomieniem wyceny, są teraz prawidłowo obsługiwane, jeżeli pozostawały otwarte na dzień bilansowy.

  - Korekta kursów walut może obejmować zapisy, które były otwarte na dzień bilansowy, nawet jeżeli zostały rozliczone przed wykonaniem raportu.

  - Dodano obsługę zamkniętych zapisów księgi nabywców, dostawców i pracowników.

  - Funkcjonalność jest związana z przetwarzaniem Post Back.

  - Stronę żądania rozszerzono o dodatkową opcję w obszarze Post Back Date Group.

  - Opcja ma być domyślnie włączona dla tego raportu, a nie zmieniana ręcznie przez użytkowników.

- **Tryb podglądu różnic kursowych banku**

  Poprawiono przetwarzanie w trybie podglądu w funkcjonalności różnic kursowych.

- **Pełny VAT i przetwarzanie odroczonego VAT**

  Poprawiono logikę przenoszenia podstawy VAT dla scenariuszy pełnego VAT w połączeniu z odroczonym VAT.

  - Kwota podstawy VAT jest prawidłowo przenoszona do podstawy odroczonego VAT.

  - Kwota podstawy VAT pozostaje dostępna po realizacji odroczonego VAT.

  - Poprawiono zachowanie dla faktur zakupu, faktur korygujących i scenariuszy dziennika głównego sprzedaży.

- **Cofanie odwracania zapisów VAT entry**

  Poprawiono odwracanie zapisów VAT podczas wycofywania księgowania faktur za pomocą Dziennika głównego.

  - Kwota podstawy VAT i kwota VAT są prawidłowo odwracane.

  - Transakcje odwrócenia nie są już nieprawidłowo raportowane z pierwotnymi wartościami VAT.

  - Poprawiono wpływ na Rejestr sprzedaży i zakupu VAT oraz raportowanie JPK VAT.

- **Usprawnienia subskrypcji zdarzeń VAT**

  - Sprawdzenia typu kalkulacji VAT rozszerzono o Pełny VAT, oprócz Odwrotnego obciążenia VAT.

  - Poprawiono logikę zabezpieczającą dla obsługi podstawy SAD pełnego VAT na fakturze zakupu.

  - Dodano wspierające subskrypcje zdarzeń w EventSubCodeunit.Codeunit.al i EventSubReport.Codeunit.al.

- **Agregacja faktury korygującej sprzedaży**

  Poprawiono logikę agregacji wierszy faktury korygującej sprzedaży.

  - Wiersze typu Zapas i Opłata (zapas) są przed agregacją ponownie mapowane na powiązane konto K/G rabatu.

  - Agregacja wykorzystuje teraz poprawione mapowanie kont.

  - Usunięto przestarzałe wywołanie debugowania Message().

- **Transakcje z datą zamknięcia w JPK_KR_PD**

  Poprawiono obsługę transakcji zamknięcia rachunku wyników księgowanych z datami zamknięcia w JPK_KR_PD.

  - Transakcje z datą zamknięcia są uwzględniane w danych transakcji księgowych JPK_KR_PD.

  - Dodano propagowanie daty zamknięcia w przetwarzaniu JPK_KR_PD.

  - Logika ponownego obliczania RPD nie powoduje już nieprawidłowego zerowania wartości kont rachunku wyników.

  - Poprawiono spójność obliczeń między saldem końcowym a narastającymi obrotami Wn/Ma.

- **Usprawnienia tłumaczeń i archiwum JPK**

  Poprawiono problemy z tłumaczeniami i podpisami w funkcjonalności archiwum JPK.

  - Uzupełniono brakujące polskie tłumaczenia funkcjonalności archiwum JPK.

  - Poprawiono podpisy wyświetlane po otwarciu zapisów archiwum JPK z menu głównego.

  - Zaktualizowano podpisy związane z archiwum, aby lepiej odzwierciedlały rekordy archiwalne zamiast wersji archiwum.

- **Uzgodnienie salda dostawcy – Zewnętrzny nr dokumentu**

  Poprawiono wybór numeru dokumentu w raporcie 72271578 EXW Vend. Bal. Reconciliation.

  - Opcja Zewnętrzny nr dokumentu wyświetla teraz prawidłowo Zewnętrzny nr dokumentu.

  - Poprawiono problem mapowania związany z tłumaczeniem, przez który w polskiej wersji wyświetlany był Nr dokumentu zamiast Zewnętrznego nr dokumentu.

  - Jeżeli Zewnętrzny nr dokumentu jest pusty, raport zwraca Nr dokumentu jako wartość zastępczą.
