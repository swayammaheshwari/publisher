---
source: "msg91-help"
title: "Troubleshooting: Bot Not Working in Hello"
description: "Troubleshoot bot issues in Hello using MSG91 guidance efficiently. Identify errors, fix flows, and restore chatbot functionality reliably and quickly."
---

If users report that the chatbot is not responding or functioning as expected, follow these steps:

* * *

### **1\. Ensure the Bot is Associated with the Communication Channel**

After creating a chat bot in **Hello**, you must ensure it is linked to the communication channel where you want it to operate.

*   To verify this, refer to this help document: [**Help Doc**](/docs/hello-contact-center/inbox-settings/bot-settings)

* * *

### **2\. Check Ticket Assignment to the Chat bot**

*   Navigate to the ticket received for the communication.

*   Verify if the ticket is assigned to the **Chat bot** (see the image below).

    ![Screenshot 2025-08-02 2.07.09 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/yrKGrnTUfRel/873a1893-64fe-4904-bd99-9134585547d2_Screenshot 2025-08-02 2.07.09 PM.png>)

    If the chat bot is not assigned, click on the assignee name or the Person icon, then select "Bot" to manually assign it to the ticket.  

*   **Note:** The chat bot is automatically assigned to new tickets. However, if a ticket is already assigned to a human agent, you will need to manually reassign it to the chat bot.

* * *

### **3\. Test the Bot**

*   Send a test message to the communication channel/number again and check if the bot replies.

* * *

### **4\. Validate Keyword Matching**

*   Ensure the keyword you are using matches the intent set in the chat bot flow if you create a MSG91 Bot. Incorrect or mismatched keywords may prevent the bot from responding.

*   Add a fallback flow to make sure bot replies inspite the keyword mismatch.

* * *

### **5\. Hello Plan**

If you are on free plan of Hello then in that case as well you won’t be able to use the chat bot

* * *
