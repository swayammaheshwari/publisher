---
source: "msg91-help"
title: "WhatsApp CleverTap Connector Setup"
description: "Set up WhatsApp CleverTap connector with MSG91. Automate campaigns, track engagement, and streamline communication across WhatsApp for better interaction."
---

This process involves the following steps: 

*   Open CleverTap > Settings > Channel > Select “WhatsApp” 

*   Choose “WhatsApp Connect” and Select the blue button “+ Provider Configuration”.

![Screenshot 2025-02-27 at 12.24.26 PM.png-olf5br](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/0c788491-3ee7-4223-9908-b95258897360_Screenshot 2025-02-27 at 12.24.26 PM.png>)

Nickname - MSG91\_WA\_918889500122 (replace this with your number) ● Mobile Number - Add your WhatsApp Integrated number here with country code. (ex - 919XXXXXXXXX) 

HTTP End Point - [https://api.msg91.com/api/v5/whatsapp//outbound/clevertap/](https://api.msg91.com/api/v5/whatsapp//outbound/clevertap/)

*   Then copy the inbound message callback URL from the CleverTap dashboard and paste it in inbound section of the Whatsapp’s Webhook in MSG91 panel.

![Screenshot 2025-02-27 at 11.32.04 AM.png-9z88wu](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/bb042b4a-c539-4240-bae5-1448b3ce08af_Screenshot 2025-02-27 at 11.32.04 AM.png>)

*   Copy the delivery report callback URL from the CleverTap dashboard and paste it in the outbound messages section of the Whatsapp’s Webhook in MSG91 panel.

![Screenshot 2025-02-27 at 11.22.34 AM.png-nm7puf](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/08e2830f-0bfa-404e-8979-bb86fe2933cc_Screenshot 2025-02-27 at 11.22.34 AM.png>)

### Configure New Webhook for CleverTap

**For Inbound Messages, select the** `On Inbound Request Received` **event and paste CleverTap’s Inbound Message Callback URL in the URL field.**

**Set the Method to** `POST` **and Content-Type to** `JSON`**, then click** `Create` **to save the webhook configuration.**

In **Webhook (New)**:

1.  Select **Service:** `WhatsApp`

2.  Select **Event:** `On Inbound Request Received`

3.  Enter the **CleverTap Inbound Message Callback URL** in the URL field.

4.  Keep **Method:** `POST`

5.  Keep **Content-Type:** `JSON`

6.  Click **Create**.

![ChatGPT Image Aug 13, 2026, 03\_42\_58 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/a7cda759-e8d1-40d0-bde5-c964e192cf02_ChatGPT Image Aug 13, 2026, 03_42_58 PM.webp>)

*   Add these values under Headers

![Screenshot 2025-02-27 at 11.51.19 AM.png-l31v7v](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/caf4620b-e8c0-4b2b-ac1b-395ba781cc45_Screenshot 2025-02-27 at 11.51.19 AM.png>)

*   **Add these values**  

    **Key** **Value**

authkey: MSG91 Authkey ([How to get Authkey](/docs/api/where-can-i-find-my-authentication-ke))

content-type : application/json

accept : application/json  

Now test the WhatsApp Connector and you are good to go.

Few Points -

1.  Before saving the Connector integration in CleverTap please make sure to enable the CleverTap integration toggle in your MSG91’s account WhatsApp number’s setting then only test the integration.

![Screenshot 2025-02-27 at 12.14.43 PM.png-ulkez4](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/9ffc0d49-3e0d-4e6f-a77f-14799ba4085c_Screenshot 2025-02-27 at 12.14.43 PM.png>)

2.  Mobile number has to be added with the country code and without the “+” sign.

## How to Import WhatsApp Templates from MSG91 to CleverTap Seamlessly

Once the configuration is completed, all WhatsApp templates from MSG91 can be seamlessly imported into CleverTap in a single go.

*   Check mark the **Template Import Setup** button as shown below.

    ![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/81494720-6449-47da-bdc2-f38184f0ffe9_Screenshot 2026-05-14 5.35.04 PM.webp>)

*   Provide the endpoint URL mentioned below:  
    [https://control.msg91.com/api/v5/whatsapp/get-template-plugins/?plugin=clevertap&number={{IntegratedNumber}}](https://control.msg91.com/api/v5/whatsapp/get-template-plugins/?plugin=clevertap&number={{Integrated%20Number}})

*   Pass the integrated mobile number in the above URL.

*   Set the pagination limit to define how many templates should be visible on a single page.

*   Under **Authentication**, select **Header**.

*   Add the key as auth\_key and provide the value of the auth\_key exactly as mentioned above.  

    ![cleverTapSave.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/b455e569-33fc-4cc1-82d2-de76b536b332_cleverTapSave.webp)
*   Enable **Track Click Button** to monitor the number of clicks received on a specific template button.

*   Click on **Save**.

The system may take some time to import all WhatsApp templates created so far on the MSG91 portal.

Once this is completed:

*   Go to the same configuration section and click on the **Templates** tab beside **Setup**.

*   In the Templates section, you will find the **Import Template** button on the top right side.  

    ![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/f4dda402-e391-4150-9b7b-c09d48b54de7_Screenshot 2026-05-14 6.31.16 PM.webp>)

*   Click on the **Import Template** button.

*   A dialog box will appear on the screen. Click on **Import**.  

    ![cleverTapImport.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/Qi7NtzGG_Ots/b4f2d45f-e88d-4399-87c7-57647ce7d6c7_cleverTapImport.webp)

All your templates will now be synced and reflected within the CleverTap panel.

After the import is completed:

*   Go to the **Templates** section.

*   Search for the required template.

*   Configure the campaign and launch it directly.

This eliminates the tedious process of manually creating the same templates again in CleverTap after they have already been created on MSG91.

To Understand how to Add WhatsApp Templates in CleverTap, and How to Enable Click Tracking? Kindly refer to the [**Help docs**](/docs/integration-guides/how-to-enable-the-click-tracking-feature-in-clevertap-).

**Thank you for following the steps!**

—------------------------------------------------------------------------------------------------------------------

### **Contributors**

This section was created by the Partners Team: [plugin@msg91.com](mailto:plugin@msg91.com)

*   Khushali Dube & Nishant Badhe
