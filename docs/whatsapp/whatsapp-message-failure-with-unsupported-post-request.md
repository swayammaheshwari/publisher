---
source: "msg91-help"
title: "WhatsApp message failure with  Unsupported post request?"
description: "Resolve WhatsApp message failures caused by unsupported post requests with MSG91. Troubleshoot errors, ensure delivery, and maintain messaging continuity."
---

If your WhatsApp message is failing with the error Unsupported post request. Object with ID 'XXXXXXX' does not exist, cannot be loaded due to missing permissions, or does not support this operation.\
\
**Error**: **Unsupported get request. object with id '932xxxxxxxx45417' does not exist, cannot be loaded due to missing permissions, or does not support this operation. please read the graph api documentation at**

<https://developers.facebook.com/docs/graph-api>

**Invalid or Deleted Object ID:**

The ID (XXXX) may not correspond to a valid WhatsApp Business Account (WABA), phone number, or template.

It may have been deleted or never existed.

**Permission Issues:**

Your access token may not have permission to access the resource.

You might be using a user token instead of a system user or business token.

Missing roles (e.g., WhatsApp Manager) on the business account.

**Business Verification Not Complete:**

Your business may not have completed Facebook Business Verification.

Or the phone number may not yet be connected to a verified WhatsApp Business account.

**Removed Partner:**

If you have removed the partner from Meta, then we do not have access to the WABA; this error occurs. Please log in to the Meta business account and navigate to

1. Settings

2. Whatsapp Accounts

3. Select the WhatsApp account

4. Check the payment method. It should have a **Credit line** of **Jio Haptik Technologies Limited,** same as mentioned in the below screenshot.

5. In order to resolve this (Either One of the following is applicable)

- If you removed the partner, in that case you need to do the onboarding process again to start the services and drop an email to us at <support@msg91.com> will ask our vendor to configure the Webhook again at their end.\
\
- Else, you can add the partner ID as required and drop an email to us at <support@msg91.com> will ask our vendor to configure the Webhook again at their end.\
\
Haptik partner ID: 928974617157828 { Full Access }\
MSG91 partner ID: 459738721109385 { Partial Access }
