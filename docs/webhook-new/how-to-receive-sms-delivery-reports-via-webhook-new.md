---
source: "msg91-help"
title: "How to Receive SMS Delivery Reports via Webhook (New)"
description: "Receive SMS delivery reports via Webhook (New) in MSG91. Track messages, monitor failures, and optimize campaigns efficiently for maximum reliability."
---

To receive delivery reports for your SMS, you can use the Webhook (New) feature on the MSG91 platform. Follow the steps below to set it up.

**1\. Log in to your MSG91 Dashboard » SMS » Webhook (New) » Click on Create Webhook.**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/a30JaWuMjM55/09041204-d3c9-4fb2-8823-92896ba5018a_image.webp)

**2\. Configure Your Webhook.**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/a30JaWuMjM55/b6111d75-59f7-4532-b5d3-561b0e5e9c34_image.webp)

**Step 1: Provide a name to your webhook.**

**Step 2: Select SMS and the event type you wish to receive:**  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/a30JaWuMjM55/96b0d9ea-81d6-495c-bbf3-191d65787e96_image.webp)

**On Request Received**: Triggers when an SMS request is sent from your account.

Provides logs, but does not include delivery status.

**On Report Received**: Provides real-time delivery reports, including success/failure status and additional details.

**Note**: To receive both event types, you must create two separate webhooks.  

**API Failed Events:** Triggered when an SMS request sent via API fails due to issues such as invalid parameters or authentication errors.

**Delivered Events:** Triggered when an SMS is successfully delivered to the end user.

**Failed Events:** Triggered when an SMS fails to be delivered due to network or operator-related issues.

**Rejected Events:** Triggered when an SMS request is rejected before processing, typically due to regulatory issues.

**On Template Event Received:** Triggered when an SMS template is approved/rejected.

**URL Click Events:** Triggered when a user clicks on a URL included in the SMS content. This helps track user engagement with your messages.

**Step 3: Enter your Webhook URL (Callback URL) where data should be sent.**

*   When you send bulk messages, the webhook will still send one log (payload) per recipient number. This means for each mobile number, you will receive a separate webhook event, even if all messages are sent in a single batch.

*   The value of a few parameters is a stringified JSON array, so make sure your Webhook is capable of receiving such data.

**Content-Type**: Only JSON is supported. Ensure your endpoint can parse JSON data in any format.

**Step 4. Customize Data Parameters**

Use **{** to add fields/ parameters you want to receive.

You can include or exclude fields as needed. Ensure parameters follow valid JSON formatting.

Below is the sample payload, which has all the fields:  

{{  
"pluginsource": "{{pluginsource}}",  
"requestedAt": "{{requestedAt}}",  
"status": "{{status}}",  
"deliveryTime": "{{deliveryTime}}",  
"telNum": "{{telNum}}",  
"credit": "{{credit}}",  
"senderId": "{{senderId}}",  
"campaignName": "{{campaignName}}",  
"route": "{{route}}",  
"campaign\_pid": "{{campaign\_pid}}",  
"clientId": "{{clientId}}",  
"userId": "{{userId}}",  
"ts": "{{ts}}",  
"CRQID": "{{CRQID}}",  
"requestId": "{{requestId}}",  
"UUID": "{{UUID}}",  
"INMSID": "{{INMSID}}",  
"DLT\_TE\_ID": "{{DLT\_TE\_ID}}",  
"eventName": "{{eventName}}",  
"event": "{{event}}",  
"failureReason": "{{failureReason}}",  
"smsLength": "{{smsLength}}",  
"upperCaseEventName": "{{upperCaseEventName}}"  
}

**Description of the parameters:**

*   **requestId**  
    Unique ID generated for each message request.  
    Example: "requestId": "686e0471d6fc0577de5d4462"

*   **telNum**  
    The user’s mobile number.  
    Example: "telNum": "91774884090"

*   **deliveryTime**  
    Timestamp indicating when the SMS was delivered.  
    Example: "deliveryTime": "2025-07-09 11:29:46"

*   **requestedAt**  
    Timestamp of when the message request was initiated from your end.  
    Example: "requestedAt": "2025-07-08 08:20:26.259000"

*   **status**  
    Message status – Sent / Delivered / Failed / Read.

0 = Sent

1 = Delivered

2 = Failed

9 = NDNC (In case of Promotional SMS only)

16 & 25 = Rejected

17 = Blocked number

20 = Country code blocked  
Example: "status": "1"

*   **credit**  
    Total charges deducted for the SMS sent.  
    Example: "credit": "0.20"

*   **senderId**  
    Sender ID used to send the SMS.  
    Example: "senderId": "txtapi

*   **campaignName**  
    Name of your campaign. It will show the Sender ID if there is no campaign name.  
    Example: "campaignName": "TXTAPI"

*   **route**  
    The route of the message through which the message was sent. 4 is for Transactional and 1 for Promotional  
    Example: "route": "4"

*   **CRQID**  
    A custom parameter you can pass in the API payload. You will receive the same value in the webhook.  
    Example: "CRQID": "Inactive\_users"  

*   DLT Template Entity ID associated with the SMS template used for sending the message.

    For an e.g.: "DLT\_TE\_ID": "13X7XXXX5X3XXXXXX17"  

    **Note**: Different CRQID values will only be received in the case of custom messages, meaning different messages for different numbers.  
    **Sample Payloads V5 or FLOW API:**

    **Input:**  
    {

    "flow\_id": "60b07XXXXXXXXXXXXXXX",

    "sender": "TESTIN",

    "recipients": \[

    {

    "mobiles": "919999999999",

    "var": "XYZ",

    "CRQID": "Beta1"

    },

    {

    "mobiles": "91888888888",

    "var": "XYZ",

    "CRQID": "Beta2"

    }

    \]

    }

    **Output:**

    data= \[{"senderId":"TESTIN", "requestId": "33666c73574c303830353738", "report": \[{"date": "2023-06-12 19:49:39", "number": "919999999999", "clientid":''12345", "CRQID": "Beta1", "status": "1", "desc" :"DELIVERED"}\], "userId": "12345", "campaignName": "API"'}\]

    data= \[{"senderId":"TESTIN", "requestId": "33666c73574c303830353738", "report": \[{"date": "2023-06-12 19:49:39", "number": "91888888888", "clientid":''12345", "CRQID": "Beta2", "status": "1", "desc" :"DELIVERED"}\], "userId": "12345", "campaignName": "API"'}\]

*   **failureReason**  
    The reason for the failure of your SMS.  
    Example: "failureReason": "Template Id not found on DLT"

*   **smsLength**  
    Number of credits deducted based on the character count of your SMS  
    Example: "smsLength": "2"

*   **campaign\_pid**  
    Unique ID generated at our end for every campaign name.  
    Example: "campaign\_pid": "63ede36abb011b34dd35800c"

*   **UUID**  
    It’s a custom parameter; whatever data you pass in the API under this field, we will deliver the same key-value pair on the webhook.  
    Example: "UUID": "Campaign\_July"

*   **clientId**  
    It’s also a custom parameter; whatever data you pass in the API under this field, the same data will be pushed to the Webhook.  
    Example: "clientId": "4343878"

*   **INMSID**  
    This parameter is for back-end tracking on our end; kindly ignore this parameter.  
    Example: "INMSID": "A1B2C3D4E5"

*   Source of the request indicating the platform or plugin from which the SMS was triggered.

    For an e.g.: "pluginsource": "shopify"  

**Sample payload of the data received on Webhook:**

{

"pluginsource": "",

"requestedAt": "2026-03-19T16:57:59+05:30",

"status": "1",

"deliveryTime": "2026-03-19T16:58:07+05:30",

"telNum": "919XXXXXXXXX",

"credit": "0.25",

"senderId": "wxxxxx",

"campaignName": "WXXXXX",

"route": "4",

"campaign\_pid": "0",

"clientId": "",

"userId": "4XXXXX",

"ts": "2026-03-19T16:58:19+05:30",

"CRQID": "0",

"requestId": "69XXXXXXXXXXXXXXXXXXXXXXX3",

"UUID": "0",

"INMSID": "0",

"DLT\_TE\_ID": "13XXXXXXXXXXXXXXXXX7",

"eventName": "delivered",

"event": "delivered",

"failureReason": "",

"smsLength": "1",

"upperCaseEventName": "DELIVERED"

}

**Headers**:

You can also add the Headers in the key-value pairs, and then we will send all the reports including these Headers. You can also filter the data on your webhook based on a Header.

![Headers.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/KuUM-lFl9DG1/a30JaWuMjM55/198ef8de-0054-42ee-b065-14578211ec10_Headers.png)

**3\. Click Create to save your Webhook configuration.**

**Please note**: Report received webhooks are not triggered for messages in a Pending status. The webhook will only be triggered once MSG91 receives the final delivery status from the operator

Still have questions?

Call or WhatsApp: +91 7316914364  
Email: [support@msg91.com](mailto:support@msg91.com)
