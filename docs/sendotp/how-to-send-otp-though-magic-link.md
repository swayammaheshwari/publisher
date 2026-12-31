---
source: "msg91-help"
title: "How to Send OTP Though Magic Link"
description: "Send OTP through Magic Link with MSG91 securely. Allow users to access accounts safely without passwords while maintaining authentication reliability."
---

Now similar to OTP, users can send Magic link too via OTP Widget.  
Magic link is supported in all the channels **excluding voice**.

STEP 1:   
To create a magic link, edit your current OTP widget or create a new widget and under the widget settings, select Widget type for verification as Magic Link. 

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/wz6W_ADEt7LJ/1770118868293_Kb17257094488793511725709446419.webp)

STEP 2:

Add the redirection link where the customer can be redirected to after the verification process is completed.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/wz6W_ADEt7LJ/1770118868436_Kb17257094474623551725709446289.webp)

STEP 3:

Select the channel for sending this link and create the widget as shared following the rest of the steps shared in [this article.](/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget)

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/wz6W_ADEt7LJ/1770118868455_Kb17257094541516681725709446455.webp)

Note: Magic link will not work if you are selecting the default template for OTP verification and it will also not work in the case of invisible OTP.  

STEP 4: 

Integrate the widget to your backend and start sending OTPs using magic link! 

Please find the sample email received using magic link verification below: 

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/wz6W_ADEt7LJ/1770118868433_Kb17257104397180791725710438838.webp)
