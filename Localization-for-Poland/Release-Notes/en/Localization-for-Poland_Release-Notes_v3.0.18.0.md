# Localization for Poland Release Notes 3.0.18.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.18.0 – May 28<sup>th</sup>, 2026](#version-30180--may-28th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.18.0 – May 28<sup>th</sup>, 2026

This release focuses on strengthening correctness, predictability, and auditability across KSeF, SAFT (JPK), VAT EU (VIES), and sales correction scenarios.

Version 3.0.18.0 does not introduce entirely new business processes; instead, it consolidates and hardens recently introduced functionality, addressing edge cases identified by partners during real‑life usage. Special attention has been paid to preventing premature KSeF document creation, improving visualization and preview capabilities, enhancing archival traceability for SAFT, and ensuring compliance‑correct handling of VIES corrections.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **KSeF Import – Enhanced visualization of imported purchase invoices (FA(3) data parity)**

  The visualization of purchase invoices imported from KSeF has been significantly enhanced to more accurately reflect the full content of the FA(3) XML structure.

  Previously, the invoice preview available in Business Central did not display all legally and business‑relevant information contained in the KSeF XML, which required users to verify invoice details directly in the KSeF system.

  With this update:

  - the visualization has been extended to better align with the official KSeF invoice view,\
    additional FA(3) elements are now presented in Business Central, improving data completeness and transparency,

  - users can reliably review imported purchase invoices without referring back to the KSeF portal.

  The enhanced visualization includes, among others:

  - corrected invoice references and correction context,

  - display of corrected and referenced invoices (including prepayment scenarios),

  - support for buyer data corrections (Podmiot 2K),

  - presentation of third‑party entities (Podmiot 3, first occurrence),

  - contract and order information (number, date, value),

  - order lines and additional FA(3 elements relevant for correction and special scenarios.

  In addition, a new configuration option has been introduced in KSeF Setup that allows customers and partners to enable visualization based on a custom XSL file and upload and manage their own XSL transformation for KSeF invoice previews.

  This feature improves compliance with VAT Act requirements, enhances audit readiness, and provides greater flexibility for partners and customers who need tailored KSeF invoice visualization within Business Central.

- **KSeF – Controlled KSeF document creation using KSeF Ready flag**

  To prevent premature or unintended creation of KSeF documents, the system now controls KSeF document creation using a dedicated **KSeF Ready** flag.

  Previously, KSeF documents could be created or picked up by automation mechanisms while the posting process was still in progress or when documents were created only temporarily (for example during preview posting). This could lead to invalid, duplicate, or incorrectly numbered KSeF documents.

  With this update:

  - after posting a Sales or Service invoice or credit memo, the document is marked as **KSeF Ready**

  - KSeF documents are created only when the **KSeF Ready** flag is set to true

  - documents created during preview posting or intermediate processing are excluded from KSeF creation

  - when a posted sales document is deleted, it is automatically marked as **Skip in KSeF**

  - for existing data, an upgrade routine sets **KSeF Ready = true** for all posted documents that are not marked as Skip in KSeF

  - manual actions **Create KSeF Document** and **Create and Open KSeF Document** on Posted Sales Invoices automatically set the flag before creation

  This mechanism improves predictability, eliminates the risk of premature or duplicate KSeF submissions, and significantly strengthens the reliability of both manual and automated KSeF processing.

- **KSeF – Invoice preview action**

  A **Preview** action has been added to the KSeF Invoice page.\
  The action renders the KSeF XML file as an HTML preview using the configured XSL transformation (standard or custom).

  This allows users to visually review the exact content of the KSeF document directly in Business Central, improving usability and reducing the need to verify documents in the external KSeF portal.

- **KSeF – VAT country code handling improvements**

  Country code handling in KSeF documents has been improved to ensure correctness and consistency across EU and non‑EU scenarios.

  With this update:

  - **Customer VAT Country Code** and **Partner 3 VAT Country Code** are stored directly on the KSeF document header

  - the fields are visible on the KSeF Invoice page

  - EU VAT registration number country detection has been centralized and standardized

  These changes ensure that country identification in KSeF FA(3) XML is derived from the correct tax identification context and remains aligned with VAT EU (VIES) logic and SAFT VAT reporting.

- **VAT EU (VIES) – Improved determination of EU transactions and partner extensibility**

  The logic responsible for determining which transactions are included in the VAT EU (VIES) declaration has been improved and clarified.

  Previously, the inclusion of transactions relied on a limited and sometimes unclear set of conditions, which could result in inconsistencies between VAT EU declarations and SAFT VAT reporting, particularly in complex cross‑border scenarios.

  With this update:

  - the VAT ID country prefix serves as the primary determinant for EU transaction qualification,

  - EU membership validation is consistently applied based on country/region configuration,

  - VAT EU (VIES) reporting is aligned with SAFT VAT data, ensuring reporting consistency.

  In addition, new integration events allow partners to override or extend the default logic, implement customer‑specific validation rules, and fully control VAT EU statement line creation where standard logic is insufficient.

- **VAT EU (VIES) – Correction statement XML export**

  For VAT EU (VIES) statements of type **Correction**, the system now generates an XML file using the dedicated correction schema.

  With this update:

  - correction XML files are generated in the official VIE‑K format

  - each correction line includes values from the matching original statement period

  - lines where the amount and EU 3‑party trade flag are unchanged are excluded

  - **Amount (LCY) Before** and **EU 3‑Party Trade Before** columns are available on VIES Statement Lines for correction statements

  This ensures that VAT EU correction reporting is fully compliant with Ministry of Finance requirements and accepted validation rules.

- **SAFT (JPK) – SAFT declaration history and archive**

  A new SAFT declaration history and archiving mechanism has been introduced to improve traceability, audit readiness, and long‑term control over generated SAFT (JPK) files.

  Previously, once a SAFT file was generated and exported, there was no centralized history showing which records were used, what data snapshot was included, or how to re‑export a previously generated declaration.

  With this update:

  - generated SAFT files are archived together with the underlying statement entries

  - users can provide an archive description during generation

  - archived files and entries can be reviewed from dedicated archive pages

  - XML files can be re‑exported directly from the archive without regenerating data

  - archived entries can be restored for verification or correction scenarios

  - both monthly and quarterly SAFT files are supported

  - the default SAFT VAT schema version is now **V7x_v3**

  This significantly improves transparency, audit readiness, and control over SAFT reporting.

- **Sales Credit Memo – Create all Item Lines per correction reason**

  The **Create all Item Lines** setting used in sales correction scenarios has been relocated from Sales & Receivables Setup to the Sales Correction Reason configuration.

  With this update:

  - the setting can be configured per correction reason

  - correction behavior can be tailored to specific business scenarios

  - configuration responsibility is clearer and more logically aligned with correction logic

  - the obsolete setup field has been deprecated

  This change improves configuration clarity and enables more granular handling of sales correction scenarios.

#### Bug fixes

- **KSeF – Correct handling of the Podmiot2K section in credit memo XML**

  The generation of the Podmiot2K section in KSeF FA(3) XML for sales credit memos has been corrected.\
  Previously, the Podmiot2K node was included regardless of whether the credit memo represented a document data correction.

  The behaviour has been adjusted so that:

  - Podmiot2K is generated only for credit memos classified as Document Data Corrections

  - the section is omitted for all other credit memo types

  - the resulting FA(3) XML is fully aligned with KSeF semantic and validation requirements

  This prevents unnecessary or invalid Podmiot2K data from being included in KSeF documents and improves compliance of corrective credit memo scenarios.

- **KSeF – Prevented sending preview‑posted sales documents to KSeF via job queue**

  An issue has been corrected where preview posting of sales invoices or credit memos could unintentionally trigger KSeF processing.

  Previously, documents created temporarily during preview posting could be picked up by the KSeF job queue and sent to KSeF, resulting in duplicate or invalid submissions.

  The behaviour has been corrected so that:

  - preview‑posted documents are explicitly excluded from KSeF processing

  - KSeF documents can be created and sent only after posting is fully committed

  - duplicate or incorrectly numbered KSeF submissions are prevented

  This ensures that only valid, fully posted sales documents are processed by KSeF automation.

- **VAT EU (VIES) – Correct generation of XML for correction statements**

  An issue that prevented generating XML files for VAT EU correction statements has been corrected.

  Previously, correction statements failed validation due to incorrect handling of the statement header type, making it impossible to generate compliant correction XML files.

  With this fix:

  - correction statements are generated using the correct XML schema

  - header handling is aligned with correction requirements

  - exported correction files contain only changed values

  This restores full support for VAT EU correction reporting.

- **SAFT (JPK) VAT – Correct default selection of SAFT schema version**

  An issue has been corrected where the SAFT VAT schema defaulted to an outdated version regardless of setup configuration.

  The default SAFT VAT version is now aligned with the currently valid version configured in SAFT Setup, eliminating the need for manual adjustments and reducing the risk of generating files using incorrect schemas.

- **KSeF – Contract number (Nr Umowy) correctly included in FA(3) XML**

  The generation of FA(3) XML has been corrected so that the contract number (**Nr Umowy**) is included whenever it is provided on the KSeF document.

  Previously, the contract number was omitted if the contract date was not filled.\
  This dependency has been removed to ensure correct and predictable export of contract information.

- **KSeF – Culture‑invariant numeric formatting in FA(3) XML**

  A compliance issue has been corrected where numeric values in FA(3) XML could be formatted differently depending on user language or regional settings.

  All numeric values are now serialized using a culture‑invariant format (dot as decimal separator, no thousand separators), ensuring consistent, compliant XML output in all environments.

- **KSeF – Corrected permission handling for full KSeF sending automation (Job Queue)**

  An issue has been corrected where users running full KSeF sending automation (with KSeF Invoice Creation Mode set to automatic and KSeF processing executed via Job Queue) could encounter permission errors related to the underlying E‑Documents mechanism.

  The KSeF automation process is based on the standard E-Documents framework in Business Central and is executed by a dedicated job queue that generates FA(3) XML, sends documents to KSeF and processes responses.

  In some scenarios, the user context used by the job queue required access not covered by the KSeF-specific permissions, causing the automation run to fail.

  The behavior has been adjusted so that:

  - KSeF automation can run reliably in the background via Job Queue without triggering unexpected permission issues in E‑Documents-related operations

  - the required permission scope for users working with KSeF documents is aligned with the documented requirement to assign EXW KSeF, while recognizing that additional standard Business Central permission sets may be needed depending on E‑Documents configuration.

  This fix improves stability of end‑to‑end KSeF automation and reduces the risk of failures caused by missing permissions during background processing.

- **KSeF – Correct country code handling for non‑EU transactions**

  An issue has been corrected in the generation of KSeF FA(3) XML where an incorrect country code (Kod Kraju) could be assigned for non‑EU transactions.

  Previously, in scenarios where a customer was registered outside the EU and used a non‑EU VAT or tax identification number (for example, Swiss CHE…), the XML incorrectly populated the KodKraju field in the identification section based on the Customer Country/Region Code from the customer card (for example, PT). This resulted in inconsistent or misleading country identification in the KSeF XML.

  The behavior has been corrected so that:

  - for non‑EU transactions, the country code in the identification section is derived correctly from the tax identification context,

  - invalid reuse of the customer’s country/region code for non‑EU VAT or tax IDs is prevented,

  - the FA(3) XML structure reflects correct country information for both EU and non‑EU scenarios,

  - address‑related country codes remain unchanged and continue to be populated correctly.

  This fix ensures proper country identification in KSeF documents, aligns KSeF behavior with corrected VIES logic, and improves compliance and data consistency for cross‑border transactions outside the EU.

- **KSeF Import – Corrected handling of line removal for purchase correction invoices**

  A regression has been corrected in the KSeF import logic related to purchase correction invoices (credit memos).

  In earlier versions, a dedicated mechanism was intentionally introduced to omit document lines when importing correction invoices that contain before/after lines, as such scenarios cannot be reliably mapped automatically. This behavior was already documented and remains unchanged.

  However, due to an issue in the implementation, the line‑removal logic was applied too broadly and also removed lines in other purchase correction scenarios where before/after lines were not present. As a result:

  - document lines were omitted even for correction invoices that should have had lines created,

  - imported purchase credit memos could be incomplete despite having a supported structure.

  The logic has been corrected so that:

  - line removal is applied only to purchase correction invoices that actually contain before/after lines,

  - purchase correction invoices without before/after structures now correctly create document lines during import,
