---
source: "msg91-help"
title: "MSG91 WHMCS SMS plugin- How to track if SMS is not sent"
description: "Track unsent SMS with MSG91 WHMCS SMS plugin effectively. Identify issues and ensure reliable message delivery for all campaigns always."
---

**Click on Send SMS tab in the Menu bar-**

1\. If the message is shown as sent then go to [https://msg91.com](http://msg91.com/) and check the message in the **Delivery Report.**

2\. If you are unable to find the message in **Sent Messages** logs, then, from your Cpanel, open the WHMCS database in PHP-myadmin and search for MSG91. 

3\. Click on the table name with the setting suffix and check for the latest entry. You will see the APIs in the logs column.
