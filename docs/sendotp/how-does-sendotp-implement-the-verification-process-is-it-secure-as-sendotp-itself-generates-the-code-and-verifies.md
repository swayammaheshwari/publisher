---
source: "msg91-help"
title: "How does SendOTP implement the verification process? Is it secure as SendOTP"
description: "Learn how SendOTP implements the verification process with MSG91. Ensure safety as codes are generated and validated automatically for reliable authentication."
---

**Video :**

There are two processes. You can choose either, 

#### 1\. **OTP verification at the SendOTP server**

Once you call the OTP API we generate OTP and save it in the secured database for defined seconds and then send the SMS to the user. If the user does not receive the SMS, they can ask for a resending. 

Once you call the same API with the same mobile number, we automatically generate a voice call and read OTP.

*   When the user receives the OTP, they enter in form and submit   

*   We match the code and verify   

*   On success, we give a refresh token  

*   You take this token from the user and call refresh token, verify API from your server to our SendOTP server

#### **2\. OTP verification on your server**

In this process, once you call the OTP API from your server, the user will enter the OTP in the front end and you can save the received OTP from the front end on your server to pass the same for verification. You can use it for the verification process on your server only.

**Both processes are secure from our end, but process number 2 is dependent on your security protocols.**
