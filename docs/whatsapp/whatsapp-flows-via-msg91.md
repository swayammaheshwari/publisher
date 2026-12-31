---
source: "msg91-help"
title: "Send WhatsApp Flows via MSG91"
description: "Send WhatsApp flows via MSG91. Automate sequences, personalize messaging, and engage customers efficiently across campaigns today."
---

**What is WhatsApp Flow**

WhatsApp Flow is an interactive form or mini-journey within WhatsApp that helps users complete tasks like filling out details, selecting options, or making bookings — without leaving the chat.\
Example: *A user clicks “Order Now” on a WhatsApp message, selects items, adds an address, and confirms — all within a guided flow inside WhatsApp.*

![Screenshot 2025-07-14 at 2.08.10 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/SAe-dMWUtbbb/f6cb6c54-03e3-45ae-a169-634c3fa6e672_Screenshot%202025-07-14%20at%202.08.10%E2%80%AFPM.png)

How you can send through MSG91’s WhatsApp:

1. You have to create the WhatsApp Flow in your Meta Business Manager:

Login to <https://business.facebook.com/>

1. Business Settings > WhatsApp Accounts

2. Select the WABA in which your WhatsApp number is added in MSG91

3. Click on the WhatsApp Manager

4. Manage Template > Create Template > Select **Flow** in Marketing.

![Screenshot 2025-07-14 at 2.18.13 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/SAe-dMWUtbbb/0e7b8745-13ae-4b2d-b377-cda271200675_Screenshot%202025-07-14%20at%202.18.13%E2%80%AFPM.png)

6. Fill out the details and Submit for Review.

Once the template is approved, Just go to MSG91 panel> WhatsApp >\
Templates > Click on the **Sync Template** at the right corner.

Now the template is connected with MSG91.\
**AND do not forget to enable the click count on MSG91; if it is not turned on, the flow will not work**

**Send the WhatsApp Flow templates (API only):**

To know how to send a Flow via API use this link: <https://docs.msg91.com/whatsapp/template-bulk>

Just pass the Whatsapp flow name under the template paramter, in the same way you pass the name of any Whatsapp template:

"template": {

"name": "template-name",

"language": {

"code": "language-code",

"policy": "deterministic"

}

**Sample:**

"template": {

"name": "surveyflow",

"language": {

"code": "en",

"policy": "deterministic"

}

API Doc: <https://docs.msg91.com/whatsapp/template-bulk>
