# Localization for Poland Release Notes 3.0.14.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.14.0 – March 30<sup>th</sup>, 2026](#version-30140--march-30th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.14.0 – March 30<sup>th</sup>, 2026

This release for Localization for Poland delivers a comprehensive set of enhancements and fixes focused primarily on KSeF (National e‑Invoicing System), E‑Documents processing and full compatibility with Microsoft Dynamics 365 Business Central version 28.

This release addresses real‑life partner feedback and ensures improved data quality, compliance with Polish VAT regulations, and higher reliability of processes interacting with KSeF.

A significant part of the update concentrates on the handling of inbound and outbound KSeF documents, including corrections in FA(3) XML generation, improved field mapping, error‑handling logic, and enhanced document retrieval using paging parameters. Additional improvements have been made in VAT registers, general‑ledger postings, printouts and auxiliary financial processes such as vendor reposting.

BC28 compatibility adjustments ensure seamless operation of the localization on the latest version of Business Central, reflecting changes in the base application, platform and E‑Documents framework.

This release aims to deliver a stable, compliant, and extensible foundation for partners and customers preparing for the continued rollout of KSeF and evolving Polish tax requirements.

Details of the changes have been described below and in the documentation.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E‑Document Core

### Changes

#### Features

- **Compatibility with Business Central 28**

  The Localization for Poland has been updated to ensure full compatibility with Microsoft Dynamics 365 Business Central version 28, including all platform and application-layer changes introduced in this release.

  The update includes:

  - reviewing and updating dependent objects affected by changes in the BC28 base application,

  - adapting integrations with the E‑Documents framework and new extensibility points introduced in BC28,

  - verifying and adjusting KSeF, SAF‑T (JPK), and other PL localization features to align with updated APIs and data structures,

  - ensuring smooth upgrade and operational stability in environments running on BC28.

  This update guarantees that the localization operates correctly on the newest version of Business Central and supports seamless customer upgrades to BC28.

- **KSeF - Downloading purchase invoices and integration with the standard E‑Documents framework**

  Support for importing purchase invoices and purchase credit memos from KSeF has been added. This functionality is built on top of the standard Business Central E‑Documents framework, which handles the intake, classification, and processing of inbound documents.\
  The Polish Localization extends this framework to include:

  - integration with the KSeF API layer already used for outbound documents,

  - downloading FA(3) files and passing them into the standard E‑Documents pipeline,

  - mapping FA(3) content into purchase invoice and purchase credit memo headers,

  - automatic creation of purchase document headers based on KSeF data,

  - visualization of invoice content inside Business Central using the KSeF visualization endpoint (HTML/PDF) or XSLT-based rendering of the FA(3) XML.

  This functionality enables users to review, validate, and process purchase documents obtained from KSeF without leaving Business Central.

- **KSeF - Events enabling extension of purchase document creation logic**

  Events have been added to allow custom logic to be injected during the creation of purchase document headers and lines from FA(3).

  These events allow extension developers to influence data mapping and document construction. They include, among others:

  - an event exposing TempPurchLine before line insertion,

  - OnBeforeInsertEDocumentTempPurchHeader for header initialization control.

- **KSeF - Configuration for skipping comment lines**

  A new option has been introduced in the KSeF Setup allowing administrators to define whether comment lines should be included in the generated KSeF documents.

  The line‑generation procedures now respect this configuration and omit comment lines when required.

- **Prepayment invoices - PL‑specific document layouts**

  PL‑specific printout layouts have been introduced for Prepayment Invoices (ROZ) and Prepayment Credit Memos (KOR_ROZ).

  These layouts include required information defined by Polish VAT regulations and support:

  - structuring the document in line with Polish legal requirements,

  - presenting lists of related prepayment documents,

  - handling scenarios where prepayment document identifiers come from KSeF, including KSeF document numbers.

- **REGON - Public function for retrieving contractor data from government services**

  The REGON integration has been extended to allow external extensions to retrieve contractor data directly from the governmental registry.

  Previously, the REGON connector logic existed only inside codeunit 72271788 “EXW PLX Regon Svc. Connector”, which had internal access and could not be used by partner extensions.

  To support automation and custom integration scenarios, a new public method has been added to codeunit 72271787 “EXW PLX Regon Svc. Mgt.”.

  The method enables retrieving company information based on VAT Registration Number and returns data through reference parameters, including:

  - REGON identifier,

  - contractor name,

  - postal code,

  - address lines,

  - city,

  - country code.

  This addition provides extensibility and allows partners to build their own solutions using authoritative REGON data without relying on internal localization components.

- **KSeF - Incorrect XML structure in outbound documents due to missing XmlName attribute**

  An issue was identified in the FA(3) XML generation process for outbound KSeF documents, where the element representing the customer number lacked the explicit attribute XmlName = 'NrKlienta'. As a result, instead of producing the required element, the XML serializer generated an element name based on the internal field identifier, leading to:

  - non‑compliance with the FA(3) schema,

  - processing or validation errors on the KSeF side,

  - incorrect mapping of customer information by downstream systems.

  The XML generation logic has been updated to ensure that:

  - the customer‑number element explicitly uses XmlName = 'NrKlienta',

  - the generated FA(3) XML fully complies with the KSeF structure specification,

  - empty values continue to be skipped correctly through the existing currXMLport.Skip() logic.

  This update ensures proper element naming and guarantees that outbound documents meet the formal KSeF FA(3) requirements.

- **KSeF – Incorrect XML node name in FA(3) export**

  The XML node used to represent the customer number has been corrected in the FA(3) export structure.\
  In the XML Port linked to the EXW KSeF Management codeunit, the element was previously generated as \<Partner3NrKlienta\>, whereas the FA(3) schema requires the node name \<NrKlienta\>.

  The XML Port definition has been updated to output the correct \<NrKlienta\> node, ensuring full compliance with the FA(3) schema used by KSeF.

- **Reverse Charge – Incorrect VAT register values for partially non‑deductible VAT**

  For purchase invoices using the Reverse Charge mechanism with a configuration involving partially non‑deductible VAT (e.g., 50%), the system posted correct entries to the general ledger, but the VAT Register contained incorrect values for the Sales – Output VAT line.

  The base and VAT amount were calculated only from the deductible portion of the net amount, whereas under Reverse Charge the Output VAT must always be calculated from the full net value of the document.

  The VAT register calculation logic has been updated so that, under Reverse Charge, the base and VAT amounts are derived from the full net amount regardless of the non‑deductible VAT percentage.

  This ensures consistency between VAT Register entries and general ledger postings and correctly reflects both deductible and non‑deductible portions of VAT.

- **KSeF – Events enabling extension of incoming invoice line creation (CU 72271650)**

  To support partner requirements, the KSeF purchase‑invoice import process has been extended with new events allowing custom logic to be executed during the creation of document lines.

  In codeunit 72271650 “EXW KSeF Incoming XML Parser”, a new event has been added in the CreateSinglePurchaseLine function, triggered before inserting the purchase line into the temporary structure.

  The event exposes the TempPurchLine parameter, allowing extensions to adjust or supplement line data before it is written.

  An additional event, OnBeforeInsertEDocumentTempPurchHeader, has been introduced to enable extension of the purchase document header creation process when importing FA(3) documents.

  This enhancement increases flexibility and allows partners to tailor both line‑level and header‑level processing to their specific business needs.

#### Bug fixes

- **KSeF - Delivery date (P_6) mapping during purchase invoice import**

  The KSeF import logic has been extended to correctly interpret and transfer the delivery date provided in FA(3) XML files.

  The value from field P_6 is now assigned to the EXW Service/Goods Delivery Date field on purchase documents.

  This ensures that all required localization fields are populated automatically and that documents can be posted in batch without manual data completion.

- **KSeF - Correct customer data assignment when Sell‑to differs from Customer**

  The customer‑mapping logic used when generating KSeF documents has been updated to ensure that the Partner 3 fields are populated with the correct counterpart information.

  If the Sell‑to Customer differs from the primary Customer No., the Sell‑to data is now used consistently.

  This ensures that the KSeF document reflects the correct party information in alignment with Business Central document structure.

- **KSeF - Event exposing VendorNIP for supplier creation**

  A new event has been added to expose the VendorNIP value when parsing vendor information during KSeF invoice import.

  This allows extensions to automatically create or update supplier records based on data extracted from KSeF FA(3) XML files.

- **KSeF - Correct XML node name**

  The FA(3) XML generation logic has been updated to use the correct XML element name for customer identification.

  This replaces the previous node name and ensures consistency with the official FA(3) structure and KSeF validation requirements.

- **KSeF - Quantity precision in FA(3) XML**

  The Quantity field in the KSeF Line data structure has been updated with appropriate decimal precision settings.

  This ensures that quantity values from Business Central documents are included in the FA(3) XML without truncation and remain consistent with source document data.

- **KSeF - Controlled behavior for re‑downloading failed inbound documents**

  The inbound KSeF retrieval mechanism has been enhanced so that documents encountering processing errors are not repeatedly re‑downloaded.

  Instead, a single E‑Document entry is created and marked as failed. Further processing requires a deliberate user action.

  This prevents uncontrolled data growth and improves clarity when reviewing and troubleshooting inbound KSeF documents.

- **KSeF - Invoice printouts when KSeF is disabled**

  The printout logic for sales invoices and credit memos has been adjusted so that KSeF configuration is not required when the KSeF feature is disabled.

  Conditional validation steps were added to ensure that printouts can be generated normally, regardless of whether the KSeF Setup table exists.

- **KSeF - Document Capture integration: VAT verification sequence**

  The processing sequence used during Continia Document Capture registration has been corrected so that VAT verification occurs only after the corresponding Sales Order record has been created.

  This prevents errors caused by attempting to validate VAT before the underlying document exists in the database.

- **KSeF - Support for downloading more than 10 inbound documents**

  The logic for retrieving inbound documents from KSeF has been extended to use the PageSize and PageOffset parameters provided by the KSeF API.

  This enables Business Central to download the complete set of available inbound documents, instead of being limited to the default set of 10.

- **Postponed VAT - Reverse Charge**

  The handling of the Postponed VAT flag has been extended to ensure correct account assignment in Reverse Charge scenarios.

  When the flag is enabled, VAT amounts are now posted to postponed VAT accounts as defined in VAT Posting Setup.

  This aligns the Reverse Charge process with domestic postponed‑VAT logic and ensures consistent VAT accounting.

- **JPK_VAT - Extraction of country code from VAT/TIN numbers**

  The mechanism responsible for interpreting country prefixes in VAT/TIN numbers has been improved to avoid assigning unsupported or invalid country codes.

  Prefixes such as “EU” or others not corresponding to official country codes are no longer incorrectly treated as country identifiers.

- **Sales Invoice printout - Sell‑to information**

  The sales invoice printout layout has been updated to include full Sell‑to Customer information alongside the Bill‑to Customer details.

  This ensures that printed invoices reflect all relevant customer identification data.

- **Repost to Vendor - Source Code assignment**

  The reposting process for transferring payables between vendors has been enhanced to support assigning a Source Code to the resulting general‑ledger entries.

  A new configuration field has been added to Source Code Setup, and the posting logic has been updated accordingly.

  This ensures that the D_5 field in the SAF‑T (JPK) structure is populated correctly and that reposted transactions are consistently classified.

- **JPK_V7M Correction – Invalid XML structure caused by empty Declaration node**

  During the generation of a JPK_V7M correction file for the records (ewidencja) section, the system added an empty element to the resulting XML file.

  Although the element did not contain any declaration‑related data, its presence led to non‑compliance with the official JPK_V7M XML schema, causing the file to fail validation.

  The generation mechanism for JPK_V7M corrections has been updated so that the node is included only when declaration content is required, and is omitted entirely for corrections related exclusively to the records section.

  This ensures that the resulting XML structure fully complies with the schema and passes external validation without requiring manual edits.

- **Post Back in Adjust Currency Exchange Rates – incorrect aggregation of entries and missing separation in SAFT KR_PD**

  When executing Post Back during currency exchange rate adjustment, the system created one aggregated G/L entry for multiple independent revaluation operations.

  This resulted in:

  - incorrect grouping of financial transactions,

  - only a single Zapis node in the SAFT KR_PD file,

  - loss of transaction-level traceability required by the CIT schema.

  The posting logic has been enhanced so that:

  - each revaluation operation generates a separate G/L entry,

  - the SAFT KR_PD file contains one Zapis node per transaction,

  - full traceability is preserved in all CIT reporting outputs.

  These changes ensure correctness and conformity with the KR_PD structure.

- **JPK CIT – KR_PD structure correction (ZOiS, mandatory fields, source codes, D5/D10)**

  During JPK CIT testing, multiple inconsistencies were identified in the generated SAFT KR_PD file:

  - missing mandatory ZOiS node between Contractor and Journal sections,

  - missing validation for mandatory County (Powiat) and Municipality (Gmina) fields for Entity 1,

  - missing source reference for FIFO valuation of bank accounts,

  - incorrect or empty D_5 and D_10 fields for both revaluation and purchase documents,

  - posting descriptions not transferred into D_10.

  The following improvements were introduced:

  - Added the required ZOiS node in accordance with the JPK CIT schema.

  - Added validation ensuring mandatory County and Municipality fields are provided.

  - FIFO valuation of bank accounts now provides source reference data, enabling correct population of D_5 and D_10.

  - The generation logic for D_5 and D_10 has been enhanced to correctly reflect source codes and posting descriptions.

  - Added a new field in SAFT Setup for configuring identifier generation.

  - Improved handling of purchase invoices so that D_10 receives the correct posting description.

  These updates ensure full compliance of the KR_PD file with the JPK CIT logical structure.

- **KSeF – Incorrect XML structure in outbound documents due to missing XmlName attribute**

  An issue was identified in the FA(3) XML generation for outbound KSeF documents where the XML element responsible for the customer number did not include the required attribute XmlName = 'NrKlienta'.

  As a result, an incorrect technical node was generated instead of the expected FA(3) element, causing:

  - non‑compliance with the FA(3) schema,

  - rejection or processing errors on the KSeF side,

  - incorrect mapping of customer data in downstream systems.

  The XML generation logic has been updated to:

  - ensure the element explicitly uses XmlName = 'NrKlienta',

  - guarantee that the FA(3) XML structure follows the official KSeF specification,

  - properly skip empty values using the existing currXMLport.Skip() mechanism.

  This correction ensures that outbound KSeF XML documents are structurally valid and compliant.

- **KSeF – Incorrect XML node name in FA(3) export**

  The FA(3) XML export module has been corrected to use the proper node name for the customer number.

  Previously, the XML port generated the \<Partner3NrKlienta\> element, whereas the FA(3) schema requires \<NrKlienta\>.

  The definition has been updated so the XML output uses the correct node name, ensuring FA(3) compliance for KSeF document submission.

- **Reverse Charge – incorrect VAT register values for partially non‑deductible VAT (50%)**

  For purchase invoices under the Reverse Charge mechanism with partially non‑deductible VAT (e.g., 50%), the system posted correct G/L entries but incorrect values in the VAT Register.

  The Output VAT base and amount were incorrectly calculated from the deductible portion only, instead of the full net value required for Reverse Charge.

  The VAT register logic has been updated so that:

  - Output VAT is always calculated from the full net amount,

  - the deductible portion is applied only to the Input VAT line,

  - VAT Register entries remain consistent with the G/L.

  This ensures correct VAT treatment for Reverse Charge scenarios with partial deductibility.

- **KSeF – Job queue handling when no outbound documents exist (CU EXW KSeF Sales Job)**

  When the KSeF sending job was executed with no documents pending for transmission, the process incorrectly ended in an error, even though this scenario is valid.

  The logic in codeunit EXW KSeF Sales Job has been updated so that the absence of documents no longer triggers an error.

  The job now completes successfully with a “Completed” status, without attempting to update E‑Document statuses for an empty batch.
