---
source: "msg91-help"
title: "Zoho Subscription-  How to integrate with MSG91?"
description: "MSG91 integrates seamlessly with Zoho Subscription. Automate SMS alerts, billing notifications, and updates to manage recurring subscription reliably."
---

Zoho Subscription is a comprehensive subscription management system that allows businesses to efficiently handle and automate their subscription-based services.

With Zoho Subscription, businesses can streamline billing, manage customer information, send automated notifications, and gain valuable insights for better subscription management.

1\. Open your Zoho Subscriptions account. Click on the '**Settings**' button available on the Right-top of the screen. Go to the **Automation** option from the dropdown.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208397_Kb1689747229158989Subs1_1.webp)

2\. Select **Webhook** from Automation, and click on the **New Webhook** button.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208348_Kb1689752155071664Untitled_design.webp)

3\. In the **New Webhook**, add the below-mentioned parameters like name, and select the module.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208419_Kb1689749098811144Screenshot_2023-07-19_121423_PM.webp)

4\. After selecting the module follow the below steps:

i) Within the selected module, locate the option to add a predefined event.

ii) After selecting the predefined event, you will see an "**Action**" section where you can configure the specific details of the event.

iii) Choose the **POST** method from the available options. This indicates that you want to send data to the API.

iv) To obtain the API URL, go to the MSG91 Campaign section and select the code. Once you do this, you'll get the curl.

v) In the header section, include the "[**Authkey**](/docs/api/where-can-i-find-my-authentication-ke)" as the header and its value for authentication.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208382_Kb1689750290949112Screenshot_2023-07-19_123438_PM.webp)

5**.**  Body**:**  

**i**. Select the Authorization type as **Self Authorization.**

**ii**. Select the **raw** body type in the **Body** section.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208302_Kb1689753306273715Screenshot_2023-07-19_12233_PM.webp)

**iii**. Now, log in to your **MSG91** account and go to the campaign section.

 To integrate the **MSG91** campaign with **Zoho Subscription**, click on the code to obtain the curl command.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208341_Kb1690176270542096Untitled_design_1.webp)

**iv**. Copy the highlighted raw data which is mentioned in the image.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208295_Kb1690175732592233Screenshot_2023-07-24_104501_AM.webp)

**v**. In Zoho Subscription, after pasting the MSG91 campaign curl, select "**text**" as the type. Click on "i**nsert placeholder**" and choose "first name" as the value type. Finally, save all the changes to complete the setup.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/YgzCrLG4mYPa/1770119208320_Kb1689756148043758Screenshot_2023-07-19_21213_PM.webp)

6\. After saving the changes, a webhook is created for the selected module in Zoho Subscription, allowing seamless integration with MSG91.
