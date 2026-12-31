---
source: "msg91-help"
title: "How to Configure Customized SMS Templates for Your Clients"
description: "Step-by-step guide for MSG91 resellers to configure branded SMS templates for clients, including selecting SMS types, adding DLT Template IDs, and using dynamic variables to customize messages."
---

As an **MSG91 Reseller**, you can configure your own SMS templates to send customized messages to your clients with **your brand name**. This allows you to personalize system-generated messages such as OTPs, password updates, balance notifications, and other client-related communications.

## Steps to Configure Your SMS Template

### Step 1: Open Reseller Settings

Log in to your MSG91 Reseller Panel and navigate to:

**Reseller Settings → SMS to Client**

![Screenshot 2026-09-29 at 8.43.55 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/1p9L_Phm6oNg/1LFgQ5GIaNL1/aa719b18-e47f-4e80-a206-933de4e86198_Screenshot%202026-09-29%20at%208.43.55%20PM.webp)

### Step 2: Select the SMS Type

Under **SMS**, click **Select SMS Type**.

You can choose from the available SMS types, such as:

* Forget Password

* Change Password

* Sign Up Template / All OTP SMS

* Balance Add Template

* Mobile Change Template

* Change Password Template

* Insufficient Balance Template

* Demo SMS Template

* Register Thanks Template

Select the SMS type for which you want to configure your customized message.

### Step 3: Add Your DLT Template ID

If applicable, enter the **DLT Template ID** associated with your SMS content.

> **Note:** For SMS delivery in India, ensure that the template and required DLT details are approved and correctly configured as per applicable regulations.

### Step 4: Create Your Customized Message

Enter your preferred content in the **Message** field.

You can customize the message according to your brand and communication requirements.

For example:

**OTP Template:**

> Dear ##username##, your OTP is ##otp##. Use this OTP to complete your verification.\
> Regards, **Your Brand Name**

### Step 5: Use Dynamic Variables

MSG91 provides predefined **dynamic variables** that can automatically insert client-specific information into your SMS.

The available variables depend on the selected SMS type.

For example:

| SMS Type        | Variable           | Purpose                 |
| --------------- | ------------------ | ----------------------- |
| Forget Password | `##username##`     | Client username         |
| Forget Password | `##otp##`          | OTP                     |
| Change Password | `##username##`     | Client username         |
| Sign Up / OTP   | `##otp##`          | OTP                     |
| Balance Add     | `##userFullName##` | Client's full name      |
| Balance Add     | `##sms##`          | SMS-related information |
| Balance Add     | `##userName##`     | Client username         |
| Balance Add     | `##routeName##`    | Route name              |
| Mobile Change   | `##username##`     | Client username         |
| Mobile Change   | `##number##`       | Mobile number           |
| Change Password | `##password##`     | Password                |

**Important:** Use the variables exactly as displayed in the **Constant variables** section. Do not modify their spelling, capitalization, or format.

### Step 6: Add the Template

Once you have entered the required details, click **Add** to save the template.

Your customized SMS template will then be configured for the selected SMS type.

***

## Important Points

* Make sure you select the **correct SMS type** before configuring the template.

* Use only the **supported dynamic variables** shown in the Constant Variables section.

* Ensure that your SMS content complies with applicable **DLT/template requirements**.

* Add the correct **DLT Template ID** wherever required.

* Keep your brand name and message content consistent with your approved SMS template.

### Quick Navigation

**Reseller Panel → Reseller Settings → SMS to Client → Select SMS Type → Add DLT Template ID → Enter Message → Add**

This allows resellers to replace the default system SMS content with **their own branded and customized messages** for their clients.

NOTE: Balance deduction will be done from your main reseller account; please maintain the balance in your account accordingly.
