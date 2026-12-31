---
source: "msg91-help"
title: "How to Send SMS – Step-by-Step Guide for Global Users"
description: "Send SMS globally using MSG91 – step-by-step guide. Configure routes, templates, and recipients for effective international messaging."
---

MSG91 supports sending SMS both within the same country and from one country to another (international SMS). **This guide is specifically for non-Indian clients** — whether you're sending messages from the US to the UK, Mexico to Mexico, or any country to another, we’ve got you covered.

### **Step 1: Verify Your Account**

Before testing the SMS service, you must complete account verification.

#### **Here's how:**

1.  **Login to your MSG91 account** – [https://control.msg91.com](https://control.msg91.com)

2.  Click the **"Verify"** button at the top right

3.  A popup will appear – click on **“Verify”** to proceed.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/5e09NgSB4wZx/1770118878609_image_1770118878543.webp)

4.  After clicking **"Verify"**, a second popup will appear.  
    Select the **document type** one by one as mentioned below:  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/5e09NgSB4wZx/1770118878616_image_1770118878531.webp)

First, select and upload your **Identity Document** (Driving License or Passport)  

*   Upload in **JPG, PNG, or PDF**

*   File size must be **below 1 MB**

*   Click **Submit** for review  

![Screenshot 2025-06-24 at 2.05.08 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/5e09NgSB4wZx/6e851a20-c594-464e-88ca-513cae2b4547_Screenshot 2025-06-24 at 2.05.08 PM.png>)

**Then**, select and upload your **Business Document** (Trade License or Business Registration)  

*   Accepted formats: **JPG, PNG, or PDF**

*   File size must be **below 1 MB**

*   Click **Submit** after uploading for review  

![Screenshot 2025-06-24 at 2.05.33 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/5e09NgSB4wZx/c154e4ba-200b-470b-859c-4758b8f79e2f_Screenshot 2025-06-24 at 2.05.33 PM.png>)

### **Step 2: Get Verified**

*   Document review takes only a few minutes

*   Once verified, you’re ready to **test and send SMS globally**

## **How to Test SMS/OTP**

Once your account is verified, you can start testing SMS or OTP through the dashboard or via API.  

### **Test via Dashboard**

1.  **Login to your SMS portal**

2.  From the dashboard, select the **SMS service**  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/5e09NgSB4wZx/1770118878639_image_1770118878563.webp)

*   Go to **Sender ID** section:  

    *   Click **Add Sender ID**

    *   Choose the **country**

    *   Enter your desired **header** (usually your company name)

    *   Click **Create**

![Screenshot 2025-06-24 at 2.20.12 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/5e09NgSB4wZx/f249f317-54a3-4f4d-b1cd-e901c7d3a7c2_Screenshot 2025-06-24 at 2.20.12 PM.png>)

*   Now go to **Send SMS**:  

    *   Enter a valid **mobile number using country code**

    *   Write your **message content**

    *   Click **Send**

    *   You will receive the SMS on the number

![Screenshot 2025-06-24 at 2.25.10 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/5e09NgSB4wZx/171faa8e-0f2d-4098-8e24-b71f08d17d23_Screenshot 2025-06-24 at 2.25.10 PM.png>)

**How to Test SMS/OTP via API**

### To test SMS/OTP using API, you must first create a template on the MSG91 dashboard:

*   First, create a template:

*   Go to **Templates** > **Create Template**

*   Enter your message content and save  

![Screenshot 2025-06-24 at 2.25.53 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/WgNKyIDqHVtq/5e09NgSB4wZx/95b02752-fff0-4766-96d7-af71f99afbe3_Screenshot 2025-06-24 at 2.25.53 PM.png>)

Use the API to test: View API Guide : [MSG91 API Docs – Send SMS](/developers/sms/send-sms)  

### **Need Help?**

If you need assistance, you can [**book a meeting with an expert**](https://calendly.com/msg91international/talktoexpert) for personalized support.
