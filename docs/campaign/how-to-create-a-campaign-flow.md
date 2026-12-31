---
source: "msg91-help"
title: "How to Create a Campaign Flow"
description: "Create a campaign flow in MSG91 effortlessly and efficiently. Set triggers, actions, and automation rules for maximum campaign efficiency and control."
---

###### You can also watch the video guide for a complete Segmento setup - [Campaign Tutorial](https://video-faq.viasocket.com/demo/cm69450w50a7f030i3jy4o54x)  

How to create a campaign flow?

1.  Log in to the MSG91 panel.

2.  Select **Campaign**.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/7b137347-ca90-4aa9-8a35-059d00ba4309_image.webp)

Once you select **Campaign**, you will be directed to the **Campaign Dashboard**. In the top-right corner, you will find the option to create a new campaign. Click on it, and a list of available channels will appear. Choose the campaign type:  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/f5768439-1377-40ed-89da-001ac9b98144_image.webp)

*   **Single Channel**: Launch a campaign on a single channel.

*   **Multi-Channel**: Use multiple channels such as SMS, email, RCS, push notifications, and more to design customized workflows based on your requirements.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/285e2940-0599-4a9b-8088-f3e6698d7244_image.webp)

After selecting the campaign type, give your campaign a name and save it.

**Single-Channel Campaign**

Select a channel and link its template from your MSG91 account. Choose contacts from the Segmento phonebooks, map the details, and proceed to launch or test the campaign.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/7115b6e7-3389-4b32-8e7a-a53a6973c6dd_image.webp)![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/8f346d78-0e1f-4c47-b686-530fb93b70fd_image.webp)

**Multi-Channel Campaign**

Click Create Campaign to open a new window. On the right, you'll find various communication channels like SMS, Email, WhatsApp, Voice, and Push Notifications, along with **filters** for Countries, Delay, Frequency, **A/B Testing**, and Editor. Simply **drag & drop** the required nodes to design your campaign workflow.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/58840ba7-506e-4162-b8b9-e364ac8dff95_image.webp)

Drag the desired option from the **Library** to create the flow for your campaign. For example, we’ve dragged the **SMS** node.

Next, drag the pin from **Start** and connect it to the **SMS** node.

If the campaign channels are not visible on the right side, click the **pencil icon** at the top to edit and adjust the view.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/3dcf327e-2b4e-4da8-9f26-d785e90fa38c_image.webp)

**Top View of Campaign Tab**

After this, click on the **SMS Flow Node,** and on the right side, you will get the option where you can **select** the templates created in the [**SMS Templates**](/docs/template/how-to-create-flow-id-to-send-sms-via-api) and select the SMS Type from the dropdowns given.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/acf0faaf-ddb5-43a2-88a4-d55f99647996_image.webp)

The **Short URL** checkbox is enabled by default, automatically shortening URLs in your content. If using a **DLT-approved static URL**, uncheck it to avoid SMS failure due to content mismatch.  

**Note:** If you will not add any details under SMS Flow, it will be shown as "**Incomplete**" with an **exclamation mark**.

Click the **Save** button to update the node, and you will immediately see the changes reflected on the screen.

Similarly, you can use other communication channels such as SMS, email, WhatsApp, and more to design your campaign flow.

**Note**: It also helps in reducing campaign costs.  

For example - if an SMS failed or goes unread, instead of sending the SMS again, you can trigger an email, WhatsApp message, or use any other channel to maintain engagement while reducing costs.  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/25b57281-e08d-438b-8194-bbb8f01bf534_image.webp)

*   After creating the flow, you can use the **code** for your template.

Click on “**Code**” to view and copy the implementation details.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/s1rEK3m-X94g/YGi1pQsktcjT/c20e7a6b-62b4-400d-89eb-f6614338e780_image_compressed.png)

Here, you’ll find **two variable formats**.

*   If you want to send the **custom variables to different mobile numbers**, use the following code:

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/b0c55fb6-067e-4429-9848-10ba31a9296a_image.webp)

**Syntax**: "to": _\[_

_{_

_"mobiles": "911XXXXX890",_

_"variables": {_

_"OTP": {_

_"type": "{your\_type}",_

_"value": "{your\_value}"_

_}_

_}_

_},_

_{_

_"mobiles": "9198XXXXX10",_

_"variables": {_

_"OTP": {_

_"type": "{your\_type}",_

_"value": "{your\_value}"_

_}_

_}_

_},_

_{_

_"mobiles": "9199XXXXX78",_

_"variables": {_

_"OTP": {_

_"type": "{your\_type}",_

_"value": "{your\_value}"_

_}_

_}_

_},_

*   If you wish to send the **same variables to different mobile numbers**, you can use this code.

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/fdddf9c7-5124-480c-b728-5ea9181cb48f_image.webp)

**Syntax**: _"to": \[_

_{ "mobiles": "911XXXXXX90" },_

_{ "mobiles": "919XXXXXXX0" },_

_{ "mobiles": "919XXXXXXX8" },_

_{ "mobiles": "91XXXXXXX6" },_

_{ "mobiles": "917XXXXXX9" }_

_\],_

_"variables": {_

_"OTP": {_

_"type": "{your\_type}",_

_"value": "{your\_value}"_

_}_

_}_  

For further details of campaign, please refer to the video.

**you can customize complete flow as per your requirement**

Next, let’s explore the **Delay** option from the filter menu on the right. The **Delay Node** allows you to set a time gap between two nodes in your campaign flow.

For example, to send an **SMS** first and a **WhatsApp message** after 2 hours, drag and drop the **SMS Node**, then add the **Delay Node**. Set the delay time, and in the next node, select **WhatsApp** as the channel. The message will be triggered after the specified delay.  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/4776356d-268c-4970-97d1-762a7255d616_image.webp)

Next, let’s explore the **A/B Testing** option from the filter menu on the right. This feature allows you to test different communication variations to identify the most effective one.

For example, if you want to compare two **WhatsApp messages** or a **WhatsApp message vs. an SMS**, create two versions and apply the **A/B Testing Node**. The system will send one version to **50%** of your audience and the other to the remaining **50%**, tracking performance. Use the results to optimize your campaigns for better engagement and effectiveness.  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0a56ca60-08bd-4b64-8752-f43a044df7c1_image.webp)

Next, let’s explore the **Editor** option from the filter menu on the right. It provides advanced customization beyond the standard options.

With the **Editor**, you can write **JavaScript code** to create and modify your campaign journey, allowing for greater personalization, enhanced functionality, and a more tailored campaign experience.  

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/d5178bb7-8aa9-43fd-b9e9-1027a9bcdc2a_image.webp)

By following these simple steps, you can easily create and customize your multi-channel journey, enhancing customer engagement and improving your overall campaign performance.  

If you still need assistance, Please reach out to [Contact us](https://msg91.com/contact-us)
