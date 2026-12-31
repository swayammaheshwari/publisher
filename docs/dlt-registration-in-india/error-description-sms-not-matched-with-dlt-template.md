---
source: "msg91-help"
title: "Error Description- SMS not Matched with DLT Template."
description: "Fix error “SMS not matched with DLT template” with MSG91. Ensure correct templates, avoid rejections, and maintain messaging efficiency reliably."
---

Video link - [**https://www.youtube.com/watch?v=jDMGMLkeyOM**](https://www.youtube.com/watch?v=jDMGMLkeyOM)

**There will be two reasons for this error:**

1\. The SMS content passed by you in MSG91 API does not match the approved DLT Content Template. 

2\. You are passing more than 40 characters in a single variable.

Note: Special Characters, Spaces, Enters, Full Stop, Comma are ignored on DLT platform, so:

1\. These can be added to the content, even if they are not there in approved template.

2\. These can be removed from the approved template and SMS will still be delivered.

**Key Points about variables in your Template-** 

*   Characters passed in a single VARIABLE should be strictly less than or equal to 40 characters; in case you need to pass more than 40 characters apply **multiple VARIABLES with spaces**; ex- {#var#} {#var#} {#var#}.  
    Character count identifier: [https://www.charactercountonline.com/](https://www.charactercountonline.com/)  

*   To pass a **URL** of more than 40 characters in your message content, you should apply **multiple VARIABLES without space**, to allow more characters; ex- {#var#}{#var#}{#var#}.

Or

*   Shorten your URL to avoid these error chances: [/docs/url-shortener/how-to-use-and-check-report-of-short-url](/docs/url-shortener/how-to-use-and-check-report-of-short-url)  

*   On DLT, the standard format of a VARIABLE is {#var#} and not ##var##; in case you have applied wrongly, kindly re-apply the Template again.
