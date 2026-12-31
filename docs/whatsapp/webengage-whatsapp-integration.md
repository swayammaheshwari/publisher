---
source: "msg91-help"
title: "WebEngage WhatsApp Integration"
description: "Integrate WhatsApp with WebEngage using MSG91. Automate campaigns, track metrics, and optimize customer engagement effectively today."
---

WebEngage WhatsApp Integration Using WSP Private Connector  

This help document guides you through integrating WebEngage with WhatsApp using the WSP Private Connector. Follow these steps to set up the integration and configure the webhook for fetching delivery events.

## Integrating the API

1.  1\. Login to WebEngage: Go to the WebEngage website and log in with your credentials.  

2\. Navigate to Integrations: In the WebEngage dashboard, navigate to Data Platforms > Integrations.  

![Kb17162859541362881.](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119199057_Kb17162859541362881.webp)

3\. Configure WhatsApp: Click on Configure WhatsApp.  

![Kb17162859857318082.](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119199166_Kb17162859857318082.webp)

4\. Add Private WSP: Click on Add “Private WSP”  

![Kb1716286067835043.j](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119198926_Kb1716286067835043.webp)

5\. Fill in the Configuration Details:   
Configuration Name: Enter MSG91.  
WhatsApp Business Number: Enter your WhatsApp Business number, including the country code, in the format 91XXXXXXXXXX.URL: Enter the URL [https://api.msg91.com/api/v5/whatsapp/outbound/web-engage/](https://www.google.com/url?q=https://api.msg91.com/api/v5/whatsapp/outbound/web-engage/&sa=D&source=editors&ust=1716271872770339&usg=AOvVaw2sRCJYYcjjGPICcjxasu-V)  

![Kb17162861483706464.](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119198877_Kb17162861483706464.webp)

6\. Set Request Type: Choose Send personalization variables.  

7. Add Custom Headers:   
Authkey: Enter your MSG91 authkey.  
Accept: Set to “application/json”.  
Content-type: Set to “application/json”.  

8\. **Configuring the Webhook for Fetching Delivery Events**  

View Webhook URL in WebEngage:  

In the WebEngage dashboard, navigate to Data Platforms > Integrations > Configure WhatsApp.  
Click on the three dots next to your configured WhatsApp integration and select View Webhook URL.  
Copy the displayed URL.  

**Add Webhook URL in MSG91**:  

**Login to your MSG91 account.**  
Navigate to Whatsapp > Webhook (New)» Click on Right Top button of **Create Webhook » Select Template » Select WebEngage**.  

Add the copied WebEngage webhook URL in the specified field.  

![Kb17162862925578595.](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119199175_Kb17162862925578595.webp)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/b077545f-e018-434c-ade9-fcb878a016e8_image.webp)

After Adding the Webhook URL, Click on Headers. In “Key” type “**Authorization”** and in Value add the “**WebEngage DSN Key**” and click on Create.

To Get “WebEngage DSN Key” please connect with WebEngage Team/Account Manager. and add that in the **Headers** section of Create Webhook.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/d1907882-7df2-4da5-9a12-fe166ec6cff6_image.webp)

The correct format to put the DSN Key in the header is:-  

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7_SCipOvgrrC/9e941934-c2af-4963-af4e-17fac51b46f8_file \(36\) \(1\).webp>)

3.  Summary

    By following these steps, you will successfully integrate WebEngage with WhatsApp using MSG91's WSP Private Connector. This setup allows you to send personalized messages and track delivery events efficiently. Ensure that all configurations are accurately filled in to avoid any issues with the integration.

4.  Fill in the Configuration Details:   
    Configuration Name: Enter MSG91.  
    WhatsApp Business Number: Enter your WhatsApp Business number, including the country code, in the format 91XXXXXXXXXX.URL: Enter the URL [https://api.msg91.com/api/v5/whatsapp/outbound/web-engage/](https://api.msg91.com/api/v5/whatsapp/outbound/web-engage/)  

    ![Kb17162861483706464.](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/Cij3XUxjSHgr/1770119198877_Kb17162861483706464.webp)

5.  Set Request Type: Choose Send personalization variables.  

6.   Add Custom Headers:   
    Authkey: Enter your MSG91 authkey.  
    Accept: Set to “application/json”.  
    Content-type: Set to “application/json”.  

    **Summary**

By following these steps, you will successfully integrate WebEngage with WhatsApp using MSG91's WSP Private Connector. This setup allows you to send personalized messages and track delivery events efficiently. Ensure that all configurations are accurately filled in to avoid any issues with the integration.

Please feel free to connect [support@msg91.com](mailto:support@msg91.com) for any further concerns and queries. Best Wishes!
