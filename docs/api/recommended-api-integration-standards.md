---
source: "msg91-help"
title: "Recommended API Integration Standards"
description: "Use official MSG91 API documentation or dashboard-generated API snippets for reliable integrations. Avoid unofficial endpoints and unsupported code examples."
---

To ensure reliable message delivery, account security, and uninterrupted service, we strongly recommend using **only the official APIs** listed in the **[MSG91 API Documentation](/developers/campaign)**[ ](/developers/campaign)or the **ready-to-use cURL in your MSG91 Dashboard.**

### ⚠️**What to Avoid**

We **do not recommend** using endpoints or payloads obtained from unofficial sources, including:

* 🔍 **Browser Developer Tools (Inspect / Network Tab):** Internal dashboard endpoints captured via browser inspection are meant strictly for dashboard UI operations and may change or fail without notice.

* 🤖 **AI Tools (such as Claude, ChatGPT, etc.):** AI-generated API structures or endpoints may be outdated, incomplete, or unsupported.

* 🌐 **Third-Party Blogs or Unverified Code Snippets:** External examples may reference deprecated versions or incorrect parameters.

### ✅ **Recommended Approach**

1. 📖 **Refer to Official Documentation:** Always integrate using the endpoints, headers, and request payloads documented in the official **[MSG91 API Documentation](/developers/campaign)**[.](/developers/campaign)

2. ⚡ **Use Ready-to-Use cURL from the Dashboard:** For services like **WhatsApp Templates**, **SMS Flows**, or **SendOTP**, copy the **ready-to-use cURL from the** **[MSG91 Dashboard](https://control.msg91.com/app/)**[.](https://control.msg91.com/app/)

> 💡**Note:** Using unofficial, internal, or AI-generated API endpoints can lead to request failures, unexpected errors, or delivery issues, and is not supported by our technical team.
