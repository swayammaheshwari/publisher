---
source: "msg91-help"
title: "Why Single and Double Decoding is required"
description: "Understand why single and double decoding is required in MSG91. Ensure correct message rendering, accurate delivery, and proper encoding efficiently."
---

If you are passing Encoded messages via SMS APIs other than MSG91 template (V5) APIs, you have to Enable Decoding settings, else it will affect your SMS delivery..

1\. Go to the SMS Service from your MSG91 Dashboard:

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/qIIFCjfSjD2g/1770118692034_Kb1724756671177361Screenshot_2024-08-27_at_40316_PM.webp)

2\. In the SMS dashboard select the option Message Decoding: 

![image](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/qIIFCjfSjD2g/1770118692089_Kb1724756902591431Screenshot_2024-08-27_at_43601_PM.webp)

Here you can select the Decoding as per your requirement:  

1. **Single Encoded Messages**:   
If you are passing Single Encoded messages, then you have to enable Single Decoding on MSG91 panel; if not enabled, it will result in incorrect message content.  
Example: Hello+User%21+%0A%0AWelcome+to+MSG91%2C%0AThank+you

2. **Double Encoded Messages**:  
If you are passing Double Encoded messages, then you have to enable Double Decoding on MSG91 panel; if not enabled, it will result in incorrect message content.  
Example: Hello%2BUser%2521%2B%250A%250AWelcome%2Bto%2BMSG91%252C%250AThank%2Byou

For any clarifications you can drop a mail to MSG91 Support at [**user@example.com**](mailto:user@example.com)**.**
