---
source: "msg91-help"
title: "Conversation routing error in Whatsapp"
description: "Learn why Error 131070 occurs when sending non-template messages without owning a WhatsApp conversation, including idle conversations, template handling, and transfer options, with related API notes."
---

**Error 131070 – Conversation Routing Ownership Issue**

This error occurs when your integration tries to send a non-template message (such as an interactive list) without owning the WhatsApp conversation.

When Conversation Routing is enabled, only the assigned conversation owner can send non-template messages. This error can occur in the following situations:

* **Idle conversation:** The customer has not messaged in the last 24 hours, or the conversation was released.

* **Template sent without a reply:** Sending a template does not automatically give your integration ownership.

* **Another responder owns the conversation:** Another app or integration currently controls it.

**How to resolve this:**

1. Wait for an inbound customer message to be routed to your integration before sending an interactive list.

2. If your integration releases a conversation, send any follow-up messages before releasing it.

3. Ask the current owner to transfer conversation control to your integration.

4. Alternatively, the business can designate Haptik as its escalation partner, subject to accepting Meta's required terms.

**Important:** Meta does not provide an API to directly check the current conversation owner. You can use inbound message and `messaging_handovers` webhooks to track ownership changes. The Routing Roles API can help verify the roles configured for each phone number.

For more details, refer to [Meta's Conversation Routing Documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/conversation-routing/thread-control/?utm_source=chatgpt.com).\
\
It should be like this -

![image - 2026-11-26T221208.588.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/aAD0cxrKhwCo/1fe1cbdb-88de-4f59-b69c-af8c4057fca2_image - 2026-11-26T221208.588.webp>)
