---
source: "msg91-help"
title: "How to send SMS in WebEngage with MSG91"
description: "Send SMS in WebEngage with MSG91. Manage campaigns, track performance, and optimize messaging workflows reliably for consistent communication."
---

Follow the below steps to integrate MSG91 in WebEngage:  

**Step 1:** Select  MSG91 from the List of Available SSPs. 

**Step 2:** In doing so, you will be prompted by a configuration modal. Fill the necessary fields:

**Step 3:** Add a user-friendly name in the **Name your Configuration** field for easy recognition.   

![](https://phone91.com/static/msg91/16593000999651659300105522713.png)

**Step 4:** Add API Key from your MSG91 Dashboard.  

![](https://phone91.com/static/msg91/1659300100823165930010603906.png)

**Step 5:** Add the telephone country code of the location to which you'll be sending the SMSs.

![](https://phone91.com/static/msg91/16593001009821659300106402836.png)

**Step 6:** Enter the DLT ID. (Applicable only if you are sending messages to users located in India via a domestic messaging pipeline. International messaging routes remain unaffected.)  

![](https://phone91.com/static/msg91/16593001011711659300106601277.png)

**Step 7:** Now Click ADD SSP.  

![](https://phone91.com/static/msg91/16593001024771659300106713282.png)

## Add WebEngage Webhook URL in MSG91 

Adding the WebEngage Webhook in MSG91 will enable us to receive delivery status notifications for each user. This includes indicators like the message delivered, failed, and queued.  

**Step 8: Go to Integration > SMS**  

![](https://phone91.com/static/msg91/16593001013311659300106712955.png)

**Step 9:** Click on the three dots in the right hand corner and click on View Webhook URL  

![](https://phone91.com/static/msg91/16593001006141659300106606208.png)

**Step 10:** Copy the Webhook URL.   

![](https://phone91.com/static/msg91/16593001016471659300106403687.png)

**Step 11:** Now go to the MSG91 dashboard and [paste the Webhook URL.](/docs/webhooks/how-can-i-get-the-delivery-reports-on-my-webhook-url)

## Throttling

Throttling is a process that is used to control the usage of APIs by consumers during a given period. You can define throttling at the application level and API level. The throttling limit is considered cumulative at the API level. 

**Step 12:** Go to Settings>Throttling  

![](https://phone91.com/static/msg91/16593000994631659300103843289.png)

**Step 13:** Specify the maximum number of messages that can be sent per minute, through a running campaign for each channel and click Save.

**Note:**

*   The threshold limit of the throttle limit is 60 SMS in 1 sec, which means in 5 min you can send 18,000 SMS and in 1hr you can send10,80,000 SMS. 

*   If you require to send in more in speed than the threshold limit then, you can [contact us.](https://msg91.com/contact-us/)
