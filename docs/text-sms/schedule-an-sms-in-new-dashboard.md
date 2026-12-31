---
source: "msg91-help"
title: "Schedule SMS in new dashboard & API:"
description: "Schedule SMS in new MSG91 dashboard & API efficiently. Automate campaigns, configure timing, and monitor delivery seamlessly today."
---

**How can I schedule an SMS in the new dashboard? Where can I see its delivery report?**

You can schedule your SMS via the panel by following these steps   

1.  Compose your message by the regular method by clicking on SMS > Send SMS(New).

2.  After composing your message click on the Schedule SMS button.

![Kb1715941995378367Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/F_GipGI-r20n/1770118988199_Kb1715941995378367Scheduled_SMS.webp)

3\. **Select the Date, Hour & Minute** according to which you wish to schedule your SMS.

4\. **Click on Schedule**\- The balance required to deliver these SMS will be deducted at the same time.

5. Your message will be delivered on the scheduled date and time.

**Delivery Report of Scheduled SMS**

You can find the delivery reports of your scheduled SMS under the check SMS section > Logs & checkmark the option "show schedule SMS". If you cancel the Scheduled SMS the credits will be refunded to your account instantly. You can also send that message before the scheduled time by clicking on the Send Now button.

![Kb1715942371603196Sh](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/F_GipGI-r20n/1770118988005_Kb1715942371603196Show_Schedule.webp)

For sending it via API please pass the parameter as “schtime”: “YYYY-MM-DD HH:MM:SS“ schtimeschtime

**NOTE: If sent without a country code, submission and deduction depend on the detected country based on the starting number: For, 91xxxxxxxxxx, etc**
