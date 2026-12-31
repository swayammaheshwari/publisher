---
source: "msg91-help"
title: "WhatsApp Voice Calling and Chatbot — Overview"
description: "Get started with WhatsApp voice calling and chatbot via MSG91. Automate responses, manage calls, and improve user engagement efficiently."
---

**Conversations Just Got Real — Introducing WhatsApp Voice by MSG91**\
\
WhatsApp Voice Calling allows customers to place voice calls directly from their WhatsApp chat window and agents receive these calls inside the Hello Application (Dashboard) .\
\
**Prerequisites to Enable WhatsApp Voice Calling**\
**To activate WhatsApp Voice Calling on MSG91, ensure the following:**

#### **1. WhatsApp Number Must Be Active on MSG91**

* Your number must be onboarded on MSG91’s WhatsApp. This feature is only available for the business number which is in use with Cloud API (not the WhatsApp Business app)

* Your WhatsApp number should have a minimum messaging limit of 2,000 messages/day.

* **Setup guide:**[ ](/docs/whatsapp/how-to-begin-with-whatsapp)</docs/whatsapp/how-to-begin-with-whatsapp>

#### **2. Customer Must Send the First Message**

* The call option appears only after a customer messages your WhatsApp number.

* This prevents unsolicited calls and ensures customer-initiated communication.

## **How to Enable the WhatsApp Voice Call Feature via Dashboard&#xA0;**

This guide explains how to enable and configure the WhatsApp Voice Call feature through the MSG91 Dashboard.\
\
**Please Note: If your number is onboarded under WhatsApp Coexistence, then the Call Settings toggle will not be enabled by default.**\
\
**Steps to Enable WhatsApp Voice Call Feature via Dashboard**\
\
**Step 1: Log in**

* Log in to your MSG91 Dashboard:[ ](https://control.msg91.com)<https://control.msg91.com>

#### **Step 2: Open WhatsApp Microservice**

* Click on **WhatsApp Microservice**.

#### **Step 3: Go to Numbers**

* Click on **Numbers** under WhatsApp Microservice.

#### **Step 4: Enable Call Settings**

* Find the number for which you want to activate voice calling.

* Turn on the toggle next to **Call Settings**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/c1121eee-65a1-47ca-ae90-e78450bfe5aa_pasted-image-0.webp)

**2. Configure Call Settings**

#### **Step 1: Open Call Settings**

* Scroll sideways and Click on the **three dots (⋮)** next to your WhatsApp number.

* Click on **Call Settings**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/631289d2-e26c-44a5-959e-32d3de0d4909_pasted-image-1.webp)

**Step 2: Set Up Call Settings**

* A configuration window will appear.

* Enter or update the following based on your requirements:

  * **Call Icon Visibility:&#x20;**&#x43;ontrols when the call icon should appear for your WhatsApp number.

  * **Weekly Operating Hours:&#x20;**&#x4C;ets you set the days and time ranges when calls will be allowed.

  * **Holiday Schedule:** Allows you to block calls on specific dates marked as holidays.

* Once the configuration is complete, click **Save**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/6a7c9764-486e-4400-b884-47f2487f8e5d_pasted-image-2.webp)

**Steps to Enable WhatsApp Voice Call Feature via API**

You can also enable the WhatsApp Voice Call feature in your MSG91 WhatsApp Channel using the API. Follow the steps below:\
\
**1. Refer to the Official API Documentation**

To enable and configure WhatsApp Voice Calls via API, please refer to the official MSG91 documentation:

**WhatsApp Voice Call API Documentation:** [ ](/developers/whatsapp/whatsapp-voice-call)<https://docs.msg91.com/whatsapp/whatsapp-voice-call>

This documentation explains the required API endpoint, headers, payload structure, and sample requests.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/81638c37-fb80-4fc1-aba2-4d907e9eb4af_pasted-image-3.webp)

**2. Configure Your API Request**

1. Open the API documentation link.

2. Configure the payload as shown in the documentation based on your setup requirements.

3. Enter your Auth Key under the *Header* section.\
   Click TRY to execute the API call.

### **How to Get Your MSG91 Auth Key**

**To find your Auth Key, please refer to this help documentation:&#x20;**[ ](/docs/api/where-can-i-find-my-authentication-ke)</docs/api/where-can-i-find-my-authentication-ke>

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/493d86b3-aca2-4ba0-a07d-392e9dc6c8e6_pasted-image-4.webp)

**4. After Successful Setup**

Once the API request is executed successfully, the Call option will automatically appear in your WhatsApp Microservice → Numbers section for the selected WhatsApp number.

The call button will be shown in 15 minutes on your number as shown in the picture below:

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/qRPswADoNQt6/uraFfGS4PyQW/d091a5cd-4528-4a22-a71a-99aaf519dd4a_pasted-image-5.webp)

**Note:- As of now MSG91 is not allowing the WhatsApp calling feature in Hello (Contact Centre).**

**How to Enable the WhatsApp Voice Chatbot**

**To use Voice Bot with WhatsApp Calling, follow this guide:**

Voice Bot Setup:[ ](/docs/hello-contact-center/voice-bot)</docs/hello-contact-center/voice-bot>

**Steps:**

1. Create a new Agentic AI Chatbot.

2. Enable the Voice Bot toggle (top-right).

3. In the **_Channels_** section, select your WhatsApp Number.

4. Save and publish the bot.

**Call Recordings and Transcripts of Voice Bot Conversations**

All voice calls handled by the Voice Bot are recorded and made available in the respective client's Hello ticket. Along with the call recording, the complete conversation transcript between the client and the Voice Bot is also available in the ticket for the support agent to review.

Agents can access both the call recording and the transcript directly from the Hello ticket to understand the conversation and refer to the details shared by the client.

Please refer to the attached screenshot for reference.

![Screenshot 2026-12-23 at 2.11.26 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/1K6I1eglEsAZ/4e8fd520-3d4e-4654-9363-77e9a57597ad_Screenshot 2026-12-23 at 2.11.26 PM.webp>)

**Need Assistance? We’re Here to Help**

If you face any issues during the process or need help configuring your API request, feel free to schedule a call with our WhatsApp Team:[ ](https://calendly.com/msg91-whatsapp)<https://calendly.com/msg91-whatsapp>
