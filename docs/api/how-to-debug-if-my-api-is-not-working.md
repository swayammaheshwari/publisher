---
source: "msg91-help"
title: "How to debug if my API is not working?"
description: "Debug MSG91 API if it is not working properly immediately. Identify issues, troubleshoot errors, and restore messaging functionality efficiently without delays."
---

### DEBUG API 

There can be different reasons behind your API not working properly. We provide [error codes](/docs/api/what-are-the-reason-for-error-codes-received-under-the-api-failed) according to the reason for API failure. 

On hitting the API, if you face any issue, you can debug the API in the following manner:

**Check the response received on calling the API.**

1.  If a [**Request ID**](/docs/text-sms/what-is-a-request-id-and-where-can-i-get-it) is generated on hitting the API, this means that **your SMS is successfully submitted** to MSG91. If your message gets failed due to any problem with API you can find the reason for the failure in the failed API section. If not, you can share the request ID with our [**support team.**](https://help.msg91.com/article/108-how-can-i-contact-support)  

2.  An error will be displayed instead of Request ID\* if your SMS is not submitted successfully. You can find the reason behind it in our [list of error codes](/docs/api/what-are-the-reason-for-error-codes-received-under-the-api-failed) and remove the error accordingly. You may [contact our support](https://help.msg91.com/article/108-how-can-i-contact-support) for any related query.
