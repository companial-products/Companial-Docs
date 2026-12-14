# Localization for Poland Release Notes 3.0.24.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.24.0 – October 30th, 2026](#version-30240--october-30th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features and improvements](#features-and-improvements)
    - [Bug fixes](#bug-fixes)

## Version 3.0.24.0 – October 30th, 2026

This release introduces major extensions to KSeF processing, including batch sending of invoices, package-based retrieval of incoming documents, KSeF documents in Posting Preview, PDF download of KSeF visualizations and improved XSD schema validation.

The release also extends support for sales corrections and prepayments, improves the KSeF invoice visualization and permissions and resolves issues affecting KSeF batch processing and integration with the Polish VAT White List service.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- KSeF functionality activated in Business Central when using KSeF

- Allow HttpClient Requests enabled for the relevant extensions when using KSeF communication:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

- Companial License Management version 1.2.0.0 or later.

### Changes

#### Features and improvements

- **KSeF – Batch sending of invoices**

  KSeF invoices can now be sent in batches. On the KSeF Invoices page, users can select documents with the status Ready to send or Sending error and use the Send as Batch action to submit them to KSeF in one batch session.

  A batch can contain up to 10,000 invoices. Individual document statuses remain available after processing.

  The related batch can be reviewed from KSeF Session Management using the Batch File action, which opens the KSeF Batch Files page. This provides access to the batch and the XML files of the invoices included in it.

  A new Store Batch File setting in KSeF Connection Setup determines whether the batch ZIP archive is stored in the Business Central database.

- **KSeF – Receiving incoming documents in packages**

  The inbound KSeF process has been extended with package-based document retrieval.

  A new Receive KSeF Documents in parcels action is available on the E-Documents, E-Document Card and E-Document Service pages and opens the KSeF Package Imports page.

  Using Import Package, the user specifies a From Date/Time and To Date/Time range for the documents to be retrieved from KSeF. A single package-import request can cover a period of up to 90 days.

  Two new fields have been added to KSeF Connection Setup: Package Import Mode and Package Import Up To Date/Time.

  Package Import Mode provides two processing modes:

  - Download and Process

  - Download Only

  The package import functionality also includes additional technical actions for working with downloaded packages and their data. These actions are hidden from the standard user interface and are intended for technical use and further processing scenarios.

  This functionality addresses the previous limitation where synchronizing larger volumes of incoming KSeF documents could require repeated manual synchronization because of limits on the number of XML files returned by the Ministry of Finance endpoint.

- **KSeF – KSeF document in Posting Preview**

  The standard Business Central Posting Preview for sales invoices and sales credit memos has been extended to include the KSeF document that would be created during posting.

  The KSeF Header entry in Posting Preview opens the KSeF Invoice (Preview) page, where users can review the generated KSeF data and use the Show XML File, Preview and Verify XML actions. Document-data sales credit memo corrections are also supported in Posting Preview.

- **KSeF – Enhanced FA(3) invoice visualization**

  The default KSeF invoice visualization has been updated to provide more complete coverage of information contained in the FA(3) structured invoice. The updated visualization improves the presentation of information previously missing or insufficiently exposed in Business Central, including additional invoice data, line-level information and the Settlements (Rozliczenia) section. The visualization uses stylesheet version 1.0.2.

- **KSeF – Download invoice visualization as PDF**

  The KSeF invoice visualization can now be downloaded directly as a PDF file. The new Download PDF action saves the visualization as a PDF using the KSeF document number as the file name.

- **KSeF – Improved XSD schema dependency handling**

  KSeF XML verification now supports schemas referenced by the main KSeF XSD file.

  When an XSD file is imported in KSeF Version Setup, referenced schemas are also downloaded.

  Two new actions are available:

  - Show Schema Dependencies to review the schemas associated with the main XSD,

  - Refresh Schema Dependencies to download the referenced schemas again.

  Verify XML File validates the document against the main schema and its available dependencies. The Verify XML File action on the KSeF Invoice page is now always available.

- **Sales corrections – Support for in-plus correction invoices**

  The process for supporting sales correction invoices that increase the value of the original invoice has been established. This enables users to issue a correction invoice instead of using a regular sales invoice as a workaround when an increase in price, quantity or value needs to be documented as a correction.

  For an in-plus correction, Skip Check Document Type in General Ledger Setup must be enabled, while Applies-to Doc. Type and Applies-to Doc. No. on the sales credit memo should remain empty.

- **Sales prepayments – VAT rate based on sales order lines**

  VAT handling for sales prepayment invoices has been improved. Prepayment VAT % is now determined from the VAT Posting Setup applicable to the VAT Business Posting Group and VAT Product Posting Group of the sales order line instead of relying on the VAT configuration of the advance G/L account.

  When Compress Prepayment is enabled, lines with a prepayment must use the same VAT Product Posting Group. The Compress Prepayment setting cannot be changed while a line contains a Prepayment %.

- **KSeF Import – Local currency documents**

  For incoming KSeF invoices in the company's local currency, Currency Code is now left blank on both the E-Document and the resulting purchase document. This aligns imported KSeF documents with the standard Business Central handling of local-currency documents.

- **KSeF – Permission set updates**

  KSeF-related permission sets have been updated for the objects introduced and used by the current functionality. The Polish Functionality Setup permission set now includes access to:

  - KSeF Connection Setup

  - KSeF Schema Dependency

  New KSeF tables and pages have also been added to the relevant KSeF and All permission sets.

- **Technical dependency update**

  Localization for Poland now depends on Companial License Management version 1.2.0.0.

#### Bug fixes

- **VAT White List – API communication**

  The API address used for Polish VAT White List bank account verification has been corrected.

  Previously, the generated request could contain an additional / in the API URL, resulting in an HTTP 404 / WL-190 error. Bank account verification now generates the correct Ministry of Finance API request.

- **VAT Status verification – API communication**

  VAT Status verification has been corrected for requests initiated from Business Central.

  The API URL could previously contain an additional /, resulting in an HTTP 404 / WL-190 response from the Ministry of Finance service. The corrected URL is now used for VAT Status verification.
