---
title: "RCS Send Message"
---

**Note:**

*   **TTL** value must be between **1 second and 15 days** (send the value **in seconds only**).

*   If the **TTL** value is set and the client’s internet is **not active** during that period, the system will generate an event — `TTL_EXPIRATION_REVOKED`.

*   When this event occurs, the log will be **marked as failed**.

*   In such cases, the **balance will be deducted**, but the **status will remain failed**.

*   **No refund** will be generated for TTL expiry failures.

*   If the TTL already exists in the template and a TTL is explicitly provided in the Send Template API, the value from the Send Template API will override the one in the template.
