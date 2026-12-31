---
source: "msg91-help"
title: "Leadsquared- How to integrate the MSG91 plugin in Leadsquare"
description: "Integrate the MSG91 plugin in Leadsquared quickly. Feel free to send SMS, WhatsApp, and voice alerts directly from the CRM platform easily."
---

### What does LeadSquared do?

![](https://phone91.com/static/msg91/Kb16758347287804931675834727798.png)

*   **Lead capture automation** – capture all the leads across all online and offline sources
*   **Lead Nurturing** – track and nurture them to become sales-ready
*   **Sales Acceleration** - help salespeople identify and follow up on the leads they can close, and
*   **Analytics** – provide deep analytics that can give insights into what is working and what needs to improve  

### How to integrate SMS in LeadSquared?

1\. Open LeadSquared and go to the **Apps** section from the top and select the **App Marketplace** option.

![](https://phone91.com/static/msg91/Kb1676343642434384Screenshot_2023-02-14_at_82854_AM.png)

2\. Search for MSG91 and click on the **Install** button.

![](https://phone91.com/static/msg91/Kb1676343764517098Screenshot_2023-02-14_at_83159_AM.png)

3\. Go to the **Apps** section from the top and click on the **Configure MSG91** option.

![](https://phone91.com/static/msg91/Kb1676344256265825Screenshot_2023-02-14_at_83724_AM.png)

4\. Enter your MSG91 account's authkey. Refer to this [article](https://msg91.com/help/MSG91/where-can-i-find-my-authentication-key) to get it.

![](https://phone91.com/static/msg91/Kb1676344355578245Screenshot_2023-02-14_at_83811_AM.png)

5\. Select the **Sync API** option and click on **Save & Next** button.

![](https://phone91.com/static/msg91/Kb1676344581974949Screenshot_2023-02-14_at_84421_AM.png)

6\. Click on **Add new** button to add the sender id in Leadsquared. Once added, click on the **Save & Next** button.

![](https://phone91.com/static/msg91/Kb1676344628995249Screenshot_2023-02-14_at_84513_AM.png)

#### Now, check this demo [video](https://drive.google.com/file/d/18fG5c3ABFL3aX9KgOvidIVUM3Go0SEPd/view?usp=sharing) or follow the below steps-

1\. Go to the **Apps** section from the top and click on the **Manage Templates** option.

![](https://phone91.com/static/msg91/Kb1675834830022991675834814693.png)

2\. Click on the “**Add Template**” button.

![](https://phone91.com/static/msg91/Kb16758349180206791675834897446.png)

3\. [Create a campaign](https://msg91.com/help/MSG91/what-is-campaign-and-how-to-use-it) for SMS in MSG91 if not created. To create an SMS template refer to this [article](/docs/template/how-to-create-flow-id-to-send-sms-via-api).

Once created, enter the desired name of the template here and the [campaign slug](/docs/campaign/where-to-find-the-campaign-slug) for it.

![](https://phone91.com/static/msg91/Kb16758350583951751675835001611.png)

4\. Click on the “**Add Variable**” button.

![](https://phone91.com/static/msg91/Kb16758351366739111675835110345.png)

*   The variable name should be the same as MSG91 and should be in {{ }}. Enter the variable name of the SMS template that is shown in the campaign.
*   Choose the entity.

*   Choose the LSQ Field whose value will be passed in the variable.

*   Enter a default value for the variable - this is mandatory (It can be anything)

*   Click on the check icon and the variable will be added.

5\. Once all variables have been added, this is how it will look. Just click on “**Save**” button.

![](https://phone91.com/static/msg91/Kb16758355544042561675835552287.png)

Leadsquare can send Whatsapp and SMS messages via this integration. You just need to add the nodes in MSG91 Campaign.
