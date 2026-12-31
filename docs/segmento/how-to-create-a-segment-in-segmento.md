---
source: "msg91-help"
title: "How to create a Segment in Segmento"
description: "Create a segment in Segmento using MSG91. Organize users, define criteria, and manage targeted messaging efficiently for better campaign results."
---

After uploading contacts to the phonebook, you can create segments based on your requirements.

Filter users based on column values, analyze the data & save the segments for future reference if needed.

To apply filters, Click on Filter and Create Segment

![Screenshot 2026-02-07 at 3.18.28 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/HSl3JQUDOi3p/db037026-569a-4c0b-8cec-2208b540fd5e_Screenshot 2026-02-07 at 3.18.28 PM.webp>)

Switch to Query builder and set the condition and value for filtering, then click the **Apply** button. Use the **\+ add condition** option to add more conditions to filter segments. The **Add Condition** option uses "AND" logic, meaning both conditions must be true.

The **Add Condition Group** option lets you filter using "OR" logic, allowing you to choose one condition or another. You can add multiple condition groups for more flexibility.

![Kb1697526739947566ss](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/HSl3JQUDOi3p/1770118768194_Kb1697526739947566ss56.webp)

![Screenshot 2025-01-20 at 5.28.31 PM.png-rs12mk](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/HRe7hYSZqurX/bb375ffd-ed79-4c3b-8594-a72867b6ba25_Screenshot 2025-01-20 at 5.28.31 PM.png>)

Once you add the conditions, the filtered list of users will appear below. To launch a campaign without saving the segment, simply click **Launch Campaign** & then simply select a existing campaign flow or click on create campaign flow to send it instantly.

![Kb1697535637779751ss](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/HSl3JQUDOi3p/1770118768079_Kb1697535637779751ss111.webp)![Kb168059227742053816](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/HSl3JQUDOi3p/1770118768361_Kb16805922774205381680592273677.webp)

After selecting the campaign, map the mobile details and variables, then click **Launch** to run the campaign. Alternatively, use the **Test Run** button to test on your own number before launching in bulk

![Kb168167571404494316](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/HSl3JQUDOi3p/1770118768341_Kb16816757140449431681675711836.webp)

if you wish to save the segment for future use, click on **Create Segment**, enter a segment name, and click **Save for future use**.

![Kb1686298713482622Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/HSl3JQUDOi3p/1770118768193_Kb1686298713482622Screenshot_2023-06-09_at_14806_PM.webp)![Screenshot 2025-01-20 at 5.34.19 PM.png-zce6b1](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/HRe7hYSZqurX/a6976d27-248b-4677-bb43-64d5a3558bd5_Screenshot 2025-01-20 at 5.34.19 PM.png>)

After saving the segment, you can view the complete list of saved segments on the left-hand side of the dashboard.

![Screenshot 2025-01-20 at 5.36.34 PM.png-smby21](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/HRe7hYSZqurX/945a3b56-60c9-4ce4-bd9f-fb71a66bb14b_Screenshot 2025-01-20 at 5.36.34 PM.png>)

Please note: The filter **“is exactly”** works only when there is an actual value present in the field (string data type). If a field contains a value that is not null, the **“is exactly”** filter will work correctly. However, in this case, since these fields currently have **no value (they are blank/null)**, the **“is exactly”** filter will not return any results.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/gDp4uLp7GcdC/FhoZrSLWW1l1/68286c3d-357d-4ca1-b4e8-39270f840da8_side_by_side_collage_swapped.webp)

Segmento plans - [/docs/segmento/how-to-subscribe-to-a-segmento-plan-on-msg91](/docs/segmento/how-to-subscribe-to-a-segmento-plan-on-msg91)
