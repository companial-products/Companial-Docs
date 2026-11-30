# Localization for Poland Release Notes 3.0.22.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.22.0 – August 14th, 2026](#version-30220--august-14th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.22.0 – August 14th, 2026

This release introduces new KSeF capabilities and a broad set of reliability improvements across KSeF processing, exchange rate adjustment, VAT, sales documents, SAFT / JPK reporting, reports, security, permissions and extensibility. Key updates include support for multiple Partner 3 entities, automatic header-only creation for incoming KSeF documents, enhanced receive diagnostics and synchronization reliability, and corrections that improve data accuracy, compliance and operational stability.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **Permission Set Updates**

  The following permission sets were updated:

  - All.PermissionSet.al

  - KSEF.PermissionSet.al

  The updates grant access to newly introduced KSeF objects, including Partner 3 management and KSeF Receive Log functionality.

- **Multiple Partner 3 Support in KSeF FA(3) Export**

  The KSeF export functionality has been extended to support multiple additional Partner 3 entities within a single KSeF sales invoice. Additional Partner 3 records are exported as separate Podmiot3 nodes in the generated FA(3) XML.

  - Added support for storing multiple Partner 3 records linked to one KSeF document.

  - Added a new Additional Partner 3 subpage on the KSeF document card.

  - The subpage is delivered with Visible = false and can be exposed through personalization or later configuration.

  - Selecting Partner 3 No. automatically populates Partner 3 data from the customer card, including name, address, VAT Registration No., EORI, e-mail, phone no. and GLN.

  - Additional Partner 3 records are exported to FA(3) XML as additional Podmiot3 nodes, in addition to the existing Partner 3 data stored directly on the KSeF header.

  - Related Partner 3 records are deleted when the parent KSeF document is deleted.

  - Permission sets All and KSEF were updated to include the new table and page.

  New objects have been added:

  - Table 72271661 EXW KSEF Partner 3

  - Page EXW KSEF Partner 3 Sub

  - XMLport EXW KSEF Export Version FA3

  Partners can populate additional Partner 3 data programmatically. One of the relevant integration points is:

  ```al
  OnAfterFillCustomerData(var KSeFHeader: Record "EXW KSeF Header"; CustomerNo: Code[20])
  ```

- **Automatic Purchase Header Creation for Incoming KSeF Documents**

  Incoming KSeF purchase document processing has been extended with an automatic header-only creation mode. This supports scenarios where purchase orders or receipts already exist and invoice lines should not be created or mapped from KSeF XML.

  - Added configuration for automatic creation of purchase document headers without creating or mapping document lines.

  - Added setup options in KSeF Setup and on the Vendor Card.

  - When enabled, the new logic is executed before standard E-Document processing.

  - Manual processing is available from Inbound E-Document List for documents that were not processed automatically.

  The feature supports purchase invoice and credit memo header creation scenarios where lines are retrieved later from purchase orders or receipts or completed manually.

- **KSeF Receive Diagnostics and Synchronization Reliability**

  Diagnostic logging has been added to improve troubleshooting of KSeF document receiving and to help investigate cases where documents were not downloaded during synchronization.

  - Added optional logging of KSeF document receive operations.

  - Receive log entries include information such as user ID, date and time, file name, KSeF number and comment.

  - The log can be used to verify the synchronization date range and the number of processed documents.

  - Added logging calls in KSeF document receiving logic for:

    - synchronization start,

    - metadata parsing errors,

    - KSeF number parsing errors,

    - duplicate document detection,

    - token errors,

    - successful or failed file download.

  - Added a mechanism to include the previous synchronization period by using Before Last Receive Sync DT when calculating the next receive range.

  - The previous synchronization timestamp is stored before updating Last Receive Sync DateTime.

  New objects have been added:

  - Table 72271660 EXW KSeF Receive Log

  - Page 72271654 EXW KSeF Receive Log

  - Codeunit 72271652 EXW KSeF Receive Log Mgt.

  New fields have been added:

  - Log E-Document Import (Boolean, field no. 13) – in KSEF Setup

  - Before Last Receive Sync DT (DateTime, field no. 405) – in KSeF Connection Setup

#### Bug fixes

- **Environment Copy Cleanup for KSeF Authentication Data**

  KSeF authentication data is now removed during company or environment copy cleanup to prevent copied sandbox or demo environments from retaining production KSeF access data.

  - Authentication tokens and certificates stored in EXW KSeF Environment Setup are removed during environment cleanup.

  - Cleanup uses deletion logic that also removes related data from isolated storage.

  - This reduces the risk of accidentally sending test data to the official production KSeF environment after copying a production environment.

  Subscriber event has been added:

  ```al
  [EventSubscriber(ObjectType::Codeunit, Codeunit::"Environment Cleanup", 'OnClearCompanyConfig', '', false, false)]
  local procedure EXWEnvironmentCleanupOnClearCompanyConfig(
      CompanyName: Text;
      SourceEnv: Enum "Environment Type";
      DestinationEnv: Enum "Environment Type")
  ```

- **Partner 3 Missing TAX ID Validation**

  Corrected XML generation for scenarios using internal customer identifiers and Partner 3 records without tax identification numbers.

- **Credit Memo KSeF Generation**

  Corrected a divide-by-zero error occurring during KSeF document creation from Credit Memo documents when Amount Including VAT is enabled.

- **Balance Sheet Date Valuation Logic**

  Corrected valuation logic in report 72271584 EXW Exch. Rate Adjustment. Entries settled after the balance sheet date but before the valuation run are now handled correctly if they were open as of the balance sheet date.

  - Exchange rate adjustment can include entries that were open as of the balance sheet date even if they were settled before report execution.

  - Support added for closed customer, vendor and employee ledger entries.

  - The functionality is related to Post Back processing.

  - The request page was extended with an additional option in the Post Back Date Group area.

  - The option is intended to be enabled by default for this report rather than manually changed by users.

- **Bank Exchange Differences Preview Mode**

  Corrected preview mode processing in exchange differences functionality.

- **Full VAT and Postponed VAT Processing**

  Corrected VAT base transfer logic for Full VAT scenarios combined with Postponed VAT.

  - VAT Base Amount is transferred correctly to Postponed VAT Base.

  - VAT Base Amount remains available after postponed VAT realization.

  - Corrected behavior for purchase invoices, credit memos and sales general journal scenarios.

- **VAT entry reversal undoing**

  Corrected VAT entry reversal when undoing invoice postings through General Journal.

  - VAT Base Amount and VAT Amount are reversed correctly.

  - Reversal transactions are no longer incorrectly reported with original VAT values.

  - Corrected impact on VAT Sales and Purchase Register and JPK VAT reporting.

- **VAT Event Subscription Enhancements**

  - VAT calculation type checks were extended to include Full VAT in addition to Reverse Charge VAT.

  - Corrected guard logic for purchase invoice Full VAT SAD base handling.

  - Added supporting event subscriptions in EventSubCodeunit.Codeunit.al and EventSubReport.Codeunit.al

- **Sales Credit Memo Aggregation**

  Corrected sales credit memo line aggregation logic.

  - Item and Charge (Item) lines are remapped to the related discount G/L Account before aggregation.

  - Aggregation now uses the corrected account mapping.

  - Removed obsolete debug Message() call. Message()

- **JPK_KR_PD Closing Date Transactions**

  Corrected handling of Income Statement Closing transactions posted with closing dates in JPK_KR_PD.

  - Closing date transactions are included in JPK_KR_PD accounting transaction output.

  - Closing date propagation was added to JPK_KR_PD processing.

  - RPD recalculation logic no longer incorrectly causes income statement account values to become zero.

  - Corrected calculation consistency between ending balance and cumulative debit/credit turnover.

- **SAFT Translation and Archive Improvements**

  Corrected translation and caption issues in SAFT archive functionality.

  - Corrected missing Polish translations for SAFT archive functionality.

  - Corrected captions displayed when SAFT Archive Entries are opened from the main menu.

  - Updated archive-related captions to better reflect archive records rather than archive versions.

- **Vendor Balance Reconciliation – External Document No.**

  Corrected document number selection in report 72271578 EXW Vend. Bal. Reconciliation.

  - The External Document No. option now displays External Document No. correctly.

  - Corrected translation-related mapping issue where the Polish version displayed Document No. instead of External Document No.

  - If External Document No. is empty, the report returns Document No. as fallback.
