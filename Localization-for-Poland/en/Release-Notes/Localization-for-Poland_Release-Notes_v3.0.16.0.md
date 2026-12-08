# Localization for Poland Release Notes 3.0.16.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.16.0 – April 16<sup>th</sup>, 2026](#version-30160--april-16th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.16.0 – April 16<sup>th</sup>, 2026

This hotfix release for Localization for Poland delivers a broad set of KSeF-related corrections and selected usability and extensibility improvements.

The update focuses primarily on improving the reliability of KSeF document creation, sending, import and data mapping processes, while also addressing issues in invoice printouts, VAT-related XML structures, credit memo handling and partner extensibility scenarios.

Additional improvements have been introduced for KSeF automation, including job-queue filtering and support for automatic recurring import of KSeF documents.

Together, these changes improve day-to-day operational stability, reduce manual effort and strengthen compliance of KSeF-related processes in Microsoft Dynamics 365 Business Central.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **KSeF - Additional processing scenario for document creation and sending**

  The KSeF processing flow has been extended with an additional scenario for instant creation of a KSeF Invoice after posting a Sales Invoice – when appropriate KSeF Document Processing mode is selected. Such KSeF Invoice can also be sent to KSeF automatically after posting a Sales Invoice. Additional setting has been added in KSeF Setup to control how this mechanism works for certain companies. This improves flexibility for customers who want to separate document creation from actual submission to KSeF.

- **KSeF - Job queue date filter support**

  The KSeF automation setup has been extended to support filtering documents by date range during creation and sending scenarios. This gives users more control over which documents are sent to KSeF when respective job queue is launched.

- **KSeF Import - Dedicated codeunit for automatic recurring import**

  A dedicated codeunit has been added to support automatic KSeF import through Job Queue. This allows recurring inbound KSeF import to be scheduled without requiring manual user action.

- **KSeF - Support for in-plus credit memo corrections**

  The KSeF correction process has been extended to support in-plus corrections directly from correction invoices. This removes a previous limitation and improves support for correction scenarios requiring reference to the original document.

- **KSeF - Bank account extensibility improvement**

  The bank-account insertion logic in KSeF has been improved to ensure the related event publisher is triggered correctly. This allows partner extensions to reliably react to or extend KSeF bank account processing.

#### Bug fixes

- **KSeF - Additional Information handling corrected – partner extensibility**

  The KSeF document-creation logic has been adjusted so that Additional Information (“DodatkowyOpis”) records added through event subscribers are no longer unintentionally removed during document generation.

- **KSeF - Corrected extensibility for Additional Information handling**

  This improves extensibility and allows partners to safely enrich KSeF documents with additional data through event subscribers.

- **KSeF Import - Correct mapping of delivery and receipt dates**

  The mapping of FA(3) date fields has been corrected during inbound e-document processing. The delivery date and document-date values are now assigned to the appropriate Business Central fields more consistently.

- **Sales Invoice printout - Bill-to / Sell-to presentation**

  The sales invoice printout has been corrected so that the Sell-to section is not shown unnecessarily. It is now presented only when it differs from the Bill-to data.

- **Sales Invoice printout - Comment lines**

  Comment lines on invoice and credit-note printouts no longer display unnecessary 0,00 values in amount-related columns. This improves readability of printed documents.

- **VAT EU declaration - XML schema correction**

  The XML structure used for the VAT EU declaration has been corrected to resolve schema-related issues that could lead to errors during submission or confirmation retrieval.

- **KSeF - Mandatory FA(3) fields P_13 / P_14**

  The FA(3) XML generation has been corrected to ensure mandatory P_13 and P_14 values are included when required by the applicable VAT scenario, including cases where the value equals zero.

- **KSeF - Missing KSeF number after successful sending**

  A correction has been introduced for scenarios where documents were successfully sent to KSeF but the KSeF number was not visible in Business Central afterwards. This improves transparency of document status tracking.

- **KSeF - Prepayment invoice for orders with multiple lines**

  The KSeF generation logic for prepayment invoices has been corrected for orders containing more than one line. This resolves duplication issues that previously prevented such documents from being processed correctly.

- **Posted Sales Invoices list - Restored link to KSeF document**

  The link from the Posted Sales Invoices list to the related KSeF document has been restored, improving navigation and traceability for users reviewing posted documents.

- **KSeF - Podmiot 3 handling for EU customer without VAT number**

  The XML structure for Podmiot 3 has been corrected for scenarios where the EU customer does not have a VAT number. This prevents invalid XML generation in such cases.

- **KSeF - Alternative NIP (tax ID number) handling**

  The handling of alternative VAT/NIP numbers has been corrected so that the country prefix and number are assigned to the proper KSeF fields, even when the VAT number country differs from the address country.

- **VAT Base on credit memos**

  The VAT base handling has been corrected for credit memo scenarios where the dedicated VAT base field was filled but the resulting VAT Base value remained zero.

- **KSeF Import - Correction invoice imported as wrong document type**

  The inbound KSeF import logic now correctly creates a Purchase Credit Memo when importing a correction invoice, instead of incorrectly creating a standard Purchase Invoice.

- **QR code printout behavior without KSeF ID**

  The QR code generation logic has been corrected for printout scenarios where no KSeF ID exists yet. This prevents unnecessary generation of an additional QR code and avoids issues in print processes that should run without extra certificate interaction.
