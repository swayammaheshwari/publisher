---
source: "msg91-help"
title: "Voice Call Logs - Status"
---

This document outlines the possible statuses you may see in your voice call logs on the MSG91 platform. These statuses help indicate the stage or outcome of each call attempt.

***

#### **✅ Completed**

The call was successfully answered and completed.

***

#### **🔄 Queued**

The call has been successfully initiated via API and is in queue for processing.

***

#### **📞 Ringing**

The call is being initiated and is ringing at the recipient's end.

***

#### **⛔ Busy**

The incoming call reached the recipient, but they were on another call (line was busy) at that time.

***

#### **❌ No-Answer**

The call rang but was not answered by the recipient.

***

#### **🚫 Cancelled**

The call was cancelled before being answered.

* For incoming calls: cancelled by the caller.

* For outbound calls: disconnected by the recipient before answering.

***

#### **⚠️ Failed**

The call could not be completed due to one of the following reasons:

* **Flooding:** Too many calls attempted to the same number in a short time (call overflow).

* **User Unreachable:** The number was not reachable at the time of the call.

* **Unsupported Country Code:** The country code of the number is not supported for calling.

* **Unassigned Incoming Type:** The number does not have incoming call capability assigned.

* **Network Failure:** Operator-side failure in call delivery.

* **Network Congestion:** Call could not be completed due to temporary network congestion.

* **Blacklisted Number:** The number is present in a blacklist and cannot receive calls.

* **Plan Expired:** Your numbers plan has expired, preventing call completion.

***

#### **💰 Balance**

The call was not initiated due to a low balance.

***

#### **⛔ Silent or blank response.**

In the case of making international calls using a DID from MSG91, you may receive a silent or blank response for the call status, as we can only display the information provided by the operator.\
__________________________________________________________________________________________________\
\
**⚠️ Flooding:&#x20;**&#x54;oo many calls attempted to the same number in a short time (call overflow).\
\
**Identical Variable Values:** A maximum of **6 calls within a 15-minute window** is permitted when triggering calls with the same variable values to the same destination number. Any additional calls with identical parameters within that window fail with the `Flooding : Call Overflow on Same Number` error.\
\
**Different Variable Values:** Multiple calls to the same destination number with different variable values are processed normally without triggering this duplicate-content flooding restriction.\
(Note: If you need this threshold customized for a specific Caller ID based on your use case, please contact our support team.)\
\
ℹ️ **Note:&#xA0;**&#x43;all statuses are determined based on the response received from the operator. Variations may occur depending on telecom operator behavior and network conditions.
