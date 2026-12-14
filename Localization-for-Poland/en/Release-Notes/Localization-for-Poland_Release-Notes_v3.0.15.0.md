# Localization for Poland Release Notes 3.0.15.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.15.0 – April 3rd, 2026](#version-30150--april-3rd-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.15.0 – April 3rd, 2026

This release for Localization for Poland delivers a focused set of KSeF-related improvements and fixes.

It expands extensibility options for partners working with invoice previews, improves the internal handling of KSeF QR code generation and resolves several issues affecting FA(3) XML compliance, imported purchase invoice visualization, purchase amount calculation, and bank account presentation in KSeF.

These changes improve reliability, compliance, and day-to-day usability of KSeF processes in Microsoft Dynamics 365 Business Central.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **KSeF - Access to HTML structure of imported invoice preview**

  A new extensibility option has been added to support partner scenarios requiring access to the HTML representation of the KSeF invoice preview. This allows partner extensions and custom solutions to reuse the rendered invoice preview content in their own processes.

- **KSeF - QR code generation internal improvements**

  The QR code generation functionality has been restructured to improve security and maintainability. Internal QR code generation procedures are now protected against unintended external access, while all standard QR code actions remain available through the regular invoice interface.

#### Bug fixes

- **KSeF - Missing line number in Additional Info FA(3) XML output**

  The FA(3) XML generation has been corrected to properly handle Additional Info assigned to specific invoice lines. This ensures that line-related additional information is exported in the expected structure for KSeF processing.

- **KSeF Import - Missing visualization elements**

  The visualization of imported KSeF purchase invoices has been corrected to include missing elements such as the KSeF number and QR code. This improves the completeness of the document preview in Business Central.

- **KSeF Import - Incorrect handling when P_9A is missing**

  The import logic has been improved for FA(3) purchase documents where the P_9A unit net price element is not provided. Imported documents now retain correct amounts and line values instead of showing zero amounts in such scenarios.

- **KSeF - Incorrect bank account presentation to buyer**

  The bank account selection logic in KSeF has been corrected so that the appropriate payment account is indicated to the buyer instead of exposing all available KSeF-enabled bank accounts.
