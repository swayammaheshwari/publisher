---
source: "msg91-help"
title: "How to check transactional email delivery reports?"
description: "Check transactional email delivery reports in MSG91. Monitor performance, troubleshoot issues, and ensure reliable delivery across all recipients effectively."
---

###

## Logs may take 10 to 15 minutes to reflect after launching a campaign, whether triggered via API or from the dashboard.

While emails are delivered promptly, logs might take **10 to 15 minutes** to appear in the MSG91 dashboard.

1. To View Email Logs, Login to the MSG91 user panel and click on **Email**.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/johlEpmo0lgl/6351bf5a-cd30-498c-a318-4ff89974fb99_image.webp)

2. Click on the logs to view the detailed report, including open and click counts. Use the top-right export option to download the report seamlessly

![Screenshot 2025-05-15 at 4.26.02 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/oKWEVsKO_YX7/acb95051-a8d6-41fd-a8d2-4cd39ce83a04_Screenshot%202025-05-15%20at%204.26.02%20PM.png)

**Why This Happens:**\
\
1) Log generation and syncing take a few minutes.\
2) Our system prioritizes successful delivery before updating logs.\
\
**What You Should Do:**\
\
1) Wait up to **30 minutes** for logs to appear.\
2) Avoid resending emails immediately if logs aren’t visible — this can lead to duplicates.

## API Shows Success, But Email May Still Fail Due to Incorrect Parameters

When you send an email via API, the API might return a "success" status. However, if the request contains incorrect or missing parameters, the email won’t be delivered, and the entry will be moved to the "Failed Requests" section. click on the Failed Request to view the failed request via API.

![Screenshot 2025-05-15 at 4.32.34 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/oKWEVsKO_YX7/5f167ac1-6964-4ac8-a322-6a5fcde50a40_Screenshot%202025-05-15%20at%204.32.34%20PM.png)

**Why This Happens:**\
\
1) The API acknowledges that the request was received (hence the success).\
2) But internally, it fails during processing due to invalid parameters (e.g., wrong email_id, missing subject, or badly structured data).\
\
**What You Should Do:**\
\
1) Wait a few moments (logs take some time to populate).\
2) Check the "Failed Requests" section in your dashboard.\
\
**Tip:** Always double-check your payload before sending and use any available validation tools.

## **In-Depth Analytics – Track Deliveries, Opens, Clicks, Unsubscribes and more**

1) Click on **Analytics** to access an in-depth report showing deliveries, opens, clicks, unsubscribes, complaints, and more.

2) To download the report, click on the **Export** button for a seamless export process.

![Screenshot 2025-05-15 at 4.48.44 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/oKWEVsKO_YX7/545886cf-2b38-4ef3-bcb0-eb65291ee9ec_Screenshot%202025-05-15%20at%204.48.44%20PM.png)![Screenshot 2025-05-15 at 4.48.53 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/oKWEVsKO_YX7/c2d77ba9-592a-4659-b30d-9144be33fd2d_Screenshot%202025-05-15%20at%204.48.53%20PM.png)![Screenshot 2025-05-15 at 4.49.03 PM.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/oKWEVsKO_YX7/3e692e08-5859-4a56-bdf5-4f53ca09b35a_Screenshot%202025-05-15%20at%204.49.03%20PM.png)

By following these steps, you can easily check your delivery reports and troubleshoot any issues. For further assistance, contact our support team.\
\
FAQs\
\
**1. Why are SMTP logs not visible in the Email Logs section, or why am I unable to see the email logs?**

Emails sent using **SMTP** will **not appear in the Email Logs section**.\
The Email Logs section only displays emails that are sent **through templates via the MSG91 dashboard or API**, not those sent through SMTP integration.

If you are using SMTP to send emails, the delivery tracking and logs need to be checked from **your SMTP server** instead.\
\
**2. How to Cancel or Reject Queued Emails**

If you want to reject or cancel emails that are currently queued, you can do so directly from your MSG91 Dashboard. Using this feature, you can cancel all queued emails associated with a specific domain.\
**Steps to Cancel Queued Emails:**

1. Log in to your MSG91 User Panel and navigate to the Email section.

2. From the left-hand navigation menu, click on Domain Queue.

![Screenshot 2026-12-22 12.06.17 PM.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/oKWEVsKO_YX7/2de87d7e-d2a7-497f-864a-675127e0fd2f_Screenshot%202026-12-22%2012.06.17%20PM.webp)

3. Click the option to **Cancel / Reject** the queued emails against that domain
