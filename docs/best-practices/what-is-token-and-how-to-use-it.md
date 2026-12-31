---
source: "msg91-help"
title: "What is token and how to use it?"
description: "Understand what a token is and how to use it with MSG91 effectively. Authenticate API requests, secure endpoints, and manage messaging workflows efficiently."
---

An Authentication **Token** is a unique identifier that allows users to prevent fraudulent behavior and **Limit the number of unnecessary OTP requests.**   

*   This provides you with the ability to set a **throttle limit.**

*   Throttling can be used to protect your system from unnecessary OTP requests by setting a **limit on the number of requests** that are allowed to **submit in a given amount of time.** 

*   You can set this limit using a **token system**, which will allow you to specify the throttling limit for each token. To set the throttling limit, you first need to create a token. This can be done by **following these steps:**

**Step 1 -** Select the **OTP** section from the dashboard.

![Kb1682485084249838Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790229_Kb1682485084249838Screenshot_2023-04-26_at_102715_AM.webp)

**Step 2 -** Select the Token option from the sidebar and click on **Generate New Token**.  

![Kb1682485294874181Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790123_Kb1682485294874181Screenshot_2023-04-26_at_102934_AM.webp)

**Step 3 -** Enter the token name in the pop-up appearing on your screen. Once done, your token will be generated.

![Kb1682485459353844Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790256_Kb1682485459353844Screenshot_2023-04-26_at_103308_AM.webp)

**Step 4 -** Click on the Settings (⛭) icon corresponding to any token & you can apply **Additional Settings** to it.

*   To set the **T****hrottle Limit** for your token, simply enter the limit you require.

Throttle limit is used to define how many times a user can request for OTPs via API in a specific time duration. Throttle limit can be defined as number of hits per 300 seconds. 

**For example-** We have set a restriction of 3 OTP requests per 300 seconds for a specific user in the settings below. If the limit is surpassed, the user's IP address will be blocked for 86400 seconds.

![Kb1682486878334073Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790096_Kb1682486878334073Screenshot_2023-04-26_at_105409_AM.webp)

**Step 5 -** In the tab next to Additional Settings (**IPs**), you will find the list of IP addresses for which the hits are coming from the **OTP Widget**. 

*   Here, you will find the different **statuses** of the IPs & can take the required action on them (like manually whitelisting & permanently blocking).  

![Kb1682487715679027Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790140_Kb1682487715679027Screenshot_2023-04-26_at_110924_AM.webp)

**Normal-** You will see this status if the users have requested OTPs within the specified throttle limit.

**Temporary Block-** When the number of OTP requests from a user exceeds the throttle limit, this status will appear, and the user will be blocked for a specified duration. The user's block will be lifted automatically after that duration.

**Permanent Block-** In case you identify any IP address as spam, you have the option to permanently block it.

**Whitelisted-** You can add genuine IP addresses to the whitelist to prevent them from being blocked in the future.

*   To manually **add any IP**, click on the plus (+) icon. Enter the IP address as per the required status/type.

![Kb168248859387354Scr](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790285_Kb168248859387354Screenshot_2023-04-26_at_112447_AM.webp)

**Step 6 -** In order to **Enable/Disable** any Token, you can click on the Vertical dots (⠇) from the Actions.

![Kb1682488980057609Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/cuoEy9Y5cS7P/1770118790141_Kb1682488980057609Screenshot_2023-04-26_at_113138_AM.webp)

**Please take note of the following:-**

****  

→ It is not advisable to use a Token in the OTP API since it will lead to your Server IP getting blocked (once the Throttle Limit is surpassed), instead of the User IP.

→ However, if you still want to use it, you can pass the token value in the request's additional parameter "tokenAuth" or in the headers as "token".

\-> You do not need to use both Token and Authkey in the OTP API, as the Auth Token already supports it.

\-> It is highly recommended to use tokens with OTP Widgets only as this will help you to prevent BOT ATTACKS and this will block your end-user IP.

We will notify you via email with subject Throttle Limit Triggered for OTP Widget | IP Blocked add if the IP gets blocked as per the set configuration and unblock the IP you need to refer to the IP option from token settings option.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/8h2m9g5Pnquj/d9f92914-6252-44fb-b848-5c252ab7f6ea_image.webp)

For instructions on integrating Tokens with OTP Widgets, please refer to this guide: [/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget](/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget)

Now you can apply the sorting in the IPs to see the recently blocked IP with the help of the Blocked at column.

![Screenshot 2026-02-06 at 11.17.56 AM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/3k5O1Cts6zR5/cuoEy9Y5cS7P/7633d292-2d34-41b4-bc14-f12976f94478_Screenshot 2026-02-06 at 11.17.56 AM.webp>)

* * *
