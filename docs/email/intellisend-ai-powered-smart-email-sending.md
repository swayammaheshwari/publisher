---
source: "msg91-help"
title: "IntelliSend – AI-Powered Smart Email Sending"
description: "Leverage IntelliSend AI-powered smart email sending with MSG91 effectively. Improve deliverability, engagement, and performance automatically at scale."
---

### What is IntelliSend?

**IntelliSend** is a smart email-sending feature powered by artificial intelligence that generates dynamic variations of your existing email template. When enabled, it automatically creates double the variations and sends them at **2x** scale - helping you maximize engagement without any extra effort.  

**Note:** You won’t be able to preview the AI-generated variations, but your recipients will receive optimized, personalized versions based on your original template.

### How It Works -

#### Initial Sending

The first batch (e.g., 100 emails) is sent using your currently active template.  

IntelliSend follows a **version tree logic** where every version generates two new AI-powered variations, and the send volume **doubles at each step**. Here's how it works:  

![Screenshot 2025-04-23 at 12.05.08 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/qv9sdv3ttxz7/5deddc2e-f22a-4b0f-a7ba-690aada188ca_Screenshot 2025-04-23 at 12.05.08 PM.png>)

1.  **Initial Batch:**

    *   Send 100 emails using your original active template.

2.  **First AI Layer (A1 & A2):**

    *   AI generates **2 new versions (A1 & A2)**

    *   Sends **200 emails using A1**

    *   Sends **200 emails using A2**

3.  **Second AI Layer (B1 & B2 from A1, and B1 & B2 from A2):**

    *   A1 generates **B1 and B2 → Sends 400 emails each**

    *   A2 generates **B1 and B2 → Sends 400 emails each**

4.  **Third AI Layer (C1 & C2 from B1 and so on):**

    *   Each B-version (B1, B2...) generates its own C1 and C2

    *   Each sends **800 emails per version**

This **doubling pattern** continues, with every AI version creating **two more**, aiming to find the best-performing variants as volume increases.  

**How to Enable IntelliSend -**  

1.  **Go to the Templates section.**

2.  **Select the template** you want to use.

3.  **Click ‘Submit for Approval’.**

4.  **Once approved**, the **_IntelliSend_** _AI_ toggle will appear.

5.  **Enable the toggle.**

6.  **Set the initial send limit** (this defines how many recipients will get the original version).

7.  **Save the settings.**

    After the limit is reached, IntelliSend AI will automatically send dynamic versions to the rest at 2x scale.

![Enable the toggle from here.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/qv9sdv3ttxz7/a8678c00-3230-4668-bb56-1b0e3452e35c_Enable the toggle from here.png>)

### What Happens Behind the Scenes

*   All variables (e.g., `{{user_name}}`) are preserved.

*   New versions are generated and sent automatically

*   No manual intervention is required after enabling

*   If IntelliSend is turned off, emails will be sent from your manually selected active version  

    By following this, you can unlock the full power of IntelliSend and let AI do the heavy lifting for smarter, scalable email campaigns.
