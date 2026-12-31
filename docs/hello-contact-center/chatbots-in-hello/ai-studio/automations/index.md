---
title: "Automation Sets and Follow-up message"
description: "Learn how to manage Automation Sets in AI Studio, map inboxes to specific sets, configure versions and AI models, enable sentiment tagging and notifications, run dry tests, and automate replies, follow-ups, and holding messages."
---

Automations define AI-driven actions that run during or after customer conversations across your inboxes.

## A. Default Automation Sets & Inbox Mapping

1. Select **Automations** from the **AI Studio** menu.

2. Manage your **Automation sets**:

   * **Default set:** The built-in fallback set (cannot be deleted, though it can be renamed).

   * **+ New automation set:** Create custom sets (e.g., for *Sales* or *Support*) with tailored rules.

3. Under the **Inboxes** table, use the **Automation set** dropdown next to each inbox to map it to a specific set (each inbox can belong to only one automation set at a time).

![aistudio-automation.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/LVdTpZJ-v8c8/32df1d21-2afc-49e4-a9dd-aaca7450ef58_aistudio-automation.webp)

## B. Setting Up Rules, Models & Testing

Open an automation set to configure its version, AI models, and four core automations:

### 1. Set Versions, Inboxes & AI Models

![Gemini_Generated_Image_u4l7ywu4l7ywu4l7.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/oReC4gnxTXKV/a02d2304-8853-42a4-861f-532e14ab3682_Gemini_Generated_Image_u4l7ywu4l7ywu4l7.webp)

* **Set Versions:** Manage **Draft**, **Testing**, or **Live** versions from the **Set Versions** dropdown in the top-right corner.

* **Inboxes using this set:** View or assign the inboxes mapped to this automation set.

* **AI model & Fallback model:** Select the primary **AI model** and a **Fallback model** to run your automations.

### 2. Configure Sentiment Tagging, Notifications & Dry Run

![ai studio sentiment tagging..png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/oReC4gnxTXKV/0e33b545-233c-44b0-a789-7c2e4447ea54_ai studio sentiment tagging..webp>)

* **Customer sentiment tag:** Evaluates closed tickets or ended calls and applies a lead tag (e.g., *Hot Lead*, *Warm*, *Lost Interest*) using the default prompt or a custom prompt.

* **Notification:** Configure who gets notified (**Send when**, **Send to**), via which **Channels** (e.g., *In-app*, *Email*, *WhatsApp*, *SMS*), and the alert **Message** template.

* **Dry Run (**`Run on past conversations`**):** Test your configuration against previously closed tickets without sending messages, applying tags, or notifying users before publishing the version live

### 3. Configure Reply Review, Follow-Up & Holding Messages

![aistudio-holding message.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/oReC4gnxTXKV/596a16c4-c5cb-4479-bbbd-b6daccd344d3_aistudio-holding message.webp>)

* **Agent reply review:** Scores agent responses (1–5) upon ticket closure and tags them as **Good** or **Needs Review**.

* **Customer follow-up:** Sends automated follow-up messages after a configured **Wait time** (up to **Max times**) when a customer stops replying.

* **Agent delay holding message:** Sends a holding message (e.g., *"We are working on it"*) when an agent exceeds the configured response **Wait time** (up to **Max times**).
