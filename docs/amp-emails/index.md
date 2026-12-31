---
title: "AMP Emails"
description: "AMP emails explained by MSG91 for forward-thinking businesses. Create interactive, real-time email experiences that drive higher engagement."
---

**Beyond Static Emails: Meet AMP for Dynamic Engagement 📧✨**

**What is AMP?**  
AMP for Email is a game-changing [framework developed by Google](https://amp.dev/about/email) that turns your emails into interactive experiences! With AMP, you can create dynamic emails that allow recipients to do things like:

*   Fill out forms 📝

*   Make purchases 🛒

*   Schedule meetings 📅

*   And so much more—all without leaving their inbox! 🚀💼

**How to Send AMP Emails? 📧**  
Here’s how you can get started sending AMP emails to boost engagement:

1.  **Create a Template 🛠️**  
    **Use the** [**email builder**](/docs/transactional-email/how-to-create-email-template-in-msg91-with-builder) **to design your email, adding interactive elements like forms, buttons, and more! These features allow recipients to interact directly with your email—no need to leave the inbox!**  

2.  **Webhook Setup (Data Service) 🔗**  
    **To collect data from users who interact with your email, set up a webhook URL where the form submissions or actions will be sent.**  
    ****  
    **Important: When users submit data, email clients (like Gmail) send certain headers along with the data to your webhook. Your webhook must respond with these same headers in response headers to maintain proper communication with Google. Understand it \[**[**here**](https://amp.dev/documentation/guides-and-tutorials/learn/cors-in-email)**\].**  

3.  **Whitelisting Your Domain 🛡️**  
    **Before sending AMP emails, you need to whitelist your domain with email clients (such as Gmail or Yahoo). This process ensures that your emails are recognized as safe and legitimate.**  

    **Steps to Whitelist Your Domain:**

    *   **Step 1: Test your email to ensure it appears and behaves correctly by using \[**[**this testing facility**](https://developers.google.com/gmail/ampemail/testing-dynamic-email)**\]. 🔍**  

    *   **Step 2: Whitelist your sender domain \[**[**here**](https://amp.dev/documentation/guides-and-tutorials/start/email_sender_distribution)**\]. 📨 This process may take 2-3 weeks depending on the email client.**  

    *   **Step 3: While waiting for whitelisting approval, you can test your AMP email in Gmail:**  

        *   **Go to Gmail Settings > General > Dynamic Email.**

        *   **Click on Developer Settings and open the dialog.**

        *   **Add the email address you wish to whitelist for testing purposes. 🧪**

With these steps, you'll be on your way to creating dynamic, interactive AMP emails that will engage your audience like never before! 💡💌
