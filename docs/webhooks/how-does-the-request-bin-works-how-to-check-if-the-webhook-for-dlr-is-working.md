---
source: "msg91-help"
title: "How does the requestbin work? How to check if the webhook for DLR is working?"
description: "Check how requestbin works and verify webhook for DLR in MSG91. Test delivery, troubleshoot issues, and ensure accurate reporting efficiently for campaigns."
---

**Request Bin** **provides you with a URL on which you can check if webhooks for DLR are working properly.**

You can follow these steps to see how you will receive the data on your URL:

**1.** Go to [https://requestbin.com/](https://requestbin.com/)

**2.** Click on **Create a RequestBin** or it is recommended to create a Public Bin for testing.  

![](https://phone91.com/static/msg91/Kb1682692839034489Screenshot_2023-04-28_at_74846_PM.png)

**Landing Page for RequestBin**  

**3.** Copy the URL

![](https://phone91.com/static/msg91/Kb1682693204567179Screenshot_2023-04-28_at_81326_PM.png)

**Temporary Testing Webhook URL**

**4.** **Paste this URL in the webhooks**, and send an SMS

![](https://phone91.com/static/msg91/Kb1682693552911029WH2.png)

**Webhook Option in MSG91 SMS tool**

**5.** Click on the bubble to view the data received on this URL

![](https://phone91.com/static/msg91/Kb1682694177089383WH_4_SMS.png)

**Response received**  

For reference: the response will be   

**"root":  "data": "\[{"senderId":"sndotp","requestId":"3364427XXXXXXXXXX7313839","report":\[{"date":"2023-04-28 20:27:05","number":"9188XXXXXXXXX","status":"1","desc":"DELIVERED"}\],"userId":"000010","campaignName":"API"}\]"**
