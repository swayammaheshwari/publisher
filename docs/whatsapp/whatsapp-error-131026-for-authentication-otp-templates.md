---
source: "msg91-help"
title: "WhatsApp Error 131026 for Authentication (OTP) Templates"
description: "Learn why WhatsApp Error 131026 occurs with OTP authentication templates and how dedicated WABA, proper display name, and policy compliance resolve delivery issues. Includes fixes and best practices."
---

## **Error Code:** 131026

This error is commonly observed when sending **WhatsApp Authentication (OTP)** templates. In many cases, the issue is **not related to the template content or API request**, but to how the WhatsApp Business Account (WABA) is configured and used.

Meta enforces strict policies for authentication messages to prevent misuse and phishing. If your WABA does not comply with these policies, Meta may block or reject authentication template delivery.

* * *

## Why does Error 131026 occur?

Meta has identified that if the WhatsApp Business Account is being used to send **authentication (OTP) messages on behalf of multiple businesses or brands**.

According to Meta's Authentication Messaging Policy:

> Every end-business sending authentication messages must have its own dedicated WhatsApp Business Account (WABA), owned by that business's own Meta Business Manager, with its own phone number.

If this requirement is not met, Meta may reject authentication messages with **Error 131026**.

* * *

## What does Meta check?

Meta **does not determine this based on the OTP template text**.

Authentication templates have a predefined format, and the template content itself is generally not the reason for this error.

Instead, Meta evaluates several account-level signals, including:

*   Business ownership structure.

*   Relationship between the Meta Business Manager, WABA, and phone numbers.

*   Whether a single WABA is serving multiple businesses.

*   Platform-level and third-party signals.

*   User behaviour, including block rates and complaint patterns.

*   Overall infrastructure and account usage patterns.

This means that even if your OTP template contains only an OTP code, Meta can still detect policy violations based on how your account is configured.

* * *

## Common Scenarios That Cause Error 131026

## Scenario 1: One WABA serving multiple businesses

Copy

```
Business A
Business B
Business C
        │
        ▼
   Single WhatsApp Business Account
```

A single WABA is used to send OTPs for multiple unrelated businesses.

**Result:** Authentication messages may be blocked.

* * *

## Scenario 2: Multiple phone numbers under one WABA for different brands

Copy

```
WABA

├── Number 1 → Brand A
├── Number 2 → Brand B
└── Number 3 → Brand C
```

Although multiple phone numbers are allowed under one WABA, they **must belong to the same business**.

If each number represents a different business or brand, Meta may consider this a policy violation.

* * *

## Scenario 3: Display name does not represent the application sending OTPs

Example:

*   Display Name: **ABC Solutions**

*   OTP is sent for: **XYZ Finance App**

If the business identity shown on WhatsApp does not match the application or service requesting authentication, Meta may identify this as authentication being sent on behalf of another business.

* * *

## What is Allowed?

Meta allows:

*   One business owning one WABA.

*   Multiple phone numbers under the same WABA **only if they belong to the same business**.

*   Multiple authentication templates for the same business.

*   Different products or services under the same company, provided they belong to the same legal business entity.

* * *

## What is Not Allowed?

The following configurations may trigger Error 131026:

*   Sending OTPs for multiple independent businesses from one WABA.

*   Using one WhatsApp number for several customer brands.

*   Using a reseller or aggregator WABA to send OTPs for multiple end-clients.

*   Using a display name that does not represent the actual business requesting authentication.

* * *

## How to Resolve Error 131026

## 1\. Use a dedicated WABA for each business

Each business should have:

*   Its own Meta Business Manager.

*   Its own WhatsApp Business Account (WABA).

*   Its own phone number.

*   Its own authentication templates.

* * *

## 2\. Ensure the display name matches the application/business

The WhatsApp display name should clearly represent the application or business for which OTPs are being sent.

Example:

✔ Display Name: **ABC Bank**

OTP sent for:

> ABC Bank Login

* * *

## 3\. Do not send OTPs for multiple brands from one WABA

If your platform serves multiple customers or brands, each customer should use their own dedicated WABA instead of sharing yours.

* * *

## 4\. Stop repeatedly retrying failed authentication messages

Repeated retries to the same recipient after Error 131026 may negatively impact your WhatsApp quality rating.

Instead:

*   Identify the root cause.

*   Correct the WABA configuration.

*   Retry only after the issue has been resolved.

* * *

## Best Practices

*   Use one WABA per end-business.

*   Use one phone number dedicated to that business.

*   Keep the WhatsApp display name aligned with the application or brand.

*   Maintain separate authentication templates for each business.

*   Avoid sharing a WABA across unrelated brands or clients.

* * *
