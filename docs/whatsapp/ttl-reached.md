---
source: "msg91-help"
title: "TTL Reached Error in WhatsApp"
description: "Learn why WhatsApp messages fail when their TTL expires, how to resolve the error, and how to customize a template’s TTL in your MSG91 dashboard."
---

### Overview

The **TTL (Time to Live) Reached** error occurs when a WhatsApp message cannot be delivered to the recipient within its configured validity period.

WhatsApp attempts to deliver an undelivered message during this period. If the recipient remains unreachable until the TTL expires, WhatsApp stops attempting delivery and the message is marked as failed.

### Error Details

| Field             | Details                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------- |
| Error Category    | TTL reached                                                                                 |
| Error Description | Message failed to deliver because the TTL expired before it could be delivered to the user. |

### Why Does This Error Occur?

This error generally occurs when WhatsApp cannot deliver a message to the recipient before its validity period expires.

Some possible situations include:

* The recipient's phone is switched off or unavailable.

* The recipient does not have an active internet connection.

* The recipient remains offline throughout the message's validity period.

* The configured TTL is too short for the recipient to receive the message.

### How to Resolve the TTL Reached Error?

If you encounter this error frequently, follow the steps below:

**1. Check the Recipient's Availability**

Ask the recipient to:

* Ensure their phone is switched on.

* Check their internet connection.

* Make sure their WhatsApp account is active and accessible.

**2. Review the TTL Configuration**

If you have configured a custom TTL for your WhatsApp template, review its validity period.

* Check whether the configured TTL is sufficient for your use case.

* If the TTL is too short, consider increasing it within the supported limits.

* For more information about TTL customization and supported values, refer to our [Time-to-Live (TTL) configuration guide](/docs/whatsapp/time-to-live-ttl-for-whatsapp-templates-customization-defaults-and-compatibility).

**3. Trigger a New Message**

Once the recipient is available and has a stable internet connection, trigger a new message.

Please note that an already expired message cannot be delivered again. A fresh message needs to be triggered.

**Note:** Increasing the TTL gives WhatsApp a longer delivery window to attempt message delivery. However, it does not guarantee successful delivery if the recipient remains unavailable.

### How to Customize TTL for a WhatsApp Template

If you frequently encounter the TTL Reached error, you can review and customize the TTL value for your WhatsApp template from your MSG91 dashboard.

Follow these steps:

**Step 1: Open WhatsApp Templates**

Log in to your MSG91 dashboard and navigate to **WhatsApp → Templates**.

![Screenshot 2026-12-29 at 10.13.23 AM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/r-ufXQRYJiOi/ad8e1e5e-da1a-46ab-9976-0eea2d889028_Screenshot 2026-12-29 at 10.13.23 AM.webp>)

**Step 2: Select the Template**

Locate the WhatsApp template for which you want to customize the TTL.

Click the **three-dot menu** under the Actions column.

![WhatsApp Templates Dashboard with Red Arrow.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/r-ufXQRYJiOi/f5af60cf-c5ff-4b5e-8d9f-cc73d8338f97_WhatsApp Templates Dashboard with Red Arrow.webp>)

**Step 3: Edit the Template**

Select **Edit** from the dropdown menu.

![WhatsApp Template Edit Tutorial.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/r-ufXQRYJiOi/440ce430-3503-4e65-90e6-5f886224f320_WhatsApp Template Edit Tutorial.webp>)

**Step 4: Customize TTL**

In the Edit Template window, you will find the **TTL (seconds)** field near the template name and category.

Enter your preferred TTL value (in seconds), according to your use case and the supported limits.

![TTL Settings Highlighted in Template Editor.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/r-ufXQRYJiOi/9dfae5ae-e1e7-4d5c-a3cb-cabedc73268b_TTL Settings Highlighted in Template Editor.webp>)

**Step 5: Save Your Changes**

After entering the desired TTL value, click **Save** to save your changes.

**Note:** Messages that fail due to a TTL (Time-to-Live) error are **chargeable**. Charges will apply even if the message is not successfully delivered.
