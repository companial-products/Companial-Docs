# Localization for Poland User Manual

<figure>
<img src="images/Localization-for-Poland_User-Manual/CompanialLogo.png" style="width:2.25in;height:0.57686in" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

companial.com

## Contents

- [Localization for Poland](#localization-for-poland)
  - [Permission Sets](#permission-sets)
  - [Localization for Poland Feature Management](#localization-for-poland-feature-management)
    - [Permissions](#permissions)
    - [Localization for Poland Feature Management Page](#localization-for-poland-feature-management-page)
    - [Enabling a Feature](#enabling-a-feature)
    - [Feature Lifecycle](#feature-lifecycle)
    - [Best Practices](#best-practices)
  - [General Ledger](#general-ledger)
    - [Exchange rate differences in banks](#exchange-rate-differences-in-banks)
    - [Configuration](#configuration)
    - [Calculation, posting and reporting of exchange rate differences](#calculation-posting-and-reporting-of-exchange-rate-differences)
    - [Balance sheet valuation](#balance-sheet-valuation)
    - [Balance sheet G/L](#balance-sheet-gl)
    - [Balance Sheet/Profit and Loss Account](#balance-sheetprofit-and-loss-account)
    - [Item Journal Batches](#item-journal-batches)
  - [VAT Maintenance and reporting](#vat-maintenance-and-reporting)
    - [VAT Date](#vat-date)
    - [Service/goods delivery date](#servicegoods-delivery-date)
    - [Detailed VAT Entries](#detailed-vat-entries)
    - [VAT Reverse Charge Mechanism](#vat-reverse-charge-mechanism)
      - [Configuration](#configuration-1)
      - [Posting](#posting)
    - [Full VAT posting](#full-vat-posting)
      - [Configuration](#configuration-2)
      - [Posting](#posting-1)
    - [Postponed VAT](#postponed-vat)
      - [Configuration](#configuration-3)
      - [Posting](#posting-2)
    - [VAT Postpone Worksheet](#vat-postpone-worksheet)
    - [Posting VAT from the G/L journals (Incidental Contractors)](#posting-vat-from-the-gl-journals-incidental-contractors)
  - [Accounts Receivable and Accounts Payable](#accounts-receivable-and-accounts-payable)
    - [Mandatory document receipt date](#mandatory-document-receipt-date)
    - [Sales Credit Memos](#sales-credit-memos)
      - [Default correction reason when cancelling or correcting a sales invoice](#default-correction-reason-when-cancelling-or-correcting-a-sales-invoice)
      - [Creating a sales credit memo](#creating-a-sales-credit-memo)
      - [Item Correction](#item-correction)
      - [Customer Data Correction](#customer-data-correction)
      - [Descriptive Corrections of Sales Documents](#descriptive-corrections-of-sales-documents)
      - [Bulk discount sales credit memos](#bulk-discount-sales-credit-memos)
      - [Upward correction invoices (in plus corrections)](#upward-correction-invoices-in-plus-corrections)
    - [VAT rate on sales prepayment invoices](#vat-rate-on-sales-prepayment-invoices)
      - [Sales documents printouts](#sales-documents-printouts)
    - [Printing G/L Account number on sales documents](#printing-gl-account-number-on-sales-documents)
    - [Customer and Vendor Balance Reconciliation](#customer-and-vendor-balance-reconciliation)
    - [Split Payment mechanism (SP or MPP – Mechanizm podzielonej płatności)](#split-payment-mechanism-sp-or-mpp--mechanizm-podzielonej-płatności)
    - [Polish Classification of Goods and Services (PKWiU)](#polish-classification-of-goods-and-services-pkwiu)
  - [SAFT files](#saft-files)
    - [SAFT configuration](#saft-configuration)
    - [Extension of the Text Filter and support for special characters](#extension-of-the-text-filter-and-support-for-special-characters)
    - [VAT 7 Statement lines](#vat-7-statement-lines)
      - [Handling Foreign Customers and VAT Country Codes](#handling-foreign-customers-and-vat-country-codes)
    - [Fixed Assets](#fixed-assets)
    - [Examples of VAT dimensions](#examples-of-vat-dimensions)
    - [Posting groups](#posting-groups)
    - [VAT Posting Setup](#vat-posting-setup)
    - [VAT Entries](#vat-entries)
    - [SAFT VAT file generation](#saft-vat-file-generation)
    - [Generation of other SAFT files](#generation-of-other-saft-files)
    - [Archiving SAFT Files](#archiving-saft-files)
      - [Creating an archive](#creating-an-archive)
      - [Scope of archived data](#scope-of-archived-data)
      - [Archive structure](#archive-structure)
      - [Browsing the archive](#browsing-the-archive)
      - [Re-exporting and restoring SAFT data](#re-exporting-and-restoring-saft-data)
    - [SAFT File Visualization/Edit](#saft-file-visualizationedit)
    - [SAFT (JPK) KR_PD and SAFT (JPK) ST_KR Setup](#saft-jpk-kr_pd-and-saft-jpk-st_kr-setup)
      - [D and N prefixes in vendor and customer numbers in SAFT (JPK) KR_PD](#d-and-n-prefixes-in-vendor-and-customer-numbers-in-saft-jpk-kr_pd)
      - [Parent account (field S_3) in the SAFT (JPK) KR_PD trial balance](#parent-account-field-s_3-in-the-saft-jpk-kr_pd-trial-balance)
- [KSeF](#ksef)
  - [Configuration Checklist](#configuration-checklist)
  - [Prerequisites and general KSeF configuration](#prerequisites-and-general-ksef-configuration)
    - [Company Information](#company-information)
    - [Feature Management](#feature-management)
    - [HTTP Client Access](#http-client-access)
  - [Permission sets](#permission-sets-1)
  - [Configuration – KSeF Setup](#configuration--ksef-setup)
    - [KSeF Setup - General Description](#ksef-setup---general-description)
      - [Tabs containing data visible in the structured invoice](#tabs-containing-data-visible-in-the-structured-invoice)
      - [KSeF System Tabs and Configuration Fields](#ksef-system-tabs-and-configuration-fields)
      - [Import KSeF Visualization from an XSL File](#import-ksef-visualization-from-an-xsl-file)
    - [KSeF VAT rates mapping](#ksef-vat-rates-mapping)
    - [KSeF Reverse Charge](#ksef-reverse-charge)
      - [Logic for Filling Field P_18](#logic-for-filling-field-p_18)
    - [Country/Region Setup](#countryregion-setup)
    - [Bank accounts setup and mechanism description](#bank-accounts-setup-and-mechanism-description)
      - [Bank Account for Split Payment Mechanism (SP)](#bank-account-for-split-payment-mechanism-sp)
    - [KSeF Connection Configuration](#ksef-connection-configuration)
    - [Generating and converting KSeF certificates](#generating-and-converting-ksef-certificates)
    - [Managing KSeF Connection Sessions and Official Receipt Confirmation (UPO)](#managing-ksef-connection-sessions-and-official-receipt-confirmation-upo)
  - [Generating and sending documents to KSeF](#generating-and-sending-documents-to-ksef)
    - [Additional fields on Posted Sales Invoices](#additional-fields-on-posted-sales-invoices)
    - [KSeF document creation](#ksef-document-creation)
    - [KSeF document preview and XML file verification before posting the invoice](#ksef-document-preview-and-xml-file-verification-before-posting-the-invoice)
    - [Skipping Sending to KSeF for a Sales Invoice](#skipping-sending-to-ksef-for-a-sales-invoice)
    - [Correction of customer data in KSeF](#correction-of-customer-data-in-ksef)
      - [Issuing customer data correction for KSeF](#issuing-customer-data-correction-for-ksef)
    - [Descriptive Corrections in KSeF](#descriptive-corrections-in-ksef)
      - [Issuing descriptive correction for KSeF](#issuing-descriptive-correction-for-ksef)
    - [KSeF - Invoice List](#ksef---invoice-list)
    - [KSeF - Invoice List – QR Code II](#ksef---invoice-list--qr-code-ii)
    - [Batch sending of documents to KSeF](#batch-sending-of-documents-to-ksef)
  - [Automatic Sending of Documents to KSeF](#automatic-sending-of-documents-to-ksef)
    - [Logic of Automatic Sending](#logic-of-automatic-sending)
    - [Job Queue Configuration for Sending to KSeF](#job-queue-configuration-for-sending-to-ksef)
    - [Scope of Documents Processed by Job Queue](#scope-of-documents-processed-by-job-queue)
    - [KSeF Invoice Creation Mode](#ksef-invoice-creation-mode)
    - [KSeF Document Processing](#ksef-document-processing)
    - [Relation between Job Queue and Document Statuses](#relation-between-job-queue-and-document-statuses)
    - [Monitoring Sending](#monitoring-sending)
  - [Receiving and Processing Documents from KSeF](#receiving-and-processing-documents-from-ksef)
    - [KSeF Connection Setup – receiving KSeF Purchase Invoices](#ksef-connection-setup--receiving-ksef-purchase-invoices)
    - [Sending a Request to the Ministry of Finance](#sending-a-request-to-the-ministry-of-finance)
    - [Package import of purchase invoices from KSeF](#package-import-of-purchase-invoices-from-ksef)
    - [Processing purchase invoices](#processing-purchase-invoices)
      - [Corrections with “Before/After” Lines – Behavior during KSeF import](#corrections-with-beforeafter-lines--behavior-during-ksef-import)
    - [Creating the purchase invoice header](#creating-the-purchase-invoice-header)
    - [Automatic Creation of Purchase Document Headers](#automatic-creation-of-purchase-document-headers)
    - [KSeF Invoice Preview](#ksef-invoice-preview)
    - [KSeF Preview on Purchase Invoice](#ksef-preview-on-purchase-invoice)
    - [KSeF Preview on Posted Purchase Invoice](#ksef-preview-on-posted-purchase-invoice)
    - [Monitoring KSeF Documents Imports](#monitoring-ksef-documents-imports)
      - [Enabling KSeF Import Logging](#enabling-ksef-import-logging)
      - [KSeF Receive Log](#ksef-receive-log)
    - [Automation of Cyclical Import of KSeF Documents](#automation-of-cyclical-import-of-ksef-documents)
    - [Partner 3 Internal ID field](#partner-3-internal-id-field)
    - [Incorrect Active Sessions](#incorrect-active-sessions)
      - [Incorrect invoice status (Sent instead of Error)](#incorrect-invoice-status-sent-instead-of-error)
- [Localization for Poland Extended](#localization-for-poland-extended)
  - [General Ledger maintenance](#general-ledger-maintenance)
    - [Balance Sheet (G/L, Customers, Vendors)](#balance-sheet-gl-customers-vendors)
    - [Importing currency exchange rates from the NBP (Polish National Bank)](#importing-currency-exchange-rates-from-the-nbp-polish-national-bank)
    - [Annual depreciation plan](#annual-depreciation-plan)
  - [VAT – Maintenance and reporting](#vat--maintenance-and-reporting)
    - [VAT status verification](#vat-status-verification)
    - [Bank Accounts verification (White list)](#bank-accounts-verification-white-list)
    - [VIES Statement](#vies-statement)
      - [Configuration](#configuration-4)
    - [Including transactions in the VAT-EU declaration](#including-transactions-in-the-vat-eu-declaration)
      - [Inclusion of Transactions in the VAT-EU Declaration](#inclusion-of-transactions-in-the-vat-eu-declaration)
      - [VIES Statement generating](#vies-statement-generating)
    - [Generating an XML file for a VAT-UE correction statement](#generating-an-xml-file-for-a-vat-ue-correction-statement)
      - [Functional description](#functional-description)
      - [Additional fields in statement lines](#additional-fields-in-statement-lines)
  - [Accounts receivable and accounts payable](#accounts-receivable-and-accounts-payable-1)
    - [Downloading data from REGON service – contacts, customers, vendors and incidental contractors](#downloading-data-from-regon-service--contacts-customers-vendors-and-incidental-contractors)
      - [Customers and vendors](#customers-and-vendors)
      - [Incidental contractors](#incidental-contractors)
      - [Contacts](#contacts)
    - [Reposting of a liability entry to another vendor](#reposting-of-a-liability-entry-to-another-vendor)
    - [Generating Intrastat reports](#generating-intrastat-reports)

All paths to the system are presented in the manual like this:

1.  → the name of the location in the system

The document *Localization for Poland for Microsoft Dynamics 365 Business Central* is a manual that presents solutions for adapting Microsoft Dynamics 365 Business Central system to the standards of Polish law. The document is intended to indicate a list of functions or adjustments to the system, along with settings and support for the functionality in question. Many of them are based on years of experience in implementing and servicing the Business Central system.

**Disclaimer:** This document is intended solely for internal use by partners and users of Microsoft Dynamics 365 Business Central. Companial is the author and holds exclusive copyright to this material. Unauthorized copying, modification, or sale of the content is strictly prohibited without the author's prior written consent.

## Localization for Poland

### Permission Sets

System contains permission sets which allow use modifications created for Polish functionality. Each set is responsible for a certain range of functionalities.

<img src="images/Localization-for-Poland_User-Manual/image2.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

- **EXW ALL** – contains all permissions needed for Polish functionality (like permission SUPER)

- **EXW BASE** – basic permissions, mandatory for proper use of Polish functionality

- **EXW EXCHANGE RATES** - Bank Exchange Rates and Adjust Exchange Rates

- **EXW SAFT** - SAFT Functionality (without setup)

- **EXW SALES** - Credit Memo, Sales Reports

- **EXW SETUP** - SAFT Setup

### Localization for Poland Feature Management

Localization for Poland Feature Management is a custom solution for managing new/preview features and feature updates within Business Central. It allows administrators to gradually roll out new functionalities, control feature activation, and manage data migrations, ensuring a safe and planned transition for all users.

Key Benefits:

- **Gradual Feature Rollout:** Enable features in preview mode, test in sandbox, and move to production when ready.

- **Controlled Activation:** Only users with appropriate permissions (SUPER) can enable features.

- **Automatic Data Migration:** Data migrations run automatically when features are enabled.

- **Future Planning:** Clearly communicate when features will become mandatory.

#### Permissions

To enable features, users must have one of the following permission sets:

- **SUPER:** Full system administrator access.

#### Localization for Poland Feature Management Page

Navigate to Localization for Poland Feature Management page to view and manage features.

<img src="images/Localization-for-Poland_User-Manual/image3.png"/>

Fields Displayed:

- **Feature Name:** Unique identifier for the feature.

- **Enabled:** Indicates if the feature is currently active.

- **Description:** Business-friendly explanation of the feature and its module.

- **Date Enabled:** Date when the feature was activated.

- **Automatically Enabled From:** Future version/date when the feature becomes mandatory.

- **Learn More:** Link to find more detailed documentation.

#### Enabling a Feature

Steps:

1.  **Select a Feature:** Choose the feature you want to enable from the list.

2.  **Enable Feature Action:** Click the Enable Feature button.

3.  **Confirmation:** A warning message will appear:

*“After you enable this feature for all users, you cannot turn it off again. This is because the feature may include changes to your data and may initiate an upgrade of some database tables as soon as you enable it.\
We strongly recommend that you first enable and test this feature on a sandbox environment that has a copy of production data before doing this on a production environment.\
For detailed information about the impact of enabling this feature, you should choose No and use the Learn more link.\
Are you sure you want to enable this feature?”*

4.  **Confirm:** If you confirm, the feature is enabled and any associated data migration process will run automatically.

5.  **Success Message:** You will see a message confirming the feature has been enabled.

**Note:** Once enabled, features cannot be disabled to prevent data issues.

#### Feature Lifecycle

- **Preview Period:** New features are optional and can be tested in sandbox environments. After testing, features can be enabled in production.

- **Mandatory Activation:** At the end of the preview period, features become mandatory and are automatically enabled for all environments. This will occur on the date indicated in the field “Automatically Enabled From”

#### Best Practices

- **Test in Sandbox:** Always test new features in a sandbox with production data before enabling in live environments.

- **Review Documentation:** Use the Learn More link to find more detailed information and review impact.

- **Plan for Mandatory Features:** Check the Automatically Enabled From field to prepare for upcoming mandatory changes.

### General Ledger

#### Exchange rate differences in banks

The Polish functionality includes a mechanism that allows automatic calculation, posting and reporting of exchange rate differences realized on bank accounts and cash registers, operating according to the FIFO valuation method, and prepares balance sheet valuation of cash.

Additional functionality in Microsoft Dynamics 365 Business Central is the ability to display ***Detailed entries of exchange rate differences*** created after calculating the differences - the connections of the entries (input - output with presentation of amounts, exchange rates and calculated differences) are presented, as well as expansion of the posting mechanism with the option to post exchange rate differences to partially settled input amounts. In addition, support for accounts with credit balances has been implemented - a reversed mechanism for calculating exchange rate differences, i.e. triggered when funds are credited to the account, i.e. partial or full repayment of the credit balance.

#### Configuration

→ General Ledger Setup → Bank and journals

- ***Bank Exchange Differences No. Series*** - for automatic posting, this field allows you to select the numbering series according to which the system will generate posting numbers.

- ***Bank Exchange Differences Description*** - description that will appear in posted entries of foreign exchange differences.

- ***Posting on the basis of detailed entries of exchange rate differences*** - is an optional field, which should be set once during system implementation. Checking this field results in posting of exchange rate differences to the ***Detailed Exchange Rate Difference Entries*** table, a list that indicates in detail the accrued amounts of the differences and the information from which they result. Failure to check this box causes the system to post exchange rate differences on the basis of the standard list of ***Bank Account Ledger Entries***, which in turn may result in a lack of detail in the entries and difficult analysis of the calculated differences.

> **Important:** If this box is checked and there are already detailed entries of exchange rate differences, it is not possible to uncheck this box at a later time.

<img src="images/Localization-for-Poland_User-Manual/image4.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, linia Opis wygenerowany automatycznie" />

#### Calculation, posting and reporting of exchange rate differences

→ Bank Accounts

For calculating, posting and generating an exchange rate differences report, there is a function located on the ***Bank Accounts*** page. To access them, select one specific one from the list of existing bank accounts and go to its page. Then use ***Exchange differences report.***

- ***Exchange differences report –*** calculating exchange rate differences, creating report and posting calculated entries. The differences are calculated based on the FIFO valuation method. The system takes into account the rate at which the funds entering the bank account were credited (input rate) and the rate at which the outgoing transfer of funds was credited (output rate).

<img src="images/Localization-for-Poland_User-Manual/image5.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

Before running the report, which is automatically filtered to the selected bank account, optionally indicate the date range for which the report is to be generated.

**If a start date is not specified** or there are transactions with a date earlier than the provided start date, the report will automatically use as the start date:

- the date of the **oldest posted difference** or

- the **first day of the month** in which such a transaction occurred.

**When a user runs the report again for the same period**, specifying a start date, the report will display **only entries within the selected date range**. This happens because unposted differences prior to that period have already been posted during the first run of the report.

**If a user runs the report again without specifying a start date**, the report will display **only transactions from a single day** - **the end date**.

<img src="images/Localization-for-Poland_User-Manual/image6.png" />

Prior to posting the document, the correctness of the generated entries can be verified using the **Preview Posting** function.

<img src="images/Localization-for-Poland_User-Manual/image7.png" />

Only after posting the exchange rate differences, do they appear in the report and in the ***Exchange Rate Entries*** table:

<img src="images/Localization-for-Poland_User-Manual/image8.png" />

The exchange rate difference report can be generated in the system, can be printed, or exported to a file.

#### Balance sheet valuation

This functionality enables calculation of exchange rate differences, created on open settlements of customers and vendors according to the exchange rate of the day when the valuation is carried out, and posting of the created differences to the appropriate accounts for a specific document (also the possibility of de-recognition of exchange rate differences with the date of the next period). In addition, this functionality also enables the presentation of data in the form of a report. It is possible to run the function in test mode and check the correctness of the calculation without posting the differences on the accounts, as well as to run the calculation separately for the customer's or vendor's account. For easy access to historical data, a new table was created - ***Register of exchange rate adjustments.***

**→ Adjusting exchange rates**

- ***Start Date*** and ***End Date*** - specify the time interval for which exchange rate differences are calculated. Leaving the ***Start Date*** field blank means that all entries from the period before and on the date specified in the ***End Date field*** will be adjusted. It is mandatory to fill in the ***End Date*** field.

- ***Posting description*** - the description that will be transferred to the general ledger entries after the script is executed. The field is filled automatically by the system, but, if necessary, you can manually change its content.

- ***Posting Date*** - the date on which the entries will be posted as a result of running the function. The field is filled automatically by the system based on the ***End Date***, but if necessary, you can manually change it to another date between ***Start Date*** and ***End Date**.*

- ***Document No.*** - the ability to enter the document number with which the system will post the adjustment.

- ***Adjust Customers*** - switching on this option indicates that customer accounts will be included in posting of exchange rate differences.

- ***Adjust Vendors*** – switching on this option indicates that vendor accounts will be included in posting of exchange rate differences.

- **Adjust Employees** - switching on this option indicates that employee accounts will be included in posting of exchange rate differences

- **Adjust Bank Accounts** - switching on this option indicates that bank accounts will be included in posting of exchange rate differences (this option is not necessary to be switched on, calculation of exchange differences is done during FIFO valuation of bank accounts).

- ***Adjust G/L accounts for additional reporting currency*** - switching on this option results in correcting the amounts in G/L accounts for additional reporting currency when the function is run.

- ***Adjust per entry** – switching on this option results in posting the differences for every entry in customers and vendors accounts where such exchange rate differences occur.*

- ***Post Back*** - switching on this option results in automatic de-recognition of exchange differences on the date indicated in the *Post Back Date* field*.*

- ***Post Back Date*** - the date on which the entries will be posted as a result of running the function.

- ***Preview Posting*** - this box is checked when the user wants to test how the system will calculate exchange rate differences in a preview mode; when switched on, a simulation of the difference calculation report is generated, but no postings to accounts are created.

<img src="images/Localization-for-Poland_User-Manual/image9.png" />

The report is run by selecting OK.

After the report is executed, entries will be generated. If the report is generated for different account types, it is divided into sections - differences calculated for entries in the customer and vendor ledgers.

Each calculated gain or loss amount is linked to a specific document and additional information about the document and the calculated difference is included.

When the report is run without ***Preview Posting***, the system will create the appropriate postings to general ledger accounts. If the ***Preview Posting*** checkbox is not selected, exchange rate adjustments during script execution will be automatically posted.

In addition to postings in the chart of accounts, the system also creates entries in the **Exchange Rate Adjustment Registers**.

**→ Exchange rate adjustment registers**

<img src="images/Localization-for-Poland_User-Manual/image10.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Opis wygenerowany automatycznie" />

#### Balance sheet G/L

This functionality allows the generation of statutory reports (Article 18 of the Accounting Act, hereafter referred to as the Accounting Act), which are required to be prepared at the end of each reporting period, at least at the end of the month. The reports contain information on the beginning balance, the turnover of the period, the turnover cumulatively since the beginning of the financial period and the balance as of the date of the report, for all general ledger accounts, customer accounts and vendor accounts. In addition, reports can be generated in English and with account descriptions in a foreign language.

All three reports work on similar principles - they provide a summary of turnover and balances for a selected group of accounts and for the date range selected in the ***Date Filter*** field.

**→ G/L Acc. Net Change & Balance**

<img src="images/Localization-for-Poland_User-Manual/image11.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Opis wygenerowany automatycznie" />

**→ G/L turnover and balance**

<img src="images/Localization-for-Poland_User-Manual/image12.png" alt="A screenshot of a spreadsheet Description automatically generated" />

In addition, it is possible to list the turnover and balances in a layout based on the chart of accounts. Start and end dates must be filled in. This functionality also allows you to upload the data to Excel. The list and totals can be filtered by various criteria. Since the window shows accounts in a statement of turnover and balances layout, the columns do not have summaries.

<img src="images/Localization-for-Poland_User-Manual/image13.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

#### Balance Sheet/Profit and Loss Account

The primary tool for financial reporting is the functionality of the Balance Sheet and Income Statement. Both documents are structured strictly according to the Accounting Act. The setup of these statutory reports into the system is a one-time task and the configuration is simplified. With this functionality, it is possible to create a Balance Sheet and a Profit and Loss Statement for a given reporting period, the values of which are created based on the chart of accounts defined in Business Central.

In order to configure the financial reports, you need to correctly specify the account type. This is possible by navigating to the ***Chart*** ***of Accounts*** and then to the record of the corresponding account. Here you should choose whether the account is to be included in the ***Balance Sheet*** or in the ***Income Statement***.

<img src="images/Localization-for-Poland_User-Manual/image14.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, linia Opis wygenerowany automatycznie" />

**→ Financial Reports**

The added modifications allow you to configure the balance sheet based on credit records only or debit records only. The source of data will then be additional ledgers of vendors and customers. According to current regulations, it is necessary to be able to present general ledger accounts in both assets and liabilities. This depends on the type of balances shown.

To set up the balance sheet correctly, go to ***Financial Reports*** and select ***Balance Sheet***.

<img src="images/Localization-for-Poland_User-Manual/image15.png" alt="Obraz zawierający tekst, numer, linia, zrzut ekranu Opis wygenerowany automatycznie" />

**→ Definitions → Row definition**

<img src="images/Localization-for-Poland_User-Manual/image16.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

Information will then be displayed on how the values in each line are calculated. You should select:

- **Totaling type** - determines what type of values will be entered into the Totaling field.

- **Totaling** - depending on the type, it is necessary to enter the data source. For example, for **Posting Accounts** it is necessary to enter the account numbers from which the values will be totaled in a given line of the report.

- **Row Type** - determines whether the amounts will be reported as **Net Change**, **Change per day** or **Initial Balance**.

- **Amount Type**- where you specify what type of records will be counted in the line. In addition to the three that are included in the standard version of the system: **Net Amount, Debit Amount, Credit Amount** these have been added for the Polish localization:

  - **Customer Debit** - determines balance of transactions with customers, displays debit amount

  - **Customer Credit** - determines balance of transactions with customers, displays credit amount

  - **Vendor Debit** - determines balance of transactions with vendors, displays debit amount

  - **Vendor Credit** - determines the balance of transactions with vendors, displays the amount of credit

<img src="images/Localization-for-Poland_User-Manual/image17.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

You can also modify the definition of columns.

<img src="images/Localization-for-Poland_User-Manual/image18.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

You can configure what you want the column to be called - Column ***Header, Column Type, Ledger Entry Type*** or ***Amount Type***.

<img src="images/Localization-for-Poland_User-Manual/image19.png" alt="Obraz zawierający tekst, linia, zrzut ekranu, Czcionka Opis wygenerowany automatycznie" />

Once the ***Balance Sheet** has been* properly configured, you can return to the ***Financial Report*** page and ***Recalculate** the* totals on the report, which will show you the result of the configured Balance Sheet.

<img src="images/Localization-for-Poland_User-Manual/image20.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

**→ Income Statement**

The second mandatory statement is the **Income Statement**. For it, the general ledger accounts defined by the type of **Income Statement** will be taken. The process of creating it is similar to the Balance Sheet. After going to Financial Reports, select **RZIS,** and in the next steps define the definition of columns and rows. After recalculation, the calculated Income Statement will appear.

<img src="images/Localization-for-Poland_User-Manual/image21.png" alt="Obraz zawierający tekst, numer, linia, zrzut ekranu Opis wygenerowany automatycznie" />

#### Item Journal Batches

This functionality assigns the set ***General Business Posting Group*** to the selected instance, and then assigns it on the lines created in ***Item Journals***, thus avoiding the user from completing this field manually each time.

**→ Item Journal Batches**

<img src="images/Localization-for-Poland_User-Manual/image22.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Opis wygenerowany automatycznie" />

**→ Item Journals**

<img src="images/Localization-for-Poland_User-Manual/image23.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

### VAT Maintenance and reporting

#### VAT Date

A functionality supporting the ***VAT Date*** has been introduced in Microsoft Dynamics 365 Business Central. This field has been added to documents and journals to meet the requirements of Polish law, which indicate that it is possible to settle VAT in a different period than the posting date of the document. Therefore, a ***VAT Date*** field has appeared in documents and journals, which can be set independently of the posting date. The ***VAT date*** is transferred to the VAT entries, and based on this date, the VAT register printout is created and the VAT return is calculated.

Before starting postings that result in the creation of entries shown in VAT registers and returns, you must configure the VAT settings in ***VAT Setup***.

**→ VAT Setup → VAT Date**

***The VAT*** tab includes the fields

- ***Allow VAT Date From*** indicates the start date of the defined period in which VAT posting will be allowed. Attempting to post VAT outside of this period will result in an error during posting and will prevent the posting from being done.

- ***Allow VAT Date To*** indicate the end date of the defined period in which VAT posting will be allowed. Attempting to post VAT outside of this period will result in an error during posting and will prevent the posting from being done.

<img src="images/Localization-for-Poland_User-Manual/image24.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, paragon Opis wygenerowany automatycznie" />

The ***VAT Date*** field has been added both for newly entered sales invoices and purchase invoices, as well as in the journals where entries are created in G/L, customer and vendor entries are created.

Once the transaction is posted, the ***VAT Date*** is transferred to ***VAT Entries***.

**→ VAT Entries**

In addition to the ***VAT Date*** in the ***VAT Entries,*** fields have been added for the vendor: name, address, postal code, city. All this data is visible in the ***Sales and Purchase VAT Entries generated*** later.

<img src="images/Localization-for-Poland_User-Manual/image25.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Opis wygenerowany automatycznie" />

**→ VAT Register of Sales and Purchases**

Selecting a date range generates a ***Sales/Purchase VAT Register*** for the specified period.

This is a basic report for calculating the amount of output and input VAT for the selected accounting period. To adapt the report to the requirements of the Polish Value Added Tax Act, it is possible to filter the VAT entry by VAT settlement date (***VAT Date***) in the report. In addition, in the ***Filter: VAT Entries tab***, we can set the report's printout according to a number of other filters, including Country Code, VAT Business Posting Group or VAT Product Posting Group. On the ***General*** tab, we choose whether we want to generate the report for sales, purchases, or both types of transactions. The report displays the VAT base amount, the VAT amount, the unrealized VAT amount, and detailed information about the customer or vendor for each document.

<img src="images/Localization-for-Poland_User-Manual/image26.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image27.png" alt="A close-up of a sales register Description automatically generated" />

#### Service/goods delivery date

Following the provisions of Polish law, the date of delivery of goods or performance of a service must be included on invoices documenting sales. In Microsoft Dynamics 365 Business Central, this date has been added to purchase and sales documents and document printouts and it is transferred to the ***VAT Register***. In addition, it is possible to indicate settings that will retrieve the exchange rate of currency measurements or automatically set the VAT date relative to the date of execution of the service/supply of goods.

<img src="images/Localization-for-Poland_User-Manual/image28.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

#### Detailed VAT Entries

For the needs of Polish accounting, the ***Detailed VAT Entries*** functionality has been added to Microsoft Dynamics 365 Business Central for more accurate analysis and better control over changes in VAT and the period in which it is to be settled.

Detailed VAT entries are created similarly to detailed entries in other subsidiary ledgers, such as detailed entries of the customers’ or vendors’ ledger. The sum of the detailed VAT entries is reflected in ***VAT Entries***.

In the *Detailed **VAT Entries***, you should pay attention to two important pieces of information in particular:

- ***Entry type*** - determines the origin of the VAT entry. The following types of entries are distinguished in the system:

  - ***Initial entry*** - this is the initial (first) detailed VAT entry for a given VAT entry or the reversal of this entry.

  - ***VAT postponed*** - means that the fact of VAT postponement or reversal has been recorded in this VAT detail entry.

  - ***Realized VAT*** - means that the fact of realization of the superior VAT in the given VAT entry or reversal of this entry has been registered in this detailed VAT entry.

  - ***Change of VAT obligation date*** - means that for this VAT detail entry the VAT obligation date has been changed or reversed.

  - ***Reverse charge adjustment*** - means that this detailed VAT entry has recorded the amount of the reverse charge base and VAT converted at a different rate than the conversion of the purchase and liability amounts was made.

  - ***Change skip in VAT entries*** - indicates that a change has been made to the Skip in ***VAT entry*** field for this detailed VAT entry.

  - ***Change of VAT attributes*** - indicates that a change of VAT attributes has been made for this VAT detail entry.

- ***VAT entry number*** - specifies the number of the associated entry for this particular VAT entry.

<img src="images/Localization-for-Poland_User-Manual/image29.png" />

#### VAT Reverse Charge Mechanism

According to Polish law, Intra-Community Acquisition of Goods (IAC) and Services, as well as Import of Services are subject to VAT. Accordingly, these transactions, along with the calculated VAT, must be shown in VAT registers. For this purpose, the reverse charge mechanism is used. Thanks to it, all transactions of WNT and purchase/import of services are shown both in the VAT sales register and the VAT purchase register. In addition, the Polish functionality allows VAT to be calculated in the local currency at an exchange rate from a different date than the date of conversion of the value of purchases and liabilities for accounting purposes. For this purpose, an additional date is provided to establish a separate exchange rate for calculating the amount of VAT in local currency.

##### Configuration

**→ VAT Posting Setup**

In order to correctly post purchase invoices for intra-Community acquisition of goods or import of services, you have to make the appropriate settings in the ***VAT Posting Setup*** window.

- Here, for each line (each combination of ***VAT Business Posting Group*** and ***VAT Product Posting Group***) that will be used when posting invoices, set the ***VAT Calculation Type.***

- For each combination for which it is reasonable ***to*** apply the reverse charge mechanism, set Reverse ***Charge VAT*** in the ***VAT Calculation Type*** field and specify the G/L account numbers in the ***Reverse VAT Account*** and ***Non-Reverse VAT Account*** columns***.***

- ***The VAT Reverse Charge Account*** will be credited with the amount of output VAT calculated for transactions of intra-Community acquisition of goods and services and import of services.

- ***The Unrealized VAT Reverse Charge Account*** will be credited with the unrealized amount of output VAT calculated for intra-Community acquisition of goods and services and import of services transactions.

- With the above settings, the system will create two VAT lines when posting a document/journal line: due and input. Both VAT entries will also be visible in the ***VAT Register***.

<img src="images/Localization-for-Poland_User-Manual/image30.png" alt="Obraz zawierający tekst, linia, numer, Wykres Opis wygenerowany automatycznie" />

##### Posting

Posting of purchase invoices for goods and services purchased within the European Union and for services purchased outside the European Union is done with the ***Reverse Charge VAT*** calculation type. These postings result in the calculation and posting of output and input VAT, but do not affect the value of purchases and the amount of liabilities to vendors.

- The purchase invoice is entered into the system in the standard way. If the business transaction meets the conditions for VAT calculation according to the reverse charge mechanism, check whether the ***VAT Business Posting Group*** and ***VAT Product Posting Group*** have been correctly selected for this invoice.

- Enter a value into the ***VAT Date*** field if it is different from the date of issuance of the document.

- The exchange rate for converting the value of purchase and payables from the purchase invoice into local currency is taken from the exchange rate table by date in the ***Document Date or Posting Date or VAT Date** (depending on settings in the **Purchases & Payables Setup**)* field, and the exchange rate for converting the VAT amount into local currency is taken from the exchange rate table by date in the ***VAT Date*** field.

#### Full VAT posting

Fulfilling the requirements of the Polish law, a full VAT posting function has been created, which allows the user to enter the VAT base amount manually, regarding postings that include only the VAT amount.

This functionality is particularly important for recording purchases from outside the EU. For such transactions, two documents must be posted:

- a purchase invoice showing the net value of purchases, which is a liability to the vendor;

- Certified Customs Declaration (PZC), which takes into account VAT and other additional customs costs charged to the delivery from outside the EU.

Since the net value forming the basis of the VAT calculation is posted on the basis of the purchase invoice, it cannot be posted again on the basis of the PZC document when posting VAT. Therefore, the posting of the PZC document includes only the tax amount, while the VAT calculation basis is given only for information, which ensures the correctness of the printing of the purchase transaction in the VAT register.

##### Configuration

In order to be able to post only VAT on the basis of the purchase document, it is necessary to define the right settings.

**→ VAT Posting Setup**

You need to define the correct combination of VAT Business Posting Group and VAT Product Posting Group, for which **Full VAT** will be selected in the ***VAT Calculation Type*** field, while the G/L account selected in the **Purchase VAT Account** field will be assigned a VAT Product Posting Group the same as the one used in the setup just defined.

<img src="images/Localization-for-Poland_User-Manual/image31.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka" /><img src="images/Localization-for-Poland_User-Manual/image32.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka" />

##### Posting

The PZC document is entered similarly to a regular purchase invoice or by posting through the journal.

**→ by using purchase invoice**

The file of the customs and tax office is selected as the vendor. On the lines we enter:

- **Type** - G/L account

- **Account No.** - number of account defined as input VAT account in VAT posting setup

- **Quantity** - enter the number 1

- **Direct unit cost without VAT** - enter the VAT amount shown on the PZC document

- **VAT base amount** - enter the amount that is the basis for calculating VAT, shown on the PZC document

Complete the remaining fields in a standard way and post the document.

Posting the document will result in the VAT amount in the books on the indicated input VAT account, as well as a liability to the customs and tax office in the same amount. The manually entered VAT base amount will be shown in the VAT Entries associated with the posted purchase invoice (PZC document) and will also appear in the purchase VAT register.

**→ by using general journal**

In the general journal line enter:

- **Posting Date** – the date the liability arises

- **Document Type** – select: ***Invoice***

- **Document No.** – the number under which the transaction is to be recorded

- **Account Type** – select: ***G/L Account***

- **Account No.** – the number of the account defined as the input VAT account in **VAT Posting Setup**

- **Gen. Posting Type** – select: ***Purchase***

- **VAT Bus. Posting Group** – enter the appropriate VAT Business Posting Group

- **VAT Prod. Posting Group** – enter the appropriate VAT Product Posting Group for which full VAT is configured

- **Amount** – enter the VAT amount shown on the PZC document

- **Full VAT Base Amount** – click the ***VAT Amount*** field, then expand the context menu (“...” visible next to the field), and in the newly opened window find the ***Full VAT Base Amount*** field and enter the value

- **Bal. Account Type** – select: ***G/L Account***

- **Bal. Account No.** – enter the number of the balancing G/L account

Then post the journal.

Posting the journal will result in the VAT amount being recorded in the ledgers on the specified input VAT account. The manually entered VAT base amount will be shown in the **VAT Entries** linked to the posted journal line.

#### Postponed VAT

Functionality that allows deferring the settlement of output and input VAT in a situation when there is no possibility to settle the VAT amount at the moment. The mechanism also allows posting deferred VAT amounts to separate G/L accounts. As a result, the sum of turnover in the VAT register in a given period is consistent with the sum of turnover of G/L accounts, on which current input and output VAT is recorded.

The system has VAT posting control, as well - if the **Postponed VAT** functionality is activated, VAT posting to another period is prohibited if the ***Postponed VAT*** option has not been selected in the document.

##### Configuration

**→ VAT Setup**

<img src="images/Localization-for-Poland_User-Manual/image33.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

To allow users to use postponed VAT on the ***VAT Setup*** page ***Use Postponed VAT*** option must be enabled.

**→ VAT Posting Setup**

The accounts dedicated to posting the postponed VAT amounts are configured in the **VAT Posting Setup:**

- Sales VAT Postponed Account

- Purch. VAT Postponed Account

<img src="images/Localization-for-Poland_User-Manual/image34.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Opis wygenerowany automatycznie" />

##### Posting

In sales and purchase documents, a Postponed VAT field is available in the header. If it is checked, the VAT entry is recorded as postponed and is posted on the account selected in VAT Posting Setup.

<img src="images/Localization-for-Poland_User-Manual/image35.png" alt="A screenshot of a computer Description automatically generated" />

#### VAT Postpone Worksheet

If you want to postpone VAT on invoice which is already posted use VAT Postpone Worksheet.

**→ VAT Postpone Worksheet**

<img src="images/Localization-for-Poland_User-Manual/image36.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

Find invoice line which you want to postpone, then **Activate Postponed VAT** and set new **Posting date**. Now field **Postponed** on this line is checked, amount from **VAT Base** is in column **Postponed VAT Base** and amount from **VAT Amount** is already in **Postponed VAT Amount**. 

In order to finish the VAT postponement process you need to use function **Realize Postponed VAT** and then enter the **New VAT Reporting Date**. After this **VAT Date** will be updated.

<img src="images/Localization-for-Poland_User-Manual/image37.png" alt="Obraz zawierający tekst, linia, numer, Czcionka Opis wygenerowany automatycznie" />

#### Posting VAT from the G/L journals (Incidental Contractors)

Functionality that allows simplified recording of business events, without the need to create purchase invoices and set up separate directories for vendors with whom we have established only a one-time transaction. The list of incidental contractors contains basic data about entities for which we do not want to set up records in the system, and which can be used during VAT posting from the level of journals. The functionality was created as a response to the requirements of Polish law regarding the obligation of businesses to include counterparty data in the VAT register of purchases and sales.

A list of Incidental Contractors has been created, which can be supplemented with the data of vendors with whom the company conducts occasional transactions and does not want to create a record for such entities in the system.

**→ Incidental Contractors**

<img src="images/Localization-for-Poland_User-Manual/image38.png" alt="A screenshot of a computer Description automatically generated" />

In the created line of the **General Journal**, to indicate the information to the VAT register, you need to specify the value in the column **Gen. posting type**.

In the VAT Amount column, expand the value (via the assist button) and fill in additional information to go into the VAT register. If the user wants to indicate an incidental contractor from the list, use the drop-down list in the TIN field or enter the contractor's data manually.

<img src="images/Localization-for-Poland_User-Manual/image39.png" alt="A screenshot of a computer Description automatically generated" />

### Accounts Receivable and Accounts Payable

#### Mandatory document receipt date

There is an option in the system to force users to complete the ***Document Receipt Date*** on purchase documents. To do this, it is necessary to check the box ***Mandatory Document Receipt Date*** on ***VAT Setup***.

**→ VAT Setup → VAT Date**

Enable the Mandatory Document Receipt Date option.

<img src="images/Localization-for-Poland_User-Manual/image40.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

When this is done, users on every purchase order and invoice need to complete field ***Document Receipt Date***.

<img src="images/Localization-for-Poland_User-Manual/image41.png" alt="A screenshot of a computer Description automatically generated" />

#### Sales Credit Memos

Often in companies there is a need to correct sales, and therefore sales invoices. When this happens, a ***Sales*** ***Credit Memo*** is issued to the previously issued sales invoice. To make the process of creating a Sales Credit Memo easier and more efficient, several functionalities have been introduced:

- Creation of **Corrections Lines** (before/after) to a previously indicated sales invoice

- Creation of different ***Types of correction*** (price, quantity, etc.).

- Indication Correction reasons

- Adjusting quantities (possible increase of stock), prices, VAT rates, discounts

- Issue one sales adjustment invoice to:

  - Invoices that do not exist in the Business Central system (useful after implementation and feeding the system with the Opening Balance)

  - Single invoice

  - Multiple sales invoices (summary adjustments)

For bulk adjustments, it is possible to retrieve adjusted lines for a preset time period and automatically impose a percentage discount or an amount discount (with a value key) for the retrieved lines. These functions are particularly useful for generating periodic bonus adjustments.

In the Microsoft Dynamics 365 Business Central version, controls have been added for: copying inventory prices from the before/after lines, not from the inventory price list, and additionally, during a ***Cancel*** type adjustment, it is not possible to retrieve only part of the lines of the original invoice or to delete some lines after retrieval. The system forces the retrieval of all lines from the original document and their cancellation. Deletion of lines is possible only when changing the number of the corrected (original) document.

An additional functionality is ***Correction reasons***, which is an editable list in which it is possible to define the reasons for corrections, indicate the reason in the document and display the reason on the correction invoice printout.

##### ***Default correction reason when cancelling or correcting a sales invoice***

**→ Posted Sales Invoices**

A posted sales invoice that has not been paid yet can be cancelled or corrected directly from the list of posted sales invoices. Select the invoice and, on the ***Invoice*** tab, in the ***Correct*** menu, choose the ***Correct*** or ***Cancel*** action. Both actions create a sales credit memo that reverses the original invoice and post it immediately. The user does not open this credit memo before posting, so no correction reason is selected on it.

<img src="images/Localization-for-Poland_User-Manual/image42.png" />

The correction reason is a required element of the KSeF structure for a corrective invoice. To make it possible to generate a KSeF document for such a credit memo, Localization for Poland automatically fills in the correction reason in the KSeF document with the value “Korekta”. No setup is required.

**→ KSeF Invoices List**

On the ***KSeF Invoice*** page, in the ***Correction*** section, the ***Correction Reason*** field has the value “Korekta”.

<img src="images/Localization-for-Poland_User-Manual/image43.png" />

If the correction requires a different reason, for example the Customer Data (KSeF2K) type for a customer data correction, use the ***Create Corrective Credit Memo*** action from the same menu. This action creates a credit memo without posting it, so you can select the appropriate correction reason in the ***Credit Memo Details*** section before posting.

##### ***Creating a sales credit memo***

A standard sales credit memo can be created in two ways: from a posted sales invoice or directly from the list of posted sales invoices.

**→ Posted Sales Invoices**

Open the posted sales invoice that you want to correct. On the **Home** tab, in the **Correct** menu, choose the **Create Corrective Credit Memo** action. This action creates an unposted sales credit memo, allowing you to complete the correction details, including the correction reason, before posting.

You can also create a sales credit memo from the **Posted Sales Invoices** list page. Select the invoice that you want to correct, and then, in the **Correct** menu, choose the **Create Corrective Credit Memo** action.

The remaining steps are the same in both cases.

**→ Sales Credit Memo**

- In the ***General*** section, fill in all the required and relevant fields for ***the credit memo,***

- In the Adjustment ***Details*** section, check the ***Correction*** box, select the ***Type*, *Number*** (*of the* original invoice to which the adjustment applies), and ***Code,*** which indicates the reason for the correction.

<img src="images/Localization-for-Poland_User-Manual/image44.png" alt="A screenshot of a computer Description automatically generated" />

- In the next step, you need to go to the ***Get Before/After Lines*** functionality, located on the ribbon under the ***Home*** tab***.***

<img src="images/Localization-for-Poland_User-Manual/image45.png" alt="A screenshot of a computer Description automatically generated" />

- Then, in the newly opened dialog box, select the "**Get Correction Lines**" function.

<img src="images/Localization-for-Poland_User-Manual/image46.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

- In the ***Sales*** Correction ***Lines*** window, two lines appear for each line from the original sales invoice: the ***Before*** line, which remains unchanged, and the ***After*** line, on which the data should be adjusted according to the reason for adjustment entered earlier (for example, the quantity or amount). Approve the changes made with the ***OK*** button.

- After approval, the program returns to the Sales Credit Memo card, where two lines ***Before*** and ***After*** appear in the lines of the credit memo - if the correction was related to the price, was related to the discount given or to the VAT rate. If the correction was related to quantity, only one line for the quantity difference (the difference between the quantity shown on the original sales invoice and the correct quantity) appears when you return to the Sales Credit Memo card. Also, for the cancellation of a sales invoice, the ***Before*** and ***After lines do*** not appear, an analogous number of lines appear as on the original invoice with the same data, which, when the correction invoice is posted, reverses the entries from the original sales invoice.

- If the ***Posted Invoices (cumulative)*** option is selected in the document type, then we do not use the ***No.*** field, instead we select the Reason ***for the correction***, and then go to the ***Get Before/After Lines for selected Period*** and ***Get Correction Lines*** options and select invoice numbers and specific lines from those invoices to be adjusted from the list.

- The function for generating bonus/rebate adjustments, e.g., for exceeding the turnover for a given period, is available only for the ***Posted invoices (cumulative)*** option. You should then select the reason for the adjustment ***Rebate granted***:

  - Option to ***Get Before/After Lines for selected period*** for all invoices from the set period;

  - Automatic ***allocation to the lines of correction Before/Post of*** discount in percentage or discount in amount - allocation of the amount of discount by value key to the items of correction - translated into the amount of discount on each ***item Before/Post***.

- To print a sales document to PDF, go to the ***Print/Send*** tab on the ribbon and then *Attach as PDF*.

##### ***Item Correction***

When creating a sales credit memo for items, correction lines are not generated if neither the quantity nor the amount is changed. If the user wants such lines to appear on the document, the “**Create all Item Lines in Credit Memo”** option must be enabled on the **Sales & Receivables Setup** page.

<img src="images/Localization-for-Poland_User-Manual/image47.png" />

Sales correction lines (no change in quantity or unit price):

<img src="images/Localization-for-Poland_User-Manual/image48.png" />

Document lines with the option disabled:

<img src="images/Localization-for-Poland_User-Manual/image49.png" />

Document lines with the option enabled:

<img src="images/Localization-for-Poland_User-Manual/image50.png" />

##### ***Customer Data Correction***

A correction of customer data is a document used to correct the identification details of the customer specified on the original invoice.

The correction applies only to formal data, such as the customer’s name or address, and does not affect any financial values on the document.

To create a customer data correction, update the customer data on the **Customer Card** and then create a **Sales Credit Memo**:

- from the Posted Sales Invoice

- or from the Sales Credit Memos list page.

On the document, select a correction reason with the type **Customer Data (KSeF2K):**

<img src="images/Localization-for-Poland_User-Manual/image51.png" />

This correction reason is required to ensure the proper generation of the Podmiot2K section within the KSeF structure.

<img src="images/Localization-for-Poland_User-Manual/image52.png" />

After posting the credit memo and generating the KSeF document, the system will create an XML structure containing the Podmiot2K section, presenting the customer data in accordance with KSeF requirements.

For more information about the Podmiot2K element and the way it is presented in the XML structure, refer to the KSeF User Guide, section Correction of customer data in KSeF

##### ***Descriptive Corrections of Sales Documents***

Functionality enables the issuance of descriptive corrective invoices used to modify non-financial information on a sales document without affecting its value. Such corrections are also supported in the KSeF document generation process.

The following capabilities are available for a user:

- issuing descriptive corrections that are not related to changes in customer data (Podmiot2K),

- changing the delivery date or service completion date,

- changing the payment due date,

- changing document annotations, e.g. the Split Payment Mechanism (MPP) indication,

- posting corrections without affecting document values,

- creating corrections without the need to add document lines,

- generating KSeF documents for descriptive corrections, presenting the updated data after the change.

To create a descriptive correction of an invoice, create a corrective sales invoice either:

- from the Posted Sales Invoice page or

- from the Sales Credit Memos list page.

Next, on the credit memo, select a correction reason of the type: **Additional Document Data (non-KSeF 2K).**

<img src="images/Localization-for-Poland_User-Manual/image53.png" />

This correction reason is used to introduce changes to the descriptive information of a document other than customer data. Unlike the DANE (Data) correction reason, it does not result in the generation of the Podmiot2K section within the KSeF structure.

<img src="images/Localization-for-Poland_User-Manual/image54.png" />

After posting the credit memo and generating the KSeF document, the system will create an XML structure containing the updated descriptive data of the document in accordance with KSeF requirements.

##### ***Bulk discount sales credit memos***

If a post-sale discount is granted to a customer for all shipments made to that customer during a given period, the company may issue a bulk sales credit memo.

To ensure that such a document is presented correctly in the structured electronic format, a dedicated correction reason of the type **Collective Discount** must be specified on the credit memo being created.

<img src="images/Localization-for-Poland_User-Manual/image55.png" />

To ensure correct presentation in the general ledger, the **Sales Discount Credit Memo Account** in the **General Posting Setup** must be specified. This account will be used when the discount applies to inventory items:

<img src="images/Localization-for-Poland_User-Manual/image56.png" />

On the **Sales Credit Memo**, select the appropriate **Correction Reason** and specify the details of the corrected documents:

- Type - Posted Invoices (Cumulative)

- Posting Date Filter: the period for which the discount is to be granted

- Corr. Period Description: the value transferred to the KSeF structure

- Correction Discount % or Correction Discount Amount

<img src="images/Localization-for-Poland_User-Manual/image57.png" />

Next, retrieve the Before/After lines for selected period to which the discount should be applied. Do not make any changes to these lines and click OK.

<img src="images/Localization-for-Poland_User-Manual/image58.png" />

After returning to the Sales Credit Memo, select either **Allocate Correction Discount (%)** or **Allocate Discount Amount**, depending on the type of discount you want to grant

<img src="images/Localization-for-Poland_User-Manual/image59.png" />

Collective credit memo lines will be generated. For inventory items, the lines will be created using the G/L account specified in the setup:

<img src="images/Localization-for-Poland_User-Manual/image60.png" />

##### ***Upward correction invoices (in plus corrections)***

An upward correction invoice (correction in plus) is a sales credit memo that increases the value of the original invoice, for example when the price is raised, the quantity is increased or a previous correction is corrected. It is also used when the customer requires a correction document instead of a new invoice.

**→ General Ledger Setup**

On the ***General*** FastTab, turn on the ***Skip Check Document Type*** field. The field is hidden by default and can be added to the page through personalization. When this field is turned on, you can post a correction document that increases the value of the original invoice without being blocked by the document type validation. The setting only needs to be configured once and applies to the entire company.

<img src="images/Localization-for-Poland_User-Manual/image61.png" />

**→ Sales Credit Memo**

- Create the credit memo as described in the Sales Credit Memos section. In the ***Credit Memo Details*** section, select the ***Type*** and ***No.*** of the corrected document and the correction reason.

- Use the ***Get Before/After Lines*** action and enter the higher price or quantity in the ***After*** line.

- Before posting, make sure that the ***Applies-to Doc. Type*** and ***Applies-to Doc. No.*** fields on the ***General*** FastTab are empty. These fields are used to apply the document to another customer ledger entry, for example a credit memo to the original invoice. An upward correction invoice increases the amount owed by the customer in the same way as the original invoice, so it is not applied to that invoice. If these fields contain values, select the blank value in the ***Applies-to Doc. Type*** field. The ***Applies-to Doc. No.*** field should then be cleared automatically. If it still contains a value, delete it manually.

<img src="images/Localization-for-Poland_User-Manual/image62.png" />

If the application fields remain filled in, the following message appears when you try to post the document: "Positive must be equal to 'No' in Cust. Ledger Entry: Entry No.=…". In this case, clear the application fields and post the document again.

#### VAT rate on sales prepayment invoices

In Localization for Poland, the VAT rate on prepayment invoice lines is determined by the sales order lines. The ***VAT Prod. Posting Group*** on each prepayment invoice line is taken from the corresponding sales order line, not from the prepayment G/L account. As a result, each prepayment line gets the same VAT rate as the sales order line to which it relates. The same VAT product posting group and VAT rate (represented by the ***VAT %*** and ***VAT Identifier*** fields) are carried over to the prepayment deduction lines on the final invoice and to ***VAT Entries***.

<img src="images/Localization-for-Poland_User-Manual/image63.png" />

If the sales order lines have different VAT rates, the prepayment cannot be compressed. On the sales order, on the ***Prepayment*** FastTab, the ***Compress Prepayment*** field must be turned off.

<img src="images/Localization-for-Poland_User-Manual/image64.png" />

On the final invoice printout, the prepayment deduction lines are shown with the VAT rate from the prepayment invoice. In the VAT summary table, the prepayment deduction amounts are included under the corresponding VAT rate, so each VAT rate is presented on a single line.

<img src="images/Localization-for-Poland_User-Manual/image65.png" />

##### ***Sales documents printouts***

Printouts related to sales in the system have been visually improved and adapted to the requirements of Polish law. These are: Sales Order Confirmation, Sales Order, Sales Proforma Invoice, Sales Invoice, Service Sales Invoice, Sales Credit Memo, Sales Shipment Confirmation, Sales Return Receipt.

To assign new printouts to the respective document types, go to page **Report Selection - Sales** and then select from the list the appropriate report ID numbers for the corresponding document types.

<img src="images/Localization-for-Poland_User-Manual/image66.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

#### Printing G/L Account number on sales documents

To allow users to decide whether the G/L account number should be visible on printed sales documents, a checkbox ***Print G/L Account No. on Invoice*** has been added to the **Sales & Receivables Setup** page:

→ **Sales & Receivables Setup**

<img src="images/Localization-for-Poland_User-Manual/image67.png" />

When enabled, the G/L account number will be visible in the document line on the printouts of: Pro Forma Invoice, Posted Sales Invoice, Posted Sales Credit Memo, Posted Service Invoice.

<img src="images/Localization-for-Poland_User-Manual/image68.png" />

#### Customer and Vendor Balance Reconciliation

One of the principles of inventory is to reconcile the balance of receivables from customers and payables to vendors. In Microsoft Dynamics, the user can generate documents calling for balance reconciliation with a list of individual transactions and other necessary information.

**→ Customer Balance Reconciliation**

<img src="images/Localization-for-Poland_User-Manual/image69.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

**→ Vendor Balance Reconciliation**

<img src="images/Localization-for-Poland_User-Manual/image70.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka" />

Selecting "Preview" generates a report with all open items posted to the counterparty's account for a given reconciliation date, ready to be sent to the counterparty for balance confirmation.

If documents are issued in different currencies, checking the **Print Amounts in Currency** checkmark will generate summaries for each currency on the report.

#### Split Payment mechanism (SP or MPP – Mechanizm podzielonej płatności)

This functionality enables the use of the Split Payment mechanism on sales documents, in accordance with the provisions of the Polish VAT Act. Its purpose is to ensure compliance with tax obligations under Polish regulations and allow proper marking of transactions subject to mandatory or voluntary application of the Split Payment mechanism.

The mechanism can be activated directly on a **Sales Invoice** by enabling the ***Split Payment Mechanism*** checkbox located in the **Invoice Details** tab.

<img src="images/Localization-for-Poland_User-Manual/image71.png" />

Alternatively, it can be assigned to selected **payment methods** by enabling the **Split Payment Mechanism** checkbox available on the **Payment Methods** page.

<img src="images/Localization-for-Poland_User-Manual/image72.png" alt="A screenshot of a social media account AI-generated content may be incorrect." />

Activating the checkbox will automatically enable the SP when the selected payment method is chosen on a sales invoice.

<img src="images/Localization-for-Poland_User-Manual/image73.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

The checkbox value can also be changed on a **posted sales invoice** - it is visible in the **Invoice Details** tab.

If the Split Payment mechanism is enabled on the sales invoice, this **information will also appear on the printout** of the posted sales invoice in the **Payment Type** field.

<img src="images/Localization-for-Poland_User-Manual/image74.png" />

The Split Payment mechanism is also available on **sales credit memos** and works in a similar way as on sales invoices.

#### Polish Classification of Goods and Services (PKWiU)

PKWiU is used in statistics, records, documentation, accounting, and in official registers and information systems of public administration.

As part of the Polish localization, the system allows you to enter various PKWiU codes with descriptions and assign them to **item cards** and then use them on **sales document lines**.

→ **PKWiU**

Open the **PKWiU** page and fill it with codes and descriptions in accordance with the regulation of the Polish government.

<img src="images/Localization-for-Poland_User-Manual/image75.png" />

Next, assign the codes to items on their **item cards** in the **PKWiU Code** field.

<img src="images/Localization-for-Poland_User-Manual/image76.png" />

When creating a **sales document**, the PKWiU code will be retrieved from the item card and displayed in the line in the **PKWiU Code** column. If the code was not entered earlier, it can also be selected directly on the document; however, this will **not** automatically update the item card.

### SAFT files

As new tax audit rules took effect in January 2018, companies are required to submit tax data to tax audit offices in the structured XML file format.

Thanks to the extensions introduced under Polish Localization, SAFT files can be generated directly from Business Central.

#### SAFT configuration

**→ SAFT Setup**

In the fields below, set the dimensions that will carry the SAFT codes:

Click the + in the page header to start the completion:

- ***Tax office code*** - contains the code of the tax office in the SAFT files.

- ***Company province*** - specifies the name of the province in which the company's headquarters is located

- ***Company district*** - specifies the name of the district in which the company is located

- ***Company commune*** - specifies the name of the municipality in which the company is located

- ***Company street*** - specifies the name of the street where the company is located

- ***House and local No.*** - specify the house number and apartment number of the company's proper residence

- ***Company's Post office*** - specifies the name of the post office competent for the company's headquarters

- ***Email*** - contains the email address to be included in SAFT files

- ***Purchase dimension*** - applies to purchase documents

- ***Sales dimension 1, 2, 3*** - applies to sales documents

- ***Text filter*** - contains characters that can occur in text fields

- ***Amount text filter*** - contains allowed characters that can occur in numeric fields

- ***SAFT file suffix*** - contains characters that are appended in the names of generated files

<img src="images/Localization-for-Poland_User-Manual/image77.png" alt="A screenshot of a computer Description automatically generated" />

#### Extension of the Text Filter and support for special characters

The **Text Filter** field defines which characters are allowed in text fields in generated XML files (e.g. SAFT files). Customer and vendor master data (such as names and addresses) may contain special and diacritical characters used in various languages.

In the current version of the solution, the system supports default characters from Latin alphabets (including diacritical characters), digits and basic punctuation marks. The default text filter is applied automatically and does not require any additional user configuration.

If non-standard characters occur that are not covered by the default filter, the user can extend the filter. Any **characters entered by the user are added to the default filter rather than replacing it** and are taken into account during the generation of XML files (e.g. KSeF files).

Proper configuration of the **Text Filter** field affects:

- the correctness of generated XML files,

- compliance of data with SAFT schema requirements,

- avoidance of issues related to omitted or incorrectly processed special characters.

The current default text filter value applied when the **Text Filter** field is left blank is:

^\[A-Za-zÀÁÂÃÄÅĀĂĄÆÇĆĈĊČÐÈÉÊËĒĔĖĘĚĜĞĠĢĤĦÌÍÎÏĨĪĬĮİĲĴĶĹĻĽĿŁÑŃŅŇÒÓÔÕÖØŌŎŐŒŔŖŘŚŜŞŠŢŤŦÙÚÛÜŨŪŬŮŰŲŴÝŶŸŹŻŽÞàáâãäåāăąæçćĉċčðèéêëēĕėęěĝğġģĥħìíîïĩīĭįıĳĵķĺļľŀłñńņňòóôõöøōŏőœŕŗřśŝşšţťŧùúûüũūŭůűųŵýŷÿźżžþ0-9 ,.\\-\\/'()\]+\$

#### VAT 7 Statement lines

In the VAT 7 Statement lines table, there are records grouping declaration values into specific sections. Data in this table should be generated automatically during the installation of the Localization for Poland extension. However, if this does not happen, the default settings should be initialized by selecting the **Create VAT 7 Statement lines** action.

<img src="images/Localization-for-Poland_User-Manual/image78.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

##### ***Handling Foreign Customers and VAT Country Codes***

This functionality enables the automatic determination of a customer's country code for electronic reporting structures based on the customer's VAT Registration No. For foreign customers, the system analyzes the VAT number prefix and uses it as the source of the country code applied during the generation of tax-related data.

<img src="images/Localization-for-Poland_User-Manual/image79.png" />

<img src="images/Localization-for-Poland_User-Manual/image80.png" />

As a result, the system can correctly identify the customer's tax registration country even when the customer's address country differs from the country in which the VAT number was issued.

**Notes:**

- The customer's address country continues to be used for address-related information and presentation,

- The tax registration country is determined based on the customer's VAT Registration No.

- The functionality applies to domestic, intra-EU and non-EU customers.

#### Fixed Assets

In the Fixed Assets section it is necessary to select the Taxable Depreciation Book and the Accounting Depreciation Book. These settings are required for JPK (SAFT) CIT purposes.

<img src="images/Localization-for-Poland_User-Manual/image81.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

#### Examples of VAT dimensions

The values of the purchase and sales dimension are SAFT codes that can be used in purchase and sales documents.

To see the values of created codes, edit them, delete them or add new ones, you need to search:

**→ Dimensions**

Select the line of interest and choose ***Dimension Values*** on the ribbon in the ***Dimension*** option. Dimension values should be completed with VAT codes before the first use, in accordance with the applicable laws. When posting purchase and sales documents, dimensions are transferred to ledger entries and then processed and transferred to VAT entries. The defined codes must appear in the SAFT file.

<img src="images/Localization-for-Poland_User-Manual/image82.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image83.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image84.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

#### Posting groups

For the Polish functionality, an additional field was added to the posting groups: ***VDEK Code***. Analogous to the dimensions for which codes are defined, the ***VDEK Code,*** which is assigned to a given posting group, will be taken for SAFT file generation.

**→ Customer Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image85.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

Here you can define new customer posting groups and assign VDEK codes to them.

If there is a separate group of customers in the company - related/group customers, it is worth creating a separate posting group for them and assigning a separate VDEK code, such as TP (related transactions), which will be automatically substituted by the system for all such customers for which documents will be made.

Note that when you create a new customer, you must select the customer's posting group in the customer's card on the ***Invoicing*** tab, so that the corresponding VDEK code will pull in all postings on that customer in the future.

<img src="images/Localization-for-Poland_User-Manual/image86.png" alt="A screenshot of a computer Description automatically generated" />

As with customer posting groups, you can define vendor posting groups and assign VDEK codes to them, which are then downloaded when SAFT files are generated. On the same basis, VDEK codes are assigned for other posting groups:

**→ Vendor Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image87.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

**→ General Product Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image88.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Opis wygenerowany automatycznie" />

**→ VAT Product Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image89.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

**→ General Product Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image90.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Opis wygenerowany automatycznie" />

**→ VAT Business Posting Groups**

<img src="images/Localization-for-Poland_User-Manual/image91.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

#### VAT Posting Setup

In the VAT posting setup, assign appropriate values for the following fields. To do this, select the row of the selected VAT posting group and select the ***View*** option on the ribbon. Then, in the ***SAFT*** tab, assign settings to individual fields. Each of the fields in the ***SAFT tab*** is also reflected in the columns located on the main view of VAT posting setup.

**→ VAT Posting Setup**

<img src="images/Localization-for-Poland_User-Manual/image92.png" alt="Obraz zawierający tekst, numer, zrzut ekranu, Równolegle Opis wygenerowany automatycznie" />

- ***Sales statement*** - in this field you can assign an item to specific columns of the sales part of the declaration. Example assignment:

- Selecting K_19 - the basis will go to column 19 of the declaration

- Choosing K_20 - VAT will go to column 20 of the return

- Selecting K_19_20 - Base will go to column 19 and VAT will go to column 20

  - ***Purchase statement***- in this field you can assign an item to specific columns of the purchase part of the declaration.

  - ***VDEK code*** - in this field you can enter the default VAT code - analogous to the above posting groups.

  - ***Show External Document No. in Sales*** - checking this box means that if an external document number is given in sales documents, it will be entered in the SAFT file.

  - ***Bad debts*** - this field should be checked to see if the VAT configuration applies to bad debt relief. These amounts will be shown in SAFT files in additional columns related to bad debts.

#### VAT Entries

When generating a SAFT file, the information in the following columns found in VAT entries plays an important role.

**→ VAT Entries**

- ***Skip in SAFT** -* this box should be checked if you do not want a given document to be shown in the SAFT file.

- ***VDEK code*** - this field is updated before the data is exported to SAFT files, and after the update, all codes from posting groups and dimensions will be entered in the fields of this column and separated by commas. If a code has been entered, it will not be designated a second time. On the other hand, if the word *NONE* is entered in the VDEK code field, the system will not designate codes for the document in question.

- ***Sales Statement*** and ***Purchase Statement*** - in these fields you can change the assignment of individual amounts to columns at the VAT entry level.

For example, if you misidentify a group and book an ordinary purchase that should be in fixed assets, in the ***Purchase Statement*** field on the line for that invoice, change the code assigned in that column to one that is specific to fixed assets.

<img src="images/Localization-for-Poland_User-Manual/image93.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

#### SAFT VAT file generation

SAFT VAT files are generated and sent to the IRS on a monthly and unsolicited basis. They consist of two parts - the declaration and the lines included in that declaration.

**→ SAFT Setup**

<img src="images/Localization-for-Poland_User-Manual/image94.png" alt="A screenshot of a computer Description automatically generated" />

To generate a SAFT file you need to:

- Fill in the ***dates*** defining the period for which the file is generated

- Select the appropriate functions depending on the stage of work / type of declaration:

  - Stage 1 – preparation

    - ***Update VAT codes*** - VAT codes from accounting dimensions and groups are updated. This update is done only once, before generating the declaration;

    - ***Calculate Statement*** - selecting this function causes individual documents to be entered into the SAFT file entries by group/column, which should appear in the declaration field;

    - ***Show statement aggregation*** - a simulation of the entries that will appear in the generated file is created.

<img src="images/Localization-for-Poland_User-Manual/image95.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

- Stage 2 - generation of SAFT file

  - ***Create SAFT file*** - a SAFT file is generated based on the previously performed code update and simulated report.

<img src="images/Localization-for-Poland_User-Manual/image96.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Opis wygenerowany automatycznie" />

- Submission of another declaration for the same month / correction of the declaration

  - ***Statement correction*** - a function selected when another declaration / declaration correction for the same month is needed.

- Filing a quarterly return

  - ***Quarter Statement*** - a function that is used to generate a quarterly declaration.

- Creating a declaration without a header

  - ***Skip Export Statement Header***- a function that is used to generate declarations with the header omitted. Changes are made only on lines, for example, when it is necessary to correct a supplier document.

- Create declarations with skip lines

  - ***Skip Export Statements Lines*** - a function that is used to generate statements with skipped lines, for example, in the case of a refund request.

<u>Sample SAFT file entries</u>: the generated file contains individual documents with their numbers, marking whether they relate to purchases or sales, dates, contractors' VAT numbers as well as an indication of which column the amounts went into. The last line is the Header, which contains fields from the VAT return.

<img src="images/Localization-for-Poland_User-Manual/image97.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image98.png" alt="A screenshot of a computer screen Description automatically generated" />

#### Generation of other SAFT files

In addition to the SAFT VAT, businesses can generate other SAFT FA files, such as SAFT for ledgers, warehouse, bank or invoices. Then, as before, fill in the dates and select one of the following options. The SAFT file will be generated automatically, without any additional intervention. Such additional files are generated at the request of the Tax Office.

<img src="images/Localization-for-Poland_User-Manual/image99.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, oprogramowanie Opis wygenerowany automatycznie" />

#### Archiving SAFT Files

The SAFT archive functionality enables storing the history of generated SAFT files together with the full source data used to create them.

This provides the ability to reconstruct declarations, verify data and analyze changes between successive versions of reports.

##### ***Creating an archive***

When generating a SAFT file, the user can fill in the Archive Description field.

<img src="images/Localization-for-Poland_User-Manual/image100.png" />

Entering a value in this field causes the data to be saved in the archive.

If the Archive Description field is not filled in, the archive is not created.

Each generation of a file with a description creates a new archive version associated with a given period and declaration (e.g. original declaration or correction).

##### ***Scope of archived data***

After generating the SAFT file, the system saves in the archive:

- the generated XML file (e.g. VDEK),

- the source data used to create it (VAT entries),

- descriptive information regarding the declaration, such as:

<!-- -->

- archive description,

- archive version,

- date range (declaration period),

- SAFT structure version,

- XML file name.

The archive stores detailed data corresponding to SAFT entries, including:

- entry number and entry type (e.g. within period, header),

- VAT entry number,

- transaction type (e.g. sale / purchase),

- document number,

- dates (VAT Date, Posting Date),

- VAT registration number,

- KSeF identifier,

- external document number,

- values assigned to VAT declaration fields.

Thanks to this, the archive contains a complete picture of the data used to generate the declaration.

##### ***Archive structure***

Archive data is stored on two levels:

 **Archive header** - contains information about the declaration (period, version, XML file),

 **Archive lines** - contain detailed VAT entries used to create the file.

##### ***Browsing the archive***

The archive is accessible from dedicated pages:

- **SAFT Archive List** - list of archives (headers),

- **SAFT Archive Lines** - details of data for the selected archive.

From the archive list, the following actions are available:

- **Open SAFT Archive Lines** - navigate to the detailed entries,

- **Export XML File** - re-download the generated file,

- **Restore SAFT Entry from Archive** - restore archived data to the system.

##### ***Re-exporting and restoring SAFT data***

The archive enables operations on historical data without the need to regenerate the SAFT file.

Available functions include:

- re-exporting the XML file - allows downloading the previously generated file,

- reviewing source data - analysis of the VAT entries used for reporting,

- restoring data from the archive - reconstruction of the entries used when generating the declaration.

This functionality allows for:

- reconstructing the historical state of SAFT data,

- verifying the data used in reporting,

- analyzing changes between successive versions of declarations,

- supporting correction processes.

#### SAFT File Visualization/Edit

During the report calculation, records are entered into the SAFT Entry table, based on which an XML file is generated in the next stage. Before generating the XML file, there is an option to visualize and edit the VAT7 declaration.

**→ VAT 7 Statement**

The declaration document is separated into five sections: Header, Sales, Purchase, Footer, and Statement parameters. Records in the Sales, Purchase, and Footer sections are generated based on VAT declaration settings. The data in the **Statement parameters** section is editable and must be completed before generating the XML file.

<img src="images/Localization-for-Poland_User-Manual/image101.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

<img src="images/Localization-for-Poland_User-Manual/image102.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

After editing the declaration, you can export it using the function on the Actions ribbon → Create SAFT file.

<img src="images/Localization-for-Poland_User-Manual/image103.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

#### SAFT (JPK) KR_PD and SAFT (JPK) ST_KR Setup

As of 1 January 2025, the provisions of the CIT Act came into force, introducing new obligations for selected entities, including companies belonging to tax capital groups. Under the new regulations, companies will be required to keep accounting books using computer software. These books will be submitted electronically to the relevant head of the tax office, and the files will have to meet certain logical structure requirements.

**→ Account Tags**

The table with the account tag dictionary is used to properly categorize G/L accounts for the purposes of JPK (SAFT) CIT. This table is generated automatically during the installation of the Localization for Poland extension. However, if this does not happen, you should run the **Create Account Tag Dictionary** function available on the ribbon.

<img src="images/Localization-for-Poland_User-Manual/image104.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, Ikona komputerowa Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ G/L Account Card**

The classification of the G/L Account for JPK (SAFT) CIT purposes should be selected directly in the account card under the **Reporting → SAFT KR_PD** section.

<img src="images/Localization-for-Poland_User-Manual/image105.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ Fixed Asset Card**

On the Fixed Asset Card, you can add information about the acquisition and/or retirement of an asset that does not result directly from accounting entries. If a fixed asset is entered through the opening balance, the system does not have information on the actual acquisition date and document. In such a case, it is necessary to complete the required information in the **SAFT** section of the asset card.

<img src="images/Localization-for-Poland_User-Manual/image106.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ FA Depreciation Books**

Information about the depreciation method and the write-off frequency of fixed assets must be entered in the fixed assets depreciation book.

<img src="images/Localization-for-Poland_User-Manual/image107.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ FA Classes**

Each fixed asset class must be assigned the appropriate SAFT FA Class Code (Symbol klasyfikacji środków trwałych - Classification of Fixed Assets (KŚT)) for JPK (SAFT) CIT purposes.

<img src="images/Localization-for-Poland_User-Manual/image108.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

**→ FA Posting Groups**

Each fixed asset posting group must be assigned the appropriate SAFT Posting Group Type for JPK (SAFT) CIT purposes.

<img src="images/Localization-for-Poland_User-Manual/image109.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Zawartość wygenerowana przez sztuczną inteligencję może być niepoprawna." />

##### ***D and N prefixes in vendor and customer numbers in SAFT (JPK) KR_PD***

In the SAFT (JPK) KR_PD file (JPK/SAFT CIT), all business partners are reported in a single list, without distinguishing betweenvendors and customers. If a vendor and a customer have the same number in the system (e.g. 10000), the data in the file is ambiguous. To prevent this, the SAFT setup includes a field that allows you to add a letter prefix tothe business partner number to indicate whether the business partner is a vendor or a customer.

**→ SAFT Setup**

On the ***Filters*** FastTab, turn on the ***Add Contrahent Prefix KR PD*** field.

<img src="images/Localization-for-Poland_User-Manual/image110.png" />

When the field is turned on, the business partner number in the journal (field D_3) and in the Kontrahent section (field T_1) is preceded by a letter when the SAFT (JPK) KR_PD file is created:

- D - when the business partner is a vendor (purchase),

- N - when the business partner is a customer (sale).

For example, a vendor with number 10000 appears in the file as D10000 and a customer with the same number as N10000. The same business partner can therefore appear twice in the Kontrahent section: once as a vendor and once as a customer.

When the field is turned off, the business partner number is exported without a prefix, exactly as it is stored on the vendor or customer card. The same business partner is then included in the file only once, without the D/N distinction. This setting is suitable for companies that use unique numbering for vendors and customers.

##### ***Parent account (field S_3) in the SAFT (JPK) KR_PD trial balance***

In the SAFT (JPK) KR_PD file, the trial balance (ZOiS section) contains the account number (field S_1), the account name (field S_2) and the parent account number (field S_3) for each account. Field S_3 shows the structure of the chart of accounts, that is, how analytical accounts are linked to synthetic accounts.

**→ SAFT Setup**

On the ***ZOiS*** FastTab, set the following:

- in the ***Char quantity of parent account*** field, enter 0,

- turn off the ***Show Only Posting Accounts*** field, so that synthetic accounts are also included in the trial balance.

<img src="images/Localization-for-Poland_User-Manual/image111.png" />

**→ G/L Account Card**

The parent account is specified on the account card, on the ***Reporting*** FastTab, in the ***SAFT KR_PD*** group, in the ***SAFT Parent Account*** field. You can select an account of the ***Posting*** or ***Total*** type. The number of the selected account is exported to field S_3 in the SAFT (JPK) KR_PD file.

<img src="images/Localization-for-Poland_User-Manual/image112.png" />

If the ***SAFT Parent Account*** field is empty, the system suggests the nearest preceding account of the ***Begin-Total*** type in the chart of accounts as the parent account.

Example for a chart of accounts with the structure 40 → 400 → 400-01. In the SAFT (JPK) KR_PD file, field S_3 (parent account) contains the following values:

- for account 400-01 Budynki: 400,

- for account 400 Amortyzacja środków trwałych i WNiP: 40,

- for account 40: 40. This is a top-level account without a parent account, so field S_3 contains its own number.

## KSeF

### Configuration Checklist

This chapter provides a step-by-step checklist for configuring KSeF functionality in Microsoft Dynamics 365 Business Central. All steps should be completed in the order presented below to ensure correct operation of KSeF-related processes.

**Step 1 – Verify and Complete Company Information**

**→ Company Information**

Complete at least the following data:

- Full company name

- Registered address (street, postal code, city, country)

- Country/Region Code = PL

- VAT Registration No. (NIP) – without country prefix

If the company uses a GLN number, set the parameter Use GLN in electronic documents to True.

**Step 2 – Enable Required Features**

**→ Feature Management**

Ensure that all features related to E-Document Services are enabled.

**→ Feature Management – Localization for Poland**

Ensure that KSeF functionality is enabled.

**Step 3 – Allow HTTP Communication (Ministry of Finance API)**

**→ Extension Management / Environment Configuration**

Allow outgoing HTTP communication for the following applications:

- Localization for Poland

- Localization for Poland Extended

- E-Documents Core

- all other E-Documents applications used for communication with KSeF

**Step 4 – Assign Permissions to Users**

Assign the following permission set to users working with KSeF documents:

- EXW KSeF

Additional standard Business Central permission sets may be required depending on VAT configuration and E-Documents setup.

**Step 5 – Configure KSeF Settings**

**→ KSeF Settings**

Complete data on the tabs that are transferred to the structured invoice XML file

(general data, address data, contact data, footer – according to company requirements).

**→ KSeF Settings → KSeF tab**

Configure key system parameters, including:

- KSeF document numbering

- KSeF invoice creation mode

- KSeF start date

- Allowed editing of document number, document type, and document status

- Additional parameters (e.g. skipping comment lines, backward period for sending documents to KSeF)

**Step 6 – Map VAT Rates for KSeF**

**→ VAT Posting Setup**

Assign the appropriate KSeF VAT Rate for relevant VAT posting combinations.

Selecting *None* means that the given combination will not be exported to KSeF.

**Step 7 – Configure Countries/Regions**

**→ Countries/Regions**

For EU countries, complete the EU Country/Region Code field to ensure correct country classification in generated XML documents.

**Step 8 – Configure Bank Accounts for KSeF**

**→ Bank Account Card**

On the KSeF tab, complete the following fields for bank accounts used on invoices:

- KSeF Bank Account Name

- KSeF Own Bank Account Type

These values are transferred to KSeF instead of the standard bank account name.

**Step 9 – Configure E-Document Service (Export to KSeF)**

**→ E-Document Service**

Create a new service for KSeF and set:

- Document Format = KSeF FA(3)

- Service Integration = KSeF – Polish National e-Invoicing System

Then select Service Integration Setup and choose the environment (Test / Demo / Production).

The system automatically fills in the API base URL.

**Step 10 – KSeF Certificate: Generation, Conversion, and Import**

Generate a certificate in the KSeF Taxpayer Application and download the .crt and .key files.

Convert the .key file to .pem format using OpenSSL.

In Business Central, go to:

**→ E-Document Service → KSeF service → Service Integration Setup → Configuration Wizard**

Import the certificate (.crt) and private key (.pem), then download public certificates.

**Step 11 – Configure KSeF Connection for Receiving Purchase Documents**

**→ KSeF Connection Settings**

- Paste the authorization token

- In the Receiving section, select Entity 2

- Set Initial synchronization days

- Set Query page size according to business requirements

**Step 12 – Verify Connection (Import Test)**

**→ E-Document Service → Receive**

or

**→ E-Documents → Download KSeF Documents**

Downloaded documents should appear on the Incoming Documents page.

### Prerequisites and general KSeF configuration

Before starting any configuration related to KSeF, the following general prerequisites must be fulfilled.

#### Company Information

**→ Company Information**

The following data must be completed correctly, as they are transferred to the structured invoice (XML file) and are validated by KSeF.

Minimum data required to send invoices to KSeF:

- Company name

- Registered address (street, postal code, city, country)

- Country/Region Code = PL

- VAT Registration No. – without country prefix

Conditionally required data (depending on scenario):

- Registration number

- GLN number

- **Use GLN in Electronic Documents** – this parameter must be set to True if the company wants the GLN number to be visible on invoices sent to KSeF.

If the required data is not completed, KSeF validation will fail and invoices will not be sent to KSeF.

#### Feature Management

**→ Feature Management**

Make sure that all features related to E-Document Services are enabled.

**→ Localization for Poland Feature Management**

Ensure that all features related to Localization for Poland are enabled (e.g. KSeF).

#### HTTP Client Access

**→ Extension Management / Environment configuration**

Since communication with KSeF is based on API calls to the Ministry of Finance, outbound HTTP communication must be allowed for the following applications:

- Localization for Poland

- Localization for Poland Extended

- E-Document Core

- All other E-Documents apps used by the company for communication with KSeF.

### Permission sets

The following permission set is required for users working with KSeF documents:

- **EXW KSeF** – a full set of permissions required for creating and processing KSeF documents, generating XML files, and sending documents to the governmental KSeF application.\
  This permission set provides access to all tables related to KSeF functionality, including KSeF Settings.

Additional permissions (e.g. within E-Document Services) are required to properly configure the KSeF connection and to set up other areas of Business Central, such as VAT Posting Setup. These permissions are available in standard Business Central tables and are therefore not covered by the dedicated KSeF permission set.

### Configuration – KSeF Setup

#### KSeF Setup - General Description

**→ KSeF Setup**

The KSeF Setup page is used to enter the company’s identification data and to configure settings related to the integration with the National e-Invoicing System (Krajowy System e‑Faktur – KSeF). Correct completion of the fields on this page is a prerequisite for the proper operation of all subsequent KSeF-related processes, including: generation, receiving and processing of KSeF documents.

<img src="images/Localization-for-Poland_User-Manual/image113.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

##### ***Tabs containing data visible in the structured invoice***

The KSeF Setup page contains tabs whose values are transferred directly to the structured invoice XML file and are visible both to the invoice recipient and to tax authorities. Fields marked as mandatory must be completed to ensure successful validation in KSeF. Other fields, although optional from a technical validation perspective, **may still be required for specific companies or business scenarios**. **The responsibility for ensuring that all legally required data is provided to KSeF lies solely with the company**.

**General**

**Full name** – company’s full registered name

**Country Code** – company’s registered seat country

**Taxpayer Prefix** - optional

**Address** – no formatting required, min. one character required: usually street + number

**Address 2** – optional; usually post code and city

**EORI No.** – optional,

**Taxpayer Status** – leave None or choose appropriate option from drop down list

**National Court Register No. (KRS number)** – optional, validated by KSeF if filled in

**BDO No.** - optional

**Cash Method** - information on the use of the cash accounting method (True/False)

**Default Unit of Measure** – not strictly required for sending invoices to KSeF; however, completing this field is recommended. The value from the Default Unit of Measure field is applied to invoice lines for which no unit of measure is specified when sending the invoice to KSeF. KSeF will not accept an invoice if no unit of measure is specified on an invoice line. .

**Correspondence Address**

This tab can be completed with address data used for correspondence purposes, including country/region, address, additional address line, and GLN number. None of the fields on this tab are mandatory; however, they may be required for certain companies or specific business scenarios.

**Contact**

This tab can be completed with the company’s contact details, such as e‑mail addresses and phone numbers. None of the fields on this tab are mandatory; however, they may be required for certain companies or specific business scenarios.

**Footer**

This tab can be completed with information that the company wants to display in the invoice footer. This may include standard information placed in the invoice printout footer, such as company registration details, website address, etc. KSeF does not impose any specific requirements in this area.

<img src="images/Localization-for-Poland_User-Manual/image114.png" />

##### ***KSeF System Tabs and Configuration Fields***

**KSeF**

This tab allows configuration of parameters specific to communication with KSeF and management of documents transmitted to KSeF.

- **Current KSeF Version** – selection of the KSeF schema version that the system should use when generating and sending invoices

- **KSeF Document Nos.** – for outbound KSeF documents, a separate number series must be assigned.\
  This number series is used for a new document type (introduced by Localization for Poland) – KseF invoices. This setting applies only to sales documents.

- **KSeF Invoice Creation Mode** – set this field to *Automatically* if KSeF invoices should be created automatically at the moment of posting a sales invoice. If *Create manually* is selected, then after posting a sales invoice the user must manually create the KSeF invoice, or it will be created automatically when the Job Queue for sending documents to KSeF is executed.

- **Edit KSeF No. Allowed** – allows manual editing of the KSeF document number.\
  This may be required in situations where an invoice has been successfully sent to KSeF, but for some reason (e.g. connection issues) the KSeF ID number was not returned.

- **Edit Document Processing Method Allowed** – allows changing the method of document processing in KSeF. If this field is set to *True*, the user can edit the processing method on the customer card and on the document (before posting). If it is set to *False*, the user can set the processing method only at the **Customer Posting Group** level, in the **KSeF Document Processing** field. The value from that field is then automatically transferred to customer cards and sales documents.

- **Edit Invoice Type Allowed** – allows changing the KSeF document type, e.g. from a VAT invoice (VAT) to a prepayment invoice (ZAL). The invoice type is filled in automatically based on the document type created in Business Central. When this field is set to *True*, the user can manually change the invoice type for a specific document.

- **Edit KSeF Document Status Allowed** – allows manual change of the KSeF invoice status.

- **KSeF Start Date** – sets the starting date for documents covered by the KSeF system.\
  Documents issued before this date will not function correctly in KSeF. Appropriate document print layouts are also applied depending on this date.

- **Use Before/After Lines** – determines how correction lines of type *before* and *after* are presented and transmitted for correction invoices sent to KSeF. This setting affects both the data structure transferred to KSeF and how the correction invoice is presented to the recipient in the governmental KSeF application.

- If **Use Before/After Lines** is set to *True*:

  - correction invoices are sent to KSeF with *before* and *after* lines,

  - these lines reflect:

    - the state of data before correction,

    - the state of data after correction,

  - the recipient sees a detailed comparison of values before and after correction in the KSeF application.

- If Use Before/After Lines is set to *False*:

  - correction invoices are sent to KSeF without *before* and *after* lines,

  - only the resulting correction values are transferred to KSeF,

  - the document is presented in a simplified form, without a breakdown into before and after states.

- **Skip Comment Lines** – determines whether lines marked as comments are skipped when sending the document to KSeF.

- **Backward Period for Sending to KSeF (days)** – determines the time range (in days) for which the Job Queue searches for documents awaiting and qualifying for sending to the National e‑Invoicing System (KSeF). The value of this field is interpreted as the number of days backwards from the moment the Job Queue is executed, within which the system analyzes sales documents for KSeF sending. If the field is not filled in (empty or equal to 0), the Job Queue:

  - analyzes only documents from the last 24 hours,

  - sends documents issued within that period that meet the conditions for sending to KSeF.

  If the field contains a value greater than 0, the Job Queue:

  - analyzes documents issued from the Job Queue execution date minus the specified number of days,

  - searches all documents from that period that:

    - have not yet been sent to KSeF,

    - are not marked as *Skip in KSeF*,

    - have a processing method and status that allow sending.

**KSeF Version Setup**

This tab allows managing the use of **KSeF logical structure versions** in accordance with the requirements of the Ministry of Finance.

<img src="images/Localization-for-Poland_User-Manual/image115.png" />

##### ***Import KSeF Visualization from an XSL File***

This functionality allows to import a custom visualization contained in an XSL file.

To import a file, select:

Actions → Import Visualization XSL File

<img src="images/Localization-for-Poland_User-Manual/image116.png" />

#### KSeF VAT rates mapping

**→ VAT Posting Setup**

In the **KSeF VAT Rate** field, VAT rates must be assigned to the appropriate VAT posting combinations that are to be exported to KSeF in structured invoices. Each relevant VAT posting combination should have the appropriate **KSeF VAT Rate** assigned, which will be transmitted to KSeF. Selecting the value *None* means that the given posting combination will not be exported to KSeF. Correct assignment of VAT rates is required to ensure that generated invoices comply with KSeF requirements.

<img src="images/Localization-for-Poland_User-Manual/image117.png" />

It is possible to define the fields **Default KSeF Purchase Status** and **Default KSeF Sales Status** for the relevant posting combinations. The values from these fields will be applied to documents for which the KSeF status has not been specified. These may include, for example, documents that do not exist in KSeF. For such documents, values such as **BFK – Invoice outside KSeF** or **DI – Other document** can be selected. If a document does not have any KSeF status assigned and does not have a KSeF ID number, errors may occur during the creation of **SAFT VAT (JPK)** declarations.

To define the legal basis for VAT exemption that affects the population of fields **P_19_A / P_19_B / P_19_C** in KSeF, its description must be entered in the appropriate column for the given posting combination in **VAT Posting Setup**.

<img src="images/Localization-for-Poland_User-Manual/image118.png" />

#### KSeF Reverse Charge

Field name P_18 - Annotation “reverse charge”

Field **P_18** in the KSeF structured invoice indicates whether a given invoice is subject to the **reverse charge mechanism**.

If the buyer is obliged to settle VAT (or a tax of a similar nature), field **P_18** must take the value **“1”**.\
In all other cases, the value **“2”** is transmitted.

**Localization for Poland fully supports this field and can populate it based on configuration or automatically, in accordance with system logic.**

Field **P_18 – “reverse charge” annotation** must be completed as follows:

- value **“1”** – if the invoice documents the supply of goods or services for which the buyer accounts for VAT,

- value **“2”** – in all other cases.

This field applies to both:

- international transactions, and

- domestic reverse charge cases, including those resulting from **Article 145e of the VAT Act**, where the invoice must contain the annotation “reverse charge” (Article 106e(1)(18) of the Act).

<u>Note</u>: this also includes **“historical” reverse charge** based on Article 17(1)(7) or (8) of the VAT Act (in the wording applicable before 1 November 2019).

Field **P_18** is fully supported in the **FA(3)** KSeF structure. Localization for Poland always transmits to KSeF the value **“1”** or **“2”**, in accordance with the applicable regulations.

##### ***Logic for Filling Field P_18***

**Priority: VAT Configuration**

**→ VAT Posting Setup**

If, in **VAT Posting Setup**, at the level of VAT posting combinations, the field **KSeF Reverse Charge** is set to *True*, the system respects this setting and uses it unconditionally when generating the KSeF invoice.

<img src="images/Localization-for-Poland_User-Manual/image119.png" />

This means that the user can enforce the behavior of field **P_18** for specific business scenarios.

If the **KSeF Reverse Charge** field is set to *False* in the configuration, Localization for Poland automatically determines whether the transaction meets the conditions for reverse charge and sets the value accordingly:

- **P_18 = “1”** – when VAT is settled by the buyer,

- **P_18 = “2”** – in all other cases.

This logic is based on:

- the type of transaction (domestic / foreign),

- the tax status of the parties,

- VAT and country/region configuration,

#### Country/Region Setup

**→ Countries/Regions**

The **Countries/Regions** page must be configured correctly so that KSeF functionality can properly determine whether a given country should be classified as:

- a European Union member state,

- a domestic country (Poland) or

- a non‑EU country.

Correct country classification is required to ensure the correctness of the **XML structure** generated for KSeF documents.

For each country belonging to the European Union, the **EU Country/Region Code** field must be completed.

<img src="images/Localization-for-Poland_User-Manual/image120.png" />

#### Bank accounts setup and mechanism description

**→ Bank Account Card**

An additional tab dedicated to **KSeF** is available on the **Bank Account Card**.\
This tab should be completed **only for bank accounts that are used on invoices sent to KSeF**.

For such bank accounts, the following fields must be completed:

- KSeF Bank Account Name

- KSeF Own Bank Account Type

The remaining fields on this tab are optional.

The bank account name and description provided on the **KSeF** tab are transmitted to KSeF **instead of** the value from the **Name** field on the General tab.

To avoid KSeF validation errors during invoice export, **Localization for Poland** introduces a mechanism that determines which bank account is used on KSeF invoices based on priorities and available data.

This mechanism works as follows:

- The bank account specified directly on the **sales invoice** is transmitted to KSeF.

- If no bank account is specified on the sales invoice, the system uses a bank account in the **same currency as the document**, but only if the fields **KSeF Bank Account Name** and **KSeF Own Bank Account Type** are completed for that account.

- If no such bank account is found, the system uses the **default bank account** specified on the **Company Information** page for the given sales invoice and transmits it to KSeF.

If no bank account can be determined using the above rules, **KSeF validation may fail**.

##### ***Bank Account for Split Payment Mechanism (SP)***

**Localization for Poland** allows indicating a **dedicated bank account** used for the **Split Payment Mechanism**, which can then be used on sales invoices and transmitted to the KSeF document.

><u>Important</u>:

>In order to be able to indicate an split payment account, such an account must first be created as a **separate Bank Account Card** in Business Central. Only an existing bank account can be selected in the **Bank Account for Split Payment** field on other bank account cards.

The bank account for the split payment mechanism is indicated on the **Bank Account Card**:

**→ Bank Account Card → General tab → field “Bank Account for Split Payment”**

In this field, another previously defined bank account is selected, which serves as the MPP account.

After indicating the MPP account:

- the system automatically proposes this account on sales invoices for which the split payment mechanism is applied,

- if the MPP account is used on an invoice, it is:

- included on the sales document,

- transmitted to the KSeF document as the payment account.

Indicating a Split Payment account does **not** replace the standard KSeF settings on the Bank Account Card (fields **KSeF Bank Account Name** and **KSeF Own Bank Account Type**).

The bank account actually used on the invoice is **always transmitted to KSeF**, including – if applicable – the account marked as Split Payment.

#### KSeF Connection Configuration

The **E‑Document Service** page is used, among other things, to select settings for exporting and importing files to and from KSeF. After opening the page, a **new service dedicated to KSeF** must be created by adding a new line.

<img src="images/Localization-for-Poland_User-Manual/image121.png" />

In the **Document Format** field, select **KSeF FA(3)** and choose **KSeF – Polish National e‑Invoicing System** in the **Service Integration** field.

<img src="images/Localization-for-Poland_User-Manual/image122.png" />

After selecting **Service Integration Setup**, it is possible to choose the environment: Test, Demo or Production using the **Environment** option. Based on the selected environment, the KSeF system automatically fills in the **API Base URL** field.

<img src="images/Localization-for-Poland_User-Manual/image123.png" />

It is also possible to download public certificates using the **Download Public Certificates** option. However, this is **not required at this stage**, as it is one of the steps performed within the **KSeF Configuration Wizard**, which is described in subsequent chapters of this guide. Public certificates can be downloaded multiple times and are overwritten each time.

**→ E-Document Service**

The **Importing** section contains the **Automatic processing** field. It specifies whether the system creates a purchase document from the e-document immediately after the document is received from KSeF.

If the **Automatic processing** field is set to **Yes**, the system directly creates a purchase invoice or a purchase order from the e-document, provided that it recognizes the document data and maps its lines. If it is set to **No**, the system creates only the e-document, and the purchase document is created in the next step, as described in the Processing purchase invoices section.

<img src="images/Localization-for-Poland_User-Manual/image124.png" />

The **Automatic processing** field works independently of the settings for automatic creation of purchase document headers on the **KSeF Setup** page and on the vendor card (**Create KSeF Headers** field), which are described in the Automatic Creation of Purchase Document Headers section. If purchase documents should be created only according to these settings, set the **Automatic processing** field to **No**.

#### Generating and converting KSeF certificates

To correctly use KSeF functionality that requires a KSeF certificate, the **certificate must first be generated in the KSeF Taxpayer Application** (Aplikacja Podatnika KSeF), assigning it a name and a password.

<img src="images/Localization-for-Poland_User-Manual/image125.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, numer Zawartość wygenerowana przez AI może być niepoprawna." />

After generating the certificate, it must be downloaded. Two files will be downloaded: one in **.crt** format and the other in **.key** format.

<img src="images/Localization-for-Poland_User-Manual/image126.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Zawartość wygenerowana przez AI może być niepoprawna." />

**\*The following steps should be performed by an IT administrator or with their assistance.**

- The certificate downloaded from KSeF requires conversion to work correctly in Microsoft Business Central.

- First, you need to ensure that **OpenSSL** software is installed on the user's computer.

- If **OpenSSL** is already installed, you need to open the **Windows PowerShell** tool.

<img src="images/Localization-for-Poland_User-Manual/image127.png" alt="Obraz zawierający tekst, zrzut ekranu, oprogramowanie, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- After opening the **Windows PowerShell** tool, the user will be able to enter commands

<img src="images/Localization-for-Poland_User-Manual/image128.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- Navigate to the folder where openssl.exe is located, for example:

  cd C:\OpenSSL-Win64\bin

- To correctly convert the certificate, type in appropriate command into the tool and then press ENTER:

**.\openssl.exe pkcs8 -in \<path to the certificate to be converted\> -out \<path to the output certificate\>.pem**

- For example, for a certificate named 'Testowy1', saved in the folder with the path „C:\CertyfikatyKSeF” the command should be:

**.\openssl.exe pkcs8 -in C:\CertyfikatyKSeF\Testowy1.key -out C:\CertyfikatyKSeF\Testowy1.pem**

- Next, the user will be prompted to enter the certificate password. At this point, enter the same password that was provided during certificate generation and then press ENTER.

><u>Important</u>:

>While typing the password, it will not be visible in any form: not as letters, digits, or special characters, nor as dots, asterisks or any other symbols that usually appear in password input fields.

<img src="images/Localization-for-Poland_User-Manual/image129.png" alt="Obraz zawierający tekst, Czcionka, zrzut ekranu, Grafika Zawartość wygenerowana przez AI może być niepoprawna." />

- After completing the above steps, an additional file in .pem format will appear in the folder where the certificate files downloaded from the KSeF Taxpayer Application were previously stored.

<img src="images/Localization-for-Poland_User-Manual/image130.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

- Next, in Microsoft Business Central, go to the **E-Document Services** page, select the **KSEF** entry, then choose the **Set up service integration** option, followed by the **Configuration Wizard.**

<img src="images/Localization-for-Poland_User-Manual/image131.png" />

<img src="images/Localization-for-Poland_User-Manual/image132.png" /><img src="images/Localization-for-Poland_User-Manual/image133.png" />

- In the **KSeF Environment Configuration Wizard** go to the step 'Import the ECDSA signing certificate'. In the Certificate Action field, select **Import New Certificate**, and click Next.

<img src="images/Localization-for-Poland_User-Manual/image134.png" />

- In the next step select **Click here to load certificate file.** and select the certificate file with the .crt extension, then choose **Next**.

<img src="images/Localization-for-Poland_User-Manual/image135.png" />

- In the next step, use the option **Click here** **to load the private key file**, select the certificate file in .pem format, and choose **Next.**

<img src="images/Localization-for-Poland_User-Manual/image136.png" />

- The user will be informed that the Certificate has been successfully imported.

<img src="images/Localization-for-Poland_User-Manual/image137.png" />

- Next, the public certificates must be downloaded by clicking \>\> **Click here to download public certificates.** After this, the user will be informed that the public certificates have been successfully downloaded.

<img src="images/Localization-for-Poland_User-Manual/image138.png" />

- In the final step, the user must confirm the completion of the configuration. A message will be displayed indicating that the KSeF environment has been successfully configured.

<img src="images/Localization-for-Poland_User-Manual/image139.png" />

#### Managing KSeF Connection Sessions and Official Receipt Confirmation (UPO)

Using the **Session Management** action takes the user to the **session manager view**, where all connection sessions and their statuses can be reviewed. During the process of sending a KSeF file, the system establishes a session. Based on this session, the system sends the file, retrieves the Official Receipt Confirmation (Urzędowe Potwierdzenie Odbioru – UPO), and stores it in this view. The session management view allows the user to check, among other things: the session environment, session type, session status and status code, the total number of files sent within the session and how many of them were sent successfully, unsuccessfully or whether the session has been completed.

<img src="images/Localization-for-Poland_User-Manual/image140.png" />

To access the UPO preview, select the appropriate session in the **KSeF Session Management** view and choose the **View UPO** action**.**

<img src="images/Localization-for-Poland_User-Manual/image141.png" />

UPO for sent KSeF documents can also be checked from the level of a specific document on the **KSeF – Invoice** page, in the **UPO** section. This section contains information about whether the UPO has been processed, when it was sent, and the encoded UPO number.

<img src="images/Localization-for-Poland_User-Manual/image142.png" />

In the **Session** section, the user can check the session number in which a given document was sent, as well as the date and time of sending.

<img src="images/Localization-for-Poland_User-Manual/image143.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Zawartość wygenerowana przez AI może być niepoprawna." />

If the **UPO** and **Session** sections are not visible to the user, they must be added using the **Personalize** option.

Documents sent with the **Send as Batch** action are transmitted in sessions that have the **Batch** value in the **Session Type** column. For these sessions, you can go to the sent packages with the **Navigate** → **Batch File** action. Details are described in the Batch sending of documents to KSeF section.

### Generating and sending documents to KSeF

The process of generating and sending documents to the National e‑Invoicing System (KSeF) begins with issuing a sales invoice or a sales credit memo. A document can be created from the following pages: **Posted Sales Invoice, Posted Sales Invoices, KSeF – Invoice List, Sales Order, Sales Return Order, or Sales Credit Memo**. The invoice is issued in the standard way, by completing all required fields and posting the document. Posting the document itself does not automatically send it to KSeF, unless automatic sending to KSeF has been configured to run each time an invoice is posted. In all cases, posting and sending to KSeF are completely separate processes in Business Central.

<img src="images/Localization-for-Poland_User-Manual/image144.png" />

<img src="images/Localization-for-Poland_User-Manual/image145.png" />

<img src="images/Localization-for-Poland_User-Manual/image146.png" />

#### Additional fields on Posted Sales Invoices

On posted sales invoices, additional fields related to KSeF are available:

**KSeF ID** – a unique number assigned by the Ministry of Finance. This number appears automatically on the posted invoice after the document has been sent and successfully verified in KSeF. Once assigned, the KSeF ID is visible on the following pages: **KSeF – Invoice**, **Posted Sales Invoice**, **Posted Sales Invoices** and **VAT Entries**.

**KSeF Document Processing** – specifies how the document is processed after it is created. This field is hidden by default. To use it, you must add it via the **Personalize** option. The following options are available:

- **Create and Send** – the invoice is intended for automatic sending to KSeF without additional user actions. The actual sending is performed by background processes (**Job Queue**). If the required Job Queue entries are not configured or not running, the document is not sent automatically after posting. This option results in posting the invoice, creating the KSeF document, and sending it to KSeF.

- **Create and Edit** – the document receives status **New** and waits for a manual status update. The status must be changed to **Ready to Send** in order for the document to be sent to KSeF. The Job Queue sends to KSeF only documents with status **Ready to Send**.

- **Create and set Ready to Send -** results in posting the invoice and creating the KSeF document with status **Ready to Send**. The Job Queue sends the document to KSeF.

- **Skip in KSeF –** the invoice will not be sent to KSeF. Used for documents that are excluded from KSeF reporting.

**KSeF Invoice Type** – the invoice type is selected automatically. If required, it is possible to change the invoice type after posting, but before sending it to KSeF. This field may also be hidden by default. To use it, you must add it via th**e Personalize** option.

#### KSeF document creation

After posting the invoice, a KSeF document must be created. To do this, from the posted sales invoice or the credit memo, select:

**Related → KSeF**

**Open KSeF document** – if the KSeF document has already been created earlier, it is displayed.

**Create KSeF document** – if the KSeF document does not exist, it must be generated using this option. If a KSeF document already exists, running this action creates a new document and deletes the previous one, provided that the document has not yet been sent.

<img src="images/Localization-for-Poland_User-Manual/image147.png" />

After selecting **Open KSeF document** or **Create KSeF document**, the **KSeF – Invoice** page opens. This page presents the data of the document prepared for sending to KSeF. The form contains information retrieved from the source invoice and additional elements from the XML structure sent to KSeF.

The **KSeF – Invoice** page can also be accessed from the **KSeF – Invoice List** page by selecting a document and clicking its number in the **No.** column.

<img src="images/Localization-for-Poland_User-Manual/image148.png" />

On the **KSeF – Invoice** page, selected fields can be edited before sending the document. The data shown corresponds to the structure of the XML file that will be transmitted to the KSeF system.

If the **Create and Edit** processing option was selected, the KSeF document initially receives status **New**. In this case, the user can change the document status to **Ready to Send** or **Cancelled** by selecting **Actions → Status**.

<img src="images/Localization-for-Poland_User-Manual/image149.png" />

Additionally, from the **KSeF – Invoice** page, operations related to the XML file are also available, including creation of the XML document, export of the file, import of an external file, validation of the structure and preview of the XML file.

<img src="images/Localization-for-Poland_User-Manual/image150.png" />

#### KSeF document preview and XML file verification before posting the invoice

The KSeF document and the XML file of a sales invoice can be checked before the invoice is posted. To do this, use the **Preview Posting** action. In addition to the entries that will be created after posting, it also shows the KSeF document prepared based on the invoice data. This allows you to find and correct errors in the data required by KSeF before the invoice is posted.

To check the KSeF document before posting:

- on the **Sales Invoice** page, on the **Home** tab, expand the **Post** menu and choose **Preview Posting**,

<img src="images/Localization-for-Poland_User-Manual/image151.png" />

- the **Posting Preview** page opens. Below the G/L entries and VAT entries there is the **Related Entries** part, which contains the **KSeF Header** row. Click the number in the **No. of Entries** column in this row,

<img src="images/Localization-for-Poland_User-Manual/image152.png" />

- the **KSeF Invoice (Preview)** page opens with the KSeF document data that will be included in the XML file. The **Actions → XML** menu contains the following actions:

- **Show XML File** - displays the XML file of the invoice,

- **Preview** - displays the KSeF invoice visualization based on the XML file,

- **Verify XML** - checks whether the XML file complies with the FA(3) structure schema.

<img src="images/Localization-for-Poland_User-Manual/image153.png" />

The **Preview** action opens the **KSeF Document Preview** window with the invoice visualization generated from the XML file data. This is an auxiliary visualization - only the XML file is the legally binding document. The visualization can be saved as a PDF file with the **Download PDF** button at the bottom of the window.

<img src="images/Localization-for-Poland_User-Manual/image154.png" />

The verification does not run automatically during the posting preview - you must run it manually with the **Verify XML** action. If the file is correct, the system displays the message “Verification OK!”.

<img src="images/Localization-for-Poland_User-Manual/image155.png" />

If the file contains errors, the system displays an error message describing the affected element. In this case, close the preview, correct the data on the sales invoice or in its source (e.g. **Company Information**, the customer card, **KSeF Setup**) and then run **Preview Posting** again.

The KSeF document and the XML file shown in the posting preview are temporary. When the preview is closed, neither the KSeF document nor the XML file is saved and the sales invoice remains unposted. The KSeF document intended for sending is created only after the invoice is posted, according to the setting of the **KSeF Document Processing** field.

Verification before posting does not replace verification in KSeF. After the document is sent, KSeF validates it. If an error occurs, its details are displayed in the Error Details section on the KSeF - Invoice page.

#### Skipping Sending to KSeF for a Sales Invoice

If the **Edit Document Processing Method Allowed** option is enabled in **KSeF Setup**, then on the sales invoice or posted sales invoice that has not yet been sent to KSeF, the **KSeF Document Processing** field includes the **Skip in KSeF** option. This option allows the document to be excluded from the KSeF sending process.

<img src="images/Localization-for-Poland_User-Manual/image156.png" />

<img src="images/Localization-for-Poland_User-Manual/image157.png" />

It is also possible to define the document processing method on the customer card. For a selected customer, it can be specified that documents should be skipped in KSeF. In this case, the **Skip in KSeF** option is automatically applied to all invoices issued for that customer.

#### Correction of customer data in KSeF

**Correction of Customer Data** is a specific type of descriptive correction used to correct a customer's identification details without affecting any document values.

Unlike other descriptive corrections, such as changes to the payment due date, delivery date, or document remarks, a customer data correction requires the presentation of the updated customer information in the dedicated **Podmiot2K** section of the **KSeF FA(3)** structure.

This section is generated exclusively for customer data corrections issued with the correction reason **DANE (Data)**.

Other descriptive corrections, such as changes to the payment due date, delivery date, or document remarks, do not result in the generation of the **Podmiot2K** section.

The **Podmiot2K** section:

- presents the customer data before the correction, retrieved from the original invoice,

- is generated exclusively for customer data corrections,

- ensures compliance of the document with the requirements of the KSeF FA(3) structure.

<img src="images/Localization-for-Poland_User-Manual/image158.png" />

##### ***Issuing customer data correction for KSeF***

A detailed description of how to create a customer data correction (including updating customer information and issuing a corrective sales invoice) is available in the main Localization for Poland documentation:

**→ Localization for Poland User Guide → Sales Credit Memos → Customer Data Correction**

***Notes***

- If the appropriate correction reason type is not selected, the Podmiot2K section will not be generated in the XML structure.

- A customer data correction does not affect the financial values of the document.

#### Descriptive Corrections in KSeF

This functionality allows users to issue corrective invoices intended to modify descriptive information on a sales document without affecting its value, such as the payment due date or delivery date. These types of corrections are also supported in the KSeF document generation process.

##### ***Issuing descriptive correction for KSeF***

Detailed instructions on how to create a descriptive correction are available in the Localization for Poland User Guide:

**→ Localization for Poland User Guide → Sales Credit Memos → Descriptive Corrections of Sales Documents**

#### KSeF - Invoice List

The **KSeF – Invoice List** page presents all documents prepared for or sent to KSeF.

The list view allows quick verification of document statuses and includes, among others, the following information:

- **No.** – internal KSeF document number,

- **KSeF ID** – unique number assigned by the Ministry of Finance after the document is accepted,

- **Status** – current document status (e.g., New, Ready to Send, Sent, Cancelled)

- **Source Document Type –** the type of the source document in the system (e.g., Sales Invoice, Sales Credit Memo),

- **Source Document Type** – type of the source document in the system (e.g., VAT – sales invoice, ZAL – prepayment invoice, KOR – corrective invoice/credit memo),

- **Document No.** – number of the source document,

- **Document Date** – document issue date,

- **Currency Code** – document currency,

- **P_15** – gross amount of the document ,

- **Customer No. / Customer Name / Customer Address / Customer Country Code** – customer identification data.

<img src="images/Localization-for-Poland_User-Manual/image159.png" />

This view allows monitoring all invoices reported to KSeF in one place, controlling their statuses, and identifying documents that require sending.

If a document has status **Validation Error**, it means that the document did not pass validation.\
The error description can be viewed by opening the document on the **KSeF – Invoice** page, in the **Error Details** section.

<img src="images/Localization-for-Poland_User-Manual/image160.png" />

<img src="images/Localization-for-Poland_User-Manual/image161.png" />

#### KSeF - Invoice List – QR Code II

On the **KSeF – Invoice List** page, an additional action **Generate QR Code II for Work Date** is available. This action allows generating **QR Code II** for all KSeF documents at once, based on the work date.

<img src="images/Localization-for-Poland_User-Manual/image162.png" />

If an invoice does not have a **KSeF ID** (offline mode), it must be printed manually.\
Otherwise, the document would be sent without the **QR Code II**.

#### Batch sending of documents to KSeF

Batch sending allows you to send multiple sales invoices to KSeF at once. The selected documents are sent in one package, within a batch session, instead of being sent individually. This method is useful when there are many documents to send. Single batch can contain up to 10,000 invoices.

Before sending documents as a batch for the first time, check the setting of the **Store Batch File** field in the **Sending** section.

**→ KSeF Connection Setup**

When this field is enabled, the ZIP archive sent in a batch session is saved in the database. The archive contains the XML file of each invoice in the package and can later be downloaded from the **KSeF Batch Files** page. Information about the package itself and its parts is saved regardless of this setting.

<img src="images/Localization-for-Poland_User-Manual/image163.png" />

To send documents as a batch:

- on the **KSeF Invoices List** page, select the documents prepared for sending,

- choose the **Send as Batch** action,

<img src="images/Localization-for-Poland_User-Manual/image164.png" />

- wait for the processing to complete - the **Processing Invoice Data** window remains open during this process, do not close it,

<img src="images/Localization-for-Poland_User-Manual/image165.png" />

- when processing is complete, the system displays a message with the result. If all documents have been accepted, the following message appears: “All documents have been sent as a batch and UPO downloaded successfully.”.

<img src="images/Localization-for-Poland_User-Manual/image166.png" />

Documents accepted by KSeF receive a **KSeF ID,** just as they do when sent individually. However, the **KSeF Reference No.** field is not populated for documents sent as a batch. Therefore, if this field is empty on a document sent as part of a batch, this is expected behavior..

If some documents in the package fail validation, the correct documents are sent and the system displays the following message: “Batch processing completed with some failures. Check individual document statuses.” In this case, check the document statuses on the **KSeF Invoices List** page. Rejected documents have the **Validation Error** status and the error description is shown on the **KSeF - Invoice** page in the **Error Details** section.

If one package contains several incorrect documents, the **Error Details** section may show a general batch session error, for example with session status code 445 that does not indicate what needs to be corrected. To identify the exact cause, send such a document individually using the **Process & Send** action. After correcting the data, the document can be sent again - individually or as part of another package.

Batch sessions are shown on the **KSeF Session Management** page with the **Batch** value in the **Session Type** column. To view the package sent in a specific session, select the session and choose **Navigate** → **Batch File**.

**→ KSeF Connection Setup → Session Management**

<img src="images/Localization-for-Poland_User-Manual/image167.png" />

The **KSeF Batch Files** page showsinformation including the session reference number, the environment, the package creation date and the upload completion date, the number of invoices and the number of parts and uploaded parts. To view the details of individual parts, choose **Navigate** → **Batch Parts**.

<img src="images/Localization-for-Poland_User-Manual/image168.png" />

The **Download Batch File** action on the **Home** tab allows you to download the ZIP archive containing the XML files of the invoices sent in the package. The archive is available if the **Store Batch File** field was enabled at the time of sending.

<img src="images/Localization-for-Poland_User-Manual/image169.png" />

### Automatic Sending of Documents to KSeF

Automatic sending of documents to the National e‑Invoicing System (KSeF) enables structured invoices to be created and transmitted from Microsoft Dynamics 365 Business Central to KSeF without manual user intervention.

The automatic sending mechanism is based on:

- configuration of **KSeF Setup**,

- definition of the **KSeF Document Processing** method,

- use of **Job Queue** and the standard **E‑Documents** mechanism.

This mechanism allows both current document sending and sending of overdue documents from a defined period, and provides full control over which documents are sent to KSeF.

#### Logic of Automatic Sending

Automatic sending is executed by a dedicated Job Queue, which cyclically:

- identifies KSeF documents that meet the conditions for sending,

- generates XML files in the **FA(3)** structure,

- sends documents to KSeF,

- processes responses returned from KSeF (document status, **KSeF ID**, **UPO**).

The entire process is based on the standard **E‑Documents** mechanism in Business Central, extended with logic required by **Localization for Poland** to support KSeF.

#### Job Queue Configuration for Sending to KSeF

For automatic sending of sales documents to KSeF, the following codeunit is used:

- **EXW KSeF Sales Job**

This codeunit is responsible for processing sales documents subject to KSeF and can be run cyclically using the standard **Job Queue**.

To enable automatic sending, a Job Queue entry must be created with the following parameters:

- **Object Type**: Codeunit

- **Object ID**: EXW KSeF Sales Job

- **Status**: Ready

- **Schedule**: according to organizational requirements

The Job Queue can run in the background and process documents without user involvement.

#### Scope of Documents Processed by Job Queue

The scope of documents analyzed during Job Queue execution depends on the configuration in **KSeF Setup**.

**→ KSeF Setup**

If the backward period is **not defined** in **KSeF Setup**, the Job Queue:

- analyzes documents from the **last 24 hours**,

- includes documents issued within this period that meet the conditions for sending.

This corresponds to the standard scenario of current, immediate sending of documents to KSeF.

If the backward period **is defined** in **KSeF Setup**, the Job Queue:

- analyzes documents issued from the Job Queue execution date minus the specified number of days,

- sends all documents from this period that:

  - have not yet been sent to KSeF,

  - are not marked as Skip in KSeF,

  - have a processing method and status that allow sending.

This mechanism is used, among others, in the following scenarios:

- working in offline mode,

- first activation of automatic sending,

- the need to send overdue documents from a previous period.

#### KSeF Invoice Creation Mode

The **KSeF Invoice Creation Mode** field defines when a KSeF document is created based on a sales document.

**→ KSeF Setup → KSeF tab**

Available values:

**Automatically**

- KSeF document is created automatically at the moment of posting the sales invoice.

- KSeF document is created regardless of whether it is sent immediately or by the Job Queue.

- further processing of the document (sending or holding) depends on the KSeF Document Processing method.

**Create Manually:**

- The KSeF document is not created automatically when the sales invoice is posted.

- The document can then be:

- created manually by the user from the posted sales document (**Posted Sales Invoice → Related → KSeF → Create KSeF Document**)

  or

- created automatically when the Job Queue is executed.

**In this mode, the Job Queue performs a dual role:**

- it creates KSeF documents for posted invoices,

- it sends them to KSeF according to further configuration.

#### KSeF Document Processing

**Field: KSeF Document Processing\**
(available on posted sales documents after view personalization)

**Available values:**

**Create and Send**

- the KSeF document is created automatically,

- the document is automatically sent to KSeF,

- the **Job Queue** includes the document without additional conditions.

**Create and Edit**

- the KSeF document is created automatically,

- the document receives status **New**,

- before sending, the status must be manually changed to **Ready to Send**,

- the **Job Queue** sends the document only after the status change.

**Skip in KSeF**

- the document is not sent to KSeF,

- the **Job Queue** skips the document regardless of the date range.

The value **Skip in KSeF** can be set:

- directly on the document,

- on the **Customer Card** (applies by default to all documents for that customer).

#### Relation between Job Queue and Document Statuses

The **Job Queue** processes only documents that:

- fall within the analyzed date range,

- have a document processing method that allows sending,

- have the appropriate KSeF document status – **Ready to Send**.

Documents marked as **Skip in KSeF** are not included in the automatic sending process.

#### Monitoring Sending

The statuses of documents sent to KSeF can be monitored on the KSeF – Invoice List page, where the following information is available, among others:

- document status,

- KSeF ID,

- sending session information,

- UPO information.

### Receiving and Processing Documents from KSeF

In the module for receiving and processing documents from KSeF, the system enables downloading purchase invoices from KSeF to Business Central after the connection has been configured in advance.

#### KSeF Connection Setup – receiving KSeF Purchase Invoices

To be able to download purchase invoices from KSeF, it is necessary to first configure the connection settings on the **KSeF Connection Setup** page. The generated authorization token must be pasted there. In the **Receiving** section, it is required to indicate for which entity invoices will be retrieved. For purchase invoices, **Entity 2 (Podmiot 2)** must be selected.

<img src="images/Localization-for-Poland_User-Manual/image170.png" />

In the **Initial Sync Days** field, there is an option to specify the number of days from which synchronization should start during the first document download. This makes it possible to define how many days back the system will check and retrieve purchase invoices from KSeF. The **Query Page Size** field specifies how many documents will be retrieved and checked during a single API call. If the field is set to the value **0**, the default number of **100** documents is used.

#### Sending a Request to the Ministry of Finance

To send a request to retrieve invoices from KSeF, go to the **E-Document Services** page and select the **Receive** action.

<img src="images/Localization-for-Poland_User-Manual/image171.png" />

Alternatively, you can use the **E-Documents** menu and select **Receive KSeF Documents**. In both cases, the system starts the communication process with KSeF and retrieves available documents according to the connection settings and the synchronization range defined in the configuration.

<img src="images/Localization-for-Poland_User-Manual/image172.png" />

<img src="images/Localization-for-Poland_User-Manual/image173.png" />

Downloaded documents will be visible on the **Inbound E-Documents** page.

#### Package import of purchase invoices from KSeF

The KSeF API limits the number of documents returned in a single request. If there is a large number of purchase invoices, the **Receive** action or the **Receive KSeF Documents** option may not retrieve all invoices from a given period.Retrieving the missing documents may require manually adjusting the **Last Receive Sync Date/Time** field.

The package import retrieves all purchase invoices from KSeF for the specified date range as a package and creates e-documents from retrieved invoices. A single package import can cover a maximum period of 90 days. To retrieve documents from a longer period, run multiple imports for consecutive date ranges.

The package import settings are located in the **Receiving** section.

**→ KSeF Connection Setup**

The **Package Import Mode** field specifies how the downloaded package is processed:

- **Download and Process** – the system immediately processes the downloaded package and creates e-documents.

- **Download Only** – the import ends after the data has been downloaded, allowing further processing to be performed by an external process running in a job queue.

The **Package Import Up To Date/Time** field is populated automatically by the system. It shows the date and time up to which invoices were imported during the most recent package import.

<img src="images/Localization-for-Poland_User-Manual/image174.png" />

The package import is started with the **Receive KSeF Documents in parcels** action, available on the **E-Documents** page (**Home** tab), on the e-document card (in the **Receive KSeF Documents** action menu) and on the **E-Document Services** page.

<img src="images/Localization-for-Poland_User-Manual/image175.png" />

After running the action, specify the date range in the **From Date/Time** and **To Date/Time** fields in the **Import KSeF Package** window. If the **To Date/Time** field is left blank, the system imports all invoices available in KSeF from the start date and time up to the time when the import request is sent.

<img src="images/Localization-for-Poland_User-Manual/image176.png" />

When the import is complete, the system displays a summary: the number of processed packages, the number of invoices in the packages, the number of new e-documents, the number of invoices imported previously and the number of invoices skipped because of a missing XML file. Invoices that have already been imported as e-documents are not created again.

<img src="images/Localization-for-Poland_User-Manual/image177.png" />

Each import is registered on the **KSeF Package Imports** page together with the export reference number, status, start and end dates and the date range it covered. On this page, you can also start a new import with the **Import Package** action and use the **Navigate** tab to go to the related **E-Documents**.

**→ KSeF Package Imports**

<img src="images/Localization-for-Poland_User-Manual/image178.png" />

The created e-documents are processed in the same way as documents retrieved using the **Receive** action, as described in the Processing purchase invoices section.

#### Processing purchase invoices

After opening a selected document from the **Inbound E-Documents** page, the user is taken directly to the detailed view of that **E‑document**.

This view displays the key **header data** taken from the invoice, such as: document number, KSeF number, issue date, due date, net amount, gross amount, currency code, vendor number and name, as well as the **received purchase document line data**.

<img src="images/Localization-for-Poland_User-Manual/image179.png" />

To process the entire invoice - both the header and the lines - it is necessary to create mappings that link line descriptions to the appropriate general ledger accounts using the **Map Text to Account** function.

 <img src="images/Localization-for-Poland_User-Manual/image180.png" />

If any of the invoice lines are not mapped correctly, an error will appear during document processing and will be displayed in the **Error Messages** section.

<img src="images/Localization-for-Poland_User-Manual/image181.png" />

Next, select **Reprocess Document**. If no errors are detected during reprocessing, the system will create a purchase invoice based on the processed e‑document.

<img src="images/Localization-for-Poland_User-Manual/image182.png" />

After successful processing, the document status is automatically changed to **“Processed”**. In the document view, a link to the created purchase invoice will also appear, containing the completed header information and invoice lines.

<img src="images/Localization-for-Poland_User-Manual/image183.png" /> 

##### ***Corrections with “Before/After” Lines – Behavior during KSeF import***

When importing credit memos from KSeF that contain “before/after” lines, the creation of the purchase document in the system differs from the standard process.

After the e-document has been processed:

- the document header information is populated correctly,

- however, the document lines section remains empty.

This behavior results from limitations of the standard Business Central mechanism, which does not correctly interpret “before/after” correction lines. Such lines may be treated as standard document lines, potentially leading to incorrect calculations and aggregation of amounts.

To prevent:

- incorrect amount calculations,

- distortion of document values,

- inconsistencies in the resulting purchase document,

the solution includes a mechanism that omits document lines when creating the purchase document.

**Notes**

- The absence of document lines does not indicate an import error.

- All document data remains available in the KSeF XML structure.

- If further processing of the document in Business Central is required, the document lines should be entered manually based on the invoice visualization available in KSeF.

#### Creating the purchase invoice header

To create only the purchase invoice header without the lines, select **Create Purchase Document** on the e‑document. After selecting this option, you will be able to choose the document type - **Purchase Invoice**, **Purchase Order** or **Purchase Credit Memo**. Once the selection is confirmed, the system will create a document with the header information filled in. Invoice lines are skipped and are not processed within this mode.

<img src="images/Localization-for-Poland_User-Manual/image184.png" /> 

<img src="images/Localization-for-Poland_User-Manual/image185.png" /> 

#### Automatic Creation of Purchase Document Headers

For large volumes of incoming documents, manually creating a header for each document becomes inefficient. To automate this process, specify how imported documents should be processed on the **KSeF Setup** page:

<img src="images/Localization-for-Poland_User-Manual/image186.png" />

The following options are available in the **Processing Inbound Documents** field:

- **Manually**- the user manually creates a purchase document header for each imported document.

- **All Documents**- purchase document headers are automatically created for all imported documents.

- **By Vendor Setup**- the processing method for imported documents depends on the configuration defined on the individual vendor card.

If purchase documents should be created automatically only for selected vendors, choose the By Vendor Setup option. Then, on the relevant vendor card, set the **Create KSeF Headers** field to **Automatic**:

<img src="images/Localization-for-Poland_User-Manual/image187.png" />

To automatically create purchase document headers for documents that have already been imported, select the Create Purchase Documents action on the E-Documents page.

Purchase document headers are created according to the settings above if the **Automatic processing** field on the **E-Document Service** page is set to **No**. If this field is set to Yes, the system creates a purchase document for each e-document for which the data is recognized and the lines are successfully mapped, regardless of the settings on the KSeF Setup page or the vendor card.

#### KSeF Invoice Preview

On the e-document, the **Preview** option is available, which allows visualization of the KSeF invoice based on data from the structured XML invoice. Additionally, the user can display the XML file itself.

<img src="images/Localization-for-Poland_User-Manual/image188.png" />

#### KSeF Preview on Purchase Invoice

PDF preview of KSeF document is also available from the Purchase Invoice page. To open it, go to the Prepare section and select **KSeF Preview**.

<img src="images/Localization-for-Poland_User-Manual/image189.png" />

#### KSeF Preview on Posted Purchase Invoice

On the Posted Purchase Invoice page, go to the Invoice section and select KSeF Preview.

<img src="images/Localization-for-Poland_User-Manual/image190.png" />

#### Monitoring KSeF Documents Imports

To improve the reliability of the KSeF document synchronization process and facilitate the diagnosis of potential document import issues, logging and synchronization verification mechanisms are available within the localization app.

##### ***Enabling KSeF Import Logging***

**→ KSeF Setup**

To enable KSeF import logging, go to the KSeF Setup page and set the Log E-Document Import field to True. After this option is enabled, the system records detailed information about the process of importing documents from KSeF.

<img src="images/Localization-for-Poland_User-Manual/image191.png" />

##### ***KSeF Receive Log***

A new page, KSeF Receive Log, has been added to allow users to review and analyze document synchronization activities.

<img src="images/Localization-for-Poland_User-Manual/image192.png" />

The following information is recorded for each operation:

- date and time of the operation,

- user ID,

- KSeF document number,

- name of the processed file,

- informational messages,

- error messages generated during the import process,

- logged events.

The following events are recorded in the log:

- date and time of the synchronization process,

- number of processed invoice metadata records,

- successful document download,

- document download failure,

- metadata processing error,

- KSeF number parsing error,

- authorization or access token errors,

- information indicating that a document with the same KSeF number already exists in the system.

Examples of log messages:

- “Starting KSeF document retrieval process from %1 to %2.”

- “Processed %1 invoice metadata records.”

- “Failed to download the invoice by KSeF number.”

- “A document with the same KSeF number already exists in the system.”

#### Automation of Cyclical Import of KSeF Documents

For companies processing a large number of purchase documents, manual import of documents from KSeF may be insufficient. In such scenarios, a mechanism for automatic, cyclical import of KSeF documents is available, implemented using the **Job Queue**.

Automatic import allows periodic checking of the KSeF system and retrieval of incoming documents without user involvement. This process can be scheduled to run at specified intervals, including outside users’ working hours.

For automation of purchase document import from KSeF, the following codeunit is used:

- **Codeunit 72271608 – EXW KSeF Purchase Job**

This codeunit is intended to be run within the **Job Queue** and is responsible for:

- communication with the KSeF system for incoming documents,

- downloading available KSeF documents,

- registering downloaded documents in the standard **E‑Documents** mechanism in Business Central.

To configure cyclical import of KSeF documents, perform the following steps:

→ **Job Queue**

Create a new entry with the following parameters:

- Object Type: Codeunit

- Object ID: 72271608 (EXW KSeF Purchase Job)

- Status: Ready

- Schedule: according to organizational requirements (for example, cyclically)

After starting the Job Queue entry, the system automatically retrieves purchase documents from KSeF in line with the connection configuration and synchronization range defined in the settings.

#### Partner 3 Internal ID field

The field: **Partner 3 Internal ID** on the Customer Card is used to store the customer’s internal identifier.

The value from this field is transferred to the NSEI into the **\<Podmiot3\>** section.

<img src="images/Localization-for-Poland_User-Manual/image193.png" />

#### Incorrect Active Sessions

**Active sessions marked as sent but not processed**

There are cases where individual sessions remain in the “Active” state and are not processed to KSeF:

- number of documents = 0

- successful documents = 0

- failed documents = 0

- These sessions are incorrectly marked with status “Sent”, even though no documents have been processed or transmitted to KSeF. As a result, they appear to be “blocked” in the system and are not forwarded to KSeF at all. This suggests a gap in session handling, where empty or unprocessed sessions are not properly finished or closed.

##### ***Incorrect invoice status (Sent instead of Error)***

Some invoices are marked with the status “Sent”, even though they were not processed correctly by KSeF and the system did not receive error information.

In case of issues with further processing, an additional Close Session action has been added on the session list page.

## Localization for Poland Extended

The document *Localization for Poland Extended for Microsoft Dynamics 365 Business Central* is a manual that presents solutions for adapting Microsoft Dynamics 365 Business Central system to the standards of Polish law. The document is intended to indicate a list of functions or adjustments to the system, along with settings. Many of them are based on years of experience in implementing and servicing the Business Central system.

### General Ledger maintenance

#### Balance Sheet (G/L, Customers, Vendors)

This functionality allows the generation of statutory reports (Article 18 of the Accounting Act, hereafter referred to as the Accounting Act), which are required to be prepared at the end of each reporting period, at least at the end of the month. The reports contain information on the beginning balance, the turnover of the period, the turnover cumulatively since the beginning of the financial period and the balance as of the date of the report, for all customer and vendor accounts. In addition, reports can be generated in English and with account descriptions in a foreign language.

These reports work on similar principles - they provide a summary of turnover and balances for a selected group of accounts and for the date range selected in the Date Filter field.

**→ Customer statement of transactions and balances**

<img src="images/Localization-for-Poland_User-Manual/image194.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image195.png" alt="A screenshot of a computer screen Description automatically generated" />

**→ Vendor Balance Sheet**

<img src="images/Localization-for-Poland_User-Manual/image196.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image197.png" alt="A close-up of a document Description automatically generated" />

#### Importing currency exchange rates from the NBP (Polish National Bank)

In order to streamline and make it easier for Microsoft Dynamics 365 Business Central users to process documents containing amounts in foreign currencies, a function for importing exchange rates from the National Bank of Poland has been created. As a result, the user does not waste time manually entering the current exchange rate for a given currency in specific documents.

The user has the ability to import rates for all currencies defined in the system. Both for the current day and for the previous week, month, year, or from a specific day.

**→ Currencies**

All currencies entered into the system appear in the window.

- To see the details of a currency, select the desired currency (click on the line of the currency) and select the View option on the ribbon. To edit - the Edit option, or in the currency line click on the pencil icon, which introduces the editing option.

  <img src="images/Localization-for-Poland_User-Manual/image198.png" alt="Obraz zawierający tekst, Czcionka, linia, numer Opis wygenerowany automatycznie" />

- The currency card provide a description of the currencies, their codes, account numbers of realized and unrealized gains and losses, rounding accuracy and much more.

  <img src="images/Localization-for-Poland_User-Manual/image199.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

- To see the history of exchange rates for a given currency, select the line of the selected currency (hover over it with the cursor) and select ***Exchange Rates*** on the ribbon under ***Home***. Then, sorting them in descending order, you will get a list of exchange rates for the selected currency from the current day to the oldest.

  <img src="images/Localization-for-Poland_User-Manual/image200.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

  <img src="images/Localization-for-Poland_User-Manual/image201.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Równolegle Opis wygenerowany automatycznie" />

- If we do not have an up-to-date list of exchange rates in the system, we can update it by selecting Exchange ***Rate Service*** or ***'...' on the*** ribbon and running the ***Update NBP Exchange Rate*** function.

- In the next step, you need to choose from which time interval the system should retrieve exchange rates from the National Bank of Poland website - whether it should be for the current day, the last week, month, year, or from a given date to the current day.

- After the operation is completed, the system will inform us in a message that the import of courses has been completed.

  <img src="images/Localization-for-Poland_User-Manual/image202.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

  <img src="images/Localization-for-Poland_User-Manual/image203.png" alt="Obraz zawierający tekst, Czcionka, linia, zrzut ekranu Opis wygenerowany automatycznie" />

It is also possible to set up a job queue that will automatically update currency rates based on NBP data. To do this, you will need create a new job queue entry to run 72271786 - EXW EX Imp. Curr. Exch. Rates codeunit.

<img src="images/Localization-for-Poland_User-Manual/image204.png" alt="Obraz zawierający tekst, zrzut ekranu, Czcionka, linia Opis wygenerowany automatycznie" />

#### Annual depreciation plan

According to the Accounting Act, the initial value of fixed assets is reduced by depreciation or amortization write-offs made to account for the loss of their value, due to use or the passage of time.

In order to plan depreciation allowances for the year, it is possible to generate an annual depreciation plan. This is a report that runs on fixed assets. If you indicate the year, the system will count what the depreciation will be in each month for the filtered fixed assets.

**→ Year depreciation plan**

In the settings before generating the report, you need to specify the year you want the report to cover. In addition, in the ***Filter: Fixed Asset*** tab we can use appropriate filters to personalize the report. Among other things, we can generate a depreciation schedule for one fixed asset or several fixed assets - filtering by their number and separating the individual numbers with a vertical line.

<img src="images/Localization-for-Poland_User-Manual/image205.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

<img src="images/Localization-for-Poland_User-Manual/image206.png" alt="A screenshot of a calendar Description automatically generated" />

### VAT – Maintenance and reporting

#### VAT status verification

Verification of VAT status is done for a given vendor or customer from the level of its card.

**→ Vendor → Vendor card**

The current status that the vendor has in the entity's books can be checked in the ***Invoicing*** tab, where two fields have been added: ***VAT Status*** and ***VAT Status Date***. They indicate the VAT status of a given vendor as of the date of verification.

<img src="images/Localization-for-Poland_User-Manual/image207.png" alt="A screenshot of a computer Description automatically generated" />

To check or update VAT status, select the ***Verify VAT Status*** tab from the ***Home page*** ribbon**.**

VAT status and date will be updated. By selecting the three dots in the ***VAT Status*** line, a list of recent verifications will be displayed.

The VAT status verification functionality is also available from the purchase and/or sales invoice level.

It is possible to configure a job queue based on code unit EXW PLX VAT Status Verify Vend. which will automatically verify vendor vat status based on the settings:

<img src="images/Localization-for-Poland_User-Manual/image208.png" alt="A screenshot of a computer Description automatically generated" />

Similarly, you can verify **Customer VAT Status**. However, there is no way to automate this process.

#### Bank Accounts verification (White list)

Business Central users have been provided with the ability to verify bank accounts of vendors and customers according to the list maintained by KAS.

To carry out the verification, go to the vendor card and then enter the Bank Accounts.

**→ Vendors → Vendor Card → Bank Accounts → Vendor Bank Account Card**

To start, select the ***Verify Bank Account*** function.

<img src="images/Localization-for-Poland_User-Manual/image209.png" alt="Obraz zawierający tekst, zrzut ekranu, linia, numer Opis wygenerowany automatycznie" />

The **Last Verification Date** field will suggest the current date, and the **Last Status** field will show the verification status. The basic status is Unverified, while after verification it may change to Notified, Not Reported or Not Applicable depending on the result of verification.

The user can check the bank account verification history by opening the ***Bank Account Verification Register.*** A list of performed actions with their date and status will be displayed.

<img src="images/Localization-for-Poland_User-Manual/image210.png" alt="A screenshot of a computer Description automatically generated" />

Similarly to the solution for verifying the VAT status of a vendor, it is possible to set up a job queue, whose task will be to automatically verify the status of the vendor bank account. When and at what intervals this will take place depends on the settings on the card of job queue. Codeunit responsible for this is EXW PLX VTR Verify Vend. Bank.

<img src="images/Localization-for-Poland_User-Manual/image211.png" alt="A screenshot of a computer Description automatically generated" />

Analogously, **Customer Bank Accounts** can be verified. However, there is no way to automate this process there.

#### VIES Statement

The Extended version of Localization for Poland includes the VIES Statement. It is mandatory for companies making EU transactions. The functionality allows you to export it to an XML file.

##### ***Configuration***

Before creating declarations, it is necessary to configure this functionality by setting the numbering series and indicating which accounting groups are to be included in the declaration.

The first step is to go to **Purchases and Payables Setup** and assign the appropriate numbering series (if it does not already exist in the database it should be created).

**→ Purchases & Payables Setup → Number series → VIES Statement Nos.**

<img src="images/Localization-for-Poland_User-Manual/image212.png" alt="Obraz zawierający tekst, zrzut ekranu, numer, Czcionka Opis wygenerowany automatycznie" />

The next step is to go to ***VAT Posting Setup***, where the user should indicate for which combinations of ***VAT Bus. Posting Groups*** and ***VAT Prod. Posting Groups*** the entries should be added to the Sales (***EU Sales***), Purchases (***EU Purchases***) or Services (***EU Services***) table in the VIES Statement.

#### Including transactions in the VAT-EU declaration

The inclusion of transactions in the VAT-EU declaration depends not only on the configuration of VAT posting groups, but also on the customer or vendor master data. In particular, transactions with a country code (e.g., GB) may be visible in VAT entries; however, their inclusion in the VAT-EU declaration depends on the value of the EU Country/Region Code field.

If the EU Country/Region Code field is populated, the transaction may be included in the VAT-EU declaration. If the field remains blank, the transaction will not be included in the VAT-EU declaration.

This mechanism is consistent with VAT-EU reporting requirements and the validation of VAT registration numbers through the VIES system.

**→ VAT Posting Setup**

<img src="images/Localization-for-Poland_User-Manual/image213.png" alt="Obraz zawierający tekst, numer, zrzut ekranu, Równolegle Opis wygenerowany automatycznie" />

##### ***Inclusion of Transactions in the VAT-EU Declaration***

The inclusion of transactions in the VAT-EU declaration depends not only on the configuration of VAT posting groups, but also on the customer or vendor master data. In particular, transactions with a country code (e.g. GB) may be visible in VAT entries. However, their inclusion in the VAT-EU declaration depends on the value of the EU Country/Region Code field.

If the EU Country/Region Code field is populated, the transaction may be included in the VAT-EU declaration. If this field remains blank, the transaction will not be included in the VAT-EU declaration.

This mechanism is consistent with VAT-EU reporting requirements and the validation of VAT registration numbers through the VIES system.

##### ***VIES Statement generating***

To generate a VIES Statement, use search function to go to the ***VIES Statement*** page and create a document using the ***New+*** button.

**→ VIES Statement**

<img src="images/Localization-for-Poland_User-Manual/image214.png" alt="Obraz zawierający tekst, Czcionka, numer, linia Opis wygenerowany automatycznie" />

On the statement, select how it would be generated:

- **Trade type** - whether you are preparing a declaration for purchases, sales or for both

- **Statement type** - you can choose between a regular statement or a correction

- **Statement period** - the declaration can be generated for a month or for a quarter

- **Period number** - specify the period number for which the declaration will be created

- **Year** - specifies the year of data taken for the declaration

  <img src="images/Localization-for-Poland_User-Manual/image215.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

After the initial configuration of the statement, select ***Actions -\> Create statement lines***.

<img src="images/Localization-for-Poland_User-Manual/image216.png" alt="Obraz zawierający tekst, linia, Czcionka, numer Opis wygenerowany automatycznie" />

The system retrieves data from VAT entries for the specified period and assigns it to the appropriate declaration lines. The data is presented by country, enabling user to verify it before submission.

<img src="images/Localization-for-Poland_User-Manual/image217.png" alt="A screenshot of a computer Description automatically generated" />

Once correctness verified use ***Release*** button from the Actions tab and generate an XML file using the ***Create XML File*** button.

#### Generating an XML file for a VAT-UE correction statement

The functionality has been extended to support the generation of an XML file for VAT-UE correction statements.

##### ***Functional description***

On the VIES Statement Header page, user can select Correction in the Statement Type field. Once the statement has been prepared and released, an XML file can be generated using the Create XML File action available in the Actions menu.

<img src="images/Localization-for-Poland_User-Manual/image218.png" />

The generated XML file complies with the requirements for VAT-UE correction reporting and can be used for electronic submission to the tax authority.

##### ***Additional fields in statement lines***

To ensure the correct presentation of corrected values, two additional columns are available in the Delivery of Goods and Purchase of Goods sections:

<img src="images/Localization-for-Poland_User-Manual/image219.png" />

**Amount (LCY) Before** - displays the original transaction amount reported before the correction was made.

**EU 3-Party Trade Before** - indicates whether the transaction was marked as an EU three-party trade transaction before the correction.

These fields allow users to review and compare the original values with the current values displayed in the Amount (LCY) and EU 3-Party Trade columns.

### Accounts receivable and accounts payable

#### Downloading data from REGON service – contacts, customers, vendors and incidental contractors

This is a functionality that makes it easy to set up new and update existing contact, customer and vendor cards as well as incidental contractors.

##### ***Customers and vendors***

After creating a new customer or vendor or to update an existing one, you need to fill in the VAT number in the ***Invoicing** tab on the* card of the respective vendor, and then go to the function in the ***Home*** tab on the ribbon at the top, where you select the action ***Get data from REGON service***.

<img src="images/Localization-for-Poland_User-Manual/image220.png" alt="A screenshot of a computer Description automatically generated" />

A new window appears on the screen with the address data of the recognized vendor or customer. After acceptance with the ***OK*** button, the system will ask whether to update the customer/vendor data. After re-approval, the system will update the vendor's card with the data downloaded from the REGON service.

<img src="images/Localization-for-Poland_User-Manual/image221.png" alt="A screenshot of a computer Description automatically generated" />

##### ***Incidental contractors***

The functionality of downloading data from REGON service is also available from the **incidental contractors list**. User needs to enter the VAT Registration Number and select the action ***Get data from REGON Service***. Saving and updating the data is done exactly as in case of customers and vendors.

##### ***Contacts***

After creating a new contact or to update an existing one, you need to fill in the VAT number in the **Foreign Trade** tab on the card of the respective contractor and then, on the ribbon at the top in the **Home** tab, select the action ***Get data from REGON service***. Saving and updating the data is done exactly as in case of customers and vendors.

#### Reposting of a liability entry to another vendor

The functionality makes it possible to indicate on the purchase invoice the payer making the settlement with the vendor of goods/services, to whom the settlement record will be reposted. This allows you to track settlements in the transaction history of the original vendor and record the information required by the VAT Act in the VAT register, while the liability is automatically reposted to the file of another vendor, for example an employee. Thanks to this functionality, you can automate the process of settling advances with employees in terms of re-posting settlements. There is then no need to generate additional posting orders.

**→ Purchase invoice**

When posting a purchase invoice from a vendor, one additional field must be identified on the 'General' tab:

- ***Repost to vendor*** - select from the list the defined vendor/employee file to which the bill entry is to be posted; alternatively, create a new employee file as a vendor (when accounting for advance payments);

With the posting of the invoice, the liability will be reposted on the account of the vendor (employee), while on the original vendor the settlement will be automatically settled, and his data will be in the VAT register.

#### Generating Intrastat reports

This functionality enables the creation of Intrastat reports compliant with the legal regulations in Poland, as defined by the Central Statistical Office (GUS) and customs authorities.

These reports are used to submit statistical data on the movement of goods between Poland and other European Union member states.

The feature adapts the standard Business Central system to the regulations applicable in Poland.

To properly configure the system, you must first complete the setup of Microsoft’s standard Intrastat solution (instructions available at this link: [Set up Intrastat reporting - Business Central \| Microsoft Learn](https://learn.microsoft.com/pl-pl/dynamics365/business-central/finance-how-setup-report-intrastat)) and on the Intrastat report setup fill the Customs Office number. Next, go to the **VAT Reports Configuration** page and add a new line, specifying the ***VAT Report Type***: “Intrastat Report” and the ***Content Code Unit ID***: “72271900 EXW PLX Intrastat Export”.

**→ VAT Reports Configuration**

<img src="images/Localization-for-Poland_User-Manual/image222.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

After preparing the report for the selected period, choose **Create File**, then provide the necessary data to correctly generate the file, i.e. declaration type, tax office code and contact details of the person generating the document.

<img src="images/Localization-for-Poland_User-Manual/image223.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

After selecting OK, the file will be downloaded to the user's device.
