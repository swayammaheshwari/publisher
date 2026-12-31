---
source: "msg91-help"
title: "Conversation logs"
description: "Learn how to access Conversation logs in AI Studio, filter session entries by criteria, and view detailed execution traces for each conversation."
---

Select **Conversation logs** from the **AI Studio** menu.

![aistudio-logs.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/dcMCB_NBilQp/78611964-1adc-47a9-a59b-a55c9e652e07_aistudio-logs.webp)

Click the **Filter** button in the top-right corner to narrow down logs by specific criteria, or use the refresh icon next to it to load the latest entries.

Review key session details directly from the table columns:

* **Unique ID & Chat ID:** Unique identifiers for the bot execution session and conversation thread.

* **Inbox type:** Channel source (such as `whatsapp`, `chat`, or `trial`).

* **Integrated inbox ID, User Inbox ID & User number:** Connected channel number and customer contact identifiers.

Click **View Logs** under the **Action** column on any row to inspect the detailed step-by-step execution trace and responses for that conversation.

### Inspecting Execution Details (`View Logs` Modal)

![logs-view-log.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/dcMCB_NBilQp/be49ebf1-7918-4ab0-83e4-4186a7eacca2_logs-view-log.webp)

When you click **View Logs** on any conversation row, the **View Logs** modal displays three key areas:

1. **Execution Steps (Left Panel):** Lists each chronological step processed by the bot (e.g., `input_processing`, `node_send`), showing the message content and whether user input was expected.

2. **Step Details (Top-Right Panel):** Displays metadata for the selected step, including **Step** number, **Node name**, **Node type**, **Node ID**, **Flow name**, **Flow ID**, **Action** (e.g., `flow_matched`), and **Response type**.

3. **Response Payload (Bottom-Right Panel):** Shows the raw JSON response returned during that step (such as `action`, `flow_id`, `flow_name`, and `next_node_id`) for debugging flow routing.

### Filtering Conversational Logs

![filter-conversation-logs.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/dcMCB_NBilQp/540f7481-dc5d-4497-8e81-b5e74bad3f96_filter-conversation-logs.webp)

1. Click the **Filter** button in the top-right corner of the **Conversational Logs** page.

2. Enter one or more search parameters to narrow down specific bot sessions:

   * **Session id:** Filter by the unique bot session identifier.

   * **Chat id:** Filter by the conversation thread ID.

   * **Inbox type:** Filter by channel type (e.g., `whatsapp`, `chat`, or `trial`).

   * **Integrated inbox id:** Filter by the connected business number or inbox identifier.

   * **User inbox id:** Filter by the customer's channel identifier or phone number.

3. Click **Apply** to view matching logs, **Reset** to clear active filters, or **Cancel** to close the filter drawer.
