# Polska Lokalizacja – Informacje o wydaniu 3.0.25.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.25.0 – 16 listopada 2026](#wersja-30250--16-listopada-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności i usprawnienia](#funkcjonalności-i-usprawnienia)
    - [Poprawki błędów](#poprawki-błędów)
    - [Zmiana powodująca niezgodność dla rozszerzeń](#zmiana-powodująca-niezgodność-dla-rozszerzeń)
    - [Konfiguracja po aktualizacji](#konfiguracja-po-aktualizacji)

## Wersja 3.0.25.0 – 16 listopada 2026

Wersja 3.0.25.0 to wydanie hotfix Polskiej Lokalizacji, które wprowadza obsługę struktury JPK_MAG(2) oraz rozszerza raportowanie JPK_KR_PD i JPK_ST_KR o dodatkowe ustawienia i dane raportowe. Usprawnia również przetwarzanie przychodzących dokumentów KSeF, generowanie XML FA(3), faktury korygujące sprzedaży ze śledzeniem pozycji, prezentację VAT na wydrukach dokumentów sprzedaży i usługowych, wycenę w Intrastat, przeksięgowanie na dostawcę oraz komunikację z usługą Wykazu podatników VAT Ministerstwa Finansów.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28.

- Aktywowana funkcjonalność KSeF w Business Central, jeżeli wykorzystywana jest obsługa KSeF.

- Włączona opcja Zezwalaj na żądania HttpClient dla odpowiednich rozszerzeń w przypadku korzystania z komunikacji z KSeF:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

- Companial License Management w wersji 1.2.0.0 lub nowszej.

### Lista zmian

#### Funkcjonalności i usprawnienia

- **JPK – Obsługa JPK_MAG(2)**

  Wprowadzono obsługę generowania plików raportowych dla magazynu w strukturze JPK_MAG(2). W raporcie Utwórz pliki JPK dostępna jest nowa opcja Eksportuj plik JPK MAG (2). Działa ona niezależnie od dotychczasowego eksportu JPK_MAG i generuje plik JPK_MAG(2) dla wybranej lokalizacji, daty początkowej i daty końcowej. Eksport wykorzystuje zapisy księgi zapasów oraz powiązane zapisy wartości do przygotowania ruchów magazynowych za okres raportowania. W zależności od typu i kierunku ruchu zapasów zapisy są klasyfikowane do następujących sekcji dokumentów JPK_MAG(2):

  - PZ – przyjęcie zewnętrzne,

  - PW – przyjęcie wewnętrzne,

  - WZ – wydanie zewnętrzne,

  - RW – rozchód wewnętrzny,

  - MMWE – przyjęcie przesunięcia międzymagazynowego,

  - MMWY – wydanie przesunięcia międzymagazynowego.

  Dla dokumentów PZ i WZ wygenerowany plik może zawierać dane kontrahenta oraz powiązanej faktury, w tym numer faktury, datę faktury i numer KSeF. Eksport obejmuje również dane inwentaryzacji w sekcji INW dla zaksięgowanych zleceń inwentaryzacji w wybranym okresie raportowania i lokalizacji.

  Dotychczasowy eksport JPK_MAG pozostaje dostępny i nie jest zastępowany nowym eksportem JPK_MAG(2).

  W momencie wydania Ministerstwo Finansów nie udostępniło produkcyjnej bramki do walidacji plików JPK_MAG(2). Rozwiązanie przetestowano na podstawie dostępnej struktury i obsługiwanych scenariuszy biznesowych, jednak ostateczna walidacja z bramką Ministerstwa Finansów musi zostać wykonana po udostępnieniu odpowiedniego walidatora.

- **JPK_MAG(2) – Okres inwentaryzacji**

  Proces inwentaryzacji został rozszerzony o dodatkowe informacje o dacie i godzinie wymagane dla JPK_MAG(2).

  Na stronie Zlecenie inwentaryzacji dodano następujące pola:

  - Data i godzina rozpoczęcia,

  - Data i godzina zakończenia.

  Pola są również prezentowane jako informacje tylko do odczytu na zaksięgowanym zleceniu inwentaryzacji. Jeżeli pola te są uzupełnione, określają one okres inwentaryzacji eksportowany w sekcji INW. Jeżeli nie są uzupełnione, system ustala okres na podstawie dostępnych dat zaksięgowanych zapisów. Gdy dat tych również brakuje, używane są data zlecenia oraz data księgowania.

- **JPK_MAG(2) – Osoby odpowiedzialne za inwentaryzację**

  Proces zapisu inwentaryzacji został rozszerzony o obsługę dodatkowych osób uczestniczących w inwentaryzacji lub za nią odpowiedzialnych. Na stronie Zapis inwentaryzacji dodano następujące pola:

  - Osoba odpowiedzialna 2,

  - Osoba odpowiedzialna 3,

  - Osoba odpowiedzialna 4,

  - Osoba odpowiedzialna 5.

  Wartości są przenoszone do zaksięgowanego zapisu inwentaryzacji i prezentowane tam jako informacje tylko do odczytu.

  Podczas generowania JPK_MAG(2) system eksportuje osoby przypisane do zlecenia inwentaryzacji i jego zapisów. Uwzględniane są imię i nazwisko oraz stanowisko pracownika, jeżeli są dostępne.

- **JPK_MAG(2) – Rozszerzalność klasyfikacji dokumentów magazynowych**

  Wprowadzono nowe zdarzenie integracyjne OnAfterGetDocumentKind. Zdarzenie umożliwia rozszerzeniom partnerskim modyfikowanie domyślnej klasyfikacji ruchów zapasów do typów dokumentów PZ, PW, WZ, RW, MMWE i MMWY bez modyfikowania podstawowej aplikacji Localization for Poland.

- **JPK – Dostępność opcji eksportu**

  Następujące opcje w raporcie Utwórz pliki JPK są teraz zawsze dostępne, o ile mają zastosowanie:

  - JPK KR PD,

  - Eksportuj plik JPK ST KR,

  - Eksportuj plik JPK faktur,

  - Zestawienie kwartalne.

  Poprawia to dostęp do aktualnie obsługiwanych ustawowych mechanizmów eksportu i zapobiega niedostępności tych opcji z powodu niezwiązanych z nimi warunków.

- **JPK_KR i JPK_KR_PD – Przetwarzanie danych rejestru**

  Usprawniono proces przygotowania danych wykorzystywany przez JPK_KR i JPK_KR_PD. Dane dziennika są przygotowywane w dedykowanym buforze rejestru przed zapisaniem pliku XML. Podczas przygotowania danych i generowania pliku wyświetlane są okna postępu, co zapewnia użytkownikom lepszą widoczność przebiegu przy przetwarzaniu większych ilości danych. Zaksięgowanym fakturom i fakturom korygującym zakupu, sprzedaży i usług przypisywany jest odpowiedni polski typ dokumentu w wygenerowanych danych raportowych.

- **JPK_KR_PD – Identyfikacja konta nadrzędnego**

  Na Karcie konta K/G dodano nowe pole Konto nadrzędne JPK. Pole jest również dostępne jako ukryta kolumna na stronie Plan kont. Pole umożliwia zdefiniowanie konta nadrzędnego, które ma być raportowane w polu S_3 pliku JPK_KR_PD. Można wybierać konta księgowane i sumujące, co pozwala skonfigurować hierarchię raportową niezależnie od standardowego typu konta. Konto nadrzędne jest ustalane w następującej kolejności:

  1.  Wartość wprowadzona w polu Konto nadrzędne JPK na Karcie konta K/G,

  2.  Konto nadrzędne wyznaczone na podstawie istniejącej konfiguracji liczby znaków konta nadrzędnego,

  3.  Najbliższe konto typu Początek sumy znajdujące się o jeden poziom wcięcia wyżej niż raportowane konto.

  Rozwiązanie obsługuje plany kont z wielopoziomową strukturą kont analitycznych i syntetycznych. W ramach tego usprawnienia nie były wymagane dodatkowe zmiany dotyczące zapisów rozliczeń międzyokresowych.

- **JPK_KR_PD – Prefiksy numerów kontrahentów**

  Pole Dodaj prefiks kontrahenta KR PD w Ustawieniach JPK określa, czy numery nabywców i dostawców są rozróżniane w pliku JPK_KR_PD.

  Po włączeniu ustawienia:

  - numery dostawców są poprzedzane literą D,

  - numery nabywców są poprzedzane literą N,

  - numer z prefiksem jest eksportowany do pól D_3 i T_1.

  Przykładowo numer dostawcy 10000 jest eksportowany jako D10000, a numer nabywcy 10000 jako N10000.

  Zapobiega to powstawaniu duplikatów identyfikatorów, gdy ten sam numer jest używany zarówno dla nabywcy, jak i dostawcy.

  Gdy ustawienie jest wyłączone, oryginalny numer nabywcy lub dostawcy jest eksportowany bez prefiksu.

- **JPK_KR_PD – Dane w walutach obcych**

  Poprawiono i rozszerzono obsługę transakcji w walutach obcych w pliku JPK_KR_PD. Jeżeli dla transakcji dostępne są informacje o walucie źródłowej, odpowiednie kwoty w walucie transakcji oraz kod waluty są uwzględniane w sekcji Zapis.

  Poprawiono również przetwarzanie transakcji zakupu, w których dla VAT zastosowano inny kurs waluty niż dla pozostałej części dokumentu. System wykorzystuje dostępne informacje z zapisów księgi nabywców, dostawców lub kont bankowych do ustalenia waluty transakcji. Transakcje obejmujące przeliczenie między dwiema walutami obcymi mogą nadal być przedstawiane z użyciem tylko jednej waluty źródłowej, ponieważ pełna historia walutowa nie jest przechowywana w powiązanych zapisach księgi głównej.

- **JPK_ST_KR – Klasyfikacja środków trwałych według podklasy**

  Na stronie Podklasy ŚT dodano nowe pole Kod klasy ŚT JPK. Kod raportowany w polu E_8 pliku JPK_ST_KR jest ustalany w następującej kolejności:

  1.  Kod klasy ŚT JPK przypisany do podklasy środka trwałego,

  2.  kod klasy środka trwałego JPK przypisany do klasy środka trwałego.

  Pozwala to firmom utrzymywać bardziej szczegółową klasyfikację środków trwałych na poziomie podklasy, przy zachowaniu dotychczasowej konfiguracji na poziomie klasy jako wartości zastępczej.

- **JPK_ST_KR – Amortyzacja niebędąca kosztem uzyskania przychodu**

  W Ustawieniach JPK dodano nowe pole Filtr konta K/G amortyzacji nieuznawanej podatkowo. Pole umożliwia wskazanie kont księgi głównej używanych do księgowania amortyzacji bilansowej, która nie jest traktowana jako koszt uzyskania przychodu. Podczas generowania JPK_ST_KR system oblicza amortyzację zaksięgowaną na kontach spełniających ten filtr w danym roku obrotowym. Obliczona kwota jest eksportowana w polu E_18. Jeżeli filtr nie jest skonfigurowany, system nie oblicza wartości dla pola E_18.

- **JPK_ST_KR – Środki trwałe bez księgi amortyzacji bilansowej**

  Eksport JPK_ST_KR został uodporniony na przypadki środków trwałych, które nie mają odpowiadającej księgi amortyzacji bilansowej. W takim scenariuszu eksport nie zatrzymuje się już z powodu braku wartości z księgi bilansowej. Zamiast tego w odpowiednich polach bilansowych wykorzystywane są wartości z księgi amortyzacji podatkowej. Pozwala to wygenerować odpowiedni węzeł środka trwałego nawet wtedy, gdy skonfigurowano wyłącznie księgę amortyzacji podatkowej.

- **JPK_ST_KR – Filtrowanie kosztu nabycia według daty**

  Poprawiono ustalanie kosztu nabycia środka trwałego tak, aby wykluczać zapisy z datą księgowania późniejszą niż data końcowa raportowania. Zapobiega to uwzględnianiu przyszłych transakcji w pliku JPK_ST_KR generowanym za wcześniejszy okres raportowania.

- **JPK_ST_KR – Rozszerzalność dla dodatkowych pól**

  Wprowadzono nowe zdarzenie integracyjne (event) OnAfterFillFixedAssetData. Zdarzenie umożliwia rozszerzeniom partnerskim obliczanie lub uzupełnianie wartości JPK_ST_KR, które nie są obliczane przez standardową implementację Localization for Poland, w tym wybranych pól z zakresu: E_9_2, E_9_3, E_11, E_13–E_16, E_18, E_22–E_24.

  Stanowi to kontrolowany punkt rozszerzenia dla specyficznych wymagań klientów w zakresie środków trwałych i raportowania ustawowego.

- **Dokumenty przychodzące KSeF – Powiązania i kwoty dokumentów zakupu**

  Faktury zakupu i faktury korygujące zakupu utworzone z przychodzących e-dokumentów KSeF z użyciem przetwarzania wyłącznie nagłówka są teraz powiązane z e-dokumentem źródłowym. Powiązanie jest zachowywane po zaksięgowaniu dokumentu zakupu, co poprawia identyfikowalność pomiędzy:

  - odebranym e-dokumentem KSeF,

  - roboczym dokumentem zakupu,

  - zaksięgowaną fakturą zakupu lub fakturą korygującą zakupu.

  Z e-dokumentu do utworzonego nagłówka zakupu przenoszone są następujące kwoty:

  - Kwota dokumentu z VAT,

  - Kwota VAT dokumentu.

  Umożliwia to wykorzystanie standardowej weryfikacji kwot w Business Central, jeżeli ma zastosowanie, oraz pomaga zachować powiązanie z e-dokumentem w trakcie całego procesu księgowania.

  Kontrole kwot można wyłączyć w odpowiedniej standardowej konfiguracji usługi E-Dokumentów, gdy zaimportowany dokument i zamierzony scenariusz księgowania zakupu wymagają ręcznego uzupełnienia lub korekty.

- **Dokumenty przychodzące KSeF – Tworzenie nagłówka bez walidacji wierszy**

  Gdy ustawienie Przetwarzanie dokumentów przychodzących ma wartość inną niż Ręcznie, pola wierszy dokumentu zakupu wyprowadzone z e-dokumentu nie są już walidowane podczas tworzenia nagłówka. Umożliwia to obsługę automatycznego przetwarzania wyłącznie nagłówka w scenariuszach, w których:

  - wiersze zakupu będą pobierane z istniejących zamówień zakupu lub przyjęć,

  - wiersze będą uzupełniane ręcznie,

  - automatyczne mapowanie przychodzących wierszy KSeF nie jest wymagane.

- **Korekty sprzedaży – Domyślny powód korekty**

  Faktury korygujące sprzedaży utworzone za pomocą standardowej funkcji Anuluj/Koryguj otrzymują teraz domyślny powód korekty, jeżeli użytkownik nie wprowadził go ręcznie. Wartością domyślną jest Korekta. Zapobiega to niepowodzeniu tworzenia dokumentu KSeF z powodu braku powodu korekty, który jest obowiązkowy w strukturze KSeF, na zaksięgowanej fakturze korygującej sprzedaży.

- **Korekty sprzedaży – Śledzenie pozycji przy korektach ilości**

  Usprawniono obsługę ilościowych faktur korygujących sprzedaży dla zapasów śledzonych według partii lub numerów seryjnych. Faktura korygująca zawiera teraz jeden wiersz dokumentu dla korygowanej ilości, zamiast tworzenia osobnego wiersza sprzedaży dla każdej partii lub numeru seryjnego. Powiązane śledzenie pozycji jest przypisywane za pomocą osobnych wierszy śledzenia dla odpowiednich partii lub numerów seryjnych.

  Ilości przypisane do wierszy śledzenia są ograniczone do ilości, które:

  - były uwzględnione w oryginalnej wysyłce,

  - nie zostały jeszcze zwrócone,

  - mogą nadal zostać rozliczone z odpowiednimi oryginalnymi zapisami księgi zapasów.

  Dotyczy to zarówno faktur korygujących utworzonych w dedykowanym procesie korekty, jak i korekt przygotowanych z użyciem wierszy „przed/po”. Usunięcie korygującego wiersza sprzedaży powoduje również usunięcie powiązanych z nim wierszy śledzenia pozycji.

- **Wydruki dokumentów – Specyfikacja VAT i klauzule VAT**

  Poprawiono prezentację specyfikacji VAT i klauzul VAT w następujących raportach:

  - Faktura sprzedaży,

  - Faktura usługowa,

  - Faktura korygująca sprzedaży,

  - Faktura korygująca usługowa.

  Wiersze z zerową podstawą VAT lub zerową kwotą VAT nie są już uwzględniane w specyfikacji VAT. Wiersze z tym samym identyfikatorem VAT są łączone w jeden wiersz specyfikacji VAT. Poprawia to również prezentację faktur końcowych sprzedaży związanych z zaliczkami, w których zastosowano różne stawki VAT.

- **Nowy adres API Wykazu podatników VAT**

  Integrację wykorzystywaną do weryfikacji polskich podatników VAT i rachunków bankowych zaktualizowano, aby korzystała z nowego adresu API Ministerstwa Finansów (https://wykazpodatnikowvat.mf.gov.pl/api). Poprzedni adres usługi przestanie być wspierany przez Ministerstwo Finansów. Weryfikacja podatnika VAT korzysta teraz z nowego punktu końcowego, a uzyskany status weryfikacji jest zapisywany w Business Central tak jak dotychczas.

- **Uprawnienia**

  Następujące zestawy uprawnień zostały zaktualizowane o obiekty wprowadzone w tym wydaniu:

  - EXW All,

  - EXW SAFT,

  - EXW Sales.

  Nie jest wymagana dodatkowa konfiguracja zestawów uprawnień, jeżeli odpowiednie standardowe zestawy uprawnień Localization for Poland są już przypisane.

#### Poprawki błędów

- **KSeF FA(3) – Elementy P_13 i P_14**

  Poprawiono generowanie elementów P_13_x i P_14_x w plikach XML KSeF FA(3). Powiązane elementy P_13_x i P_14_x są teraz generowane razem, gdy którakolwiek z odpowiadających im kwot jest różna od zera lub gdy elementy są wymagane dla danej sekcji stawki VAT. Zapobiega to generowaniu niekompletnych sekcji podsumowania VAT, w których jedna obowiązkowa wartość jest obecna, a odpowiadająca jej wartość została pominięta.

- **Faktury korygujące sprzedaży – Śledzenie pozycji podczas księgowania**

  Poprawiono błąd dotyczący księgowania faktur korygujących sprzedaży ze śledzeniem według numerów partii lub numerów seryjnych. Wcześniej dokument mógł zawierać wiele wierszy korekty podzielonych według numeru śledzenia lub wyświetlać błąd rozliczenia zapisu zapasów, nawet gdy korekta została przygotowana prawidłowo. Ilości korekty i śledzenie pozycji są teraz przypisywane spójnie do zapisów oryginalnej wysyłki, a prawidłowo skonfigurowane dokumenty można księgować bez błędnego komunikatu dotyczącego śledzenia.

- **Raporty dokumentów – Agregacja VAT dla faktur zaliczkowych**

  Poprawiono agregację VAT na wydrukach faktur końcowych sprzedaży związanych z zaliczkami. Kwoty zaliczek o różnych stawkach VAT są teraz grupowane i prezentowane w odpowiednich wierszach specyfikacji VAT.

- **Intrastat – Zapisy zakupu i przesunięć o zerowym koszcie**

  Poprawiono proces Pobierz wiersze wykorzystywany w raportowaniu Intrastat dla w pełni zafakturowanych zapisów zakupu i przesunięć, których łączny koszt wynosi zero. Dla takich zapisów kwota jest ustawiana na zero, zamiast zastępowania jej średnim kosztem zapasu z innej transakcji magazynowej.

  Zapobiega to przypisywaniu niezwiązanych średnich kosztów do przyjęć lub przesunięć o zerowym koszcie, podwójnemu liczeniu opłat dodatkowych (zapas) oraz zawyżaniu wartości statystycznych w raporcie Intrastat. Opłata dodatkowa przypisana do zapisu księgi zapasów pozostaje uwzględniona w wartości Intrastat jednokrotnie.

- **Przeksięgowanie na dostawcę na zamówieniach zakupu**

  Poprawiono i rozszerzono funkcjonalność Przeksięgowanie na dostawcę dla scenariuszy księgowania zakupu. Przeksięgowanie jest teraz przetwarzane, gdy zamówienie zakupu jest fakturowane, a pole Przeksięguj na dostawcę zawiera innego dostawcę. Funkcjonalność obsługuje również faktury korygujące zakupu. Zapis przeksięgowania jest tworzony dla dostawcy wybranego w polu Przeksięguj na dostawcę i jest rozliczany z powiązanym zapisem faktury korygującej zakupu.

- **JPK_KR_PD – Informacje o dokumencie i przygotowanie rejestru**

  Poprawiono przygotowanie danych dziennika i rejestru wykorzystywanych przez JPK_KR_PD. Eksport spójnie korzysta teraz z przygotowanego bufora rejestru i uwzględnia odpowiedni typ dokumentu dla zaksięgowanych faktur i faktur korygujących zakupu, sprzedaży i usług. Informacje o postępie są wyświetlane podczas przygotowywania danych rejestru i zapisywania ich do pliku.

- **Język polski – Poprawki tłumaczeń**

  Poprawiono kilka problemów w polskiej wersji językowej aplikacji. Zmiany poprawiają spójność terminologii i usuwają mieszane polskie i angielskie podpisy na dotkniętych stronach.

#### Zmiana powodująca niezgodność dla rozszerzeń

Zdarzenie OnBeforeInsertVATAmountLine w raportach Faktura korygująca sprzedaży oraz Faktura korygująca usługowa jest przestarzałe i nie jest już wywoływane.

Rozszerzenia partnerskie powinny zamiast niego używać zdarzenia:

OnBeforeInsertVATAmountLinePL

Rozszerzenia subskrybujące przestarzałe zdarzenie należy zaktualizować, aby niestandardowe modyfikacje specyfikacji VAT nadal działały.

#### Konfiguracja po aktualizacji

Do zainstalowania aktualizacji nie są wymagane żadne obowiązkowe zmiany konfiguracji.

Następujące nowe lub zaktualizowane ustawienia należy przejrzeć, jeżeli wykorzystywana jest powiązana funkcjonalność:

- Konto nadrzędne JPK na kontach K/G – gdy konto nadrzędne nie może zostać wyznaczone automatycznie lub wymagana jest określona hierarchia raportowa.

- Kod klasy ŚT JPK na podklasach środków trwałych – gdy klasyfikacja JPK_ST_KR ma być utrzymywana na poziomie podklasy.

- Filtr konta K/G amortyzacji nieuznawanej podatkowo w Ustawieniach JPK – gdy amortyzacja niebędąca kosztem uzyskania przychodu ma być raportowana w polu E_18 JPK_ST_KR.

- Dodaj prefiks kontrahenta KR PD w Ustawieniach JPK – gdy numery nabywców i dostawców nie są unikalne w obu tabelach danych podstawowych.

- Data i godzina rozpoczęcia oraz Data i godzina zakończenia na zleceniach inwentaryzacji wykorzystywanych dla JPK_MAG(2).

- Dodatkowe osoby odpowiedzialne na zapisach inwentaryzacji wykorzystywanych dla JPK_MAG(2).

Zestawy uprawnień EXW All, EXW SAFT i EXW Sales zawierają już nowe obiekty dostarczone w tej wersji.
