---
source: "msg91-help"
title: "Workflows"
description: "Manage workflows in Hello with MSG91 effectively. Automate processes, trigger actions, and optimize operations reliably for all interactions."
---

Workflows allow you to automate actions in Hello, such as assigning tickets to the right team/agent/bot or sending an auto-reply when certain conditions are met. With workflows, you can automate repetitive tasks, respond instantly, and ensure tickets always reach the right place. They are composed of conditions (what you’re looking for) and actions (what you want to make happen).

***

## 🔧 Steps to Set Up a Workflow

1. Login to your MSG91 Account → Click on **Hello (Contact Center)**

2. **Navigate to Manage Section**

   * Go to **All Inboxes** under the **Manage** section.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/d8db4113-08e6-4cff-90e6-2f5b95c9abae_image.webp)

1. **Select a Channel**

   * Find the channel where you want to add a workflow.

   * Click on the **three dots (⋮)** next to the channel name.

   * Select **Workflow**.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/965da6b1-50f3-4d45-a39a-be814d035c08_image.webp)

1. **Create a Workflow**

   * On the top right corner, click **Create Workflow**.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/09f80dd8-f279-4c6e-adc6-3a660d9945f5_image.webp)

1. **Set the Conditions (IF section)**

   * Define the condition that will trigger the workflow.

   * If the message body contains, does not contain any keyword or has any value, for example the message contains keywords like *help*, *urgent*, *and support*.

   * If a phone number equals to, starts with, or ends with a mobile number, such as number of an important client or a customer

   * If the message inbound time is in between a time duration for example one can set if a message is received during non-working hours.

   * Set multiple conditions with “OR” and “AND” combinations.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/c278f7d6-1402-4b59-938e-a7d4c9bcc760_image.webp)

1. **Define the Action (THEN section)**

   * Choose what happens when the condition is true.

   * Assign the ticket to a team, agent or Chat bot

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/f0c15ef9-439c-4538-bb1f-92daef635f55_image.webp)

* Please note: You can personalize the automated reply by including the customer’s name, email address, or ticket ID. Variables can be inserted by enclosing them within ##. For example: ##customer_mail##, ##customer_name##, or ##ticket_id##

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/4d2bd25c-fcc4-4000-bd47-efb68eaa963f_image.webp)

* Example:

  * Assign the ticket to the **Support Team**.

  * Send an **auto-reply** acknowledging the message.

1. **Save & Activate**

Review your workflow.

Click **Save** to activate it.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/21bea6f2-8642-4c52-9b5a-7b84e7900716_image.webp)

1. One can enable or disable the flow by turning the toggle on present at the top right corner of the page next to **ENABLE**. 

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/nONhxxK2VCaE/QCJTXXor0h23/97714b09-2310-4aa8-9e58-15124414ad18_image.webp)

## Workflow through Segmanto

Workflows through Segmento allows you to automate actions based on customer information, attributes, interests and activities. If a customer's details are available in Segmento, businesses can define specific conditions and configure corresponding actions to enable targeted communication and personalized customer engagement.

**1. The initital process remains the same:**

Log in to MSG91 → Open Hello (Contact Center) → Go to Manage → All Inboxes → Select the desired channel → Click the three-dot menu (⋮) → Select Workflow → Click Create Workflow.

After clicking on Create Workflow, click on IF conditions and then click on the **"In Segmanto"** option.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/QCJTXXor0h23/1cf44120-875c-4930-be76-64be175dda8b_image.webp)

**2. Set the Conditions (IF section)**

* Define the condition that will trigger the workflow.

* If the message body contains, does not contain any details or has any value available in MSG91 segmanto service, for example the message contains details like phone number, email, city etc.

* If a phone number is exactly, is not exactly, starts with, contains, in, not in, is empty or is not empty.

* Then select the phone number or other field value to complete the condition.

* Set multiple conditions with “OR” and “AND” combinations.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/QCJTXXor0h23/857718f3-8d82-47fd-8aa3-59ffc9c92e95_image.webp)

**3.Define the Action (THEN section)**

* Choose what happens when the condition is true.

* Assign the ticket to a reply, assign, change status, tags or webhook.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/QCJTXXor0h23/b7b15885-db5e-467c-9fec-3520c3f01fdd_image.webp)

#### 4. **Save & Activate**

* Review your workflow.

* Click **Save** to activate it.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/QCJTXXor0h23/c9bf56a5-2afc-442b-9691-862316914994_image.webp)

5.One can enable or disable the flow by turning the toggle on present at the top right corner of the page next to **ENABLE**. 

![image.png](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/QCJTXXor0h23/99a69466-ea50-4ff8-8412-a3c73a762ba5_image.webp)

## 📝 Example Workflows

* **Keyword-based Routing** → If message contains “urgent,” assign to Support Team.

* **After-hours Auto-reply** → If message arrives outside working hours, send a reply: *“We’re offline right now, but will get back to you soon.”*

* **Bot Handover** → If query is about product details, route to **Bot**; if billing-related, route to **Finance Team**.

***

**Understanding How AND/OR Conditions Work in a Workflow**\
****

Let’s take an example to understand how the AND and OR conditions function in a workflow:

1. Use the **OR condition** when either of the conditions needs to be true.

 **Example**: If a client wants a workflow where a ticket should be assigned to the Customer Support Team when the message body contains either the keyword “help” or “support”, the OR condition should be used between the two keywords.

2. Use the **AND condition** when both conditions must be true at the same time.

 **Example**: If the workflow should assign a ticket to the Hello Sales Team only when the message body contains both keywords “demo” and “hello”, then the AND condition should be applied.

In summary:

3. Use **OR** when at least one condition should be true.

4. Use **AND** when all conditions must be true simultaneously.

***

**Auto Spam Workflow:**

1. If you don’t have the spam workflow, and you mark any email as spam, the workflow will be created automatically in your inbox, and the email ID will be added to it.

2. If you have the existing workflow spam and you will mark any new mail as spam, then it will get added to the existing workflow.

**Note**: The workflow works only for the first time when a new ticket lands in hello. Post that, one can create chat bots to set an automated message and resolve the customer queries raised later.\
Also we provide auto assigning the tickets to agents or teams based on the priority set by the manager. Check out how to set the priority and permission through this [help doc](/docs/hello-contact-center/inbox-settings/permissions).

In case you face any issues, drop us an email at <support@msg91.com>.
