---
source: "msg91-help"
title: "What is the maximum and minimum OTP expiry time?"
description: "Check maximum and minimum OTP expiry times in MSG91. Configure OTP timing securely for safe and convenient verification for all users effectively."
---

### OTP Widget

The OTP expiry duration for the OTP Widget can be configured within the following limits:  

![](https://storage.googleapis.com/techdoc.walkover.in/undefined/75952f89-1a26-477a-848a-c4e61f8102e7_image.webp)

*   Minimum Expiry Time: 15 minutes

*   Maximum Expiry Time: 1440 minutes (24 hours)

* * *

### Send OTP API

The `otp_expiry` parameter in the Send OTP API defines the validity duration of the OTP.  

![](https://storage.googleapis.com/techdoc.walkover.in/undefined/2dcbad14-a576-473a-84d6-6d344f6149af_image.webp)

Configuration limits:

*   Default Expiry Time: 15 minutes

*   Minimum Expiry Time: 1 minute

*   Maximum Expiry Time: 10080 minutes (7 days)

Ensure that the expiry value is passed in minutes while making the API request.
