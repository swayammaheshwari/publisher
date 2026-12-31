---
source: "msg91-help"
title: "Webhook Node"
description: "Learn how the Webhook Node in MSG91 lets your bot wait for external updates via a unique webhook URL, map responses to conversations, and advance the flow based on events."
---

### **1\. What is the Webhook Node?**

The Webhook Node is a building block you can drop into any chatbot flow to let your bot “listen” for updates from an outside system — for example, a payment gateway, your order management system, or your CRM — and then automatically continue the conversation based on what that system reports back.

Think of it as a doorbell for your flow. The moment you add a Webhook Node, MSG91 generates a unique web address (a “webhook URL”) for that step. You share this address with the outside system. As soon as that system sends information to the address, your bot flow moves forward on its own — no manual follow-up needed from your team, and no need for the customer to check back or refresh anything.

**TIP:**  A Webhook Node does not send anything on its own. It waits and listens. Something outside MSG91 (your payment gateway, your server, a third-party app) must be the one to call the webhook URL and hand over the data.

### **2\. How It Works, in Plain Language**

Here is what happens behind the scenes when you use a Webhook Node, explained without the technical jargon:

*   One link per company. The very first time you create a Webhook Node, MSG91 generates one unique webhook link for your account. You can reuse this same link across multiple flows and nodes, or choose an older link you have used before.

*   A secret key travels with the link. Each webhook link has a matching secret key. If you ever regenerate the key for a link, every Webhook Node across every flow that relies on that link switches to the new key at the same time — MSG91 will warn you before this happens, since it can affect flows your team is already running.

*   Only one format is accepted. The webhook only accepts data sent as a POST request in JSON format (a simple, structured way most payment gateways, CRMs, and backend systems already use to send data). This keeps the setup consistent no matter which system is calling it.

*   Every call needs a unique ID. Because many customers may trigger the same webhook link at different times, MSG91 needs a way to know which conversation an incoming update belongs to. That is the job of the “unique variable” you configure on the node (explained in detail in section 4).

*   Two ways to continue the flow. Once a Webhook Node receives (or fails to receive) a response, it hands the conversation over to the next step using either the Next connector, the Interruption connector, or a specific node you mapped under Events Configuration.

### **3\. Understanding the Webhook Node Settings**

When you open a Webhook Node in the flow builder, you will see the panel below. Each numbered callout matches the explanation underneath it.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/W5_XZXuBIPTu/weSfTW6KsQqF/2a68ee3c-0957-4a36-ab66-58f607ad24fc_pasted-image-0.webp)

**Figure 1 — Webhook Node configuration panel, with each setting numbered.**  

  **1    Auto-generated Webhook URL —** This is the ready-to-use address (shown as a cURL snippet) that MSG91 creates for this node. Copy it using the copy icon and share it with whichever outside system needs to call your bot — for example, paste it into your payment gateway’s “callback URL” or “webhook URL” field.

  **2    Select Unique Variable —** Pick (or create) the variable that will act as this transaction’s one-of-a-kind ID — for instance an order ID, payment ID, or ticket number. MSG91 uses this ID to match an incoming webhook call to the correct, already-running conversation.

  **3    Select Webhook Response Key —** Pick (or create) the variable that will store the full data sent back by the outside system. Once saved, you can reuse this data anywhere later in the flow — for example, to show the payment amount or order status in a message.

  **4    Update Webhook Settings (Method & Path) —** Choose how the outside system should send the unique ID from step 2 — either as a query parameter in the web address, or inside the JSON data — and enter the exact field name or path it will use. This tells MSG91 precisely where to look for the ID inside each incoming call.

  **5    Events Configuration —** Decide what happens next for different outcomes. Use “Select Event” to pick a status (such as success or failure) and “Select Node” to choose which node the flow should jump to for that status. Click “+ Add Event” to map additional outcomes, or use the trash icon to remove one.

  **6    Save Button —** Always click Save after making changes, or your webhook settings will not be applied to the live flow.

  **7    Next connector —** Connects to the node that should run once the webhook responds normally (the default, successful path).

  **8    Interruption connector —** Connects to the node that should run if something goes wrong while waiting — for example, no response arrives, or the customer sends a new message before the webhook completes.

**Quick Reference Table**

**Setting**

**What it does**

**Webhook URL**

The unique address the outside system must call with a POST request in JSON format.

**Unique Variable**

Identifies which conversation an incoming call belongs to.

**Webhook Response Key**

Variable that stores the full incoming data for later use in the flow.

**Method & Path**

Tells MSG91 where inside the request to find the unique ID (query parameter or JSON path).

**Events Configuration**

Routes the flow to different nodes based on the webhook’s outcome/status.

**Next connector**

Path taken on a normal, successful response.

**Interruption connector**

Path taken if the webhook fails, times out, or is interrupted.

### **4\. How the Webhook Knows Which Payment It Belongs To (and Whether It Succeeded)**

This is one of the most common questions teams ask: since every customer shares the same webhook link, how does the bot know which incoming call belongs to which customer — and how does it know whether that particular payment succeeded or failed? It comes down to two separate mechanisms working together.

### **Part 1 — Matching the call to the right conversation (Unique Variable)**

When your flow generates something that needs external confirmation — a payment link, for example — it also generates a one-of-a-kind ID for that transaction, such as an order ID or payment ID, and stores it in the variable you picked under Select Unique Variable.

You then instruct the outside system (your payment gateway, CRM, etc.) to send that same ID back when it calls the webhook — either as a query parameter in the URL or inside the JSON body, based on what you configured under Method & Path. When the webhook call arrives, MSG91 compares the ID inside it against the ID stored in each waiting conversation. The moment it finds a match, it knows exactly which customer, which order, and which conversation this update belongs to — even if hundreds of other customers are waiting on the same webhook link at the same time.

### **Part 2 — Detecting success or failure (Webhook Response Key + Events Configuration)**

Matching the ID only tells the bot which conversation to update — it does not, by itself, say whether the payment succeeded. For that, the outside system also sends a status field in its response (for example, “status”: “success” or “status”: “failed”). This entire response is captured in the variable you chose under Select Webhook Response Key, so you can reuse any part of it later in the flow.

You then tell MSG91 what to do for each possible outcome under Events Configuration: pick the status/event value under Select Event, and choose which node the flow should move to under Select Node. For example, map the “success” event to your order-confirmation node, and the “failed” event to a retry-payment node. This mapping is what actually makes the bot behave differently depending on whether the payment went through.

### **Worked example**

1.  A customer clicks a payment link the bot generated for order ORD-1234. The bot has already stored order\_id = “ORD-1234” in the Unique Variable.

2.  The payment gateway is configured (on its side) to call your webhook URL with order\_id included, plus a JSON body carrying the payment status.

3.  The customer completes payment. The gateway calls the webhook with order\_id=ORD-1234 and a body such as {"status": "success", "amount": 499}.

4.  MSG91 matches order\_id=ORD-1234 to the exact conversation that generated it — not any other customer's conversation.

5.  The full response is saved into your Webhook Response Key variable, so its details (like the amount) can be reused in later messages.

6.  Under Events Configuration, the “success” event is mapped to your “Order Confirmed” node, so the flow jumps there and shows the confirmation message.

7.  If the gateway had instead sent "status": "failed", the flow would follow whichever node you mapped to the “failed” event instead — for example, a retry-payment message.

**TIP:**  If no incoming call ever arrives, or its ID does not match any waiting conversation, the flow falls back to the Interruption connector instead of leaving the customer stuck.

### **5\. Handling Multiple Webhook Calls at Once**

Some flows send a customer more than one link at a time — for example, two different payment options. Here is how MSG91 handles that:

*   If the customer completes the first payment link, the flow runs the steps attached to that first Webhook Node.

*   If a second payment then comes in, the flow moves on and runs the steps attached to the second Webhook Node.

*   If multiple incoming calls share the same unique ID at the same time, MSG91 processes them strictly in the order they arrived (First In, First Out). Any mix-up caused by two systems reusing the same ID is treated as an issue on the sending system’s side, not the bot’s.

**TIP:**  Because of this, always use an ID that is genuinely unique per transaction — such as an order number or payment reference — rather than something that could repeat, like a customer’s name.

## **6\. Use Cases: Where the Webhook Node Helps**

The Webhook Node is useful anywhere your bot needs to wait for confirmation from another system before it can safely continue the conversation. Some common examples:

### **Payment confirmation**

Your bot sends a customer a payment link. A Webhook Node waits for the payment gateway to confirm the result. On “success”, the flow moves to a thank-you and order-confirmation message; on “failed”, it routes the customer to a retry-payment message instead — all without anyone on your team checking manually.

### **Order and delivery status updates**

Your order management or logistics system calls the webhook whenever an order status changes (packed, shipped, out for delivery, delivered). The bot immediately shares the update with the customer in the same chat, without the customer having to ask “where is my order?”

### **Lead or CRM sync confirmation**

After your bot collects a customer’s details and pushes them into your CRM, a Webhook Node waits for the CRM to confirm the record was saved successfully before showing the customer a “you’re all set” message — so you never confirm something that didn’t actually get saved.

### **Appointment or booking confirmation**

A scheduling system confirms that a slot was booked successfully. The Webhook Node waits for that confirmation, then the bot shares the appointment details, a calendar link, or a reminder message.

### **OTP or identity verification callbacks**

A verification service posts back the result of an OTP or ID check. The bot only allows the customer to proceed once that confirmation is received, keeping sensitive next steps gated behind a real verification.

### **Multiple offers or plans in one conversation**

If your bot offers a customer more than one payment link (for example, two subscription plans), separate Webhook Nodes track each link independently, so the correct follow-up message is shown no matter which one the customer completes first.

### **7\. Step-by-Step: Setting Up a Webhook Node**

1.  Open your flow in the Flow Builder and add a Webhook Node at the point where the bot should wait for an external update.

2.  Copy the auto-generated Webhook URL shown in the node’s panel (callout 1), or select an existing company webhook link if you already have one.

3.  Under Select Unique Variable, choose the variable that will identify each transaction (for example, order\_id or payment\_id).

4.  Under Select Webhook Response Key, choose the variable that should store the full data sent back by the outside system.

5.  In Update Webhook Settings, choose whether the unique ID will arrive as a query parameter or inside the JSON data, and enter the exact key or path.

6.  Under Events Configuration, click + Add Event for each outcome you want to handle (for example, success, failed, timeout) and choose which node each outcome should lead to.

7.  Connect the Next and Interruption connectors to the appropriate following nodes.

8.  Click Save.

9.  Share the copied webhook URL with your payment gateway, CRM, or backend team so they can configure it as a callback/webhook endpoint on their side.

### **8\. Tips & Best Practices**

*   Always test with a real call from the outside system (or a tool like Postman) before going live, to confirm the unique ID and data are being read correctly.

*   Use a truly unique value (order ID, payment reference, ticket number) as your Unique Variable — never something that could repeat across customers.

*   Map at least a “success” and a “failure/timeout” event under Events Configuration so customers are never left waiting with no response.

*   If you regenerate your webhook key, inform anyone on your team who has shared the old link with an external vendor, since it will stop working for them.

*   Remember that only POST requests with JSON data are accepted — check this with your technical contact on the sending system’s side if calls are not coming through.

## **9\. Frequently Asked Questions**

### **Can I use the same webhook link in more than one flow?**

Yes. The webhook link is created per company/account, so you can reuse it across multiple Webhook Nodes and flows. Each node is told apart using the Unique Variable you configure.

### **What happens if the outside system never calls the webhook?**

The conversation will follow the Interruption connector, which you can use to show a fallback message, retry, or hand off to an agent.

### **Can I change the webhook URL later?**

Yes, you can generate a new key for the link. Keep in mind this updates the key for every Webhook Node using that link, and MSG91 will show a warning before this change is applied.

### **What data format does the webhook accept?**

Only POST requests with a JSON body are supported. Other methods (like GET) or non-JSON formats will not work.
