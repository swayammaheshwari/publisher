---
source: "msg91-help"
title: "Validation Settings in Message Card"
description: "Configure validation settings in message cards with MSG91 carefully and accurately. Ensure correct input, prevent errors, and maintain smooth flows reliably."
---

This help doc guides you how you can make sure the user inputs provided by the user is a valid input.

MSG91 bot allows one to validate the user provides a correct a valid reply to your question.

1.  **Attempts provided** : One can set the number of attempts the user can be given in order to provide a user response of a question.

2.  **Validation Error Message** : If the user provides an invalid user input, after very attempt the bot can send a custom validation message set for the user. For example, “Kindly provide a valid input.” OR “{user\_name}} is not a valid input. Kindly enter a valid alphabetic name.”

3.  Set the action that bot needs to take after unsuccessful attempts as well

4.  **Drop from the bot** : Send the message and perform the action specified under the bot drop-off section.

5.  **Skip the question** : Skip the question and proceed to the next card connected.

6.  **Proceed to fallback** : Skip the question and move to the next card connected to the fallback connnector.

7.  Additional Validation settings allow one to set the minimum and maximum length of the user inputs required.

8.  One can also set the regular expression if required. Refer to ChatGPT to get a valid regex for a user input. For ex: One can write a regex that ensures that the user inputs a valid 12 digits aadhar card number.

9.  ![Screenshot 2025-06-09 6.06.03 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/2a3uF3m30M4R/f8lnfFaXmwMc/P91JQDXjsNo5/SJ2MugKgpg5F/2z45mE6ixJ25/a0823f61-003f-48cb-be31-ff78bfbb24b9_Screenshot 2025-06-09 6.06.03 PM.png>)
