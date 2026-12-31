---
source: "msg91-help"
title: "How To Send RCS Messages"
---

**Send RCS messages:**

On the dashboard click on RCS.  

![Screenshot 2025-09-29 3.44.14 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/f497a4c6-62e0-471f-924c-170a97d0501b_Screenshot 2025-09-29 3.44.14 PM \(1\)_compressed.png>)

On the left-hand side menu, click on “Send RCS” to access the section for sending messages via your approved templates.  

![Screenshot 2025-09-29 3.44.38 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/21e090db-f1a8-4394-9479-0374c7ee3380_Screenshot 2025-09-29 3.44.38 PM \(1\)_compressed.png>)

**Sending RCS Messages – Options Overview**

When you click on **“Send RCS”**, a **pop-up** will appear showing you **two options** to send RCS messages:

1.  **Manually**  
    Send a single RCS message by entering the recipient's number and selecting the desired template. Ideal for quick, one-on-one communication.

2.  **CSV Upload**  
    Bulk-send RCS messages by uploading a CSV file with multiple contacts and variables. Perfect for mass communication with personalized content.  

![Screenshot 2025-09-29 3.44.51 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/264eced6-d182-4cbc-bb4a-c63058fcdc7c_Screenshot 2025-09-29 3.44.51 PM \(1\)_compressed.png>)

**Step 1.  To Send RCS Message via CSV File**

1.  Go to "Send RCS"  
    Click on the "Send RCS" option from the left-hand side menu.

2.  Choose the "**CSV**" Option  
    In the pop-up, select "CSV" as your sending method.

![Screenshot 2025-09-29 4.32.58 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/62f21362-39e3-45a8-ad74-6a93eeac885b_Screenshot 2025-09-29 4.32.58 PM \(1\)_compressed.png>)

3.  Fill in the CSV File

*   Add the recipient mobile numbers with Country Code.

    **Note:** **If the mobile numbers are entered without a country code, the message get failed (e.g., 91xxxxxxxxxx for India).**

*   Enter variable values exactly as required by your selected template (e.g., name, date, order ID).

4.  Upload the CSV File  
    Upload the filled CSV by clicking the “Choose File” or “Upload” button.

![Screenshot 2025-09-29 3.56.24 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/a10061d3-422c-4846-9002-3deb2dd27d9d_Screenshot 2025-09-29 3.56.24 PM \(1\)_compressed.png>)

5.  Select the Project ID and Template  
    Choose the RCS project id and template you want to send.

![Screenshot 2025-09-29 3.56.42 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/4620e9b3-28df-4ecd-9cf8-3dd444579bb0_Screenshot 2025-09-29 3.56.42 PM \(1\)_compressed.png>)

Preview & Review  
Once uploaded, preview the mapped data.

Click "Review & Send"  
After verifying the details, click “Review & Send” to initiate the message sending process.

![Screenshot 2025-09-29 3.56.54 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/f3ba313e-289c-4a27-ae50-40c2e3bf1e12_Screenshot 2025-09-29 3.56.54 PM \(1\)_compressed.png>)

**Step 2. To Send RCS Message via Enter Manually**

*   Enter all the mobile numbers you wish to send RCS.  
    Enter the mobile numbers with country code (e.g., 91xxxxxxxxxx for India).

*   You can separate multiple numbers using commas.

*   You can add up to **1,000 numbers** in a single submission.

![Screenshot 2025-09-29 4.57.21 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/184b5886-223e-4d45-a69f-b69174183052_Screenshot 2025-09-29 4.57.21 PM \(1\)_compressed.png>)

Next, select the **project id and the template** which you want to send.

\-Click "Review & Send"

![Screenshot 2025-09-29 4.57.37 PM (1).png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/nkexPnmOeyLv/np6KnifTBh61/e4c29c5e-96e7-4a87-9159-e148b9f6a85c_Screenshot 2025-09-29 4.57.37 PM \(1\)_compressed.png>)

**Note:**  
1\. **If the mobile numbers are entered without a country code, the message get failed. (e.g., 91xxxxxxxxxx for India).**

2.  **RCS has a 30-day retry window, so the message will remain in the queue for an extended period.**  

**Chargeable Events for RCS:**  

We will charge only in the f**ollowing cases:**

*   **Sent**

*   **Delivered**

*   **Read**

Note on “Sent” Status:  
When an RCS message shows as Sent, it means it has reached the user’s RCS app, but the user’s phone might be temporarily offline (for example, their internet is off), the message will be automatically delivered once the device reconnects. hence, it is a valid chargeable event.
