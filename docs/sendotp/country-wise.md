---
source: "msg91-help"
title: "Country Wise Restriction in OTP Widget?"
description: "Enable country-wise restriction in the OTP widget to block requests from specific countries and curb bot attacks. Default is allow all; manage via Moderate, Allow Specific, and Disallow Specific options; disallowed countries trigger an 'Invalid Request' error."
---

There is a Country-wise Restriction option in the OTP widget, which is a very useful feature to prevent bot attacks. Using this, you can block requests from specific countries.

Example: If you know the attacker is from X, you can restrict that country so that any OTP request originating from X will be blocked.

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/BV98YcidaMuw/fa55c29d-985d-4a5c-b4e9-641638cd3e78_Screenshot 2026-04-07 at 6.07.16â¯PM.webp>)

By Default it will be allowed All and you can add moderate countries into it.

**What is moderate countries?**

Not all submissions will be blocked if you add a country to the moderate list. The logic works in a way that only suspicious requests will be disallowed by the system.

**Allow Specific:**

You can add the countries which you wish to allow to made the request.

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/BV98YcidaMuw/b2f16287-5cf4-4cea-8e20-a0508746851a_Screenshot 2026-04-07 at 6.18.43â¯PM.webp>)

**Disallow Specific:**

You can add the countries which you do not wish to allow to made the request.

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/BV98YcidaMuw/14591063-8c75-47a7-953e-d78d809a395e_Screenshot 2026-04-07 at 6.20.08â¯PM.webp>)

**Note:** Once this feature is enabled, if anyone tries to request an OTP from a disallowed country, they will receive an “Invalid Request” error.

**User Existence Validation:**

Validate whether a user exists in your database before sending an OTP.  
This ensures OTPs are only sent to registered users, preventing unnecessary or invalid requests

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/BV98YcidaMuw/910f500f-1a34-42ac-a558-bc2e900bc019_Screenshot 2026-04-07 at 6.23.14â¯PM.webp>)

**By default below countries are blocked for the request due to a high number of spam being identified from these countries, you need to specifically add the following countries to allow traffic if you wish to allow the request:**

Pakistan  
Nigeria  
Bangladesh  
Egypt  
Iran
