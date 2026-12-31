---
source: "msg91-help"
title: "PE-TM Chain Validation & Incorrect/Mismatch PE-TM Chain Binding"
description: "Overview of TRAI's enhanced validation for the PE-TM Chain, TM/TM-D mapping, and hash code checks. Learn about 'Incorrect PE-TM Chain Binding' notices, and how MSG91 customers are unaffected."
---

### Overview

As per the latest **TRAI guidelines**, Telecom Service Providers (TSPs) are implementing enhanced validation of the **PE-TM Chain** to ensure that SMS traffic is submitted through an authorized and correctly mapped Telemarketer/Telemarketer Delivery Function (TM/TM-D).

The objective of this validation is to maintain proper traceability of SMS traffic and prevent messages from being submitted through unauthorized or incorrectly mapped Telemarketer routes.

As part of this implementation, TSPs will validate the **PE-TM Chain, TM/TM-D mapping, and associated Hash Code** when SMS traffic is submitted.  

* * *

## Incorrect PE-TM Chain Binding – Action Required

Customers may receive emails from their DLT/TSP regarding **“Incorrect PE-TM Chain Binding Errors Detected – Action Required”**

These notifications may mention that incorrect PE-TM Chain binding(s) have been detected and may include details of the **flagged traffic route**, such as:

**TMD Name:** WALKOVER WEB SOLUTIONS PRIVATE LIMITED  
**TMD (TMID):** 1302157225275643280

The TSP notification states that such traffic may be submitted through a TM/TM-D that is not correctly mapped or authorized under the approved PE-TM Chain.

### Important for MSG91 Customers

**You can safely ignore such DLT/TSP emails if your SMS traffic is being routed through MSG91.**

**MSG91 has direct connectivity and billing with telecom operators. Henceforth, no changes are required from your side or ours due to this new regulation, and your SMSs will continue to be delivered as per the routine process.**

This regulation primarily impacts **Telemarketers/SMS Aggregators that do not have direct connectivity and billing with telecom operators**.

If you are also using **another SMS provider**, we recommend checking with that provider whether they have direct connectivity and billing with the telecom operators. If they do not, **SMS traffic through that provider may be impacted**.

### In Short

> **If you are using MSG91's direct connectivity for your SMS traffic, no action is required from your side. Your SMS traffic will continue as per the routine process.**

> **If you use another SMS provider, please verify their connectivity and billing arrangement with the telecom operators, as traffic routed t**
