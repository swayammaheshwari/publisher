---
source: "msg91-help"
title: "How to Track Click Count in Campaign Analytics?"
description: "Learn how to export detailed, per-recipient campaign logs in MSG91 to analyze engagement (CTR) and delivery failures. Steps by channel and date range, with CSV download."
---

Track Engagement, CTR, and Failure Reasons per Campaign or Template with the export log feature in MSG91 campaign.

**Use cases**

*   **Track engagement and CTR per campaign or template** — use the click-level columns to see who clicked, what they clicked, and when, so you can compare which templates or CTAs drive the most engagement.

*   **Debug message failures at the individual level** — use the failureReason column to see the exact reason a specific recipient's message failed (e.g. broken button URL, invalid template variable) instead of only seeing an aggregate failure count on the dashboard.

This feature lets you export detailed, message-level logs for any campaign. Beyond just seeing aggregate numbers on the dashboard, you get a row-by-row breakdown of every recipient  including whether they clicked a link, when they clicked it, and if a message failed, exactly why it failed. This is useful both for measuring engagement (CTR) and for debugging delivery issues.  

**Follow the steps below to export and use this data.**

1.  From the left sidebar, click on the **Campaign** icon to open the Campaign .  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/1eb3a508-c95e-4ad0-998f-fc30656ab3bf_pasted-image-0.webp)

2.  From your list of campaigns, click on the campaign you want to analyze (e.g. "Abstest"). This opens the campaign's analytics page.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/f888f10a-d7d9-4c2e-af0c-ebbfda875d42_pasted-image-0.webp)

3.  On this page, you'll see summary cards for **Read**, **Delivered**, **Sent**, **Replied**, **Clicked**, **Failed**, **Deductions**, **Duplicate**, and **Reports Expected**, along with tabs for Channel wise analytics, User wise analytics, Conversion journey, and URL Click Analytics. These give you the aggregate picture, for row-level detail, proceed to export.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/4719c8fa-2af3-4010-8f79-66c4ec057ef3_pasted-image-0.webp)

4.  Click **Export Logs** in the top right corner of the page.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/05dd2c68-905d-4a02-a655-5374b3992df0_pasted-image-0.webp)

5.  A panel opens where you choose:  
    **Channel** — tick the checkbox for the channel you want logs for: **WhatsApp**, **SMS**, **RCS** or **Email** (only channels used in that campaign will be selectable).  
    **Date Range** — set the reporting window (defaults to the campaign's active date range, e.g. "1st Jul 26 – 17th Jul 26").  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/b22f8e5c-9b2c-4b5b-9b75-64d06575f10f_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/401948db-6877-4259-92fa-1adfcbfc0819_pasted-image-0.webp)

6.  Once selected, click the **Export** button.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/5daebb0a-4063-4bc1-9f62-885882ba6a4b_pasted-image-0.webp)

7.  After clicking **Export**, the report isn't downloaded instantly, it's generated in the background. You'll receive an email from **MSG91 Team** titled with your export request, saying _"The campaign logs report(s) you requested have been generated for the account \[Account ID…. \]."_ Click the **Delivery-Report** link in the email to download the file.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/139b0bb2-1e4f-4e23-aefa-8525c58e2927_pasted-image-0.webp)

8.  The file downloads as a CSV, one row per message sent to one recipient.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/08ee0f9a-e2d2-4465-bcbe-23c4e3de4ed5_pasted-image-0.webp)

9.  To check engagement: scroll to the **click count****,** **click timestamp**, and **click element** columns.  
    **click count** — how many times that recipient clicked  
    **click timestamp** — when each click happened, mapped to the URL  
    **click element** — which link/button was clicked  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/ca00e60f-5d51-48c6-9dee-12d72e086d06_pasted-image-0.webp)

10.  To check delivery failures: look at the **status** and **failureReason** columns. For any row where it’s failed**,** **failureReason** tells you the exact cause , e.g. an invalid or missing URL in a button component , so you can fix the template or payload instead of guessing.  

     ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/l1wRL4HKHEKi/25281478-5e1b-4143-a451-b0b55fe6e2ae_pasted-image-0.webp)

     If you have any further queries or issues please reach us on [support@msg91.com](mailto:support@msg91.com) regarding the same, we will be happy to assist you.
