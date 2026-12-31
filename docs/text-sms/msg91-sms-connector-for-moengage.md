---
source: "msg91-help"
title: "How to use MSG91 SMS Connector for MoEngage:"
description: "Use MSG91 SMS Connector for MoEngage effectively. Integrate platforms, automate campaigns, and track messaging performance reliably."
---

**Introduction:** MSG91 is a leading communication platform that provides a wide range of services to businesses of all sizes. Its services include SMS, voice communication, email marketing, two-factor authentication, and more. We can configure MSG91 as a Custom Connector on the MoEngage Dashboard.

This guide will help you set MSG91 as a Custom Connector on the MoEngage dashboard.  

                                                                          **Integration** 

**Prerequisites** - Ensure you have access to the MSG91 Dashboard and have an Authkey for your MSG91 account.

If not,

**1**. **Create a New Account**: For signup click on this [**link.**](https://control.msg91.com/signup/?utm_source=moengage)

**2**. **Get Your Authkey**: Refer to this [**helpdoc**](/docs/api/where-can-i-find-my-authentication-ke) on how to create an Auth key.

*   To set up MSG91 as a Custom Connector on the MoEngage dashboard, please follow these steps:

**1**. Log in to the MoEngage dashboard.

**2**. Navigate to **Settings** **\->** **Channel** **\->** **SMS & Connectors** and click on the SMS Connector **Config tab**.

**3**. Click **+CREATE** beside the **Custom Connectors** option on the left menu to add a new connector.  

Once you click Create, a new connector named ‘**New Connector**’ gets added to the left menu. Select this newly added connector to set up your custom connector.

**_Step 1: Set the Connector_**

Field

Description

Connector Name

Write the name to identify the connector - e.g. **MSG91**

Sender Name

Write the name to identify the sender

**_Step 2: Configure the API URL_**

\- This field contains information about the URL that should be used to send an API request to the Sender. In the API URL field paste the below 

API URL- 

[https://api.msg91.com/api/sendhttp.php?authkey=value&sender=value&mobiles=value&route=value&message=value&DLT\_TE\_ID=value&response=json&pluginsource=70](https://api.msg91.com/api/sendhttp.php?authkey=value&sender=value&mobiles=value&route=value&message=value&DLT_TE_ID=value&response=json&pluginsource=70)

\- Select: **GET** as a Method

\- Here is the description of the above API URL Parameters:

Authkey

Enter your MSG91 **Authkey**

Sender

Enter your DLT-approved Header / **Sender ID**  

Mobiles

Enter the value as “Moesms\_destination” (This is the recipient or destination number on which the message will be delivered)  

Route

4 (For Transactional Messages)

1 (For Promotional Messages)

Message

Enter the value “Moesms\_message” (The message content will be passed in this field)  

DLT\_TE\_ID

Enter the value of the **DLT Template ID** as “Moesms\_dltTemplateId”

(This is only mandatory for users sending messages to Indian Numbers)  

Response

Json (For getting a response in JSON format)  

Pluginsource

70 (Fixed Value for Analytics)  

**_Step 3: Test and Save the settings_**

Click **Send Test SMS** to verify whether the configuration is correct. After a successful test, Click **Save** to save the settings.

**_Step 4: Delivery Tracking_**

Delivery tracking allows you to track the delivery status of the SMS messages sent using custom connectors. Delivery tracking will show a metric - Delivered, which helps you understand whether messages have been delivered to the user and analyze delivery failures and errors.

Copy the URL available on MoEngage Dashboard and add it on [this page](https://control.msg91.com/app/m/l/sms/webhook). Steps to configure webhooks are available [here](/docs/webhook-new/how-to-receive-sms-delivery-reports-via-webhook-new). Once done, try sending a test message and then delivery response will be visible there, then follow the mapping guide mentioned below.

**Mapping Guide**: You can either map the fields from the delivery response or map the fields manually by choosing the desired option. This mapping helps MoEngage to understand the custom connector's delivery response.  

Refer to the below image for reference:

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/9VvtAhalcQlb/bfca01d0-2d73-4663-bc3c-23898d278007_pasted-image-0.webp)

Then, Click **Save** to **Save the delivery tracking** configuration for the custom connector.
