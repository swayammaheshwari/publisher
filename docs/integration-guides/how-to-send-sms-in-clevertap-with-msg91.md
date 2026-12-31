---
source: "msg91-help"
title: "How to send SMS in Clevertap with MSG91"
description: "Send SMS in Clevertap with MSG91. Automate campaigns, track delivery, and engage customers reliably for higher engagement and ROI."
---

1.  CleverTap Settings>Channels>SMS

2.  Please choose a generic SMS connector.

3.  Give it any nickname

4.  Change request type from GET to POST

5.  Add this URL in “HTTP Endpoint” -  [https://api.msg91.com/api/v2/sendsms?pluginsource=11](https://api.msg91.com/api/v2/sendsms)

In Headers, please add this -  

authkey

INPUT\_AUTHKEY

content-type

application/json

accept

application/json

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/dLDkX7c_pRks/1770118848232_image_1770118848181.webp)

This is how it looks in CleverTap 👆

Parameters - 

1.  Choose “Type” as JSON

Add this payload as it is and add your Sender ID/Header.

**{**

**"sender":"INPUT\_YOUR\_HEADER",**

**"route":"4",**

**"DLT\_TE\_ID" :"$$TemplateID",**

**"campaign":"$$CampaignID",**

**"sms":\[**

**{**

**"message":"$$Body",**

**"to":\["$$To"\],**

**"CRQID":"$$MessageID"**

**}**

**\]**

**}**

3.  Enable the “Batch” checkbox and mention “sms” in Parameter Name and “500” in number of times, it should look something like this 👇.

4.  Now copy the Delivery Report Callback URL of SMS Connector from CleverTap Panel.

![Screenshot 2025-04-29 at 2.06.35 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/NKASdumiX1PD/25f08a8c-0156-41ba-9b77-f38ec3cee596_Screenshot 2025-04-29 at 2.06.35 PM.png>)

5.  Paste the url in MSG91 SMS Webhook’s Delivery report section and change the Version to **V4** and save it.

![Screenshot 2025-04-29 at 12.34.16 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/NKASdumiX1PD/f940d66b-ee6b-4b5c-b5f6-79c0f1c1f339_Screenshot 2025-04-29 at 12.34.16 PM.png>)

MSG91 »» SMS »» Webhook »» Delivery Report »» Paste the copied URL in Box »» Select the Version to **V4 »»** Click on **Save** button**.**

### **Contributors**

This section was prepared **Partners Team:**  [plugin@msg91.com](mailto:plugin@msg91.com):

*   Hardik Menghani

*   Tahir Khan
