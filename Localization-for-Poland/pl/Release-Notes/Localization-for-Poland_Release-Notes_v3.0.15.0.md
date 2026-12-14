# Polska Lokalizacja – Informacje o wydaniu 3.0.15.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Wersja 3.0.15.0 – 3 kwietnia 2026](#wersja-30150--3-kwietnia-2026)
  - [Wymagania dla wersji](#wymagania-dla-wersji)
  - [Lista zmian](#lista-zmian)
    - [Funkcjonalności](#funkcjonalności)
    - [Poprawki błędów](#poprawki-błędów)

## Wersja 3.0.15.0 – 3 kwietnia 2026

To wydanie Polskiej Lokalizacji dostarcza zestaw ukierunkowanych usprawnień i poprawek związanych z KSeF.

Rozszerza możliwości rozszerzeń partnerskich w obszarze podglądu faktur, poprawia wewnętrzną obsługę generowania kodów QR KSeF oraz rozwiązuje kilka problemów dotyczących zgodności XML FA(3), wizualizacji importowanych faktur zakupu, kalkulacji kwot zakupu oraz prezentacji rachunków bankowych w KSeF.

Zmiany te zwiększają niezawodność, zgodność oraz codzienną użyteczność procesów KSeF w Microsoft Dynamics 365 Business Central.

### Wymagania dla wersji

- Microsoft Dynamics 365 Business Central w wersji 28

- Aktywna funkcjonalność KSeF w Business Central

- Włączone Allow HttpClient Requests dla następujących rozszerzeń:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Lista zmian

#### Funkcjonalności

- **KSeF – dostęp do struktury HTML podglądu importowanej faktury**

  Dodano nową możliwość rozszerzeń wspierającą scenariusze partnerów wymagające dostępu do wizualizacji HTML podglądu faktury KSeF. Pozwala to rozszerzeniom partnerskim oraz rozwiązaniom niestandardowym na wykorzystanie wyrenderowanej zawartości podglądu faktury we własnych procesach.

- **KSeF – wewnętrzne usprawnienia generowania kodów QR**

  Funkcjonalność generowania kodów QR została przebudowana w celu poprawy bezpieczeństwa i łatwiejszego utrzymania. Wewnętrzne procedury generowania kodów QR są teraz chronione przed niezamierzonym dostępem z zewnątrz, przy jednoczesnym zachowaniu wszystkich standardowych akcji kodu QR dostępnych z poziomu interfejsu faktury.

#### Poprawki błędów

- **KSeF – brak numeru wiersza w Dodatkowych Informacjach w XML FA(3)**

  Generowanie XML FA(3) zostało poprawione w zakresie obsługi Dodatkowych Informacji przypisanych do konkretnych wierszy faktury. Zapewnia to eksport dodatkowych informacji w strukturze oczekiwanej przez KSeF.

- **Import KSeF – brakujące elementy wizualizacji**

  Wizualizacja importowanych faktur zakupu KSeF została poprawiona poprzez dodanie brakujących elementów, takich jak numer KSeF oraz kod QR. Zwiększa to kompletność podglądu dokumentu w Business Central.

- **Import KSeF – nieprawidłowa obsługa braku P_9A**

  Logika importu została usprawniona dla dokumentów zakupu FA(3), w których element P_9A (cena jednostkowa netto) nie jest dostarczony. Importowane dokumenty zachowują teraz prawidłowe kwoty i wartości wierszy zamiast prezentować wartości zerowe.

- **KSeF – nieprawidłowa prezentacja rachunku bankowego dla nabywcy**

  Logika wyboru rachunku bankowego w KSeF została poprawiona tak, aby nabywcy prezentowany był właściwy rachunek do płatności, zamiast ujawniania wszystkich rachunków bankowych włączonych dla KSeF.
