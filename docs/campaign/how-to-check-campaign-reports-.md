---
source: "msg91-help"
title: "How to check Campaign Reports ?"
description: "Check campaign reports in MSG91 quickly and reliably. Track performance, delivery, and engagement metrics for actionable insights efficiently every time."
---

After launching, go to the **Campaign** section to access logs and reports. Hover over the campaign name and select **Go to Flow** for detailed logs.

For in-depth insights, click **Analytics** to review performance metrics and optimize future campaigns. To view a specific campaign report, find the campaign (e.g., **Testing**) and click the **analytics icon** for a full report.  

![Kb1681387458892022Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358737_Kb1681387458892022Screenshot_2023-04-13_at_52852_PM.webp)

Click the highlighted icon to access the campaign's **Analytics** page. Here, you can track delivery status (Delivered, Failed, Rejected, Deduction, etc.) and apply filters to view data for a specific date range.

![Kb168139043360673Scr](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358758_Kb168139043360673Screenshot_2023-04-13_at_62201_PM.webp)

To check the status of specific communications in a campaign, click **Go to Flow**. On the right side, you will see logs for all communications sent within that campaign.  

![Kb1681388051281111Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358752_Kb1681388051281111Screenshot_2023-04-13_at_53042_PM.webp)

Once the campaign is open, click on the highlighted icon to view the reports for specific communications sent. You can also use the date range filter here

![Kb168138835314012Scr](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358818_Kb168138835314012Screenshot_2023-04-13_at_45707_PM.webp)

![Kb1681390527558812Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358770_Kb1681390527558812Screenshot_2023-04-13_at_45852_PM.webp)

You can also click on the eye icon to view the Node Info

![Kb1681388910939898Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358792_Kb1681388910939898Screenshot_2023-04-13_at_55504_PM.webp)

Here, you'll find the status of the specific communication in the campaign, along with its unique Reference ID

![Kb1681390648719553Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358780_Kb1681390648719553Screenshot_2023-04-13_at_55611_PM.webp)

To view the logs of all campaigns from your account, click on the 'Logs' option in the left-hand panel

![Kb1681465206500173Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358836_Kb1681465206500173Screenshot_2023-04-14_at_30632_PM.webp)

From here, you can also access the analytics of any campaign by clicking on the 'Analytics' option.  

![Kb1681467485328278Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358828_Kb1681467485328278Screenshot_2023-04-14_at_34455_PM.webp)

The next option is '**API Failed Logs**.' To view the failed campaign logs report, check the API Failed Logs

**Common Issues Noted in Logs**

*   **Incomplete Campaign Setup**: Campaigns can fail if key details are missing or configurations are incomplete. This often results in API failure logs. Reviewing these logs helps users identify gaps, update the campaign settings, and ensure all required information is in place before re-executing.  

*   **Non-Existent Slug**: A slug is a unique identifier used to access specific data or endpoints. If a campaign references an incorrect or missing slug, the API cannot find the necessary resources, causing a failure. The logs will highlight this issue, prompting users to verify and update the slug to ensure proper execution.  

*   **Inactive Campaign**: If a campaign is disabled or inactive, any execution attempt will fail. The system logs this failure to prevent accidental execution of campaigns that are not ready for deployment. Users must either activate the campaign or review its status before proceeding.

![Kb172544274301806917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1qCWjEEs-qIk/1770119358887_Kb17254427430180691725442740885.webp)

**Conclusion**

Campaign API Failed Logs are crucial for keeping your marketing campaigns on track. They provide alerts when something goes wrong, allowing you to fix issues like incomplete setups, incorrect slugs, or inactive campaigns. This helps ensure your campaigns run effectively and achieve their goals.

**Note:** For campaigns that include a WhatsApp node, messages retried using MSG91’s **Retry Failed Message** feature will **not** be reflected in the campaign analytics. However, logs for these retried messages will be available in the **WhatsApp Logs** section.
