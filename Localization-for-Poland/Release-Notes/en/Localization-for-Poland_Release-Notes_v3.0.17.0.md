# Localization for Poland Release Notes 3.0.17.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.17.0 – May 13<sup>th</sup>, 2026](#version-30170--may-13th-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.17.0 – May 13<sup>th</sup>, 2026

This release of Localization for Poland delivers a focused set of functional enhancements and corrections across KSeF, VAT / VAT‑EU reporting, JPK, and SAF‑T, driven primarily by partner feedback and real‑life regulatory scenarios.

The update strengthens compliance with current Polish regulations, improves consistency between VAT‑EU Declaration and JPK_VAT reporting, and increases reliability of KSeF processing, including corrections, session handling and document import. Several mechanisms have been clarified or redesigned to provide more predictable system behavior, especially in complex correction and multi‑currency scenarios.

In addition, version 3.0.17 introduces new integration events that extend partner control over VAT‑EU qualification and KSeF processing, allowing custom logic to be implemented without modifying core application code.

Overall, this release improves data accuracy, transparency of processing statuses and extensibility of the solution, while maintaining backward compatibility and minimizing the need for manual workarounds.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 28

- Activation of KSeF functionality in Business Central

- Allow HttpClient Requests enabled for the following extensions:

  - Localization for Poland

  - Localization for Poland Extended

  - E-Document Core

### Changes

#### Features

- **SAFT (JPK) – extended default text filter and updated behavior of the “Text Filter” field**

  The default text filter used for JPK generation has been extended to support all special characters from Latin alphabets used across European languages, as well as digits and common punctuation characters. This ensures correct handling of diacritics and special characters in text values included in JPK files without additional user configuration.

  In addition, the behavior of the Text Filter field in JPK settings has been updated:

  - the default filter is always applied,

  - any value entered by the user extends the default filter instead of replacing it.

  As a result, users can safely add their own characters or filtering rules without losing the default set of allowed characters, while generated JPK files consistently preserve correct textual data.

  <u>Default text filter formula:</u>

  ^\[A-Za-zÀÁÂÃÄÅĀĂĄÆÇĆĈĊČÐÈÉÊËĒĔĖĘĚĜĞĠĢĤĦÌÍÎÏĨĪĬĮİĲĴĶĹĻĽĿŁÑŃŅŇÒÓÔÕÖØŌŎŐŒŔŖŘŚŜŞŠŢŤŦÙÚÛÜŨŪŬŮŰŲŴÝŶŸŹŻŽÞàáâãäåāăąæçćĉċčðèéêëēĕėęěĝğġģĥħìíîïĩīĭįıĳĵķĺļľŀłñńņňòóôõöøōŏőœŕŗřśŝşšţťŧùúûüũūŭůűųŵýŷÿźżžþ0-9 ,.\\-\\/'()\]+\$

- **VAT‑EU Declaration – updated transaction determination logic and VAT number processing**

  The logic used to determine which transactions are included in the VAT‑EU Declaration has been updated to introduce a single, consistent, and transparent qualification mechanism, aligned with JPK_VAT reporting.

  The updated process standardizes how VAT numbers and country information are evaluated:

  - the customer is identified and the EORI number is set where applicable,

  - the VAT number is normalized by removing all non‑numeric characters,

  - the country is initially set to PL by default,

  - if the determined country is not PL, the system evaluates the country configuration and/or VAT ID prefix and:

    - classifies the transaction as VAT‑EU and assigns an EU country code, or

    - treats the identifier as a TAX ID,

  - conflicting prefixes and mutually exclusive identification fields are automatically cleared to ensure a single, consistent determination path.

  In addition, the transaction qualification logic:

  - verifies whether a country is treated as an EU country based on its EU configuration,

  - uses the VAT ID prefix as the primary reference for VAT‑EU qualification,

  - no longer relies implicitly on country codes alone.

- **VIES / VAT‑EU extensibility for partners**

  To support non‑standard or customer‑specific scenarios, new integration events have been introduced in the Localization for Poland Extended module, allowing partners to customize VAT‑EU qualification logic.

  New events include:

  - OnBeforeCheckVATEntryForVIES

  - OnAfterCheckVATEntryForVIES

  - OnBeforeDetermineEUCountryCode

  - OnAfterDetermineEUCountryCode

  These events allow partners to:

  - implement custom VAT‑EU qualification logic,

  - extend or override the standard transaction determination rules in a controlled way.

  As a result:

  - VAT‑EU qualification follows a predictable and unified flow,

  - inconsistencies between VAT‑EU Declaration and SAFT VAT (JPK_VAT) reporting are reduced,

  - partners gain flexibility to handle complex business scenarios without modifying core logic.

- **KSeF – support for descriptive corrections in sales correction invoices (“Document Data” correction type)**

  Support has been introduced for descriptive corrections (changes to header data such as buyer details) handled directly through sales correction invoices, in line with current KSeF regulatory requirements.

  A new Correction Type = “Document Data” is available for Sales Credit Memos:

  - such credit memos can be posted without generating financial entries,

  - the system directly creates a Posted Sales Credit Memo,

  - customer descriptive data (name, address, country, GLN) is updated on the original invoice’s VAT entries,

  - the document is submitted to KSeF using Entity K2 data from the original posted invoice,

  - before/after correction lines cannot be added to credit memos of this type.

  Additionally:

  - all corrections - both financial and descriptive - are issued exclusively as sales correction invoices,

  - corrective notes are no longer used in KSeF‑related processes,

  - after a sales correction invoice is sent to KSeF and a KSeF number is assigned, this number is also visible on the posted sales credit memo (including fallback display from the KSeF Header record).

- **KSeF – support for split payment bank accounts in KSeF XML**

  Support has been added for scenarios where two different bank accounts must be presented on a single invoice for split payment purposes, for example:

  - a foreign currency bank account (e.g. EUR) for the net amount,

  - a PLN bank account dedicated to the VAT amount.

  With the updated functionality:

  - both a foreign currency bank account and a PLN bank account can be assigned to the same invoice,

  - the system automatically determines the PLN account as the split payment account,

  - both accounts are included in the generated KSeF XML,

  - both accounts are printed in the footer of sales and service invoices and credit memos where VAT is non‑zero.

  A new field “Bank Account for Split Payment” is available on the Bank Account Card and is used by the system for automatic determination.

- **KSeF - handling of order number in the KSeF XML structure**

  The handling of order‑related data in the KSeF XML structure has been clarified and stabilized for the node Fa/WarunkiTransakcji/Zamowienia/NrZamowienia.

  Current behavior:

  - the order number is retrieved from sales shipment documents (WZ) using External Document No.,

  - the order date is optional and:

    - is omitted from XML when empty,

    - does not cause semantic validation errors,

  - order number and order date are treated as independent fields.

  Integration events are available to allow partners to override the source or logic for populating the order number.

- **KSeF Import - extensibility for handling before/after correction lines**

  A new integration event has been added to allow partners to customize the handling of before/after correction lines when importing purchase credit memos from KSeF.

  New integration event:

  OnAfterParseCompleteInfo

  This event is triggered after the KSeF XML content has been parsed and enables subscribers to:

  - intercept the parsed correction data,

  - implement custom logic for processing before/after lines,

  - override the default behavior where such lines are removed and only the document header is created.

  The event provides a controlled extension point for partners who need to support alternative correction‑line handling scenarios without modifying the standard KSeF import logic.

- **KSeF – extensibility for session handling, XML generation and document processing**

  To increase partner control over KSeF processing, new integration events have been added that allow interception of key stages of the KSeF document lifecycle.

  New integration events:

  - OnBeforeProcessAndSendDocuments – triggered before documents are processed and sent to KSeF

  - OnBeforeCreateKSeFXMLFile – triggered before the KSeF XML file is generated

  - OnAfterParseCompleteInfo – triggered after incoming KSeF XML has been fully parsed

  These events allow partners to:

  - implement custom logic before sending documents to KSeF,

  - modify or extend KSeF XML generation,

  - react to or customize handling of incoming KSeF responses and parsed data.

- **SAFT KR – new KR2 XMLPort**

  The SAFT KR file is now generated using the new KR2 XMLPort schema.

  As part of this change:

  - the previous KR export mechanism has been replaced,

  - users must manually run “Update KR Register Data” in SAFT Setup before generating the file,

  - the update step is no longer executed automatically during file generation.

  This change aligns SAFT KR generation with the new schema and provides clearer control over data preparation.

#### Bug fixes

- **KSeF Import - corrected handling of purchase credit memos with before/after lines**

  The KSeF import process for purchase correction invoices (credit memos) has been adjusted to ensure correct amount handling when correction documents contain before/after (pre‑correction and post‑correction) lines.

  In the current behavior:

  - if a purchase correction invoice contains paired before/after lines, these document lines are not created during import,

  - only the document header is generated in Business Central,

  - users are expected to complete line‑level posting manually based on the resulting correction amount.

  For other correction scenarios that do not use before/after line structures, document lines are imported and presented normally.

  This approach prevents incorrect calculation of net, VAT, and gross amounts caused by ambiguous pairing of pre‑ and post‑correction lines and ensures that imported purchase credit memos do not contain misleading or inconsistent totals.

- **KSeF – improved session handling and document status accuracy**

  KSeF session handling has been improved to better reflect the actual processing state on the KSeF side.

  Improvements include:

  - a new “Close Session” action available for active sessions,

  - the Get UPO action is disabled for active sessions,

  - sessions with zero processed documents are no longer incorrectly marked as completed,

  - document and session statuses are aligned with real processing outcomes.

  These changes reduce the risk of sessions remaining “stuck” in the system and improve transparency of KSeF processing.

- **VAT Declaration – corrected calculation of field P_62 when refund is redirected**

  The calculation of field P_62 in the VAT Declaration has been corrected for scenarios where the VAT refund is redirected to future tax liabilities (fields P_59–P_60).

  Current behavior:

  - P_54 includes the full VAT refund amount,

  - P_62 = P_53 – P_54,

  - the amount redirected in P_60 is treated as part of P_54 and is not subtracted twice.

  This ensures compliance with Ministry of Finance guidelines and eliminates cases where P_62 was incorrectly calculated as 0.
