---
source: "msg91-help"
title: "How to Connect MSG91 with Claude Using a Custom Connector (MCP)"
description: "Learn how to add the MSG91 custom connector to Claude via the Model Context Protocol (MCP), including prerequisites, server URL accuracy, and tool access approvals."
---

### **Overview**

The MSG91 connector lets Claude work with MSG91 through the Model Context Protocol (MCP), so you can ask for help with MSG91 in plain language instead of searching through documentation by hand. You add it to Claude as a **custom connector** using the MSG91 MCP server URL.

**MCP server URL:**

<https://mcp.msg91.com/mcp>

Copy the URL exactly as shown. A missing character or an extra space is the most common cause of connection errors.

### **Before You Begin**

* A Claude account ([claude.ai](http://claude.ai) web or the Claude desktop app).

* Permission to add custom connectors on your Claude plan. On Team or Enterprise plans, an organization admin may need to allow custom connectors first.

* An active MSG91 account. You will log in to MSG91 during setup.

### **Step-by-Step: Add the Connector**

[▶ Watch the video](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/mtWH6NqmN5Kq/fd3c3e44-293d-44ff-8981-bcfbf092fd10_MSG91%20Claude%20Custom%20Connector%20%28online-video-cutter.com%29.mp4)

1. Open **[claude.ai](http://claude.ai)**, click your name at the bottom left, and open **Settings**.

2. Select **Plugins** in the left menu. The Plugins page opens.

3. Click **Add** at the top right, then choose **Add custom connector**.

4. In **Server URL**, paste <https://mcp.msg91.com/mcp> and click **Continue**.

5. Enter the name MSG91. Leave **Sign-in method** on **OAuth** (detected automatically) and the OAuth client on its default. Click **Add**.

6. Claude shows "Connecting to MSG91..." and opens the MSG91 login page ([control.msg91.com](https://control.msg91.com)). Log in with your MSG91 account and authorize access.

7. You return to Claude with the message **Connected to MSG91**.

### **Approve Tool Access**

The first time Claude uses an MSG91 tool in a chat, it shows "Claude wants to use ... from MSG91" with three choices:

* **Deny**: Claude does not use the tool.

* **Allow once**: allowed for this request only.

* **Always allow**: Claude will not ask again for that tool.

Claude may ask once per tool, for example Quickstart and Get MSG91 API docs, before it reads your data.

### **What You Can Do with Claude**

Once the MSG91 connector is connected, you can ask Claude to perform these actions in plain language:

* **Fetch logs**: View delivery and activity logs for your messages, such as SMS, email, WhatsApp, and voice, and check the status of a specific message or campaign.

* **Create templates**: Draft and create message templates (for example, SMS, email, or WhatsApp templates) without opening the MSG91 dashboard.

* **Send messages**: Send messages to your contacts directly from the chat.

* **Fetch analytics**: Get reports and summaries such as delivery rates, failures, and usage over a date range.

*

**Example prompts you can try:**

* "Show me the delivery logs for my SMS messages sent today."

* "Create an OTP template with the text: Your verification code is ##OTP##."

* "Send a message to +91XXXXXXXXXX saying your order has shipped."

* "Give me the analytics for the last 7 days, including delivered and failed counts."

### **Need More Help?**

If these steps do not solve the problem, contact your Account Manager or MSG91 Support and include:

* The Claude app you use (web, desktop, mobile)

* The exact error message or a screenshot

* The steps you followed before the error
