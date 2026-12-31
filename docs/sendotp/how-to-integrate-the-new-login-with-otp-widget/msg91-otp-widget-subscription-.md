---
source: "msg91-help"
title: "MSG91 OTP Widget Subscription"
description: "Understand how MSG91's OTP Widget Subscription works, including default vs. custom configurations, per-widget billing, included channels (SMS, Email, Voice, Invisible), admin limits, monthly cap, and how to view logs and upgrade."
---

### **Overview**

MSG91 OTP Widget comes with a subscription-based billing model that simplifies OTP delivery across multiple channels. Every newly created OTP Widget is automatically assigned a **Free Plan** by default.

The subscription plan is applicable only when the widget is configured using MSG91's default setup (DLT not required in the case of SMS). If custom configurations are used, charges are deducted through the respective service wallet instead of the OTP Widget Subscription.

* * *

## **How the OTP Widget Subscription Works**

By default, each OTP Widget is assigned a Free Plan upon creation.

The billing mechanism depends on how the widget has been configured.

### **Scenario 1: Using MSG91 Default Configuration**

If you use:

*   MSG91's default OTP template

*   MSG91's default sender setup

*   Configuration where DLT registration is not required

Then OTP delivery charges will be deducted from the **OTP Widget Subscription Plan**.

In this setup, customers do not need to configure their own SMS templates, sender IDs, or DLT registrations.

* * *

### **Scenario 2: Using Custom Configuration**

If you configure any of the following:

*   Your own SMS template

*   Your own sender ID

*   Your own DLT-approved content

*   Custom SMS routing setup

Then no deduction will happen from the OTP Widget Subscription.

Instead, charges will be deducted from:

*   SMS Wallet

*   Email Wallet

*   Voice Wallet

*   Any other configured service plan

Depending upon the channel being used for OTP delivery.

* * *

## **Services Included in OTP Widget Subscription**

The OTP Widget Subscription supports the following verification channels:

#### **SMS OTP**

Send OTPs directly via SMS.

#### **Email OTP**

Send OTPs through email verification.

#### **Voice OTP**

Deliver OTPs through automated voice calls.

#### **Invisible OTP**

Verify users automatically without requiring manual OTP entry, wherever supported.  

**Whatsapp OTP will be introduced soon**

* * *

## **Configuring the OTP Widget**

To configure the OTP Widget, log in to your MSG91 account and navigate to:

**Dashboard → OTP Widget**

For detailed setup instructions, refer to the guide below:

[/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget](/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget)

Follow the configuration steps as mentioned in the article to complete the integration.

* * *

## **Subscription Billing & Upgrade Settings**

If you have configured the widget using the default MSG91 template and sender configuration, deductions are handled through the OTP Widget subscription on a postpaid basis.

To view or manage subscription details:

1.  Log in to the MSG91 Dashboard.

2.  Navigate to **OTP Widget**.

3.  Scroll to the bottom of the page.

4.  Click **Upgrade**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/e2fcb98a-f144-4219-b3ef-5156c18d3a45_pasted-image-0.webp)

* * *

## **Viewing Plan Details**

After opening the billing section:

1.  Locate the desired OTP Widget.

2.  Click **Show Details**.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/efabaa0c-5f4a-423c-8447-a9bc8a3f8f59_pasted-image-1.webp)

You will now be able to view the configured limits and billing information associated with the widget.

* * *

## **Understanding Widget Limits**

Two limits are visible inside the subscription details:

### **1\. Admin Limit**

The Admin Limit is configured by MSG91 and represents the maximum approved consumption threshold available for the widget.

This limit cannot be modified by the user. 

Once usage reaches approximately **90% of the Admin Limit**, the amount will be deduction as a result of postpaid deduction from your main wallet/respective service and the admin limit will be renewed after a successful deduction.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/b8464e94-216e-4017-9ed5-912614a65159_pasted-image-2.webp)

* * *

### **2\. Monthly Cap**

The Monthly Cap is configurable by the user.

This setting allows you to control your monthly OTP spending and usage.

You can define the maximum monthly amount you wish to consume based on:

*   Expected OTP volume

*   Budget allocation

*   Business requirements

*   User verification traffic

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/40e01740-364b-4f29-b8a9-63514202cdd2_pasted-image-3.webp)

#### **Important**

Once the Monthly Cap is exhausted:

*   No further OTPs will be processed.

*   OTP delivery will stop automatically.

*   The cap must be increased manually to resume OTP delivery.

It is recommended to review this limit periodically based on your traffic patterns.

* * *

## **OTP Charges and Deduction Logic**

OTP charges are deducted according to the configured **Dial Plan**.

To view applicable rates:

1.  Open the OTP Widget Billing section.

2.  Navigate to the Dial Plan.

3.  Review country-wise pricing.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/b4ba10f5-c635-4a70-9122-849413f968d7_pasted-image-4.webp)

The Dial Plan displays OTP pricing for different countries and regions.

#### **Note**

*   OTP Widget subscription follows its own pricing structure.

*   Main wallet SMS pricing does not affect OTP Widget subscription charges.

*   Country-wise OTP costs are determined by the selected OTP Widget Dial Plan.

This pricing model applies specifically when using MSG91's default sender and default OTP configuration.

* * *

## Viewing Subscription and Transaction Logs

To monitor your OTP Widget usage and billing activity:

1.  Navigate to **OTP Widget** in your MSG91 dashboard.

2.  Open the **Upgrade** section’

3.  Check top right corner for subscription and transaction logs

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gf55a-7Rudu1/2Pn0qKEdcXSf/ibRZK37A3cMi/3a8bcb5f-42fc-4ddd-a11b-5ff657a8c55c_pasted-image-5.webp)

* * *

## **Frequently Asked Questions**

#### **Will OTP Widget charges be deducted from my SMS wallet?**

Only if you are using your own template, sender ID, or custom configuration.

When using MSG91's default configuration, deductions happen through the OTP Widget Subscription Plan.

* * *

#### **What happens if my Monthly Cap is exhausted?**

OTP delivery will stop automatically until the cap is increased.

* * *

#### **Can I change the Admin Limit?**

No. The Admin Limit is managed by MSG91 and cannot be modified from the customer dashboard.

* * *

#### **Does the OTP Widget default mechanism support multiple verification channels?**

Yes. The OTP Widget supports:

*   SMS

*   Email

*   Voice

*   Invisible OTP

* * *

#### **Does my main wallet pricing affect OTP Widget subscription pricing?**

No. OTP Widget subscription pricing is governed by the Dial Plan assigned to the widget and is independent of the pricing configured in your primary MSG91 wallet. Postpaid deduction will be done from the main wallet.
