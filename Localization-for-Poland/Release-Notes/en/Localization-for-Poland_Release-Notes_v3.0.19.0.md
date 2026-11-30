# Localization for Poland Release Notes 3.0.19.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.19.0 – June 12<sup>th</sup>, 2026](#version-30190--june-12th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Bug fixes](#bug-fixes)

## Version 3.0.19.0 – June 12<sup>th</sup>, 2026

This release introduces improvements in KSeF integration, focusing on data consistency and XML compliance.

Key updates include improved handling of long document numbers, corrected numeric formatting in XML, and partial improvements for scenarios with very small values. Further enhancements for small value scenarios are currently in progress.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Bug fixes

- **KSeF – Document Number Length**

  An issue occurred in KSeF integration where long document numbers were truncated during processing. This led to inconsistencies between the XML content and values stored in Microsoft Dynamics 365 Business Central (Localization for Poland).

  As a result, document numbers longer than 20 characters were shortened, duplicate detection could be triggered incorrectly, some documents could not be downloaded or imported, and the system returned a duplicate-related error.

  The document number was shortened when copied to the purchase document header, despite the source field supporting longer values.

  The issue has been resolved by ensuring full document numbers are preserved, removing truncation logic, and improving the duplicate detection mechanism.

  As a result, long document numbers are handled correctly, documents from KSeF can be downloaded and imported successfully, and duplicate-related errors are eliminated.

- **KSeF FA(3) – Numeric Formatting for Values Below 1**

  In generated XML files, values within the range (-1, 1) were written without a leading zero. This affected multiple amount fields such as P_11, P_13, P_14, and P_15, and could cause documents to fail KSeF validation.

  Incorrect number formatting logic, independent of regional settings, caused omission of the leading zero and incorrect handling of negative values in some scenarios.

  The issue has been resolved by ensuring correct numeric formatting, improving handling of decimal values below 1 including edge ranges such as 0.01–0.09, ensuring correct application of the negative sign during formatting, and applying the fix across all relevant XML fields.

  As a result, documents validate successfully in KSeF, the XML is compliant with schema requirements, small and negative decimal values are exported correctly, and formatting-related validation errors are eliminated.

- **KSeF – XML Generation for Small Values**

  Issues were identified when generating XML for documents containing very small values (0.01–0.09).

  As a result, XML generation may be incomplete, values in XML may differ from those stored in Microsoft Dynamics 365 Business Central (Localization for Poland), and documents may fail KSeF validation.

  The root cause is inconsistent processing and formatting of small decimal values.

  A partial resolution has been introduced through improvements in numeric formatting logic and standardized behavior for selected scenarios.

  **Current status**: partial improvement has been achieved, some edge cases may still produce incorrect XML values, and the issue affects XML generation only; data in the system remains correct. The issue is not fully resolved, it may still occur in version 3.0.19.0 and further improvements are in progress.
