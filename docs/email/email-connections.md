---
source: "msg91-help"
title: "Email Connections"
description: "Set up email connections in MSG91 securely and correctly. Connect providers, authenticate domains, and ensure reliable email delivery."
---

This feature is used to connect your existing email service provider (Gmail & Outlook) to your MSG91 account and use the same to send emails. 

How to set up email connections?

1\. Click on **Email** on the home screen

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/yZ_ILwLA-sPM/86e7f88f-ca7c-42eb-99a0-1622d52e91c1_image.webp)

2. Click on **connections** from the left menu pane.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593398_Kb17175792038156512.webp)

3.You’ll get the option to choose from **Gmail** or **Outlook**. Choose one of the following option which you want to                 use and click **continue** (You’ll be redirected to the service provider URL for login) 

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593337_Kb17175792842913613.webp)

4. Provide the login credentials of your existing email or create a new account and click **continue**

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593513_Kb17175793836514854.webp)

5. It’ll take you to the page where you can check the permissions for MSG91 and also the privacy policy, if you          are ok with that click on **continue**. Once done you can see the account under Connection in your email              dashboard and you will be able to send emails from it.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593384_Kb17175797418804935.webp)

Note : The email limits and restrictions will be as per your email service provider.

6. If you want to add another account you can click on the **Connect** button on the top right side of the screen and continue from **step 3 to step 5**

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593410_Kb1717579780990897.webp)

7. If you want to delete the any existing connection then just hover over the connection that you want to delete and click the **delete** button

8\. In order to send emails using API for connections, kindly use the same cURL as [Send Email API](/developers/email/send-email?version=V5) and replace "**domain**" with "**integration\_id**" which can be found under the connection tab. Also No need to add the **"From"** field if you're using a connection — it will automatically use the email from that connection.

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/LDduLWEec-FT/1770118593388_Kb171776508770058410.webp)
