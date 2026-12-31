---
source: "msg91-help"
title: "How to get SMS status in API?"
description: "Get SMS status in API using MSG91 accurately. Track deliveries, failures, and performance for precise reporting and campaign insights every time."
---

While submitting any request to our server we first generate the request ID and then process it further so at the same instance we will not be able to provide the exact reports of the ID and can only provide the below-mentioned status,

If the API is successfully submitted to our server the response is Type: "SUCCESS" and String: "REQUEST ID". 

For checking the complete reports, you need to check the delivery reports or can use [webhooks](/docs/webhooks/what-are-webhooks-how-does-it-work) to get the delivery details in real-time for the same, and during the case of Failed API, an email is sent to your registered ID mentioning the error code and its description.

**Note:** By default, you will get the response in string format but if you want to receive it in other formats (JSON, XML) then set this parameter. for example: &response=json or &response=xml
