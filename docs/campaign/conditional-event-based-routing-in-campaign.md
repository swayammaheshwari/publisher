---
source: "msg91-help"
title: "Conditional Event-Based Routing in Campaign"
description: "Discover how Conditional Event-Based Routing guides contacts through campaign journeys based on their past interactions (email opens, clicks, deliveries, reads) across Email, SMS, WhatsApp, RCS, and more. Includes setup steps and practical examples."
---

### Overview

Conditional Event-Based Routing allows you to move users through different campaign journeys based on their previous interactions with your messages.

Instead of sending follow-up messages to everyone, you can create conditions based on user activities such as email opens, link clicks, message delivery, and WhatsApp reads.

Based on whether users meet these conditions, they can be routed to the next step of the campaign or an alternate path.

This helps you create more personalized and engagement-based campaign journeys across Email, SMS, WhatsApp, RCS, and other supported channels.

### Why Use Event-Based Routing?

With Event-Based Routing, you can:

* **Improve targeting:** Target users based on their actual message interactions.

* **Send relevant follow-ups:** Send messages only to users who meet specific conditions.

* **Enable cross-channel journeys:** For example, send an SMS to users who clicked a link in an Email, WhatsApp, RCS, or SMS message.

* **Reduce unnecessary messaging:** Avoid sending follow-up messages to users who are not engaging.

* **Personalize campaign journeys:** Make communication more relevant based on user behavior.

### How Does It Work?

You can add a **Conditional Event** node to your campaign journey and define conditions based on user interactions.

The system checks the user's previous event activity and routes them based on whether they meet the configured conditions.

For example, you can configure a condition to identify users who have opened an email at least twice in the last 30 days.

Based on the result:

* **Condition Matched:** Users move to the next campaign step.

* **Condition Not Matched:** Users exit the journey or move to an alternate path.

### Example: Send SMS to Users Who Opened an Email

Let's say you want to send an SMS only to users who have opened your email at least twice in the last 30 days.

**Campaign Journey:**

Send Email → Conditional Event → Send SMS

**Filter Conditions:**

* Event: Email Opened

* Operator: Is at least

* Count: 2

* Time Window: Last 30 Days

**How It Works:**

Suppose you send an email to 1,000 users.

* 300 users open the email.

* 150 users open it at least twice.

* Only these 150 users qualify for the condition and move to the SMS step.

* The remaining users do not proceed through the matching route.

This ensures that your SMS follow-up reaches only users who meet your engagement criteria.

### How to Create a Conditional Event Node

Follow these steps to add and configure a Conditional Event node in your campaign.

#### Step 1: Add the Conditional Event Node

Open your campaign in edit mode.

You can add the Conditional Event node in either of the following ways:

* Drag and drop the **Conditional Event** option from the available campaign nodes onto the campaign canvas.

* Alternatively, click the **+** icon on any existing node and select **Conditional Event**.

![Screenshot 2026-11-10 at 12.17.47 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/34eb6ef1-4368-4000-81a0-267706c3cf3a_Screenshot 2026-11-10 at 12.17.47 PM.webp>)

#### Step 2: Enter the Node Name

Provide a name for your Conditional Event node.

Choose a name that clearly describes the condition you want to apply.

For example: `Email Opened 2 Times`.

![Screenshot 2026-11-10 at 12.20.11 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/fbdc037c-9506-48e2-a9ce-4cd50248e76c_Screenshot 2026-11-10 at 12.20.11 PM.webp>)

#### Step 3: Select the Channel

Select the communication channel for which you want to evaluate user activity.

For example:

* Email

* SMS

* WhatsApp

* RCS

The available channels depend on the supported campaign events.

![Screenshot 2026-11-10 at 12.26.26 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/3ba7f396-dcd3-4b74-a727-2e831699fb00_Screenshot 2026-11-10 at 12.26.26 PM.webp>)

#### Step 4: Select the Event Type

Choose the event you want to track for the selected channel.

Available event types include:

* Submitted

* Failed

* Delivered

* Read

* Clicked

* Unread

* Unclicked

* Unanswered

The available events may vary depending on the selected channel.

![Screenshot 2026-11-10 at 12.26.34 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/80917304-3605-462d-9764-4fe1321225f9_Screenshot 2026-11-10 at 12.26.34 PM.webp>)

#### Step 5: Select the Operator

Choose the operator to define how the event count should be evaluated.

Available operators:

* Is at least

* Is at most

* Is greater than (>)

* Is less than (<)

* Is equal (=)

* Is not equal (!=)

![Screenshot 2026-11-10 at 12.26.40 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/1e36bbb8-5a7d-434f-b2f5-1b348eab1980_Screenshot 2026-11-10 at 12.26.40 PM.webp>)

#### Step 6: Enter the Count

Specify the number of times the selected event should have occurred.

For example, enter `2` if you want to identify users who opened an email at least twice.

![Screenshot 2026-11-10 at 12.26.46 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/8bad4de8-f571-40f0-9e5a-588e89c1c733_Screenshot 2026-11-10 at 12.26.46 PM.webp>)

#### Step 7: Select the Time Window

Choose the time period within which the selected event should be considered.

This ensures that only events within the selected time window are considered while evaluating the condition.

![Screenshot 2026-11-10 at 12.26.57 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/TlsGP3ZmhKxz/b76ebb24-e2f2-4dcb-ba87-cfcfa41f23a4_Screenshot 2026-11-10 at 12.26.57 PM.webp>)

#### Step 8: Save and Configure the Campaign Journey

Once all the conditions are configured, save the Conditional Event node.

Connect the respective output paths to the next campaign steps:

* Users who match the configured condition can proceed to the next action.

* Users who do not match the condition can follow an alternate path.

Your Conditional Event node is now configured and ready to be used in your campaign journey.

**Combining Multiple Conditions**

You can combine multiple conditions using:

* **AND:** All conditions must be satisfied.

* **OR:** At least one condition must be satisfied.

### More Use Cases

**1. Follow up with users who opened an email but did not click a link.**

Route users who opened your email but did not click any link to an SMS follow-up.

**2. Target users who clicked an email link.**

Send a WhatsApp message to users who clicked a specific email link.

**3. Identify users who read a WhatsApp message.**

Move users who have read your WhatsApp message to the next campaign step.

### Conclusion

Conditional Event-Based Routing helps you build smarter campaign journeys by using actual user engagement to decide what happens next.

Instead of following the same journey for every user, you can automatically route users based on their interactions and send more relevant messages across Email, SMS, WhatsApp, and other supported channels.
