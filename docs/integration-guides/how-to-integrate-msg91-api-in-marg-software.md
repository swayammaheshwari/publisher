---
source: "msg91-help"
title: "MARG software- How to integrate MSG91 API"
description: "Integrate MSG91 API with MARG software. Automate notifications, send SMS and OTP, and streamline business workflows reliably across accounting systems."
---

To integrate MSG91 API into Marg software follow the below-mentioned steps:

1\. Open your Marg software settings.

2\. Open your Master's option then click on Marg setups.

3 Then open the control room after that SMS setup.

4\. There is a window open after selecting these options, into which you have to do some changes.

5\. There is an option of string into which we have to put the string by using the developer tool option into the user's account.

6\. Paste the below API in the string: [https://control.msg91.com/api/sendhttp.php?user=YourUsername&password=YourPassword&mobiles](https://control.msg91.com/api/sendhttp.php?user=YourUsername&password=YourPassword&mobiles=)**\=<<1>>&message=<<2>>&sender=ABCDEF&route=4&country=91**

**There are some other options through which you are required to do some changes that are :-** (2)  Options  
1\. MSXML 2. XMLHTTP Win HTTP request

A. In this, you have to select - 2

B. Convert SMS into universal hex code, in this we fill - 1

C. SMS of the bill on new modify and print it and you have to select Y for yes.

D. Another option is for sending an SMS to party balance and bill details it and you have to select Y.

After doing all the changes, press escape and save the settings.
