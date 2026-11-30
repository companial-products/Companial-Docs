# Localization for Poland Release Notes 3.0.25.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.25.0 – November 16<sup>th</sup>, 2026](#version-30250--november-16th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features and improvements](#features-and-improvements)
    - [Bug fixes](#bug-fixes)
    - [Breaking change for extensions](#breaking-change-for-extensions)
    - [Setup after update](#setup-after-update)

## Version 3.0.25.0 – November 16<sup>th</sup>, 2026

Version 3.0.25.0 is a hotfix release for Localization for Poland that introduces support for the JPK_MAG(2) structure and extends JPK_KR_PD and JPK_ST_KR reporting with additional setup and reporting data. It also improves incoming KSeF document processing, FA(3) XML generation, corrective sales credit memos with item tracking, VAT presentation on sales and service document printouts, Intrastat valuation, Repost to Vendor and communication with the Ministry of Finance VAT White List service.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28.

- KSeF functionality activated in Business Central when using KSeF.

- Allow HttpClient Requests enabled for the relevant extensions when using KSeF communication:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

- Companial License Management version 1.2.0.0 or later.

### Changes

#### Features and improvements

- **SAFT (JPK) – Support for JPK_MAG(2)**

  Support for generating warehouse reporting files in the JPK_MAG(2) structure has been introduced.

  A new Export SAFT MAG (2) File option is available in the Create SAFT Files report. It operates independently from the existing JPK_MAG export and generates a JPK_MAG(2) file for the selected location, starting date and ending date.

  The export uses item ledger entries and related value entries to prepare warehouse movements for the reporting period. Depending on the type and direction of the inventory movement, entries are classified into the following JPK_MAG(2) document sections:

  - PZ – external receipt,

  - PW – internal receipt,

  - WZ – external issue,

  - RW – internal issue,

  - MMWE – warehouse transfer receipt,

  - MMWY – warehouse transfer issue.

  For PZ and WZ documents, the generated file can include the counterparty and related invoice information, including invoice number, invoice date and KSeF number.

  The export also includes physical inventory data in the INW section for posted physical inventory orders within the selected reporting period and location.

  The existing JPK_MAG export remains available and is not replaced by the new JPK_MAG(2) export.

  At the time of release, the Ministry of Finance did not provide a production-ready gateway for validating JPK_MAG(2) files. The implementation was tested against the available structure and supported business scenarios, but final validation against the Ministry of Finance gateway must be performed when the relevant validator becomes available.

- **JPK_MAG(2) – Physical inventory period**

  The physical inventory process has been extended with additional date and time information required for JPK_MAG(2).

  The following fields have been added to the Physical Inventory Order page:

  - Start Date and Time

  - End Date and Time

  The fields are also presented as read-only information on the posted physical inventory order. If these fields are completed, they determine the inventory period exported in the INW section. If they are not completed, the system determines the period using the available posted recording dates. Where these dates are also unavailable, the order date and posting date are used.

- **JPK_MAG(2) – Persons responsible for physical inventory**

  The physical inventory recording process has been extended to support additional persons participating in or responsible for the physical inventory. The following fields have been added to the Physical Inventory Recording page:

  - Person Responsible 2

  - Person Responsible 3

  - Person Responsible 4

  - Person Responsible 5

  The values are transferred to the posted physical inventory recording and are displayed there as read-only information.

  When JPK_MAG(2) is generated, the system exports the persons assigned to the physical inventory order and its recordings. The employee’s full name and job title are included where available.

- **JPK_MAG(2) – Extensibility of warehouse document classification**

  A new integration event, OnAfterGetDocumentKind, has been introduced. The event allows partner extensions to modify the default classification of inventory movements into PZ, PW, WZ, RW, MMWE and MMWY document types without modifying the core Localization for Poland application.

- **SAFT (JPK) – Availability of export options**

  The following options on the Create SAFT Files report are now always available where applicable:

  - SAFT KR PD,

  - Export SAFT ST KR File,

  - Export SAFT Invoice File,

  - Quarter Statement.

  This improves access to the currently supported statutory export mechanisms and prevents these options from being unavailable because of unrelated conditions.

- **JPK_KR and JPK_KR_PD – Register data processing**

  The data preparation process used by JPK_KR and JPK_KR_PD has been improved.

  Journal data is prepared in a dedicated register buffer before the XML file is written. Progress dialogs are displayed during data preparation and file generation, providing better visibility for users when larger amounts of data are processed.

  Posted purchase, sales and service invoices and credit memos are assigned the appropriate Polish document type in the generated reporting data.

- **JPK_KR_PD – Parent account identification**

  A new SAFT Parent Account field has been added to the G/L Account Card. The field is also available as a hidden column on the Chart of Accounts page.

  The field allows users to define the parent account that should be reported in field S_3 of the JPK_KR_PD file. Posting and total accounts can be selected, allowing the reporting hierarchy to be configured independently from the standard account type.

  The parent account is determined in the following order:

  1.  The value entered in SAFT Parent Account on the G/L Account Card.

  2.  The parent account derived using the existing parent-account character quantity setup.

  3.  The nearest Begin-Total account located one indentation level above the reported account.

  This supports charts of accounts with multi-level analytical and summary-account structures.

  No additional changes related to deferral entries were required as part of this improvement.

- **JPK_KR_PD – Counterparty number prefixes**

  The Add Contrahent Prefix KR PD field in SAFT Setup controls whether customer and vendor numbers are differentiated in the JPK_KR_PD file.

  When the setting is enabled:

  - vendor numbers are prefixed with D,

  - customer numbers are prefixed with N,

  - the prefixed number is exported to fields D_3 and T_1.

  For example, vendor number 10000 is exported as D10000, while customer number 10000 is exported as N10000.

  This prevents duplicate identifiers when the same number is used for both a customer and a vendor.

  When the setting is disabled, the original customer or vendor number is exported without a prefix.

- **JPK_KR_PD – Foreign-currency data**

  The handling of foreign-currency transactions in the JPK_KR_PD file has been corrected and extended. Where source-currency information is available for a transaction, the relevant transaction-currency amounts and currency code are included in the Zapis section.

  Processing has also been corrected for purchase transactions in which a different exchange rate is used for VAT than for the remaining part of the document. The system uses the available customer, vendor or bank ledger entry information to determine the transaction currency. Transactions involving currency conversion between two foreign currencies may still be represented using only one source currency because the required complete currency history is not stored in the related general ledger entries.

- **JPK_ST_KR – Fixed-asset classification by subclass**

  A new SAFT FA Class Code field has been added to the FA Subclasses page. The code reported in field E_8 of JPK_ST_KR is determined in the following order:

  1.  SAFT FA Class Code assigned to the fixed-asset subclass.

  2.  SAFT fixed-asset class code assigned to the fixed-asset class.

  This allows companies to maintain a more detailed fixed-asset classification at subclass level while retaining the existing class-level configuration as a fallback.

- **JPK_ST_KR – Non-tax-deductible depreciation**

  A new Non-Tax Depreciation G/L Account Filter field has been added to SAFT Setup. The field allows users to identify the general ledger accounts used for accounting depreciation that is not treated as a tax-deductible cost. During JPK_ST_KR generation, the system calculates the depreciation posted to accounts matching this filter within the relevant fiscal year. The calculated amount is exported in field E_18. If the filter is not configured, the system does not calculate a value for E_18.

- **JPK_ST_KR – Fixed assets without an accounting depreciation book**

  The JPK_ST_KR export has been made more resilient for fixed assets that do not have a corresponding accounting depreciation book. In this scenario, the export no longer stops because accounting-book values are unavailable. Instead, values from the tax depreciation book are used in the corresponding accounting fields. This enables the relevant fixed-asset node to be generated even where only the tax depreciation book has been configured.

- **JPK_ST_KR – Acquisition-cost date filtering**

  The determination of a fixed asset’s acquisition cost has been corrected to exclude entries with a posting date later than the reporting end date. This prevents future transactions from being included in the JPK_ST_KR file generated for an earlier reporting period.

- **JPK_ST_KR – Extensibility for additional fields**

  A new OnAfterFillFixedAssetData integration event has been introduced. The event allows partner extensions to calculate or populate JPK_ST_KR values that are not calculated by the standard Localization for Poland implementation, including selected fields from the following range: E_9_2, E_9_3, E_11, E_13–E_16, E_18, E_22–E_24.

  This provides a controlled extension point for customer-specific fixed-asset and statutory-reporting requirements.

- **KSeF inbound documents – Purchase document links and amounts**

  Purchase invoices and purchase credit memos created from inbound KSeF e-documents using header-only processing are now linked to the originating e-document. The relationship is retained after the purchase document is posted, improving traceability between:

  - the received KSeF e-document,

  - the draft purchase document,

  - the posted purchase invoice or purchase credit memo.

  The following amounts are transferred from the e-document to the created purchase header:

  - Doc. Amount Incl. VAT

  - Doc. Amount VAT

  This enables standard Business Central amount verification to be used where applicable and helps preserve the relationship with the e-document throughout the posting process.

  Amount controls can be disabled through the relevant standard E-Document service configuration when the imported document and the intended purchase posting scenario require manual completion or adjustment.

- **KSeF inbound documents – Header creation without line validation**

  When Processing Inbound Documents is set to a mode other than Manually, purchase document line fields derived from the e-document are no longer validated during header creation. This supports automatic header-only processing scenarios in which:

  - purchase lines will be retrieved from existing purchase orders or receipts,

  - lines will be completed manually,

  - automatic mapping of incoming KSeF lines is not required.

- **Sales corrections – Default correction reason**

  Sales credit memos created using the standard Cancel/Correct function now receive a default correction reason when the user has not entered one manually. The default value is Correction. This prevents KSeF document creation from failing because the correction reason, which is mandatory in the KSeF structure, is missing from the posted sales credit memo.

- **Sales corrections – Item tracking for quantity corrections**

  The handling of quantity corrective sales credit memos for lot- or serial-tracked items has been improved. The corrective credit memo now contains one document line for the corrected quantity instead of creating a separate sales line for every lot or serial number. The related item tracking is assigned through separate tracking lines for the relevant lots or serial numbers.

  The quantities assigned to tracking lines are limited to quantities that:

  - were included in the original shipment,

  - have not already been returned,

  - can still be applied to the relevant original item ledger entries.

  This applies both to corrective credit memos created through the dedicated correction process and to corrections prepared using before-and-after lines. Deleting a corrective sales line also removes its associated item tracking lines.

- **Document printouts – VAT specification and VAT clauses**

  The VAT specification and VAT-clause presentation has been corrected on the following reports:

  - Sales Invoice,

  - Service Invoice,

  - Sales Credit Memo,

  - Service Credit Memo.

  Rows with a zero VAT base or zero VAT amount are no longer included in the VAT specification. Lines using the same VAT identifier are combined into one VAT-specification row. This also corrects the presentation of final sales invoices related to prepayments where different VAT rates are used.

- **New VAT White List API address**

  The integration used for Polish VAT taxpayer and bank-account verification has been updated to use the new Ministry of Finance API address (https://wykazpodatnikowvat.mf.gov.pl/api). The previous service address was scheduled to stop being supported by the Ministry of Finance. VAT taxpayer verification now uses the new endpoint and the resulting verification status is stored in Business Central as before.

- **Permissions**

  The following permission sets have been updated to include the objects introduced in this release:

  - EXW All,

  - EXW SAFT,

  - EXW Sales.

  No additional permission-set configuration is required when the relevant standard Localization for Poland permission sets are already assigned.

#### Bug fixes

- **KSeF FA(3) – P_13 and P_14 elements**

  The generation of the P_13_x and P_14_x elements in KSeF FA(3) XML files has been corrected. The related P_13_x and P_14_x elements are now generated together whenever either of the corresponding amounts is non-zero or the elements are required for the applicable VAT-rate section. This prevents generation of incomplete VAT summary sections in which one mandatory value is present while the corresponding value is omitted.

- **Sales correction invoices – Item tracking during posting**

  An issue affecting the posting of corrective sales credit memos with lot or serial number tracking has been corrected. Previously, the document could contain multiple correction lines split by tracking number or display an item-entry application error even when the correction was correctly prepared. Correction quantities and item tracking are now assigned consistently to the original shipment entries and properly configured documents can be posted without the erroneous tracking message.

- **Document reports – VAT aggregation for prepayment invoices**

  VAT aggregation on final sales invoice printouts related to prepayments has been corrected. Prepayment amounts using different VAT rates are now grouped and presented in the appropriate VAT-specification rows.

- **Intrastat – Zero-cost purchase and transfer entries**

  The Get Lines process used for Intrastat reporting has been corrected for fully invoiced purchase and transfer entries whose total cost amount is zero. For these entries, the amount is set to zero instead of replacing it with an average item cost from another inventory transaction.

  This prevents unrelated average costs from being assigned to zero-cost receipts or transfers,

  item charges from being counted twice and overstated statistical values in the Intrastat report. An item charge assigned to the item ledger entry remains included once in the Intrastat value.

- **Repost to Vendor on purchase orders**

  The Repost to Vendor functionality has been corrected and extended for purchase posting scenarios. Reposting is now processed when a purchase order is invoiced and the Repost to Vendor field contains another vendor. The functionality also supports purchase credit memos. The reposting entry is created for the vendor selected in Repost to Vendor and is applied to the related purchase credit memo entry.

- **JPK_KR_PD – Document information and register preparation**

  The preparation of journal and register data used by JPK_KR_PD has been corrected. The export now uses the prepared register buffer consistently and includes the appropriate document type for posted purchase, sales and service invoices and credit memos. Progress information is displayed while register data is prepared and written to the file.

- **Polish language – Translation corrections**

  Several issues in the Polish language application have been corrected. These changes improve terminology consistency and remove mixed Polish and English captions from the affected pages.

#### Breaking change for extensions

The OnBeforeInsertVATAmountLine event in the Sales – Credit Memo and Service Credit Memo reports is obsolete and is no longer raised.

Partner extensions should use the following event instead:

OnBeforeInsertVATAmountLinePL

Extensions subscribing to the obsolete event must be updated to ensure that custom VAT-specification modifications continue to work.

#### Setup after update

No mandatory setup changes are required to install the update.

The following new or updated settings should be reviewed where the related functionality is used:

- SAFT Parent Account on G/L accounts, when the parent account cannot be derived automatically or a specific reporting hierarchy is required.

- SAFT FA Class Code on fixed-asset subclasses, when JPK_ST_KR classification should be maintained at subclass level.

- Non Tax Depreciation G/L Account Filter in SAFT Setup, when non-tax-deductible depreciation should be reported in JPK_ST_KR field E_18.

- Add Contrahent Prefix KR PD in SAFT Setup, when customer and vendor numbers are not unique across both master-data tables.

- Start Date and Time and End Date and Time on physical inventory orders used for JPK_MAG(2).

- Additional responsible persons on physical inventory recordings used for JPK_MAG(2).

The EXW All, EXW SAFT and EXW Sales permission sets already include the new objects delivered in this version.
