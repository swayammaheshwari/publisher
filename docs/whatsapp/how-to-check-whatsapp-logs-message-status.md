---
source: "msg91-help"
title: "How to check WhatsApp Logs / Message Status"
description: "Check failed logs for WhatsApp messages using MSG91. Monitor delivery issues, troubleshoot errors, and ensure reliable messaging efficiently."
---

After logging in to your MSG91 dashboard, please navigate to the WhatsApp micro-service.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/87c4ef6e-01c9-4903-bc67-f26be83329aa_image.webp)

Navigate to the **Logs** option to check the status of the WhatsApp messages.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/71a3dff3-fc91-49a2-8a57-ae95b130f19b_image.webp)

We have now started displaying the log status as “**Failed by Meta**.” When you click on this status error **(Failed by Meta)**, you will see the detailed failure description.

Example: 131049 – This message was not delivered to maintain a healthy ecosystem engagement

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/96f5bf65-f751-46ac-bbcb-5c6171fe5a7b_image.webp)

You can also checked the custom logs by using the filter option.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/c749552a-e322-422a-b67d-4c89e20e4ca2_image.webp)

You can add the custom filter and the customer number directly and check the logs.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/b615d032-5800-45e0-9b76-b1380f0e593a_image.webp)

Note: We are now providing both delivered and failed logs within the same logs section.

**WhatsApp Message Statuses Explained**

The following statuses help you understand the current state of your WhatsApp messages on the MSG91 platform.

Status

Description

**Submitted**

The message has been successfully accepted by the MSG91 server and forwarded to Meta for delivery. At this stage, no acknowledgement has yet been received from Meta.

**Sent**

The message has been accepted by Meta, and an acknowledgement has been received confirming that Meta has accepted the message for further processing.

**Delivered**

The message has been successfully delivered by Meta to the recipient's device. However, it has either not been read yet, or the recipient has disabled read receipts.

**Read**

The message has been successfully delivered and the recipient has read it.

**Failed by Meta**

The message was forwarded to Meta by MSG91, but Meta rejected the request. You can review the associated Meta error code in the logs to determine the exact reason for the failure.

**Failed**

The message was rejected by the MSG91 server before it could be forwarded to Meta. The corresponding error in the logs will indicate the reason for the rejection.

**Hold**

The message failed at Meta due to retryable error codes such as **131049** or **131026**. If the [**Retry Failed Messages**](/docs/whatsapp/auto--disable-feature-in-whatsapp-template-) feature is enabled, the message is automatically queued for a retry, which is generally attempted the next day at around **7:00 AM**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/PYm0cwA-ReI7/58d8102d-f4d0-4067-bad7-e4668c25b1fb_image.webp)

**WhatsApp Template Preview in Logs** – Now you can View message template previews directly in logs for easier tracking and debugging.

Happy WhatsApping!!:)
