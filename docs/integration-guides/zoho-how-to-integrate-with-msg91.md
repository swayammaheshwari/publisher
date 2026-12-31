---
source: "msg91-help"
title: "Zoho Books- How to integrate with MSG91 ?"
description: "Integrate Zoho Books with MSG91. Send notifications, automate reminders, and manage accounting communication for smoother operations and interaction."
---

You can integrate MSG91 with your Zoho Books (A complete accounting and GST filing solution) to send SMS, Emails to your customers via plugin on targeted conditions like when they place an order, to send invoice, if there is any outstanding, etc. 

1\. Open your Zoho Book account. Click on the '**Settings**' button available on the Right-top of the screen. Go to the **Automation** option from the dropdown.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 35147 PM1663843568589745.png>)

2\. Select **Webhooks** from the sidebar. Click on **New Webhook** button.

![](https://phone91.com/static/msg91/Screenshot%202022-09-22%20at%2051044%20PM1663846901899725.png)

3\. In the New Webhook, integrate the MSG91 API & add the below mentioned parameters & their corresponding value.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 51748 PM1663847458699134.png>)![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 52538 PM1663907496210153.png>)

**Note:** 'mobiles' & 'message' parameter need to be defined separately in the webhook.

Variables need to be replaced from **{#var#}** to **${**[**CONTACT.CONTACT**](http://CONTACT.CONTACT)**\_NAME}** as per the message content.

4\. Click on '**Save**'.  

![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 53141 PM1663848175384146.png>)

5\. Now, select **Workflow Rules** from the sidebar. Click on **New Workflow Rule** button.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 42843 PM1663844441215114.png>)

6\. Enter the details under 'Name your Flow'. Click on next

7\. 'Choose when to trigger' as per your requirement. Click on Next.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-22 at 43925 PM1663846507084317.png>)

8\. 'Filter the Triggers'. Click on Next.

9\. Select the 'Actions'. Click on Save.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-23 at 95043 AM1663907081157008.png>)

10\. In order to check if the the integrated API is correct, click on 'Execute' button from the 'Webhooks' option.

![](<https://phone91.com/static/msg91/Screenshot 2022-09-23 at 95901 AM1663907407997961.png>)
