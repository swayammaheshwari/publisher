---
source: "msg91-help"
title: "MSG91 Plugin for WooCommerce"
description: "Automate WooCommerce notifications with MSG91 across WhatsApp, SMS, RCS, Email, and Voice. Create templates, campaigns, and automations for order events, cart actions, and more."
---

The **MSG91 plugin for WooCommerce** allows you to send **automated messages** via **WhatsApp, SMS, RCS, Email**, or **Voice** for all order-related events in your WooCommerce store.

## **Supported WooCommerce Events**

You can configure the plugin to send messages for the following events:

*   New Customer

*   Update Customer

*   New Order Payment Complete

*   Order Status: Completed

*   Order Status: Cancelled

*   Order Status: Refunded

*   Order Status: Failed

*   Add to Cart

*   Removed Cart Item

*   Checkout Order Processed

## **Steps to Follow on MSG91**

### **1\. Sign Up**

If you don’t already have a MSG91 account, [**sign up here**](https://msg91.com/signup).

### **2\. Create Message Templates**

Create message templates under the specific service (WhatsApp, SMS, Email, RCS, or Voice) you want to use.  
Each WooCommerce event can have its own message template.

Useful Links:

*   [Creating WhatsApp Templates](/docs/whatsapp/how-to-create-a-template-for-whatsapp)

*   [Creating SMS Templates](https://msg91.com/help/text-sms/how-to-add-or-delete-an-sms-template)

*   [Creating Email Templates](/docs/transactional-email/how-to-create-a-transactional-email-template-with-api-integration-detail)

*   [Creating RCS Templates](/docs/rcs/rcs-template-creation)

*   [Creating Voice Templates](/docs/voice/voice-redesign-template-change)

### **3\. Create a Campaign**

After your templates are ready, create a campaign in MSG91.  
Refer to this guide: [How to Create a Campaign on MSG91](/docs/campaign/how-to-create-a-campaign-flow)

#### **About Campaigns**

*   A **campaign** is like sending a pre-approved template.

*   You can create:

    *   **Single-channel campaigns** (e.g., only SMS or only WhatsApp).

    *   **Multi-channel campaigns** (send messages across multiple services).

*   Campaigns support **filters and conditions** for better targeting.

*   They can be triggered for **single** or **bulk** contacts.

On WooCommerce, every time a relevant event is triggered (e.g., order placed, order cancelled), the corresponding MSG91 campaign will launch automatically on the particular contact.

## **Steps to Follow on WordPress**

### **1\. Ensure WooCommerce is Installed**

Log in to your WordPress admin dashboard and ensure that **WooCommerce** is already installed and activated.

### **2\. Install MSG91 Plugin**

*   Go to **Plugins > Add New**

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860235_image_1770118860165.webp)

*   Search for **"MSG91" >> Install the plugin**

**Note: If you don’t find the plugin, you can request the plugin file from our Support team and upload it manually.**

### **3\. Submit the Form**

1.  Click on MSG91 in the left sidebar of your WordPress dashboard

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860089_image_1770118860019.webp)

2.  Fill out the form:

    *   Enter your **mobile number** (with country code, **without '+'**. Example: 919XXXXXXXXX)

    *   Click **Get OTP** → Enter the OTP → **Verify OTP** → Click **Submit.**

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860379_image_1770118860327.webp)

### **4\. Add MSG91 Authkey**

1.  Click on **Settings** under MSG91 in the sidebar.

2.  Enter your **Authkey**. ([How to get your Authkey](/docs/api/where-can-i-find-my-authentication-ke))

3.  **IP Security Note:**

    *   Ensure the shown IP is **whitelisted** in MSG91.

    *   If not using IP whitelisting, **disable IP security** (not recommended).

4.  Select your **default country**

5.  Click **Save**

6.  A confirmation will appear once the Authkey is successfully added.

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860136_image_1770118860039.webp)

### **5\. Create Automation**

1.  Go to **MSG91 > Automations**, then click **Create Automation.**

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860084_image_1770118860017.webp)

2.  A side panel will appear:

    *   Enter a **name** for the automation.

    *   Select the **MSG91 campaign** you want to trigger.

    *   Choose the relevant **WooCommerce event** for which you want to launch the campaign.

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860100_image_1770118860037.webp)

3.  **Map Contact Information:** Select the customer’s mobile number or email field from WooCommerce on which the campaign should be triggered.

    ![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860153_image_1770118860047.webp)

4.  **Map Template Variables:** Match the variables in your MSG91 template with dynamic values from WooCommerce (e.g., customer name, order ID, total amount, etc.).

    ![Automations-‹-Mystic-Cosmos-—-WordPress-08-05-2025\_04\_37\_PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/_-p9JDisr_ix/VRl8StvEr-Fe/90b94362-1f14-46d7-94fb-208d43d9f833_Automations-‹-Mystic-Cosmos-—-WordPress-08-05-2025_04_37_PM.png)

5.  Click **Create** to save the automation.

You can repeat this process for every WooCommerce event. Once an event occurs, the assigned campaign will be triggered automatically.

## **Additional Sections**

**Pricing**

View our current rates in the **Pricing** section under the MSG91 plugin.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860143_image_1770118860050.webp)

**Settings**

To change your MSG91 account or authentication key, go to the **Settings** section in the plugin.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860151_image_1770118860051.webp)

**Logs**

**Error Logs:** Displays any errors encountered with the MSG91 plugin.

**Trigger Logs:** Shows successful campaign triggers for WooCommerce events.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/VRl8StvEr-Fe/1770118860082_image_1770118860009.webp)

**Save Logs:** It downloads error logs that are visible on the dashboard; you can share the downloaded file and use it for debugging purposes.

![Logs-‹-Mystic-Cosmos-—-WordPress-08-05-2025\_04\_30\_PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/_-p9JDisr_ix/VRl8StvEr-Fe/d97e9b60-16d0-4a0a-95d6-5189173433e1_Logs-‹-Mystic-Cosmos-—-WordPress-08-05-2025_04_30_PM.png)

If you still have any questions or are facing an issue, feel free to contact us at +91 7316914364 via WhatsApp or call, or via Email at [support@msg91.com](mailto:support@msg91.com).
