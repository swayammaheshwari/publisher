---
source: "msg91-help"
title: "Custom Automation Sets"
description: "Learn how to create and manage Custom Automation Sets to tailor AI models, prompts, and notifications for specific inbox groups (e.g., Sales, Support, WhatsApp). Includes drafting, testing, and one-click deployment."
---

A **Custom Automation Set** lets you configure distinct AI models, custom prompts, notification rules, and follow-up timers for specific groups of inboxes (such as *Sales*, *Support*, or *WhatsApp*) instead of relying on the **Default set**. Unlike the Default set, custom sets support **version history**, **targeted inbox testing**, and **one-click deployment**.

![new-automation-set-create.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/35a579ec-71d1-46ad-8592-58eaf931a0d3_new-automation-set-create.webp)

### 1. Creating a Custom Automation Set

![custom-automation-set.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/afd1e5da-902c-4c17-b2bc-e58304a07fd9_custom-automation-set.webp)

1. Go to **AI Studio → Automations** and click **+ New automation set** in the top-right corner.

2. **Set name & Started from:** Enter a descriptive name (e.g., *Sales Set*) and choose **Default set** (or an existing set) in **Started from** to copy its base configuration, or clear it to start fresh.

3. **Inboxes using this set & AI Models:** Select the inboxes that should use this set, then choose your primary **AI model** and **Fallback model**.

4. **Automations in this set:** Toggle on any of the four automations (**Customer sentiment tag**, **Agent reply review**, **Customer follow-up**, **Agent delay holding message**) and click **Edit prompt** to customize.

5. Click **Save** to store your configuration as a draft/testing version, or **Deploy** to publish it immediately.

6. **Note:** An inbox can be mapped to only one automation set at a time. Mapping an inbox to a custom set automatically removes it from its previous set.

### 2. Customizing Prompts, Notifications & Dry Run

![custom-set-prompt.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/9fd5b551-9ccd-46cb-8968-6046f43b0a91_custom-set-prompt.webp)

1. Click **Edit prompt** on any automation rule inside your custom set.

2. **Custom Prompt (**`Edited for this set`**):** Toggle off **Use default prompt** to write your own instructions tailored to that inbox's workflow.

3. **Tags & Notifications:** Select **Tags it can apply** and configure **Notification** triggers (**Send when**, **Send to**, **Channels**, and **Message** placeholders).

4. **Dry Run (**`Run on past conversations`**):** Click **Run on past conversations** to simulate how your prompt behaves on previously closed tickets without sending messages, applying tags, or notifying agents.

### 3. Managing Versions (`Draft`, `Testing` & `Live`)

![manage-version-custom-set.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/f123140d-47a1-48f6-b771-5beb78aec339_manage-version-custom-set.webp)

Custom automation sets follow a safe three-stage lifecycle so changes never impact live customer chats until validated:

* **Draft:** Work-in-progress edits that never send messages or trigger notifications.

* **Saved Version (**`Testing`**):** Click **Save version** to snapshot your configuration (e.g., `v1 · testing`, `v2 · testing`). Switch between snapshots anytime using the **Set Versions** dropdown in the top-right corner.

* **Live Version (**`Deploy`**):** Click **Deploy** to make that version live for all inboxes mapped to the automation set. The previously live version automatically converts into a normal saved version.

### 4. Versions & Testing (`Assign` vs. `Deploy`)

![deploy-panel.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/de8b6ce9-48fd-4ab3-8e7b-1c0beabbf109_deploy-panel.webp)

Open the **Versions & testing** view of your custom set to control rollout and rollbacks:

* **Where each version runs:** Displays active testing overrides in priority order (checked top to bottom; the first match wins—drag rows to reorder).

* **Version history:** Lists every saved snapshot (`v1`, `v2`, etc.) with quick actions to **Assign** a version for targeted testing or **Deploy** it across all mapped inboxes.

### 5. Assigning a Testing Version to Specific Inboxes or Customers

![inbox-test.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/89dd89dc-deb1-4b6f-b9af-5c175d93d9bd_inbox-test.webp)

Before deploying a new version to everyone, validate it on real traffic without affecting your live setup:

1. Click **+ Assign version** (or click **Assign** next to a version in **Version history**).

2. Select the **Version** (e.g., `v2 · testing`) and the target **Inboxes**.

3. Choose **Who gets this version**:

   * **Everyone in these inboxes:** Overrides the live version for all conversations in the selected inboxes.

   * **Only specific customers:** Restricts the test to specific customer phone numbers or email addresses.

   * **Customers with a tag:** Applies the test version only to contacts carrying a specific tag (e.g., `beta-tester` or `VIP`).

4. *(Optional)* Check **End the test on** and pick a **Date range** so the inbox automatically reverts to its live version once testing ends.

5. Click **Assign** to activate the test.

### 6. Deploying a Version Live & Verifying Inbox Assignment

Once testing is complete, deploy your validated version so it runs across all inboxes mapped to the custom automation set:

![custom-set-deploy.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/61d5689d-240c-4fea-a5d9-95498aa9c4d9_custom-set-deploy.webp)

1. Open your custom set's **Versions & testing** page.

2. Click **Deploy** next to the tested version (e.g., `v2`) under **Version history**, or click **Deploy** in the top-right corner.

3. The selected version updates to **Live**, and any previously live version automatically reverts to a normal saved version.

![custom-set-verify-set-in-automation.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/xkhxquPB9Nyz/257bc7fa-acb9-42d4-bdf7-4dd290700dd4_custom-set-verify-set-in-automation.webp)

4. Return to **AI Studio → Automations** to verify the rollout:

* Your custom set card (e.g., **New Automation Set1**) appears alongside the **Default set** with the active **v2 live** badge.

* Under the **Inboxes** table, confirm that the target inbox's **Automation set** dropdown shows your custom set assigned.
