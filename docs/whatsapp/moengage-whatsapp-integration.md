---
source: "msg91-help"
title: "MoEngage WhatsApp Integration"
description: "Integrate WhatsApp with MoEngage using MSG91. Automate campaigns, track performance, and enhance customer engagement efficiently across platforms."
---

1. Open MoEngage and click on settings.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/mdKlYKn3rMmj/1770119054810_Kb17175765345992921717576533439.webp)

2. Choose WhatsApp and select “add connector” and search for MSG91  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/mdKlYKn3rMmj/1770119054784_Kb17175765547065551717576552516.webp)

3. Enter these details - 

1.    

    1.  Sender Name - Any name you want to give to this sender

    2.  WhatsApp business number - enter your integrated number with country code (do not add the + sign)

    3.  API URL - [https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/](https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/)

    4.  Authkey - enter your MSG91 authkey

4. Click on Save.  

5. Copy the Webhook URL shown in Step 2  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/mdKlYKn3rMmj/1770119054700_Kb17175765712241841717576570652.webp)

6. Open MSG91 Dashboard  

7\. Click on WhatsApp  

For Webhooks (Old)  

Add the above mentioned URL in the “Outbound Message” webhook.  

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/mdKlYKn3rMmj/1770119054787_Kb1717576612111051717576610606.webp)

8\. For Webhook (New)  

Click on Create Webhook  

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/08238aa6-9042-4b05-acbc-5d3c48beac26_Screenshot 2026-02-16 at 4.21.21 AM.webp>)

9\. Type the Webhook name for your refrence and choose “MoEngage” from “Select Template” option.  

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/8434084a-d249-46a3-a89f-f1ed9ce18566_Screenshot 2026-02-16 at 4.18.14 AM.webp>)

10\. Now choose “Number” option in the left side panel. And click on the 3 Dots under Action Tab and click on Integration  

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/aeb4c26b-dc39-4498-a92f-795ff8415436_Screenshot 2026-02-16 at 4.24.49 AM.webp>)

11. Enable the MoEngage Toggle on the number which you are integrating with MoEngage.  

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/Cij3XUxjSHgr/4a1b0cdc-f5a9-4f2a-8598-eb28204bfea2_Screenshot 2026-02-16 at 4.26.14 AM.webp>)

**Note: Quick Reply button click tracking is not functional at the moment but will be supported soon.Webhook**
