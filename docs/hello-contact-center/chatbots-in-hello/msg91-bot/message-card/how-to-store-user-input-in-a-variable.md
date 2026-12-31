---
source: "msg91-help"
title: "How to Store User Input in a Variable"
description: "Store user input in a variable with MSG91 easily and accurately. Capture responses, automate flows, and personalize interactions dynamically and reliably."
---

The chat bot can take user inputs and store them in variables as well. One can use these data and perform actions such as

1.  Record these user inputs in an excel sheet

2.  Update the data to a third party application such as CRM

3.  Perform data transfer through API and fetch real time data based on user interests

Follow below steps to store the user inputs in custom variables:

1.  Drag a message card to the canvas. Select the type as text.

2.  Type the message : “What is your name?”

3.  Check mark Input Expected from user

4.  MSG91 provides 4 pre-defined variables for one to use, customer\_mobile, customer\_name, customer\_email and Catalog.  

    ![Screenshot 2025-06-09 5.42.47 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/MBU3Me7qwYfl/dc365761-9724-4b42-aac4-632932536daf_Screenshot 2025-06-09 5.42.47 PM.png>)
5.  Select customer\_name and click on save.

    ![Screenshot 2025-06-09 5.44.20 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/MBU3Me7qwYfl/07fe50c7-4911-461f-aaa2-210bd412e242_Screenshot 2025-06-09 5.44.20 PM.png>)![Screenshot 2025-06-09 5.44.28 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/MBU3Me7qwYfl/b278fd14-e5cf-40ec-81b0-97a8d80cc4dd_Screenshot 2025-06-09 5.44.28 PM.png>)

1.  In order to create a custom a variable, follow below steps:

2.  Enter the question in the text card, such as '“ Which country do you live in?”

3.  Check the Input Expected from User check mark.

4.  Type “user\_country” or the variable name in the store response tab

5.  Click on the “Create user\_country” option pop-up.  

    ![Screenshot 2025-06-09 5.51.43 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/MBU3Me7qwYfl/5f4f42b1-4ea0-4883-804b-ccd152ad1fec_Screenshot 2025-06-09 5.51.43 PM.png>)

6.  Choose the variable type as custom or global  

    Custom Variable : Variables created in one flow are isolated and couldn’t be accessed in other flows.  

    Global Variable : Variables can now be defined globally and can be referenced with their values in any part of the bot.  

    ![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/MBU3Me7qwYfl/039d3fe5-ad74-4edd-9bb9-b64fda09a691_Screenshot 2026-02-09 at 6.00.58 PM.webp>)

7.  Click on save.

8.  One can also read the user inputs saved in the variables or use them for the data transfer using APIs.

9.  Drag a message card, and type the message as : “Do you confirm you live in {{user\_country}}? “. Click on Save.

10.  This will display/ read the user inputs provided by the user and will let you save it in a variable as well.
