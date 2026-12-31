---
source: "msg91-help"
title: "Best Practices for Transactional RCS Templates"
description: "Guidelines for Google RBM (RCS Business Messaging) transactional templates. Covers approved use cases, example templates (order confirmations, payments, appointments, shipping, security alerts), and prohibited promotional content."
---

As per Google RBM (RCS Business Messaging) policy, a **Transactional Agent** can only send messages that are directly related to a customer’s existing service, purchase, booking, or account activity. Promotional or marketing content is strictly prohibited in transactional traffic. ([Google for Developers](https://developers.google.com/business-communications/rcs-business-messaging/guides/learn/agent-use-cases))

You can refer to the official Google documentation here:

*   [Google RBM Agent Use Cases Policy](https://developers.google.com/business-communications/rcs-business-messaging/guides/learn/agent-use-cases)

*   [Google RBM Message Traffic Types](https://developers.google.com/business-communications/rcs-business-messaging/guides/build/messages/send)

### Transactional RCS Policy (Google RBM)

A transactional agent is allowed to send:

*   Order confirmations

*   Payment receipts

*   Appointment confirmations

*   Ticket confirmations

*   Shipping & delivery updates

*   Boarding pass / gate updates

*   Account alerts

*   Fraud alerts

*   Subscription/service updates

*   Warranty or safety notifications

*   Feedback requests for existing services

Google explicitly mentions that transactional agents are for:

> “notifications, updates, or alerts directly relevant to a customer’s existing services or products.” ([Google for Developers](https://developers.google.com/business-communications/rcs-business-messaging/guides/learn/agent-use-cases))

* * *

### What is NOT Allowed in Transactional Templates

The following content is generally rejected or may cause the agent to be marked as spam:

*   Discounts

*   Offers

*   Promotions

*   Sales campaigns

*   Cross-selling / upselling

*   Marketing CTAs

*   “Buy Now”, “Shop Now”

*   Product advertisements

*   Promotional links unrelated to an existing transaction

Example of violation:

❌  
“Your order has been shipped. Get 20% OFF on your next purchase.”

Reason: Promotional offer mixed with transactional content. ([MSG91](/docs/rcs/rcs-agent-marked-as-spam-by-google-rbm-rca-best-practices))

* * *

## Approved Transactional RCS Template Examples

### 1\. Order Confirmation

CollapseCopy

```
{...}
```

Why approved:

*   Pure order-related information

*   Existing transaction context

*   No marketing/promotional wording

* * *

### 2\. Appointment Confirmation

CollapseCopy

```
{...}
```

* * *

### 3\. Payment Receipt

CollapseCopy

```
{...}
```

* * *

### 4\. Delivery Update

CollapseCopy

```
{...}
```

* * *

### 5\. Account Security Alert

CollapseCopy

```
{...}
```

* * *

## Examples That Usually Get Rejected

### Promotional Content in Transactional Traffic

❌

CollapseCopy

```
{...}
```

Reason:

*   Contains discount/offer

*   Marketing CTA

*   Violates transactional use case boundary ([MSG91](/docs/rcs/rcs-agent-marked-as-spam-by-google-rbm-rca-best-practices))

* * *

## Best Practices for Transactional RBM Approval

*   Keep content service-related only

*   Use neutral language

*   Avoid emojis/heavy marketing tone

*   Use clear transactional CTAs:

    *   Track Order

    *   View Invoice

    *   View Ticket

    *   Check Status

*   Ensure users have opted in

*   Do not mix marketing with service updates

*   Match template content with the registered RBM use case

Google RBM also monitors spam indicators and can suspend agents sending promotional content through transactional agents. [(MSG91](/docs/rcs/rcs-agent-marked-as-spam-by-google-rbm-rca-best-practices))
