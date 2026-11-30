# Localization for Poland Release Notes 3.0.10.0

<figure>
<img src="images/Localization-for-Poland_Release-Notes/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Version 3.0.10.0 – January 23<sup>rd</sup>, 2026](#version-30100--january-23rd-2026)
  - [Prerequisites](#prerequisites)
  - [Changes](#changes)
    - [Features](#features)
    - [Bug fixes](#bug-fixes)

## Version 3.0.10.0 – January 23<sup>rd</sup>, 2026

This release for Localization for Poland introduces multiple new features, bug fixes and documentation updates. Especially, this version introduces KSeF (government e-invoicing system in Poland) functionality in line with the Polish legislation at the day of release. To be able to use KSeF functionality, first it needs to be activated on **Localization for Poland Feature Management** page in Business Central.

Details of the changes have been described below and in the documentation.

### Prerequisites

- Microsoft Dynamics 365 Business Central version 27

- Activation of KSeF functionality in Business Central

### Changes

#### Features

- **Refactoring KSeF functionality to E-documents**

  The initial KSeF (e-invoicing service in Poland) functionality in Preview mode has been delivered as a totally custom-made extension to Business Central. Currently available functionality is firmly based on E-Documents module in Business Central. It has been extended with custom functionality to cover the KSeF requirements (e.g. XML file export and KSeF service integration are made custom). But it is based on standard E-Documents to the extent where standard functionality is sufficient. This change did not change the main processes in existing KSeF functionality. It was aimed at getting as close to the standard Business Central as possible. Such approach should minimize the risk and effort for the future updates and maintenance of Business Central.

- **KSeF functionality - general**

  Setup page for KSeF has been added and additional fields related to KSeF were added to the documents (e.g. sales invoices) and posting groups. A new type of document has been added – KSeF document which is created from a posted Business Central document and includes all the additional information which is required for KSeF. Some of this information can be filled in manually. Current KSeF functionality supports all types of documents which can be sent to KSeF, including sales invoice, sales credit memo, prepayment invoice and other.

- **Exporting sales documents to KSeF**

  A custom XML export mechanism has been added on top of E-Documents functionality to allow proper export of XML files to KSeF in required FA(3) structure of sales documents from Business Central. The files can be sent to KSeF automatically or manually – based on the setup or user’s decision.

- **KSeF API integration**

  A custom integration with KSeF API has been added to the application. It supports all 3 available types of KSeF environments: Production, Test and Demo. A proper configuration of certificates must be done on the side of Business Central as well as in the KSeF Taxpayer Application (Aplikacja Podatnika KSeF) on the government website.

- **KSeF QR Codes generation**

  Support has been added for generating QR codes for sales documents in accordance with scenarios described by the Ministry of Finance. These include the following scenarios:

  <u>KSeF online</u>: (1) KseF number exists, (2) KSeF number doesn’t exist;

  <u>KSeF offline</u>: (1) KseF number exists, (2) KSeF number doesn’t exist and buyer has Polish tax ID (NIP), (3) KSeF number doesn’t exist and buyer doesn’t have Polish tax ID (NIP).

  No additional service is required for generating KSeF QR codes. Proper configuration of KSeF certificates in Business Central is required for the QR codes generation to be working properly. Detailed description of proper configuration can be found in the official documentation of Companial’s Localization for Poland.

- **New dedicated layouts for all sales documents – QR codes, KSeF number**

  Although KSeF is a service dedicated for online exchange of invoices between businesses in Poland, there are some scenarios described by the Polish Ministry of Finance, when generating and exchanging document printouts (physical or digital) may be necessary. All such scenarios are supported within our application. Appropriate QR codes are generated automatically, based on the parameters in the system, which determine each such scenario. The layouts include relevant QR codes, KSeF number and any other information required with the introduction of KSeF. Dedicated layouts have been created for all sales documents in Business Central, which can be sent to KSeF. The following documents have new KSeF layouts: sales invoice, sales credit memo, service sales invoice, corrective service sales invoice.

- **Additional data added in the Exchange Rates Adjustment process**

  Source Type and Source No. have been added to the Exchange Rate Adjustment Process. These are used only when the “Adjust Per Entry” parameter equals “True” when generating Exchange Rate Adjustment report. Two additional fields have been added to the TempExchRateAdjmtBuffer table and these are filled in during ExchRateAdjmtBufferUpdate procedure. The PostAdjmt procedure have been extended with these two parameters (Source Type & Source No.) and they are used when creating Gen Journal Line.

- **Event Publisher added in Credit Memo**

  New event publisher has been added in the InsertSalesCorQtyValueLines procedure (CU EXW Create Sales Cr. Memo Lines) before every SalesLine.Insert. The event publisher has 4 parameters: SalesHeader, var SalesLine, BeforeLine, AfterLine.

#### Bug fixes

- **Missing permissions added in EXW Base permission set**

  When accessing Bank Account page there was the following permission missing: 72271597 - EXW PL Feature Mgmt. Also, when posting a Sales Invoice via Case Card on the invoicing Guide, there was the following permission missing: 72271581 - Detailed VAT Entry. Both have been added to EXW Base permission set.

- **Incorrect Polish translation of "Credit" in the report printout of G/L Trial Balance**

  The incorrect translation has been corrected.

- **Financial reports filters correction**

  There were some incorrect values presented in financial reports for specific scenarios. Mainly it related to Debit Amount for Vendors. All the filters have been rechecked and corrected to properly present values in all columns.

- **Get data from REGON service on Contact card – incorrect behavior after updating**

  When using “Get data from REGON service” action on Contact card, the system was displaying incorrect Contact card after updating the data of a selected Contact card. This has been corrected and a proper Contact card is now displayed after updating data using connection with the REGON service.

- **Detailed VAT Entries page – problems with opening VAT entries**

  On the Detailed VAT Entries page you should be able to open certain entry by clicking on the number of that entry. There were situations where an error occurred when trying to open an entry. It has been corrected and currently there are no errors when trying to open an entry.

- **Package No. support when tracking activated on Sales Credit Memo**

  There was incorrect system behavior when the package number tracking was activated on a Sales Credit Memo. This has been fixed and currently works properly.

- **Language of Sales Invoice printout**

  When generating a Posted Sales Invoice printout (report ID 72271580) where the Language Code on the document is English, the printout was incorrectly displayed in the language set in User Settings. It has been corrected to generate the printout in the Language Code specified on the document.

- **Other minor bug fixes**
