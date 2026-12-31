---
source: "msg91-help"
title: "Error: Country Code Blocked"
description: "Fix “Country Code Blocked” errors in MSG91. Configure allowed countries and ensure international message delivery efficiently all the times."
---

*   **Reasons** for getting an error **"Country code blocked"**:

1\. You might be using an old authentication key for sending messages and its security settings(IP security) are turned off. \[it is only applicable to countries **except** India (**International**)\]

2\. The specific country code prefix could be blocked in your settings.

3\. You might have limit the specific pricing for the country.

*   **Preventions** that need to take to avoid getting the error:

1\. **Authkey:** If you're using the old authentication key, you need to create a new authentication key (Auth Key) as a security measure. This practice enhances the security of your account in case the previous Auth Key gets compromised. - [**HelpDoc**](https://msg91.com/help/MSG91/where-can-i-find-my-authentication-key)  
****

 **OR**

****  

If you are unable to change the auth key for some specific reason (not recommended) so start using the IP security then the current auth key will work for you. - [**HelpDoc**](/docs/api/what-do-you-mean-by-api-security)

2\. **Country Blocked:** Go to the Dashboard>> Company Name>> Settings>> Limit Communication and from here you can see the blocked countries and you can unblock it.

3\. **Pricing Limitation**: If you have enabled blocking by price in your settings then any communication above that price limit will be blocked. To disable the blocking by price, simply remove the limit or just increase the limit, allowing all communications, regardless of price.

Note:  If you are still facing the issue you can [contact us](https://msg91.com/contact-us) via chat or you can email us at [support@msg91.com](mailto:support@msg91.com)
