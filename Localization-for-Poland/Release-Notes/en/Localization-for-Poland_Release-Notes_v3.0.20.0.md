# Localization for Poland Release Notes 3.0.20.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.20.0 – July 6<sup>th</sup>, 2026](#version-30200--july-6th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.20.0 – July 6<sup>th</sup>, 2026

This release introduces updates in KSeF processing, sales correction handling, SAFT (JPK) reporting and exchange differences processing. The scope includes both new functionality and corrections to existing behavior.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **Automatic creation of purchase document headers from inbound KSeF e-documents**

  Automatic creation of purchase document headers from inbound KSeF e-documents has been introduced. The KSeF Setup page includes a new **Processing Inbound Documents** field with the following options:

  - **Manually** – no automatic creation

  - **All** – all incoming e-documents are processed automatically

  - **By Vendor Setup** – only vendors with **Create KSeF Headers** set to Automatic are processed

  At vendor level, a new **Create KSeF Headers** field is available on the Vendor Card. Automatic creation is triggered when an e-document changes status to **In Progress**. A new **Create Purchase Documents** action is available on the E-Documents list page.

- **New Sales Correction Types and Aggregated Discount**

  Two new correction types have been introduced:

  - Aggregated Discount

  - Another Document Data (not KSeF 2K)

  The existing **Document Data** correction type has been renamed to **Customer Data (KSeF 2K)**. A new **Discount Credit Memo Account** field has been added to General Posting Setup and is available on both list and card pages.

  For Aggregated Discount corrections, credit memo lines are aggregated by G/L account and VAT posting group into combined lines. Posting account selection follows this order:

  1.  Discount Credit Memo Account

  2.  Sales Price Credit Memo Account

  3.  Standard Sales Credit Memo Account

  Before/After lines are not generated for this correction type. Validation logic and related error handling have been extended so that Aggregated Discount is supported in cumulative correction scenarios.

- **Exchange Differences preview posting**

  A new **Preview Posting** option has been added to the Exchange Differences report request page. When enabled, the report runs in preview mode using posting preview without creating ledger entries.

- **Descriptive credit memo (header-only corrections)**

  Support has been introduced for corrections that affect only header-level data and do not change amounts. This allows creation of correction invoices for changes such as dates or indicators without invoice lines.

  The correction can be posted as a zero-value credit memo. When this correction type is selected, existing lines are removed and the XML contains only final values.

- **KSeF integration and processing updates**

  - Partner 3 assignment logic updated for customers using **EXW KSeF Partner 3 Role** together with **EXW Unit JST** or **EXW Unit GV**

  - Public procedures **GetUPO** and **CloseSession** added

  - QR Code II generation protected with GUI availability check

  - Correction type validation extended to include Another Document Data together with Customer Data (KSeF 2K)

- **SAFT processing improvements**

  - Amount and IntegerAmount fields updated to support larger values using BigInteger

  - VDEK dimension lookup guarded against missing VAT-GL relations

#### Bug fixes

- **Correct country code handling for non-EU transactions (KSeF)**

  The **KodKraju** country code value in KSeF XML is now derived from the VAT Registration Number instead of the Customer Country Code.

  The fix corrects scenarios where identification data used a country code inconsistent with the VAT or tax identification number. Handling of Polish NIP formatting has been corrected and logic for non-EU transactions has been extended to ensure consistent XML population while address-related country fields remain unchanged.

- **Correct line numbering for correction invoices (KSeF FA(3))**

  The FA(3) XML export has been corrected for correction invoices that use Before/After lines. For this scenario, the numbering of **NrWierszaFa** must follow the KSeF FA(3) requirements, where each After line uses the same line number as the corresponding Before line from which it originates.

  The export now derives **NrWierszaFa** from the originating correction line to ensure consistent numbering for paired Before/After entries. A new **Credit Memo Line No.** field is used to store this reference and assign correct values for KOR, KOR_ROZ and KOR_ZAL document types.

- **KSeF ID synchronization between VAT entries and document header**

  This change applies to the purchase side only, where synchronization was previously missing. Synchronization for the sales side was already working correctly. When a KSeF ID is updated on a VAT entry, the value is now synchronized with:

  - all related VAT entries for the same document and posting date

  - Purchase Invoice Header

  - Purchase Credit Memo Header

- **Sales Credit Memo not sent automatically to KSeF (Job Queue)**

  Credit memos without Before/After lines are now correctly processed in Job Queue scenarios. Unsupported UI calls during background execution have been removed.

- **Incorrect trial balance data in SAFT (JPK) KR PD**

  Calculation and mapping logic for ZOiS fields (S_4–S_11) has been corrected. Debit and Credit assignments for S6/S7 and S8/S9 have been fixed. For non-year-end periods, RPD fields (K_1–K_8) are now set to zero. Opening balance filtering uses ClosingDate(YearFrom - 1) and numeric processing has been adjusted to prevent overflow.

- **Exchange rate adjustment missing entries**

  Entries that were open on the balance sheet date are now included in the valuation even if they were closed before the adjustment process was executed.

- **Missing PL translations in SAFT archive**

  Localization coverage has been completed for SAFT archive functionality including pages, tables, actions and system messages.
