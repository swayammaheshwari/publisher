---
source: "msg91-help"
title: "How to get reports of Whatsapp messages on Webhook (old)"
description: "Get WhatsApp message reports on Webhook with MSG91. Automate reporting, monitor delivery, and analyze engagement efficiently in real time."
---

**1.** [Login](https://control.msg91.com/signin/) to MSG91 and click on **WhatsApp.**

![Kb169057120934871416](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/ZCmgO3G8evDD/1770119013482_Kb16905712093487141690571205761.webp)

**2.** Go to the **Webhook** option and post the callback URL for the Inbound and/or Outbound messages. 

![Kb169057186544680516](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/ZCmgO3G8evDD/1770119013480_Kb16905718654468051690571861934.webp)

**Please note that there is a timeout of 5 secs, if the updated webhook does not respond for 5 sec then the request will be lost and we will not post it , also we don't store logs for webhook delivery**

Get Outgoing Messages via Webhook :- Webhook sample Response  
{

"account\_manager\_email\_id": "[accountmanager@gmail.com](mailto:accountmanager@gmail.com)",

"campaign\_name": "sample\_campaign\_name",

"campaign\_request\_id": "80df970d89814681a196e193b8e1c7bd",

"company\_id": 12345,

"content": {},

"customer\_number": "91626XXXXX",

"submitted\_at": "1716356585",

"read\_at": "1713764585",

"delivered\_at": "1711086185",

"direction": "outbound/inbound",

"email\_id": "[client@gmail.com](mailto:client@gmail.com)",

"integrated\_number": "91898XXXXXX",

"message\_type": "text/template/image/video/location/template/contacts",

"message\_uuid": "622d25f7914d4405801aa5b69cf31557",

"pluginsource": "sample\_plugin\_source",

"request\_id": "876fc02b91894d61bc1f400583d42cc4",

"status": "Submitted/Sent/Delivered/Read/Failed",

"template\_language": "en/en\_US/hi",

"template\_name": "sample\_template\_name",

"conversation\_expiration\_timestamp": "1716356585"

}  

![Screenshot 2025-02-18 223434.png-w31j1w](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/ZCmgO3G8evDD/465fd845-9083-46a3-823e-6ef53d367083_Screenshot 2025-02-18 223434.png>)

Try [webhook.site](http://webhook.site) to test this service.

**NOTE: The Logs visible under the failed API logs will be sent to the outbound message Webhook URL.**

Thank you!
