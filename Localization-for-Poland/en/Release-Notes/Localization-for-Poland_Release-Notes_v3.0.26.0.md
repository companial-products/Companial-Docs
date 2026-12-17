# Localization for Poland Release Notes 3.0.26.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.26.0 – December 14<sup>th</sup>, 2026](#version-30260--december-14th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features and improvements](#features-and-improvements)
    - [Bug fixes](#bug-fixes)
    - [Setup after update](#setup-after-update)

## Version 3.0.26.0 – December 14<sup>th</sup>, 2026

Version 3.0.26.0 introduces new functionality and improvements across KSeF, SAF-T (JPK) reporting, VAT processing, balance reconciliation and foreign-currency accounting.

The main enhancements include support for generating and decoding KSeF collective identifiers, improved KSeF connection diagnostics, extended support for the FA(3) invoice structure and the ability to exclude transactions from JPK reporting directly at document level.

This release also introduces a revised calculation and export process for JPK_KR and JPK_KR_PD, extends the SAF-T archive to additional file types, improves the preparation of JPK_V7 corrections and adds combined customer/vendor balance reconciliation reporting.

Several corrections address KSeF authentication, purchase document processing, service credit memos and rounding differences in FIFO bank exchange-rate adjustments.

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

- **KSeF – Generation of collective identifiers for vendor payments**

Support for generating KSeF collective identifiers has been introduced.

A collective identifier allows multiple structured invoices issued by the same seller to be represented by a single identifier. This identifier can be included in the payment reference when making a collective payment.

A new **Create KSeF Collective Identifiers** action is available on the **Vendor Ledger Entries** page.

Users can select open purchase invoices and create packages for which collective identifiers will be requested from KSeF. The system groups the selected entries according to:

- Vendor
- Seller's NIP, identified from the KSeF invoice number
- Currency

Each package must contain at least two eligible invoices.

During package creation, the system validates the selected entries. Entries are excluded when they do not meet the required conditions, including:

- The entry does not represent an invoice.
- The entry is closed or on hold.
- No remaining amount is available for payment.
- The KSeF number is missing or invalid.
- The seller's NIP contained in the KSeF number does not match the vendor's VAT registration number.
- The available amount has already been reserved by other collective identifiers.

The system displays a summary of the package creation process, including excluded entries and the reasons for their exclusion.

Created packages are available on the new **KSeF Collective Identifiers** page. Each package contains the relevant invoices and provides information about:

- Open Amount
- Reserved in Other Packages
- Available Amount
- Amount
- Description

The Amount field can be adjusted before generating the identifier, provided that it does not exceed the available amount. An optional Description can also be entered for individual invoices and transferred to KSeF.

The **Generate** action submits the package to KSeF and retrieves the generated collective identifier. Before submission, the system displays a confirmation because a collective identifier generated in KSeF cannot subsequently be deleted from KSeF.

The package management process supports the following statuses:

  - **Open:** The package is available for editing and generation.
  - **Sending:** The generation request is being processed.
  - **Generated:** KSeF has returned a collective identifier.
  - **Uncertain:** The result of the generation request could not be confirmed.
  - **Withdrawn:** The package has been withdrawn in Business Central.

Additional actions support exceptional processing scenarios.

**Enter Generated Number** allows users to register an identifier that was successfully generated in KSeF when the original request ended with an uncertain result. The system verifies the identifier against the package data before accepting it.

**Reset to Open** allows an uncertain package to be reopened. This action should only be used after confirming that the identifier was not generated in KSeF.

**Withdraw** allows users to withdraw a generated package after providing a withdrawal reason. The operation releases the amounts reserved by the package but does not delete the identifier from KSeF.

The system also manages amount reservations to reduce the risk of including the same outstanding invoice amount in multiple generated payment packages.

**Important:** The functionality generates and manages KSeF collective identifiers. It does not create bank transfers or export payment files. The generated identifier must be included in the payment reference through the applicable banking process or payment application.

Currencies used for collective identifiers must have a valid ISO 4217 code configured on the Currency Card.

- **KSeF – Decoding collective identifiers for incoming payments**

Support for decoding KSeF collective identifiers has been introduced.

This functionality allows users to identify the invoices represented by a collective identifier received in a bank payment reference.

A new **KSeF Decoded Collective Identifiers** page is available.

To decode an identifier, users create a new record, enter the **Collective Identifier No.** and select **Get Invoices from KSeF**.

The system validates the identifier and retrieves the associated invoice information from KSeF. The retrieved information includes:

  - KSeF invoice numbers
  - Payment amounts
  - Currency information
  - Invoice descriptions, where available

The system attempts to match the retrieved KSeF invoice numbers with documents and customer ledger entries stored in Business Central.

The results provide information about the related customer, document, customer ledger entry, declared payment amount and remaining amount. Users can open the related customer ledger entry directly from the decoded identifier details.

The retrieved information is stored in Business Central for subsequent review. This functionality supports payment identification and reconciliation processes involving collective payments.

**Important:** Decoding a collective identifier does not automatically apply customer payments or perform bank reconciliation. These operations remain the responsibility of the applicable Business Central functionality or banking extension.

- **KSeF – Connection testing and improved authentication diagnostics**

The KSeF connection setup has been extended with a new **Test Connection** action.

The action is available on the **KSeF Connection Setup** page and allows users to verify whether authentication with KSeF can be completed successfully.

When authentication succeeds, the system displays: **KSeF authentication succeeded.**

When authentication fails, the system provides diagnostic information about the error. The information is stored in the **Last Error** field and can include:

  - Date and time of the error
  - KSeF error codes
  - Required permissions
  - Trace ID
  - Authentication error details

The handling of authentication errors has also been improved during document receiving and batch sending. When an authentication problem prevents the operation from completing, the corresponding error information is included in the processing result.

For incoming documents, unsuccessful retrieval of invoice metadata is now reported with the message: **Failed to query invoice metadata from KSeF.** The message includes additional diagnostic details where available.

The mechanism for determining access-token expiration has also been adjusted to use the expiration information returned by KSeF.

These changes improve the ability to diagnose connection problems without requiring users to repeatedly enter authentication credentials.

- **KSeF – Improved handling of authentication tokens**

The handling of KSeF authentication tokens has been adjusted to prevent unnecessary removal of the authentication token configured by the user.

Previously, certain operations that cleared authentication data could also remove the main KSeF authentication token, requiring it to be entered again.

The updated mechanism distinguishes between:

  - the main KSeF authentication token configured by the user,
  - temporary access and refresh tokens obtained during authentication.

The token-clearing mechanism now removes temporary authentication data and the related authentication reference while preserving the configured main KSeF token.

This allows the application to establish a new authenticated session without requiring the user to enter the main token again. The change improves connection management when switching between configured KSeF environments or resetting temporary authentication information.

**Important:** The main authentication token must still be replaced or removed manually when it is revoked or no longer valid. Clearing temporary authentication data does not revoke the token in KSeF.

- **KSeF FA(3) – Support for the Settlement (Rozliczenie) section**

Support for the Settlement (Rozliczenie) section has been added to the FA(3) XML export.

This section allows additional charges, deductions and settlement amounts to be included in structured invoices submitted to KSeF.

The **KSeF Invoice** page has been extended with a **Settlement** group containing the following fields:

  - **Settlement Total Charges**, exported as `SumaObciazen`.
  - **Settlement Total Deductions**, exported as `SumaOdliczen`.
  - **Settlement Amount To Pay**, exported as `DoZaplaty`.
  - **Settlement Amount To Settle**, exported as `DoRozliczenia`.

A new **KSeF Settlement** subpage allows users to maintain individual settlement lines. Each line contains:

  - **Type:** Charge or Deduction
  - **Amount:** Settlement amount
  - **Reason:** Description of the charge or deduction

The Reason value exported to XML is limited to 250 characters.

The Settlement (Rozliczenie) section is included in the generated FA(3) XML only when settlement information has been entered. Fields containing zero values are omitted.

The DoZaplaty and DoRozliczenia elements are mutually exclusive. When both corresponding fields contain values, the export prioritizes Settlement Amount To Pay.

The settlement fields and subpage are hidden by default and can be displayed through page personalization.

Settlement information is entered manually on the KSeF document. It is not automatically calculated from the originating sales document. Users are responsible for ensuring that the entered charges, deductions and settlement amounts are correct.

This enhancement supports scenarios requiring additional settlement information, including deposit-related charges and deductions.

- **KSeF – External Document No. as order number**

A new **External Document No. as Order No.** setting has been added to **KSeF Setup**.

When enabled, the system can use the External Document No. from a posted sales or service invoice as the order number exported to the FA(3) XML element **NrZamowienia**.

This fallback is applied when an order number cannot be determined from the related shipment documents. The existing mechanism for retrieving order numbers from shipment information remains unchanged.

The new setting provides an additional option for companies that maintain the relevant order reference in External Document No.

- **KSeF – Improved delivery and receipt date mapping for incoming documents**

The mapping of date fields from incoming KSeF documents to purchase invoices and purchase credit memos has been improved.

The **Service/Goods Delivery Date** is determined using the information available in the FA(3) XML. The mapping uses:

  1. **P_6**, when the delivery or service date is provided.
  2. **P_6_Do**, when the relevant invoice-period information is available.
  3. The document date as a fallback.

The import process also populates the **Invoice Received Date** and **Document Receipt Date** fields.

These improvements provide more consistent date information when purchase documents are created from incoming KSeF e-documents. The changes apply to purchase invoices and purchase credit memos created through the supported inbound document processing mechanisms.

- **SAFT (JPK) – Skip in SAFT on sales, purchase and service documents**

The **Skip in SAFT** functionality has been extended to allow users to determine whether transactions should be excluded from SAFT reporting before posting a document.

Previously, the exclusion could be maintained directly on VAT entries after posting.

The new functionality introduces the **Skip in SAFT** field in **VAT Posting Setup** and on sales, purchase and service documents. The field is available at document header and line level.

In VAT Posting Setup, the default value can be configured for individual combinations of VAT Business Posting Group and VAT Product Posting Group.

When the VAT posting groups are validated on a document line, the corresponding Skip in SAFT value is assigned from VAT Posting Setup.

Users can also control the exclusion directly on the document. When **Skip in SAFT** is changed on the document header, the value is transferred to the applicable document lines. New lines added afterwards inherit the header setting.

Individual lines can subsequently be adjusted to support documents containing both reportable and non-reportable transactions.

During posting, the Skip in SAFT value is transferred to the corresponding VAT entries.

Document lines with different Skip in SAFT values are processed into separate VAT entries, even when they use the same VAT posting groups. This ensures that transactions excluded from SAFT reporting remain distinguishable from transactions that must be included.

The field is also available on posted sales, purchase and service invoices and credit memos, including their document lines.

The new mechanism reduces the need for manual adjustments to VAT entries after posting and allows the reporting decision to be made during document preparation.

**Important:** The new functionality applies to documents posted after the update. Existing posted documents and VAT entries are not automatically modified.

- **SAFT (JPK) – Extended archive management**

The SAFT archiving functionality has been extended to support additional SAFT file types and provide more control over when generated files are archived.

A new **Archive Mode** field has been added to **SAFT Setup**. The field provides three options:

  - **Only with Description:** A file is archived only when an archive description is entered. This is the default option.
  - **Always:** Every generated SAFT file is archived.
  - **Never:** Generated SAFT files are not archived.

The archive now supports the following file types:

  - JPK_V7
  - JPK_KR
  - JPK_KR_PD
  - JPK_FA
  - JPK_MAG
  - JPK_MAG(2)
  - JPK_WB
  - JPK_ST_KR

The generated file downloaded by the user is identical to the file stored in the archive.

The **Archive Description** field has been moved to the top of the **Create SAFT Files** request page. When Archive Mode is set to Never, the field is hidden.

If a file is archived without a manually entered description, the system generates a description using the SAFT type, relevant location or bank account and reporting period.

The **SAFT Archive List** has also been extended with additional information:

  - File Type
  - Source No.
  - Is Correction
  - Generated By
  - Generated At

An **Attachments** action and an Attachments FactBox provide access to archived files.

The **Open Archive SAFT Entries** and **Restore** actions remain available only for JPK_V7 files.

The archive file fields previously named VDEK File Name and VDEK File have been renamed to **File Name** and **File**.

A new **Archive SAFT Entries** action is available in SAFT Setup. During the application upgrade, existing archive versions receive the corresponding attachment references.

These changes extend the archive beyond VAT reporting and improve access to previously generated statutory files.

- **JPK_KR and JPK_KR_PD – Separate calculation and XML export**

The generation process for JPK_KR and JPK_KR_PD has been redesigned to separate data calculation from XML export.

Previously, generating a file required the application to prepare the underlying accounting data during each export. For companies with large volumes of general ledger entries, this could significantly increase processing time, particularly when multiple files were generated for different reporting periods.

The updated process introduces a reusable calculation buffer. The application prepares the accounting information required for JPK_KR and JPK_KR_PD and stores it for subsequent exports.

A new **SAFT KR / KR PD Run Mode** field is available in the **SAFT KR / KR PD** section of the **Create SAFT Files** report.

Three processing modes are available:

  - **Calculate Data and Export File:** This is the default mode. The system calculates the required accounting data for the selected period and generates the selected SAFT files. This corresponds to the previous single-step processing approach.
  - **Calculate Data Only:** The system calculates and stores the required accounting data without generating an XML file. This mode is intended for preparing data in advance, particularly for longer reporting periods or companies with large accounting databases.
  - **Export File Only:** The system generates the selected XML files using previously calculated data. The underlying accounting data is not recalculated. This allows multiple files to be generated from the same calculation, provided that the requested reporting periods are covered by the stored data.

The calculation buffer is shared between JPK_KR and JPK_KR_PD. Consequently, data prepared for one file type can also be used to generate the other file type.

When both files are selected in one execution, the common data calculation is performed once.

The new process is particularly useful when generating annual JPK_KR_PD files and monthly JPK_KR files from the same accounting data.

- **JPK_KR and JPK_KR_PD – Calculation status and export validation**

The **SAFT Setup** page has been extended with information about the currently calculated JPK_KR and JPK_KR_PD data.

The new fields include:

  - **KR Buffer Date From**
  - **KR Buffer Date To**
  - **KR Buffer Calculated At**
  - **KR Buffer Last Entry No.**

These fields indicate the reporting period covered by the calculation, when the calculation was completed and the last general ledger entry included in the calculated data.

Before exporting a file using previously calculated data, the system performs additional validation. The export is stopped when:

  - no valid calculated data is available,
  - the requested reporting period is outside the calculated period.
  - new general ledger entries have been posted within the requested reporting period since the calculation.

In these situations, users must recalculate the data before generating the file. These controls reduce the risk of generating a file from outdated accounting information.

When JPK_KR_PD is selected for calculation, the system also validates the required ZOiS and address configuration in **SAFT Setup** and **Company Information**.

**Important:** The calculation buffer is maintained at company level. A new calculation replaces the previously stored data. Users should therefore coordinate calculations and exports when multiple people prepare SAFT files for the same company.

- **JPK_V7 – Correction identification and correction reason**

The VAT declaration process has been extended to provide clearer information about correction statements and allow users to maintain the correction reason directly on the declaration.

The **VAT 7 Statement** page now includes two additional fields:

  - **Correction**
  - **Correction Reason**

The Correction field indicates whether the statement represents a correction. Its value is determined by the **Is correction** option in the **Create SAFT Files** report. The field is read-only.

The Correction Reason field allows users to enter the explanation associated with the correction. The field can be edited only when the statement is marked as a correction.

The entered text is exported to the **P_ORDZU** element in the generated JPK_V7 XML file. The correction reason supports up to 1,000 characters.

The P_ORDZU element is included only when the statement represents a correction and a correction reason has been entered. This prevents correction explanations from being incorrectly included in original declarations.

When a statement is recalculated for the same reporting period, the previously entered correction reason is preserved.

The Correction indicator is also available in the SAFT archive information. When an archived JPK_V7 statement is restored, the correction status is restored from the archive.

These improvements make the preparation and review of JPK_V7 corrections more transparent.

- **Balance reconciliation – Combined customer and vendor balances**

The customer and vendor balance reconciliation reports have been extended to support counterparties that are registered as both customers and vendors.

In Business Central, the same legal entity may be represented by separate customer and vendor records. The new functionality allows receivables and payables for such counterparties to be presented together in a single reconciliation report.

The following options have been added:

  - **Include Linked Vendor** on Customer Balance Reconciliation.
  - **Include Linked Customer** on Vendor Balance Reconciliation.

When the relevant option is enabled, the system identifies the linked customer or vendor using the common contact relationship.

If a linked counterparty exists, the report includes both receivables and payables. The information is presented in separate sections:

  - Customer entries representing receivables.
  - Vendor entries representing payables.

Each section contains the corresponding entries and subtotal. The report also presents the resulting net balance.

For vendor entries, External Document No. is displayed when available. Entries without a currency code are presented using the local currency code configured in General Ledger Setup.

The balance verification logic has also been extended so that the relevant entries of the linked customer or vendor are included when evaluating the balance for the reporting period.

The existing reconciliation reports remain available and the combined presentation is optional.

This functionality supports companies that need to reconcile balances with counterparties acting simultaneously as customers and vendors.

- **Permissions – Standardized permission set captions**

The captions of permission sets delivered with Localization for Poland have been standardized.

The new naming convention is **PL - [Functional Scope]**.

Examples include:

  - **PL - All**
  - **PL - Main App**
  - **PL - Setup**
  - **PL - KSeF**
  - **PL - JPK**
  - **PL - VAT Register**
  - **PL - Exchange Rates**
  - **PL - Balance Reconciliation**
  - **PL - VAT White List**
  - **PL - Fixed Assets**

The updated captions provide a consistent naming convention across the main and extended applications.

Only the displayed captions have been changed. The technical permission set identifiers remain unchanged and existing permission assignments are not affected.

#### Bug fixes

- **Bank exchange differences – FIFO rounding and amount consistency**

The calculation of realized exchange-rate differences for foreign-currency bank accounts using the FIFO method has been corrected.

Previously, small rounding differences could occur when one incoming or outgoing bank transaction was settled through multiple applications. Each partial application was calculated and rounded independently.

Consequently, the sum of the amounts calculated for individual applications could differ slightly from the original amount recorded in local currency.

In some scenarios, this resulted in differences of PLN 0.01 between:

  - the original bank account ledger entry,
  - the exchange-rate entries,
  - the Difference Amount displayed on the bank account ledger entry,
  - the exchange-rate difference actually posted.

The calculation has been adjusted so that the final application of an incoming or outgoing bank account ledger entry uses the remaining local-currency amount.

This ensures that the sum of the local-currency amounts assigned to individual applications corresponds to the original transaction amount.

The **Difference Amount** on the bank account ledger entry is now aligned with the sum of the **Difference (LCY)** values recorded in the corresponding exchange-rate entries.

The rounding of posted exchange differences has also been adjusted to use **Amount Rounding Precision** from **General Ledger Setup**. This ensures that exchange-rate differences are rounded according to the local currency rather than the precision configured for the foreign currency.

The underlying FIFO allocation sequence remains unchanged.

The correction improves consistency between calculated amounts, exchange-rate entries and accounting postings.

**Important:** Previously posted exchange-rate differences are not automatically recalculated. The updated calculation applies to subsequent processing.

- **KSeF – VAT amounts on posted service credit memos**

The creation of KSeF documents from posted service credit memos has been corrected.

Previously, the VAT base and VAT amounts associated with service credit memo lines could be missing from the resulting KSeF document.

The document creation process now transfers the relevant VAT base and VAT amounts from the posted service credit memo lines.

This improves the completeness of the generated KSeF document and the consistency of the information used for FA(3) XML generation.

- **KSeF – Authentication error handling during document processing**

The handling of authentication errors during KSeF document receiving and batch sending has been improved.

Previously, some authentication-related failures could prevent processing from completing without providing sufficiently clear information about the underlying problem.

The application now includes the available authentication error details in the corresponding processing messages. The diagnostic information can include KSeF error codes, permission requirements and trace identifiers.

This allows users and administrators to distinguish authentication failures from other document-processing problems and supports more effective troubleshooting.

- **KSeF – Access-token expiration handling**

The determination of temporary KSeF access-token expiration has been corrected.

The application now uses the expiration information returned by KSeF when managing access-token validity.

This improves consistency between the authentication information maintained in Business Central and the validity information provided by KSeF.

The change supports more reliable authentication handling during communication with the KSeF service.

#### Setup after update

No mandatory configuration changes have been identified for installing version 3.0.26.0.

The following settings and processes should be reviewed where the related functionality is used.

**KSeF collective identifiers**

- Verify that KSeF is enabled and the connection is configured correctly.
- Confirm that users have the required KSeF permissions.
- Ensure that the relevant currency records contain valid ISO 4217 codes.
- Review the procedure for including generated collective identifiers in outgoing bank payment references.

**KSeF authentication**

- Use the new Test Connection action to verify authentication.
- Review the Last Error information if authentication fails.
- Remember that clearing temporary authentication data no longer removes the main KSeF authentication token.

**KSeF settlement data**

- Use page personalization to display the Settlement fields and KSeF Settlement subpage where required.
- Enter and verify settlement information before submitting the KSeF document.

**KSeF order number**

- Review the External Document No. as Order No. setting in KSeF Setup if External Document No. should be used as a fallback order reference.

**Skip in SAFT**

- Review the new Skip in SAFT field in VAT Posting Setup.
- Configure the appropriate default values for VAT posting group combinations where transactions should be excluded from JPK reporting.
- Inform users that the field can also be maintained on document headers and individual lines.
- Verify the resulting VAT entries and SAFT output for the relevant posting scenarios.

**SAFT archive**

- Review the new Archive Mode setting in SAFT Setup.
- Select the appropriate archiving policy: Only with Description, Always or Never.
- Verify access to archived files through the SAFT Archive List.

**JPK_KR and JPK_KR_PD**

- Review the new SAFT KR / KR PD Run Mode options.
- For large accounting datasets, consider calculating data separately before generating XML files.
- Check the calculation period and timestamp in SAFT Setup before using Export File Only.
- Recalculate data when new general ledger entries have been posted within the reporting period.

**JPK_V7 corrections**

- Verify the Correction indicator on the VAT 7 Statement page.
- Enter the Correction Reason when required.
- Confirm that the correction reason is included in the generated XML only for correction statements.

**Balance reconciliation**

- Review the customer/vendor contact relationships where combined reconciliation reports are required.
- Use Include Linked Vendor or Include Linked Customer to include the related counterparty balances.

**Permissions**

- Existing permission set assignments remain valid.
- Administrators should use the new PL-prefixed captions when identifying permission sets.
