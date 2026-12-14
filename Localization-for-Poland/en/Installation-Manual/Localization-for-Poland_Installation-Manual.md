# Localization for Poland Installation Manual

<figure>
<img src="images/Localization-for-Poland_Installation-Manual/CompanialLogo.png" />
<figcaption><p>Microsoft Dynamics 365 Business Central</p></figcaption>
</figure>

## Contents

- [Introduction](#introduction)
  - [App installation](#app-installation)
  - [License key activation](#license-key-activation)
    - [Online license control enablement](#online-license-control-enablement)
    - [License activation](#license-activation)
  - [App updates](#app-updates)
    - [Manual extension update](#manual-extension-update)
    - [Major Business Central updates](#major-business-central-updates)
    - [Minor Business Central updates](#minor-business-central-updates)

**Disclaimer:** This document is intended solely for internal use by partners and users of Microsoft Dynamics 365 Business Central. Companial is the author and holds exclusive copyright to this material. Unauthorized copying, modification, or sale of the content is strictly prohibited without the author's prior written consent.

## Introduction

This manual is designed to help you quickly and confidently set up Localization for Poland for Dynamics 365 Business Central, ensuring a smooth start for your or your Customer’s organization. Whether you are installing the app for the first time or updating to the latest version, this guide provides clear, step-by-step instructions for every stage of the process -from app installation to license activation. Our goal is to make the installation experience as straightforward as possible, so you can focus on leveraging the features of Localization for Poland within Microsoft Dynamics 365 Business Central.

### App installation

To begin the installation of Localization for Poland, log in to the Microsoft Dynamics 365 Business Central environment where you intend to install the extension. Ensure you are using an account that has the necessary permissions to install apps and manage extensions. Typically, this requires the user to have either the **“SUPER”** permission set or the **“Extension Management”** permission set assigned.

Find the **“Environment”** name of that environment. This name is available navigating to **“?”** and then **"Help & Support"** page of the Business Central application:

<img src="images/Localization-for-Poland_Installation-Manual/image2.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

The location where you can find the environment name is highlighted in the following image:

<img src="images/Localization-for-Poland_Installation-Manual/image3.png" alt="A close-up of a message AI-generated content may be incorrect." />

Within the Localization for Poland subscription confirmation email, you should have received the installation link which links to the licensed tenant (Microsoft Tenant ID). Paste the received link into the address bar of the browser where your Business Central environment is open. Ensure you are signed in with a user account that has the required extension management permissions, as noted previously. This action will open the “Install Extension” page.

The provided application installation link will install 4 applications – Localization for Poland, Localization for Poland Extended, Polish Language and the Companial Feature Telemetry app.

Carefully review the information presented on the installation page and select the appropriate identified environment. When you are ready, click **“Install”** to begin the installation process. Once the installation is complete and you have confirmed success, you may close the browser window.

<img src="images/Localization-for-Poland_Installation-Manual/image4.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

### License key activation

Upon installation of the Localization for Poland extension, access the Business Central environment using an account with the necessary admin permissions.

#### Online license control enablement

From Localization for Poland extension version 3.0.23.1 (Sep. 28<sup>th</sup>, 2026), previous license control is being deprecated. Until April 1<sup>st</sup>, 2027, in order to license the application, please visit “Localization for Poland Feature Management page” and enable *PL License Service:*

<img src="images/Localization-for-Poland_Installation-Manual/image5.png" />

<img src="images/Localization-for-Poland_Installation-Manual/image6.png" />

#### License activation

In order to activate the license, it is required to validate the license, input the license key for the Microsoft Tenant ID & accept the associated End User License Agreement (EULA), validate the license and assign the users to access the application.

1.  Go to “Extension Management” page:

    <img src="images/Localization-for-Poland_Installation-Manual/image7.png" />

2.  Search and select *Companial License Management* application

    <img src="images/Localization-for-Poland_Installation-Manual/image8.png" />

3.  Enable “Allow HttpClient Requests” for the application:

    <img src="images/Localization-for-Poland_Installation-Manual/image9.png" />

4.  Once HttpClient Requests is enabled, go to “Companial Licenses” page:

    <img src="images/Localization-for-Poland_Installation-Manual/image10.png" />

5.  Click “Validate License” action:

    <img src="images/Localization-for-Poland_Installation-Manual/image11.png" />

6.  “End User Agreement License” window will pop up. Review the conditions, mark “I accept the terms and conditions” and click OK:

    <img src="images/Localization-for-Poland_Installation-Manual/image12.png" />

7.  Enter the license key received with onboarding notification:

    <img src="images/Localization-for-Poland_Installation-Manual/image13.png" />

8.  The following record will be created in “Companial Licenses” page:

    <img src="images/Localization-for-Poland_Installation-Manual/image14.png" />

9.  Click on “User Assignment” action:

    <img src="images/Localization-for-Poland_Installation-Manual/image15.png" />

10. “App User Assignment” page will pop up. Click on “Add All Users”:

    <img src="images/Localization-for-Poland_Installation-Manual/image16.png" />

11. App User Assignment list is populated with available users, and notification message is shown with number of users added

    <img src="images/Localization-for-Poland_Installation-Manual/image17.png" />

12. Set focus on the user record and click on “Enable/Disable License”

    <img src="images/Localization-for-Poland_Installation-Manual/image18.png" />

13. The user is enabled. Once users are assigned, they will have access to the extension functionalities.

### App updates

#### Manual extension update

In order to manually update Localization for Poland to the latest version, please review the official [Microsoft instructions on managing apps](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/tenant-admin-center-manage-apps).

Navigate to the Business Central Admin Center and select the environment with Localization for Poland installed:

<img src="images/Localization-for-Poland_Installation-Manual/image19.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

*Please note, that it is always highly recommended to update in a Sandbox environment and test, prior to Production environment update.*

Afterwards, navigate to **“Apps”** -\> **“Manage Apps”** and select **“App Type: Global”**:

<img src="images/Localization-for-Poland_Installation-Manual/image20.png" />

<img src="images/Localization-for-Poland_Installation-Manual/image21.png" alt="A screenshot of a computer AI-generated content may be incorrect." />

Locate the Localization for Poland extension in the list of installed apps. If an update is available, select Localization for Poland and choose the “Update” action. Follow the on-screen prompts to complete the update process.

#### Major Business Central updates

Localization for Poland is updated automatically whenever a major version of Microsoft Dynamics 365 Business Central is updated as a default setting. This ensures that Localization for Poland remains fully compatible and benefits from the latest platform features without requiring any manual intervention.

#### Minor Business Central updates

Localization for Poland by default is not updated with minor Business Central updates. However, Business Central also offers an option to enable automatic updates for extensions when minor platform versions are released. This can be configured in the Environment management view by selecting **“App Update Cadence: Default (<u>Modify</u>)”** and adjusting the update cadence to **“With minor and major updates”:**

<img src="images/Localization-for-Poland_Installation-Manual/image22.png" alt="A screenshot of a computer AI-generated content may be incorrect." />
