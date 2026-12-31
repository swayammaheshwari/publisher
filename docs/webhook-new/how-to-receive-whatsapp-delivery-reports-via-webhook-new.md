---
source: "msg91-help"
title: "How to Receive WhatsApp Delivery Reports via Webhook (New)"
description: "Receive WhatsApp delivery reports via Webhook (New) in MSG91. Track delivery, engagement, and campaign performance reliably for optimized messaging."
---

Please follow the steps below to configure the Webhook to receive real-time delivery reports (logs) on your Webhook (callback URL).

1. Go to **MSG91 Dashboard** » **WhatsApp** » Click on **Webhook (New)** » Click on **Create Webhook**.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LN9x-Qria7En/1770118765675_image_1770118765608.webp)

**2. Configure Your Webhook.**

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LN9x-Qria7En/1770118765794_image_1770118765732.webp)

**Step 1: Give your webhook a name for easy identification.**

**Step 2: Select WhatsApp Service & Event Type**

**For Outbound**

**On Outbound Request Received:** Triggers when an outbound message request is sent from your account. Includes "Sent" status logs, but does not share any data on delivery/failure status.

**On Outbound Report Received:** Sends real-time delivery reports, including delivery status (Sent, Failed, Delivered, and Read) and other details for the outbound messages.

**On Number/Template Event Received:**

Get real-time updates for WhatsApp number status and template approvals/rejections.

**For Inbound**

**On Inbound Request Received:** Triggers when an inbound message request is submitted.

**On Inbound Report Received:** Triggers when an inbound message request is successfully delivered.\
\
**On API Failed Events:**

View detailed failure logs in the WhatsApp Webhook section whenever a WhatsApp message fails due to an API request or processing error.

**On Delivered Event:**\
This event is triggered when a WhatsApp message is successfully delivered to the recipient’s device.\
\
**On Failed Event:**

This event is triggered when a WhatsApp message fails to be delivered.\
\
**On Flow Request Received:**

This event is triggered when a user initiates or submits a WhatsApp Flow.

**On Payment Report Received:**

This event is triggered when a payment-related status is received for a WhatsApp payment-enabled flow.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/LN9x-Qria7En/e628c827-158a-4393-9484-3d6199ae5968_Screenshot%202026-02-06%20at%2012.50.55%20PM.webp)

**On Read Event:**

This event is triggered when the recipient opens and reads the WhatsApp message.\
\
**On Send Event:**

This event is triggered when a WhatsApp message is successfully submitted from MSG91 to Meta for delivery.\
\
**On URL Click Event:**

This event is triggered when a user clicks on a URL present in the WhatsApp message.

**Step 3: Enter Your Webhook (Callback) URL**

* When you send bulk WhatsApp messages, the webhook will still send one log (payload) per recipient number. This means for each mobile number, you will receive a separate webhook event, even if all messages are sent in a single batch.

* The value of a few parameters ( such as messages, content, button etc)  is a stringified JSON array so make sure your Webhook is capable of receiving such data.

**Step 4: The content type will be** **JSON. Make sure your endpoint can parse JSON data.**

**Step 5. Customize Parameters**

Include only the fields that you want to receive on your Webhook. Below is the sample payload, which has all the parameters; you can remove the parameters that are not of your use.

Sample payload for Outbound messages with all the available parameters.

{

              "crqid": "{{crqid}}",

              "companyId": "{{companyId}}",

              "requestedAt": "{{requestedAt}}",

              "customerNumber": "{{customerNumber}}",

              "content": "{{content}}",

              "requestId": "{{requestId}}",

              "reason": "{{reason}}",

              "eventName": "{{eventName}}",

              "uuid": "{{uuid}}",

              "integratedNumber": "{{integratedNumber}}",

              "direction": "{{direction}}",

              "templateName": "{{templateName}}",

              "campaignName": "{{campaignName}}",

              "campaignRequestId": "{{campaignRequestId}}",

              "templateLanguage": "{{templateLanguage}}",

              "accountManagerEmailId": "{{accountManagerEmailId}}",

              "oneApiRequestId": "{{oneApiRequestId}}",

              "emailId": "{{emailId}}",

              "conversationExpTimestamp": "{{conversationExpTimestamp}}",

              "moengageMsgId": "{{moengageMsgId}}",

              "webengageMsgId": "{{webengageMsgId}}",

              "clevertapMsgId": "{{clevertapMsgId}}",

              "pluginsource": "{{pluginsource}}",

              "contentType": "{{contentType}}",

              "text": "{{text}}",

              "orders": "{{orders}}",

              "ts": "{{ts}}"

 }

Sample payload for Inbound messages with all the available parameters:

{

              "crqid": "{{crqid}}",

              "companyId": "{{companyId}}",

              "requestedAt": "{{requestedAt}}",

              "customerNumber": "{{customerNumber}}",

              "requestId": "{{requestId}}",

              "reason": "{{reason}}",

              "eventName": "{{eventName}}",

              "uuid": "{{uuid}}",

              "integratedNumber": "{{integratedNumber}}",

              "templateName": "{{templateName}}",

              "templateLanguage": "{{templateLanguage}}",

              "replyMsgId": "{{replyMsgId}}",

              "conversationExpTimestamp": "{{conversationExpTimestamp}}",

              "pluginsource": "{{pluginsource}}",

              "customerName": "{{customerName}}",

              "contentType": "{{contentType}}",

              "text": "{{text}}",

              "latitude": "{{latitude}}",

              "longitude": "{{longitude}}",

              "caption": "{{caption}}",

              "filename": "{{filename}}",

              "url": "{{url}}",

              "button": "{{button}}",

              "contacts": "{{contacts}}",

              "reaction": "{{reaction}}",

              "interactive": "{{interactive}}",

              "orders": "{{orders}}",

              "messages": "{{messages}}",

              "ts": "{{ts}}"

}

**Description of the parameters:**

* **requestId**\
  Unique ID generated for each message request.\
  Example: "requestId": "87b3c7e4d9914fffa8ccb85ca13e6c8e"

* **customerNumber**\
  User’s mobile number.\
  Example: "customerNumber": "91774884090"

* **eventName**\
  Message status – Sent / Delivered / Failed / Read.\
  Example: "eventName": "delivered"

* **content**\
  Content of the message.

  * Inbound: You will receive the complete message text.\
    Example: "content": "{\"text\":\"Hi, I have a query\"}"

  * Outbound: You will receive the data you passed in the variables.\
    Example: "content": "{\"header_1\":{\"type\":\"document\",\"document\":{\"link\":\"[https://files.msg91.com/377775/nronwttaaa\",\"filename\":\"Test1\"}},\"body_1\":{\"type\":\"text\",\"text\":\"Test2\"},\"body_2\":{\"type\":\"text\",\"text\":\"Test3\"},\"body_3\":{\"type\":\"text\",\"text\":\"Test4\](https://files.msg91.com/377775/nronwttaaa\\",\\"filename\\":\\"Test1\\"}},\\"body_1\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test2\\"},\\"body_2\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test3\\"},\\"body_3\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test4\\"})["}](https://files.msg91.com/377775/nronwttaaa\\",\\"filename\\":\\"Test1\\"}},\\"body_1\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test2\\"},\\"body_2\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test3\\"},\\"body_3\\":{\\"type\\":\\"text\\",\\"text\\":\\"Test4\\"})}"

* **reason**\
  If a message fails, this field shows the reason including error code and description.\
  Example: "reason": "131049: This message was not delivered to maintain healthy ecosystem engagement."

* **button**\
  Response text for quick reply buttons.\
  Example: "button": "{\"payload\":\"Stop\",\"text\":\"Stop\"}"

* **integratedNumber**\
  Your integrated WhatsApp business number.\
  Example: "integratedNumber": "919XXXXXXXXX"

* **direction**\
  Message direction – 1 for Outbound, 0 for Inbound.\
  Example: "direction": "0"

* **templateName**\
  Name of the WhatsApp message template used.\
  Example: "templateName": "order_status"

* **crqid**\
  A custom parameter you can pass in the API payload. You will receive the same value in the webhook.\
  Example: "crqid": "Inactive_users"

* **companyId**\
  Unique ID of your company for identifying your MSG91 account.\
  Example: "companyId": "384905"

* **requestedAt**\
  Timestamp of when the message request was initiated from your end.\
  Example: "requestedAt": "2025-07-08 08:20:26.259000"

* **uuid**\
  Unique ID for every message generated by Meta.\
  Example: "uuid": "wamid.HBgMOTE3NzQ4ODQ3OTkwFQIAERgSMEE4MjFCNkI5QkU4RTY5NEM5AA=="

* **campaignName**\
  Name of your campaign if sent via MSG91’s Campaign service.\
  Example: "campaignName": "jul8test1"

* **campaignRequestId**\
  Unique request ID of your campaign.\
  Example: "campaignRequestId": "1751960463_0b863cfb12a2293657f1f46ebf1cc546"

* **templateLanguage**\
  Language of your WhatsApp template.\
  Example: "templateLanguage": "en_US"

* **accountManagerEmailId**\
  Email ID of your MSG91 account manager.\
  Example: "accountManagerEmailId": "<support@msg91.com>"

* **customerName**\
  Name of the customer who has sent the message.\
  Example: "customerName": "Manas”

* **replyMsgId**\
  Unique WhatsApp message ID of the template the user replied to or interacted with.\
  Example: "replyMsgId": "wamid.HBgMOTE3NzQ4ODQ3OTkwFQIAERgSRUJGN0JCOTBBMUY5RUJGMEY3AA=="

* **contentType**\
  Type of content received in inbound messages – text, image, interactive, etc.

* **contacts**\
  Contact details of the user stored in your Segmento phonebook.\
  Example: "contacts": "[{\"profile\":{\"name\":\"Manas\"},\"wa_id\":\"91774884730\"}]"

* **text**\
  Exact text of the message received on your number.\
  Example: "text": "Contact store"

* **latitude**\
  Latitude of the location shared in an inbound message.\
  Example: "latitude": "22.7252947"

* **longitude**\
  Longitude of the location shared in an inbound message.\
  Example: "longitude": "75.8905714"

* **filename**\
  The file name of the attachment.\
  Example: "filename": Invoice June 2025"

* **reaction**\
  The user’s reaction to your message or template.

The Emoji will be sent in **Unicode,** so please ensure your webhook is capable of receiving

such data.\
Example: "reaction": "👍🏻"

* **emailId**\
  Registered email ID of your MSG91 account\
  Example: “emailId": "<abc@email.com>"

* **ts**\
  The timestamp and date when the status of your message was updated.\
  Example: "ts": “2025-08-25T15:14:48+05:30"

* **oneApiRequestId**\
  Request ID if you sent it via One API.

* **webengageMsgId**\
  Unique ID of the message if the message was sent via WebEngage

* **clevertapMsgId**\
  Unique ID of the message if the message was sent via Clevertap.

* **moengageMsgId:**\
  Unique ID of the message if the message was sent via MoEngage.

**Sample Webhook payload of an Outbound message:**

{

  "crqid": "",

  "companyId": "384905",

  "requestedAt": "2025-08-25T15:14:43+05:30",

  "customerNumber": "919XXXXXXXXX",

  "content": "{\"body_1\":{\"type\":\"text\",\"text\":\"1234\"},\"button_1\":{\"subtype\":\"url\",\"type\":\"text\",\"text\":\"copycode\"}}",

  "requestId": "df09f35ace6b45b8b38768265774a5fb",

  "reason": "",

  "eventName": "delivered",

  "uuid": "wamid.HBgMOTE3OTc0NTY1MzY5FQIAERgSNjM5OTVDRUFGNjY2NkU5REEyAA==",

  "integratedNumber": "919XXXXXXXXX",

  "direction": "1",

  "templateName": "urlshort",

  "campaignName": "",

  "campaignRequestId": "",

  "templateLanguage": "en",

  "accountManagerEmailId": "<support@msg91.com>",

  "oneApiRequestId": "",

  "emailId": "<user@example.com>",

  "conversationExpTimestamp": "",

  "moengageMsgId": "",

  "webengageMsgId": "",

  "clevertapMsgId": "",

  "pluginsource": "",

  "contentType": "",

  "text": "",

  "orders": "",

  "ts": "2025-08-25T15:14:48+05:30"

}

**Sample Webhook payload for an Inbound message:**

{

  "crqid": "",

  "companyId": "384905",

  "requestedAt": "2025-08-25T15:25:55+05:30",

  "customerNumber": "919XXXXXXXXX",

  "requestId": "",

  "reason": "",

  "eventName": "delivered",

  "uuid": "wamid.HBgMOTE3NzQ4ODQ3OTkwFQIAEhggNkM2QjRBOTcxMkFGMTNDOERBMUY4MTI4RUY0MDQ2MzkA_hello",

  "integratedNumber": "919XXXXXXXXX",

  "templateName": "",

  "templateLanguage": "",

  "replyMsgId": "",

  "conversationExpTimestamp": "",

  "pluginsource": "",

  "customerName": "Manas",

  "contentType": "text",

  "text": "Hi",

  "latitude": "",

  "longitude": "",

  "caption": "",

  "filename": "",

  "url": "",

  "button": "",

  "contacts": "[{\"profile\":{\"name\":\"Manas\"},\"wa_id\":\"919XXXXXXXXX\"}]",

  "reaction": "",

  "interactive": "",

  "orders": "",

  "messages": "[{\"from\":\"917748847XXX\",\"id\":\"wamid.HBgMOTE3NzQ4ODQ3OTkwFQIAEhggNkM2QjRBOTcxMkFGMTNDOERBMUY4MTI4RUY0MDQ2MzkA\",\"timestamp\":\"1756115753\",\"text\":{\"body\":\"Hi\"},\"type\":\"text\"}]",

  "ts": "2025-08-25T15:25:55+05:30"

}

**You can also add the Headers in the key-value pairs, and then we will send all the reports including these Headers:**

![Headers In Webhook.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/LN9x-Qria7En/69ecc484-fffd-42bb-bc31-1c15a8bab0ed_Headers%20In%20Webhook.png)

**Step 6: Click Create to save your webhook configuration.**

**Auto Pause Feature:**

We have an auto-pause feature in webhook. If the configured webhook URL returns a 4XX response (except 429), the webhook will be automatically paused.

For 5XX errors, 429 responses, or other temporary failures, we have a retry mechanism in place. These requests are eligible for retry, and a maximum of 5 retry attempts will be made.

Still have questions?

Feel free to reach us at +91 731 691 4364 via call or WhatsApp.

Note:-\
As per Meta guidelines, inbound webhook media URLs remain available and accessible for **30 days only**.\
If you try to access the media URL after 30 days, you will receive an error message stating “media not found.”

Please ensure that you save the media data at your backend within the 30-day period.

**Note: Handling Duplicate Webhook Events**

> **Note:** Receiving multiple webhook events for the same submission is **expected behavior** in certain scenarios. Meta may send multiple webhook events for the same submission, and our platform forwards these events accordingly.\
> To prevent duplicate processing, it is recommended to implement a **duplicate check** at your webhook endpoint. Your application should process only one webhook received for a specific event and **WAMID**, and ignore any subsequent webhook with the same combination.\
> **Example:** If you receive a **failed** event for **WAMID: XYZ123** and, a few minutes later, receive another **failed** event for the same WAMID (XYZ123), the subsequent webhook can safely be ignored.\
> Implementing this duplicate-check mechanism helps prevent **duplicate SMS fallback submissions** and avoids unnecessary consumption of **SMS credits**.

#### Add conditions on the Webhook:

Conditions help to fire the webhook when the specific condition is met.

When adding a new condition, based on the selected event, you can set the field, condition, and value.

![Screenshot 2026-12-04 4.32.20 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/LN9x-Qria7En/4e9c3906-452c-4e13-a110-fcc23bd44246_Screenshot 2026-12-04 4.32.20 PM.webp>)

**WhatsApp Business App (Coexistence) Webhook Notifications**

If you are using the WhatsApp Business App with the Coexistence feature, any inbound message received or outbound message sent directly through the WhatsApp Business App will trigger the corresponding webhook event on MSG91.\
\
MSG91 will forward both inbound and outbound webhook events to the callback URL configured in your account, based on the event types enabled in your Webhook settings.\
\
This allows you to receive webhook notifications for messages exchanged through the WhatsApp Business App, just as you do for messages handled through the MSG91 platform.
