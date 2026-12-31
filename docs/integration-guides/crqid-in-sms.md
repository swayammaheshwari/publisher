---
source: "msg91-help"
title: "CRQID in SMS"
description: "Learn how to use the CRQID parameter to tag and track SMS requests. This guide covers payload-level and recipient-level CRQID usage with sample payloads and precedence notes."
---

The **CRQID** parameter is used to tag or track SMS requests with a custom identifier from your end. This helps in better tracking and mapping of requests.  

✅ **Method 1: Pass CRQID at the Payload Level (Global)**

When you pass CRQID at the root level, the **same CRQID will be applied to all recipients** in the request.

### 🔹 Sample Payload:  
**{**

"template\_id": "69f\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*",

"short\_url": "1 (On) or 0 (Off)",

"realTimeResponse": "1 (Optional)",

"CRQID": “Test”,

"recipients": \[

{

"mobiles": "91\*\*\*\*\*\*\*\*\*\*",

"var1": "value1"

}

\]

}  
——————————————————————————————————————————————  
✅ **Method 2: Pass CRQID at the Recipient Level (Individual)**

When you pass CRQID inside each recipient object, you can assign **different CRQIDs for each mobile number**.  

**🔹 Sample Payload:**  
{

"template\_id": "69f\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*",

"short\_url": "1 (On) or 0 (Off)",

"realTimeResponse": "1 (Optional)",

"recipients": \[

{

"mobiles": "91\*\*\*\*\*\*\*\*\*\*\*",

"CRQID": "Test1",

"var1": "value1"

},

{

"mobiles": "91\*\*\*\*\*\*\*\*\*\*",

"CRQID": "Test2",

"var1": "value1"

}

\]

}  

**Note:** The CRQID parameter is case-sensitive. If the parameter is passed in multiple forms including both payload, the system will always give preference to the one mentioned above, not the one defined in the component.
