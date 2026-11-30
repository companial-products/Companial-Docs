# Localization for Poland Feature List

<figure>
<img src="images/Localization-for-Poland_Feature-List/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Permissions

### Dedicated permission sets for localization users

To enable the use of the application, special permission sets have been created. Each set covers a specific area of the Localization for Poland required for particular roles within the organization.

### Dedicated KSeF permission set

Provides a dedicated EXW KSeF permission set for users working with KSeF documents, including access to KSeF setup, document creation and KSeF processing areas.

## Maintaining the General Ledger

### Balance Sheet

The implemented enhancement enables configuring the balance calculation to be based exclusively on credit entries or exclusively on debit entries. In such cases, the data source will be derived from the vendor and customer subledgers. Furthermore, additional Amount Types have been introduced to the balance: Customer Debit, Customer Credit, Vendor Debit, and Vendor Credit.

### Profit & Loss Statement

An additional report has been introduced as part of the Localization for Poland, where the calculation takes into account General Ledger accounts defined with the type Income Statement. In this case, additional Amount Types are also available, similar to those used in the Balance Sheet.

### Item Journal Batches

This functionality assigns the selected default General Posting Group to a specific Inventory Journal batch and automatically applies it to the lines created within that journal. This helps avoid the need for users to manually fill in the field each time.

### Foreign currency evaluation and exchange rate difference reporting for bank accounts

A mechanism that enables automatic calculation, posting, and reporting of realized exchange rate differences on bank accounts and cash accounts, based on the FIFO valuation method. It prepares the balance sheet valuation of cash holdings.

### Detailed register of exchange rate adjustments

An additional table displaying the link between entries — inbound and outbound — along with amounts, currency exchange rates, and calculated differences.

### Register of applied exchange rates adjustments

An additional table displaying historical data on exchange rate adjustments, including the source document number for each entry.

### Balance sheet valuation

This functionality enables the calculation of exchange rate differences on open customer and vendor entries, based on the currency exchange rate on the valuation date. The resulting differences are posted to the appropriate accounts, with document-level accuracy.

### Additional features of balance sheet valuation

You can generate a dedicated exchange rate difference report during the revaluation process, run the function in test mode to verify the accuracy of the calculation without posting entries, and perform the calculation separately for customer or vendor accounts.

### Reversal of the balance sheet valuation of receivables and payables

This functionality enables reversal of exchange rate differences with the posting date set to the next accounting period.

### Currency exchange rates import from NBP

A built-in mechanism enables importing exchange rates from the National Bank of Poland (NBP) on demand for a selected date or period. It is also possible to configure automatic exchange rate imports.

### Annual depreciation schedule

Report presenting projected depreciation costs for fixed assets over a one-year period.

### Net balance (GL, Vendor, Customers)

A summary of G/L accounts, vendors, and customers including a list of all control accounts, their opening balances, debit and credit entries, and closing balances (for vendors and customers grouped by posting group).

## Receivables and Payables Management

### Sales credit memo wizard

Functionality for creating sales credit memos with before/after lines based on a selected sales invoice. Introduces a Correction Reason field and allows adjustments to quantities, prices, VAT rates, and discounts. It is possible to issue a single sales credit memo for: invoices not present in Business Central (data from Opening Balances), a single invoice, or multiple sales invoices (bulk corrections).

### Bulk corrections

As part of the sales credit memo wizard, there is a function that allows bulk correction of multiple selected sales invoices. It works by retrieving the lines to be corrected for a specified time period and automatically applying either a percentage discount or a fixed amount discount (based on a value key) to the retrieved lines. This function can be used when generating corrections related to periodic bonuses granted.

### Sales correction configuration by correction reason

Allows the “Create all Item Lines” behavior in sales correction scenarios to be configured per Sales Correction Reason, enabling more granular control over correction document creation depending on business scenario.

### Reposting a liability entry to a different vendor

This functionality allows specifying a payer on a purchase invoice who settles the liability with the supplier of goods or services, to whom the payable entry will be reposted. This enables tracking the settlement history under the original vendor and recording VAT register information required by VAT regulations, while automatically reposting the liability to a different vendor card, typically an employee.

### Sales documents printouts (reports)

Printout templates (layouts) for sales documents adapted to Polish legal requirements. The following printouts are supported: Sales Order Confirmation, Sales Order, Sales Proforma Invoice, Sales Invoice, Service Sales Invoice, Sales Credit Memo, Sales Shipment Confirmation, Sales Return Receipt.

### Prepayment invoice printouts for Poland

Provides Polish-specific printout layouts for prepayment invoices and prepayment credit memos, including support for related prepayment document references and KSeF-related identifiers.

### Customer and Vendor Balance Reconciliation Reports

Customer and Vendor Balance Confirmation Reports present the status of receivables or payables as of a selected date.

### Split Payment mechanism

This functionality enables the use of the Split Payment mechanism on sales documents – including displaying necessary information on printouts. Its purpose is to ensure compliance with tax obligations under Polish regulations and allow proper marking of transactions subject to mandatory or voluntary application of the Split Payment mechanism.

### Required document receipt date

Option to enforce mandatory entry of the Document Receipt Date field on purchase documents. When enabled, the system will not allow posting of a purchase document unless the Document Receipt Date has been filled in.

### Polish Classification of Goods and Services (PKWiU)

PKWiU is used in statistics, records, documentation, accounting and in official registers and information systems of public administration. As part of the Localization for Poland, the system allows you to enter various PKWiU codes with descriptions and assign them to item cards and then use them on sales document lines.

### Downloading & updating Customer, Vendor, Contact data from the REGON service

The function allows retrieving up-to-date contractor data from the REGON Internet Database maintained by the Central Statistical Office (GUS). The functionality is available when creating a new contractor (including Contact) as well as when updating existing records. This feature is also available for incidental contractors and is exposed for partner extensibility.

### Intrastat reporting for Poland

This functionality enables the creation of Intrastat reports compliant with the legal regulations in Poland, as defined by the Central Statistical Office (GUS) and customs authorities. These reports are used to submit statistical data on the movement of goods between Poland and other European Union member states. The feature adapts the standard Business Central system to the regulations applicable in Poland.

## Cash Management

### Calculation and posting of exchange rate differences in bank transactions

Functionality for calculating the balance of a foreign currency account using the FIFO method.

## Maintaining VAT

### VAT status verification

The service enables checking whether an entity is an active, exempt, or unregistered VAT taxpayer. VAT status verification is available from Customer, Vendor, and Contact cards, as well as from sales and purchase documents. On documents, the status is verified automatically.

### VAT status verification register

An additional table that stores the results of daily VAT status checks. It records the date of the check and its outcome.

### Verification of the business partner’s bank account

Verification of the business partner’s bank account number in the register of entities registered as VAT taxpayers (the so-called White List). It also includes an archive with a list of completed account verifications, their dates, and the verification results.

### VAT Register for Sales and Purchase

An additional report for calculating the amount of VAT payable and deductible for the selected reporting period. It is possible to display the register separately for Sales, Purchases, or both.

### VAT EU statement

Enables you to configure and export the EU VAT Declaration to an XML file, including correction statement XML export using the dedicated official correction schema. The summary information on intra-EU transactions for the given period is generated using improved transaction qualification logic based primarily on VAT ID country prefix and EU country configuration.

### VAT EU (VIES) correction XML export

Supports XML export for VAT EU correction statements using the dedicated official correction schema, including generation of correction-only lines and storing “before” values required for compliant correction reporting.

### Advanced VAT EU (VIES) transaction qualification logic

Introduces improved VAT EU transaction determination logic based primarily on VAT ID country prefix and EU country configuration, ensuring better consistency between VAT EU statements and SAFT VAT reporting.

### VAT EU partner extensibility events

Adds integration events allowing partners to extend or override the standard VAT EU qualification and EU country determination logic for customer-specific scenarios.

### Date of services or goods delivery

Additional field on sales and purchase documents and on their printouts. This date is also transferred to the VAT Register. It is also possible to set up currency exchange rate retrieval or automatically set the VAT date based on the date of service performance or goods delivery.

### VAT Date – separate exchange rate for VAT

Additional field that allows specifying two different currency exchange rates in sales and purchase documents as well as in journals. As a result, two entries are created in the G/L accounts, Vendors, and Customers - split between the VAT amount and the net amount. The VAT Date is transferred to VAT entries, and based on this date, the VAT register printout is generated and the VAT declaration is calculated.

### Detailed VAT Entries

New columns have been added to the VAT Entries table to provide more detailed analysis and greater control over VAT changes and the period in which they should be reported. Fields such as VAT Base, VAT Amount, and information required for JPK files and VAT declarations have been added.

### Reverse Charge VAT

Functionality that defines the VAT calculation type, enabling posting of VAT on both the purchase and sales side, and allowing you to calculate the VAT amount with the Reverse Charge type using a different exchange rate than the one applied to the invoice amount.

### Posting Full VAT

Enables you to manually enter the VAT base amount for postings that include only the VAT amount.

### Deferred VAT

The functionality allows you to defer the settlement of payable and deductible VAT when it cannot be posted at the current moment. The mechanism also enables posting deferred VAT amounts to separate general ledger accounts. This ensures that the total in the VAT entries for a given period matches the total in the general ledger accounts where current payable and deductible VAT is posted. Additionally, the functionality provides tools to manage deferred VAT through the Deferred VAT Journal.

### Skip transactions in VAT entries

A mechanism that allows you to mark selected transactions to be skipped in VAT entries.

### Non-deductible VAT

A functionality that allows you to deduct only part of the input VAT by automatically posting the non-deductible portion as an expense.

### Posting VAT from general journals (occasional business partners)

A functionality that enables simplified recording of business transactions without creating purchase invoices or setting up separate records for business partners with whom the company has occasional transactions and does not want to maintain a dedicated card in the system. An occasional business partners list has been created, which can be populated with partner details and used when posting VAT from general journals.

## KSeF / National e-Invoicing System

### KSeF outbound invoicing (FA(3))

Enables creating structured KSeF invoices for sales documents in the FA(3) format and sending them to the Polish National e-Invoicing System directly from Business Central, including support for sales invoices, service invoices, corrective invoices and dedicated KSeF document numbering.

### KSeF connection setup and certificate-based communication

Provides dedicated setup for KSeF communication, including environment selection (Test / Demo / Production), API connection settings, certificate import, public certificate download and session-based communication with the Ministry of Finance services.

### KSeF document processing modes

Supports multiple KSeF document processing modes, including Create and Send, Create and Edit, Create and set Ready to Send, and Skip in KSeF, allowing companies to control whether documents are sent automatically, prepared for manual review, or excluded from KSeF processing.

### Automatic creation and sending of KSeF documents

Supports automated KSeF processing using Job Queue and E-Documents, including automatic creation of KSeF documents, XML generation, sending to KSeF, and response processing with document statuses, KSeF ID and UPO information.

### Controlled KSeF creation using KSeF Ready flag

Introduces controlled KSeF document creation using the KSeF Ready flag to prevent premature, duplicate or preview-posting-based KSeF document creation and to improve reliability of both manual and automated KSeF processing.

### KSeF session management and UPO monitoring

Provides session management for sent KSeF files, including session status monitoring, UPO preview, processed/failed document tracking and support for closing problematic sessions.

### KSeF QR code support and dedicated sales printouts

Supports KSeF QR code generation and dedicated printout layouts for Polish sales documents, including scenarios with and without KSeF ID, and printouts adapted to KSeF-related legal and operational requirements. QR codes are generated natively within Business Central using the built-in Localization for Poland functionality, without the need for additional external services or components.

### KSeF purchase invoice import via E-Documents

Supports downloading purchase invoices and purchase credit memos from KSeF and processing them through the standard Business Central E-Documents framework, including FA(3) retrieval, document creation and inbound processing inside Business Central.

### KSeF purchase document preview and visualization

Enables preview and visualization of imported KSeF purchase invoices directly in Business Central, including XML-based preview, PDF/HTML presentation, purchase invoice preview actions and enhanced FA(3) data presentation.

### Custom XSL-based KSeF invoice preview

Allows invoice preview rendering based on a standard or customer/partner-provided XSL transformation, enabling custom KSeF visualization scenarios inside Business Central.

### Automatic cyclical import of KSeF purchase documents

Supports automatic recurring import of incoming KSeF documents using Job Queue, allowing companies to schedule background retrieval of purchase invoices without manual user action.

### KSeF split payment bank account handling

Supports split payment scenarios in KSeF by allowing a dedicated split payment bank account to be linked to the main invoice account and included in both KSeF XML and document printouts when required.

### KSeF reverse charge field (P_18) support

Supports filling KSeF field P_18 (reverse charge annotation) based on VAT posting setup or system logic, including domestic and foreign reverse charge scenarios.

### KSeF VAT rate and document status mapping

Provides KSeF-specific mapping on VAT Posting Setup, including KSeF VAT Rate, default KSeF purchase and sales statuses, and legal-basis fields used in KSeF structured invoice generation.

### KSeF correction support, including document data corrections

Supports KSeF correction scenarios, including financial corrections and descriptive document data corrections handled through sales correction invoices, with dedicated processing logic and KSeF submission behavior.

### KSeF inbound correction handling for purchase documents

Supports import of purchase correction invoices from KSeF, including controlled handling of before/after correction lines and header-only creation scenarios where line automation is not reliable.

### KSeF partner extensibility events

Adds extensibility events for partners across KSeF processing, including XML generation, session handling, purchase document creation and incoming correction parsing, allowing controlled customization without modifying core application logic.

### Continia Document Capture integration for imported KSeF documents

Provides an optional bridge extension that automatically forwards KSeF documents imported through Localization for Poland to Continia Document Capture via the Continia Delivery Network, including upload logs, retention settings and XML traceability.

## SAFT Files

### Support for generating required SAFT/JPK files

The application enables collecting data required for all supported SAFT/JPK files and generating these files in XML format, using a structure compliant with the requirements of the Ministry of Finance. The supported files include: SAFT/JPK VAT(3), SAFT/JPK FA(4), SAFT/JPK BANK, SAFT/JPK KR(1), SAFT/JPK MAG(1), SAFT/JPK ST_KR, and SAFT/JPK KR_PD & ST_PD (SAFT/JPK CIT).

### SAFT declaration history and archive

Provides SAFT declaration history and archive, including storage of generated XML files together with underlying statement entries, archive descriptions, archive review pages, XML re-export and restoration of archived entries for verification or correction scenarios.

### SAFT VAT schema version management

Supports management of SAFT VAT schema versions, including default use of the V7x_v3 schema version in the current release line.

### SAFT KR new KR2 export mechanism

Supports generation of the SAFT KR file using the new KR2 XMLPort schema and enables controlled preparation of register data before export.

### Extended JPK text filter for European characters

Extends the default JPK text filtering logic to support a broader range of Latin-European characters, digits and punctuation, while allowing user-defined filters to extend – rather than replace – the default character set.
