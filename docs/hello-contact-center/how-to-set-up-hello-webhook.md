---
source: "msg91-help"
title: "How to Set Up Hello Webhook"
description: "A step-by-step guide to creating a webhook in Hello, attaching it to a workflow in MSG91, and testing webhook delivery to your URL, with notes on usage and caveats."
---

#### Overview

Hello Webhook allows you to send workflow event data to an configured webhook URL.

The webhook is triggered when the configured workflow conditions are met and the workflow executes the Webhook action.

#### Step 1: Create a Webhook

1. Log in to your MSG91 account and open **Hello**.

2. Navigate to **Webhook** from the left-side menu.

3. Click **Create Webhook**.

4. Enter the following details:

   * **Webhook Name:** Enter a name for the webhook.

   * **Webhook URL:** Enter the URL where you want to receive the webhook data.

5. Save the configuration.

![Screenshot 2026-11-10 175504.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/97d_dghORpBl/4ce7cb37-8b59-4404-bd45-6d66aeef28e4_Screenshot 2026-11-10 175504.webp>)

#### Step 2: Add Webhook to Workflow

1. Navigate to **All Inboxes**.

![Screenshot 2026-11-10 175040.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/97d_dghORpBl/66091f86-fde0-4fc8-917a-dbff08de35bc_Screenshot 2026-11-10 175040.webp>)

1. Open the required inbox and click the **three-dot** icon.

![Screenshot 2026-11-10 175707.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/97d_dghORpBl/2f81583f-d3c4-4f02-a6d5-b5d32eeb6e96_Screenshot 2026-11-10 175707.webp>)

1. Go to **Workflow**.

2. Create a new workflow or edit an existing one.

3. Configure the required conditions under the **IF – Conditions** section.

4. Under **THEN – Actions**, click the (+) icon.

5. Select **Webhook** from the action list.

6. Select the webhook created in Step 1.

7. Click **Update** to save the workflow.

![Screenshot 2026-11-10 175235.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/97d_dghORpBl/c48100e6-0ac6-4923-8090-10c96a3dab8e_Screenshot 2026-11-10 175235.webp>)

#### Step 3: Test Webhook

1. Trigger the workflow by performing an activity that meets the configured conditions.

2. Once the workflow executes, the Webhook action will be triggered.

3. Check your configured webhook URL to verify that the event data has been received.

#### Important Notes

* The webhook works based on workflow execution.

* Creating a webhook alone will not trigger it.

* The webhook must be added under the **THEN – Actions** section of the workflow.

* The webhook will trigger only when the configured workflow conditions are met.
