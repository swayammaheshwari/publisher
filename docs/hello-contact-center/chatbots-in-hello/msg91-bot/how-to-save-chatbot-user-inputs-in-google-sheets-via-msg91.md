---
source: "msg91-help"
title: "How to Save Chatbot User Inputs in Google Sheets via MSG91"
description: "the doc is a guide on how to save the user responses in the Google sheet automatically when Chatbots are used "
---

With MSG91’s Google Sheets plugin, you can seamlessly store user responses from your chat bot into a connected Google Sheet. Refer to the video attached or follow the steps below to get started:

* * *

### **✅ Step 1: Set Up Your Chatbot Flow**

1.  **Open your MSG91 Chatbot in Hello Ticketing and chat center.**

2.  **Create a new flow** or use an existing one.

3.  Add a series of [**message cards**](/docs/hello-contact-center/chatbots-in-hello/msg91-bot/message-card) (e.g., text questions) to collect user responses.

4.  For each question, **save the responses in variables**. Refer this [doc](/docs/hello-contact-center/chatbots-in-hello/msg91-bot/message-card/how-to-store-user-input-in-a-variable) to understand how to create custom variables to store user response.  

**Example**:  
Create message cards for the following questions and save responses as:

**Question**

**Variable Name**

What is your name?

customer\_name

Which country do you live in?

country\_selected

Which is your favourite car?

car\_selected

What is your hobby?

user\_hobby

* * *

### **✅ Step 2: Prepare Your Google Sheet**

1.  Open **Google Sheets** from your Google account.

2.  Create a new spreadsheet and **add column headers** that match the information you want to collect.  

**Example column headers**:  

*   Name

*   Country

*   Car

*   Hobby

_(Make sure they correspond to the variables above.)_  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/cbaSqovHEWZA/c57ab8b7-d490-4d27-adab-00c6b23028fa_image.webp)

* * *

### **✅ Step 3: Connect Google Sheets Plugin in MSG91**

1.  Go back to your chatbot flow in MSG91.

2.  From the **right-side panel**, click on **Connections**.

3.  **Drag and drop the "Plugin" card** onto your chatbot flow (canvas area).  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/cbaSqovHEWZA/81050c60-48cb-46c7-a7cc-94d89816ba27_image.webp)

* * *

### **✅ Step 4: Configure the Plugin**

1.  Click on the Plugin card → **Add Flow** → Select **Google Sheets**.

2.  Connect your **Google Account** (use the same account where your spreadsheet was created).

3.  From the dropdown:

    *   Select your Google Sheet

    *   Choose the correct worksheet (e.g., **Sheet1**)  

4.  The columns from your sheet will now auto-populate below.

5.  Select the columns in which you wish to add the data.

6.  Click **Test**:

    *   Enter sample values for each column.

    *   Save and confirm that these values appear in your sheet.

7.  If successful, click **Save**.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/cbaSqovHEWZA/1a54b43d-2368-461f-9c8c-9caf195503ec_image.webp)

* * *

### **✅ Step 5: Save Details**

1.  On the Plugin card, click the **bullet point icon**, then click the **Save**.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/cbaSqovHEWZA/acd765dd-7c54-42c3-99de-67bc0c0f3861_image.webp)

* * *

### **🎉 You’re Done!**

Now, whenever a user interacts with your chatbot and fills out the flow, their responses will be automatically logged into your Google Sheet in real time.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/cbaSqovHEWZA/5a5118af-e22a-47d0-84cb-e936243c38c1_image.webp)

* * *

### **🛠 Need Help?**

If you face any issues:

*   Double-check your variable names and column headers

*   Ensure the Google Sheet is accessible via the connected account

*   [Schedule a Meeting](https://calendly.com/onbording-msg91/20-min-onbording) or drop an email at support@msg91.com
