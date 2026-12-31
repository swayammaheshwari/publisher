---
source: "msg91-help"
title: "WhatsApp OTP Verification / WhatsApp OTP with MSG91"
description: "Verify WhatsApp OTP with MSG91. Enable secure authentication, automate delivery, and manage verification efficiently for business processes."
---

**WhatsApp Authentication Templates**, commonly known as **WhatsApp OTP (One-Time Password)**, offer a highly cost-effective solution for secure OTP delivery. Priced at nearly **one-third the cost** of other service and utility messaging categories, these templates are purpose-built for authentication, ensuring **secure, fast, and reliable** OTP transmission.

### **Option 1 : Send WhatsApp OTP through API.**

When you want to trigger the OTP from you CRM or panel, you can set the API for the OTP trigger. MSG91 allowing direct access to authentication templates. Whether you’re integrating into a mobile app, web platform, or internal system, the process is smooth, quick, and developer-friendly.

How to Start WhatsApp OTP Authentication Using MSG91

#### **Step 1: Create an MSG91 Account**

*   Go to [MSG91](https://msg91.com/) and sign up or log in to your account.

*   Complete KYC verification if required.

#### **Step 2: Enable WhatsApp Services**

*   Navigate to the **WhatsApp** section in the MSG91 dashboard.

*   Connect your **WhatsApp Business Number** and **verify** it through Facebook Business Manager.

#### **Step 3: Set Up WhatsApp Template Messages**

*   Go to the **Templates** section.

*   Create a template for OTP/authentication, like:  
    [/docs/whatsapp/how-to-create-a-template-for-whatsapp](/docs/whatsapp/how-to-create-a-template-for-whatsapp)

#### **Step 4: Integrate the API**

*   Use MSG91’s API to trigger WhatsApp messages.

*   Use the **OTP API endpoint** (or build custom logic) to send authentication codes.

**Sample API Request (for WhatsApp OTP)**:

Copy

```
curl --location --request POST
  'https://api.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/'
  --header 'Content-Type: application/json'
  --header 'authkey: <authkey>'
  --data-raw '{
    "integrated_number": "<your_integrated_number>",
    "content_type": "template",
    "payload": {
        "messaging_product": "whatsapp",
        "type": "template",
        "template": {
            "name": "<your_template_name>",
            "language": {
                "code": "<your_template_language_code>",
                "policy": "deterministic"
            },
            "namespace": "<your_template_namespace>",
            "to_and_components": [
                {
                    "to": [
                        "<list_of_phone_numbers>"
                    ],
                    "components": {
                        "body_1": {
                            "type": "text",
                            "value": "<otp_value>"
                        },
                        "button_1": {
                            "subtype": "url",
                            "type": "text",
                            "value": "<otp_value>"
                        }
                    }
                }
            ]
        }
    }
}'
```

#### **Step 5: Handle OTP Verification**

*   On your app/website, compare the user-entered OTP with the sent one.

*   Proceed only if the OTP is valid and within expiry time.

### **Option 2 : With MSG91 OTP Widget**

The **MSG91 OTP Widget** for WhatsApp is engineered to elevate your OTP delivery system with advanced features that prioritize **security, flexibility, and user experience**:

**NOTE: If sent without a country code, submission and deduction depend on the detected country based on the starting number: F****or, 91xxxxxxxxxx, etc**

For more information on how to implement OTP for WhatsApp:  
\- [OTP Solutions](https://msg91.com/otp)

[\- WhatsApp Pricing](https://msg91.com/pricing/whatsapp)

#### **Optional: Use Flow or Visual Bot Builder**

*   You can also create a **Flow** in MSG91’s bot builder to automate the OTP for WhatsApp experience with buttons and replies.

**Note: Authentication Template Limitation on Meta**

Authentication templates on Meta (WhatsApp) are currently **restricted** and are **not available to all users**.

Only businesses that meet Meta’s eligibility criteria can create and send authentication messages. To gain access, a business must complete **one of Meta’s Scaling Paths**—Meta Business Verification, Partner-led Business Verification, or Quality Messaging—and meet the **minimum daily threshold of 2,000 business-initiated conversations per phone number**.

Authentication messaging is allowed **only for accounts in higher messaging tiers**. Accounts in lower tiers can no longer send authentication messages.

Previously, authentication templates were available without trust-tier restrictions. However, due to widespread misuse of OTP templates in scam activities (accounting for approximately 40–50% of scam reach), Meta has limited this capability to **verified and high-tier businesses** to protect the WhatsApp ecosystem.

To become eligible, businesses should continue using the platform, maintain good quality ratings, and work toward completing the required Scaling Path.

These requirements are defined and enforced by **Meta**, not MSG91.

**References:**

*   [MSG91: How to Create a WhatsApp Template](/docs/whatsapp/how-to-create-a-template-for-whatsapp)

*   [Meta: Messaging Limits & Scaling Path](https://developers.facebook.com/docs/whatsapp/messaging-limits/)

### Authentication Template Delivery Restriction Between WABA to WABA

Authentication templates **cannot be delivered from one WhatsApp Business Account (WABA) to another WhatsApp Business Account (WABA)**. If both the sender and recipient are associated with WhatsApp Business Accounts, the authentication template may not be delivered.

This is expected behavior because authentication templates are designed to be sent from a business to an end-user (consumer), not from one WhatsApp Business Account to another.

For testing authentication templates, use a **regular WhatsApp consumer account** as the recipient instead of another WhatsApp Business Account.  

**Important:** This limitation is enforced by Meta and is not specific to MSG91.

## Frequently Asked Questions

### How do I verify if my OTP was delivered?

You can use MSG91’s dashboard or API to check the delivery status of each message in real-time.

### Can I customize the OTP message content?

Yes, dynamic variables like the OTP itself or expiry time can be included, as long as the template structure is pre-approved.

### Is the service GDPR or data privacy compliant?

MSG91 adheres to data protection norms, but it is advisable to review their privacy policy and ensure compliance with your own legal requirements.
