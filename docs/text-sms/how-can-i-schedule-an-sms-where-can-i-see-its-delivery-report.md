---
source: "msg91-help"
title: "How can I schedule an SMS? Where can I see its delivery report?"
description: "Schedule SMS in MSG91 and view delivery reports. Plan campaigns, automate sends, and monitor performance reliably for all recipients."
---

### Scheduled SMS

You can follow these steps to schedule the SMS:  

1.  **Compose your message** by the regular method by clicking on SMS<[Send SMS or Send Custom SMS](/docs/text-sms/how-can-i-send-personalized-custom-sms).  

2.  After composing your message **click on the Schedule SMS button**.  

    ![Screenshot 2022-08-1](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/ZAaZsTL1Ca6F/1770118982138_Screenshot_2022-08-12_at_112028_AM1660283483250854.webp)

3.  **Select the Date, Hour & Minute** according to which you wish to schedule your SMS.

    ![Screenshot%202022-08](https://phone91.com/static/msg91/Screenshot%202022-08-12%20at%20112519%20AM1660283761563932.png)

4.  **Click on Schedule-** The balance required to deliver these SMS will be deducted at the same time.  

5.  Your message will be delivered on the scheduled date and time.  

### Delivery Report of Scheduled SMS

You can find the delivery reports of your scheduled SMS under check **SMS** section > **Logs** & checkmark the option "show schedule SMS". If you cancel the Scheduled SMS the credits will be refunded to your account instantly. You can also send that message before the scheduled time by clicking on the Send Now button.

![Screenshot 2022-08-1](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/ZAaZsTL1Ca6F/1770118982149_Screenshot_2022-08-12_at_113643_AM1660284458564305.webp)

For sending it via API please pass the parameter as “schtime”: “YYYY-MM-DD HH:MM:SS“ schtimeschtime

**NOTE: If sent without a country code, submission and deduction depend on the detected country based on the starting number: For, 91xxxxxxxxxx, etc**
