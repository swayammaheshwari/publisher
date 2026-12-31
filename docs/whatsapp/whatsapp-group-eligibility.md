---
source: "msg91-help"
title: "WhatsApp Group eligibility"
description: "Learn how to create and manage invite-only WhatsApp Groups via the Cloud API, including eligibility requirements, key features and limitations, and a step-by-step getting started guide."
---

WhatsApp Groups API: Overview, Eligibility and Getting Started

### Overview

The WhatsApp Groups API enables businesses to create and manage WhatsApp groups programmatically using the WhatsApp Cloud API. It allows businesses to send messages, manage participants, share invitation links, and receive group-related notifications.

Unlike regular WhatsApp groups, Groups API groups are invite-only. Participants must join using an invitation link shared by the business.

### Eligibility Requirements

To use the WhatsApp Groups API, your business must meet the following requirements:

* Have an **Official Business Account (OBA)** on WhatsApp.

* Use a phone number connected to the WhatsApp Cloud API.

* Have a configured webhook server.

* Subscribe your application to the required group webhook events.

* Have the required `whatsapp_business_messaging` permission.

**Important:** The Groups API is not available for WhatsApp Business App numbers or numbers onboarded to Multi-solution Conversations, including Coexistence.

![Screenshot 2026-11-09 4.59.38 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/tX73bnw0G9S_/709498b9-6c3a-43a2-9253-4760902e8bbf_Screenshot 2026-11-09 4.59.38 PM.webp>)

### Key Features and Limitations

| Feature                             | Details                                      |
| ----------------------------------- | -------------------------------------------- |
| Maximum participants                | 8 participants per group                     |
| Maximum groups                      | 10,000 groups per business phone number      |
| Group creation                      | Supported through the API                    |
| Participant joining                 | Invitation link only                         |
| Supported messages                  | Text, media, and supported message templates |
| Directly adding participants        | Not supported                                |
| Group calling                       | Not supported                                |
| Interactive messages                | Not supported                                |
| Disappearing and view-once messages | Not supported                                |

Only one Cloud API business can operate within a group.

### How to Get Started

#### Step 1: Configure Your WhatsApp Cloud API

Ensure that your WhatsApp business number is connected to the Cloud API and meets the eligibility requirements.

![Screenshot 2026-11-09 5.00.15 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/tX73bnw0G9S_/b6cfcd57-fa56-485e-9e34-2a1a252ab5eb_Screenshot 2026-11-09 5.00.15 PM.webp>)

Set up your webhook server and subscribe your application to the following group-related webhook fields:

Add image

* `group_lifecycle_update`

* `group_participants_update`

* `group_settings_update`

* `group_status_update`

These webhooks provide updates regarding group creation, participants, settings, and status.

#### Step 3: Create a Group

Use Meta's Groups API to create a group by providing the required group details, such as the group subject and optional description.

Once the group is successfully created, a `group_lifecycle_update` webhook will provide the group invitation link.

#### Step 4: Invite Participants

Participants cannot be added directly to a group. You must share the invitation link with the intended users.

You can use an approved group invitation template to share the invitation link with users.

Participants can then choose whether to join the group.

#### Step 5: Send and Receive Messages

Once a participant joins the group, the relevant participant webhook will notify you.

You can then use the WhatsApp Cloud API to send supported messages to the group and receive responses from participants through webhooks.

### Important Notes

* Participants must join the group using an invitation link.

* You cannot manually add participants to a group.

* Group messaging is subject to Meta's applicable messaging policies and pricing.

* Message template performance metrics are not available for group messages. Meta recommends creating separate templates specifically for group messaging.

### Official Documentation

Add image

[WhatsApp Groups API – Meta Documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/groups)

[Get Started with Groups API](https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/get-started)

[Group Management Reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/reference)

[Group Messaging Reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/groups-messaging)
