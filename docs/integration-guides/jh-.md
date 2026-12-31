---
source: "msg91-help"
title: "MSG91 RCS Integration with MoEngage – Help Doc"
description: "A step-by-step guide to integrating MSG91 RCS with MoEngage for sending RCS campaigns, covering sender setup, API URL, Auth Key, and webhook configuration."
---

To integrate **MSG91 RCS** with **MoEngage** for sending RCS campaigns seamlessly.

### **Step-by-Step Integration**

#### **Step 1: Open MoEngage Settings**

*   Login to MoEngage

*   Click on **Settings**

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7b5aa33f-8965-497e-bb9a-61ed6916d430_Screenshot 2026-05-18 at 3.16.58â¯PM.webp>)

## **Step 2: Navigate to SMS & RCS**

*   Go to **Channels → SMS | RCS**

*   Click On RCS  

    ![Screenshot 2026-05-18 at 3.18.10â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/06bbf2a0-2d6b-4ea5-894c-475f73ca20a1_Screenshot 2026-05-18 at 3.18.10â¯PM.webp>)

## **Step 3: Add RCS Sender**

*   Under the **RCS section**, click on **“Add RCS Sender”**

![Screenshot 2026-05-18 at 3.18.10â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/a8a1346c-ab12-45a5-89e0-03955017d3e2_Screenshot 2026-05-18 at 3.18.10â¯PM.webp>)

**Step 4: Select MSG91 Provider**

*   Choose and Click On  
    👉 **“Send your RCS campaigns from MoEngage using your MSG91 account”**

![Screenshot 2026-05-18 at 3.19.08â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/fc3bf1a8-63b2-498c-aebf-6bf9abbf5105_Screenshot 2026-05-18 at 3.19.08â¯PM.webp>)

*   **A Page Will Open Like This After Clicking -**  

    ![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/052dd62c-9ef1-4d7b-b230-b8a47589dc51_WhatsApp Image 2026-05-18 at 5.15.53 PM.webp>)

**Step 5: Get Details from MSG91**

*   Login to MSG91

*   Go to **RCS Section**

*   Select Registration

*   Copy Exact Project ID name and paste under **_Sender Name_** in Moengage

*   Copy Exact Project ID and paste it under _Sender Id_ in Moengage

* * *

![WhatsApp Image 2026-05-18 at 6.12.09 PM.jpeg](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/7df7725d-4b6b-4089-9199-9e58331fc11a_WhatsApp Image 2026-05-18 at 6.12.09 PM.webp>)

## **Step 7: Enter Details in MoEngage**

Fill the following fields in MoEngage:

*   Sender Type (Transactional / Promotional / OTP)

*   Sender Name

*   Sender ID (Project ID from MSG91)

*   API URL ( [https://control.msg91.com/api/v5/oneapi/api/flow/run?source=moengage)](https://control.msg91.com/api/v5/oneapi/api/flow/run?source=moengage)

*   Auth Key ( From MSG91 dashboard)

After entering all the details the page will look like this

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/d873ddbe-0ee2-490e-9810-b4ac4c6698ff_WhatsApp Image 2026-05-18 at 5.15.53 PM.webp>)

## **Step 8: Save Configuration**

*   Click on **Save**

*   Your **RCS integration will be completed successfully** ✅

* * *

![Screenshot 2026-05-18 at 3.28.35â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/d6ca7bd3-cffa-4b89-825d-17381b7909ad_Screenshot 2026-05-18 at 3.28.35â¯PM.webp>)

## ⚠️ **Important Checklist**

*   Ensure all fields are correctly filled

*   Verify Project ID and Auth Key

*   Use exact API URL

*   Select correct sender type

## How To **Set** Incoming Messages & Delivery callback URL **MSG91**

*   Copy the URL from Moengage

![WhatsApp Image 2026-05-18 at 5.20.49 PM.jpeg](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/1d553332-53eb-44d4-9901-08113d473ca5_WhatsApp Image 2026-05-18 at 5.20.49 PM.webp>)

* * *

*   Click On Webhooks Section in RCS

![Screenshot 2026-05-18 at 5.17.54â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/015a5187-5ab9-4333-8804-aa5c8193d60a_Screenshot 2026-05-18 at 5.17.54â¯PM.webp>)

![Screenshot 2026-05-18 at 6.07.53â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/7dsvDS0r1ATO/04d9f621-d146-4587-8fef-3c1cd999e5a4_Screenshot 2026-05-18 at 6.07.53â¯PM.webp>)

*   Select **MoEngage Clicked** if you want click tracking from our end, or choose **MoEngage** to track clicks directly on the MoEngage dashboard.  

*   After pasting, verify that the **Webhook status is set to “Active / In Play”**  

*   Click on **Create** to enable the webhook  

*   Once done, your **Callback URL will be successfully configured**

## **Quick Summary**

> Settings → SMS & RCS → Add Sender → Select MSG91 → Enter Details → Save

Created By - Horse@MSG91.com
