---
source: "msg91-help"
title: "Mark Complete Feature: Excluding Converted Users from an Ongoing Campaign"
description: "Learn to auto-exclude converted users from an ongoing MSG91 SMS campaign using Mark Complete with Segmento, without pausing the rest."
---

### **📌 Use Case**

Is it possible in MSG91 SMS campaign that is initiated via CSV or segment, to exclude or suppress specific numbers (without using any external plugin) from an ongoing campaign journey, so that users who have already converted (e.g., on Day 1 or Day 2 of a 10-day campaign) do not receive further messages, without pausing the entire campaign?

* * *

### **✅ Solution Overview**

MSG91 provides a **“Mark Complete”** feature that allows you to automatically **exit specific users from an ongoing campaign flow** based on defined conditions.

This can be achieved by:

*   Creating a **Segmento list** of converted users

*   Configuring the campaign to **mark users as complete** when they match that segment

Once configured, the campaign will **stop for those users only**, while continuing for the remaining audience.

* * *

## **⚙️ Step-by-Step Configuration**

### **Step 1: Open Campaign Settings**

*   Log in to your MSG91 dashboard

*   Navigate to **Campaign**

*   Open the required campaign

*   Click on **Settings**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/q4LzU3YQIJHM/8f5554fb-25d3-432b-879a-1a82ea07216f_pasted-image-0.webp)

* * *

### **Step 2: Locate “Mark Complete” Option**

*   Click on the **Settings (gear icon)**

*   Find the **“Mark Complete”** option  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/q4LzU3YQIJHM/44c24d0a-ed58-4139-9c88-2ee5d5128a0c_pasted-image-1.webp)

📌 This setting determines **when a user should exit the campaign flow**

* * *

### **Step 3: Configure via Segmento (Recommended)**

*   Select **“Via Segmento”**

*   Choose the relevant **phonebook (Segmento list)**

*   Apply conditions such as:

    *   status = converted

    *   or lead\_status = purchased

* * *

### **📊 How It Works**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/q4LzU3YQIJHM/3aa90555-3f4c-4cb9-a208-799b0f586145_pasted-image-2.webp)

*   Add converted users to the selected **Segmento list** (via API, CSV upload, or manual update)

*   Once a user matches the defined condition:

    *   They are **automatically marked as complete**

    *   They **exit the campaign flow immediately**

*   The campaign continues for all other users
