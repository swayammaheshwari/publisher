---
source: "msg91-help"
title: "How to Integrate MSG91 with Your Shopify Store"
description: "Step-by-step guide to install MSG91 on Shopify, connect Authkey, configure automations for SMS, Email, and WhatsApp, enable the Hello Chat widget and AI chatbot, and test the storefront integration."
---

You can integrate MSG91 with your Shopify store to send SMS, Email, WhatsApp, RCS and Chat Bot communications to your customers on targeted event conditions like Abandoned Cart, Order Updates, Order Cancellations, and more. You can also add a live chat widget, a WhatsApp chat button, and an AI-powered shopping assistant (Chat Bot) directly to your storefront.

**Step 1. Install the MSG91 app from the Shopify App Store**  

1\. Open your Shopify admin. From the sidebar, go to **Apps > Add**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/cca7e2fb-6755-41cf-acd3-9c026853aa62_pasted-image-0.webp)

2\. In the Shopify App Store search bar, search for **MSG91**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/592e4d62-262e-4517-a050-8bf57e4fd8db_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/46d83106-360d-4149-bc8e-28353f8b9cf0_pasted-image-0.webp)

3\. Open the **MSG91** app listing and click **Install**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/7f5ddea9-0914-4c05-8bb9-9c027ed8db5d_pasted-image-0.webp)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/20faf750-f1d3-49da-929b-7a8ff384c6d9_pasted-image-0.webp)

4\. Once installed, a form will pop up asking you to share your details (First Name, Last Name, Email, and Mobile Number) to get started. Fill these in and click **Submit**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/ab13e5a0-e3c8-4c02-be0f-20df48eb0472_pasted-image-0.webp)

**Step 2. Connect your MSG91 account (Authkey)**  

1\. After installation, you'll land on the **Automations** page inside the MSG91 app. Go to the **Settings** tab.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/a08cabdd-e2a9-45dd-a172-103a970a2da7_pasted-image-0.webp)

2\. Click **How to get authkey?**  this will redirect you to your MSG91 account's Authkey section (you may be asked to verify your mobile number via OTP if you're not already logged in).  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/58a1ba47-bdcd-438d-964e-ddb19c9c8294_pasted-image-0.webp)

3\. On the MSG91 dashboard, go to the **Authkey** section. If you already have a MSG91 account, you can use an existing authkey or click **\+ Create Authkey** to generate a new one specifically for this Shopify integration.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/f56dad5e-2c84-4e21-ba2d-85503ea81c7c_pasted-image-0.webp)

4\. In the **Create Authkey** panel, enter a **Name** (e.g., "Shopify"), select the **Rule** (e.g., Owner), mention where you're integrating, and optionally configure IP Security/whitelisting.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/de964429-6bac-4a82-8f9d-7d1cb84301ac_pasted-image-0.webp)

5\. Copy the generated Authkey, go back to your Shopify store's MSG91 app **Settings** tab.  
Paste it into the **Authkey** field, and click **Save**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/c7a3dcc4-698f-4a39-8679-66207d42316a_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/32f222b0-a04d-421f-a550-dc16e533e301_pasted-image-0.webp)

**Step 3. Set up Automation triggers**  

1\. If you already have a MSG91 account, go to the **Campaign** section.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/ac934b7a-00e2-4ea8-9c51-746cf4b09ce0_pasted-image-0.webp)

2\. To create a campaign. Refer to this guide on how to create a campaign.[/docs/campaign](/docs/campaign)  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/05d0299a-525b-427d-909c-c532fa004dd2_pasted-image-0.webp)

3\. Once your campaign is ready, go back to the **Automations** tab in the Shopify MSG91 app and click on **New Trigger** to create a trigger.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/0c72f070-f1ec-4ed5-ac30-71767c7729bd_pasted-image-0.webp)

4\. Give the trigger a name, set its status, and select one of the campaigns you created from the **Campaigns** dropdown. Then select the relevant **Shopify event** (e.g., Abandoned Cart, Order Placed, Order Cancelled) that should fire this trigger.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/bdcc2974-a177-4894-8546-649bf34b887e_pasted-image-0.webp)

5\. Based on the steps in the selected campaign, enter the recipient's contact details in the **Send To** field. You can also add a custom email or mobile number, along with CC/BCC if required. Map the variables specified in your campaign content with the corresponding Shopify variables, then **Save** the trigger.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/d7554842-5f9c-41a5-bed9-8e36f9c8dce9_pasted-image-0.webp)

**4\. Set up the Hello Chat Widget (Live Chat & WhatsApp button)**  

1\. Switch to the **Hello (Chat widget)** section in the Shopify MSG91 app sidebar. And click on **create your Widget token**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/f2b59aff-67c4-42f0-a875-98067001c228_pasted-image-0.webp)

###### Processing content with images...

2.  On the MSG91 Hello panel, choose a plan (Live Chat, Free, Basic, or Premium  Monthly/Yearly) based on your requirement, and click **Upgrade** if needed. Basic to premium pricing must bee seen in upgrade  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/dacac0cd-3b09-4ef9-8a00-a5b6d06e78e6_pasted-image-0.webp)

3\. If prompted, confirm the plan change/billing summary and click **Upgrade**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/c21c96b9-5f38-417a-b282-2644dc080023_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/eddaa5f5-d4a2-4bbf-9c6b-c33d183bc31b_pasted-image-0.webp)

4\. Create a new chat widget by entering a **Widget Name** and saving it.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/b0618f2d-afbb-4aa7-ae83-f0cae1569a55_pasted-image-0.webp)

5\. Configure your widget: **Assign Team**, choose a **Widget Theme**, set **Launch Options** (Hide Launcher / Default Launch Widget / Enable form to collect user data), and configure **Identity Verification** (Secret Key / JWT) if needed.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/374df215-1826-4f99-ad40-3d8626067b94_pasted-image-0.webp)

6\. Click on **How to get token?**. It will direct you to the Chat Widget settings of your MSG91 Hello panel. Copy the widget token from the script on the right side and paste it here. Click on the **Save** button to verify the token, and enable the toggle below to show the widget on the website.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/40bed36a-ed8e-4d4b-be21-816848ad3873_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/4afa9cc3-8057-457c-951d-9cd2f057d8cd_pasted-image-0.webp)

_📝_ **_Note:_** _If you have multiple chat widgets, go to the_ **_All Inboxes_** _section, select_ **_Chat_** _from the dropdown, click the_ **_3 dots_** _next to the desired chat widget, and select_ **_Widget > Integration_**_. This is where you'll find the option to copy the token._  

7\. Click **Update** to save.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/8769433b-a607-4786-b337-517503680697_pasted-image-0.webp)

8\. Toggle **Show Chat Widget** to display the widget on your storefront. And also enable a WhatsApp chat button, enter your active WhatsApp number (with country code, as integrated in your MSG91 account) under **WhatsApp Number** and click **Save**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/3fd05a22-5c96-4e88-953f-804b9159d246_pasted-image-0.webp)

**Step 5. Enable the widget on your storefront (App Embed)**  

1\. Go to **Online Store**, and click the eye/preview icon to **view your online store**, or click **Edit theme** to open the theme editor.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/0f1d73d4-a93e-4830-9c89-afd77996560d_pasted-image-0.webp)

2\. In the theme editor, click the **App embeds** icon from the top toolbar.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/79e852ef-bc78-4e4f-a675-5caf859324a4_pasted-image-0.webp)

3\. Find **MSG91** in the App embeds list and turn the toggle **ON**. Click **Save**.  
View your storefront  you should now see the chat and/or WhatsApp widget icon at the bottom right of the page.  

**Widget Not Visible?** If you're not able to see the widget on your store, recheck that MSG91 is enabled under **Theme Settings > App Embeds**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/600e9896-63bf-420e-8c46-84a8336575c8_pasted-image-0.webp)

**Step 6. Configure the AI Chat Bot**  

1\. MSG91's plugin also includes an AI-powered shopping assistant that can help customers discover products, manage their cart, and apply discounts directly inside the chat widget or WhatsApp.  

Go to the **Chat Bot** section in the Shopify MSG91 app sidebar.  
Toggle **Enable ChatBot** to activate the AI assistant on your storefront.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/e2d90d99-b7c2-4c87-99d4-4b470bc44f67_pasted-image-0.webp)

2\. Under **System Prompt & Persona**, review/customize the **Bot Instructions** that define how your AI assistant behaves (e.g., rules for handling product IDs, variant IDs, and order IDs).  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/ee83e643-b4dc-42df-99d1-ab65dd71b8f3_pasted-image-0.webp)

3\. Toggle **Assisted Selling** to let the bot help with product discovery and cart management, and toggle **Discount Support** to let the bot automatically apply coupon codes. Click **Save Changes**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/425f0b6c-dc4e-4a8b-9668-2efa142a8a7e_pasted-image-0.webp)

4\. Switch to the **WhatsApp** tab to enable the same AI assistant on WhatsApp. Choose the **WhatsApp Number** to run the bot on (only numbers with an active MSG91 plan are shown).  
Enable **Use Chat Widget Bot** if you want to reuse the same bot configuration created for the chat widget, then click **Save Changes**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/03bbfd8a-26c7-4584-808c-d3e5575caf15_pasted-image-0.webp)

5\. Optionally, go to the **Discount** tab to create automated discount rules (Discount Type, Value, Minimum Subtotal, Currency, and where the discount is applicable  e.g., Chat widget or WhatsApp) that the bot can offer to shoppers.  
And click **Save Changes**.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/47f97bf2-47bf-4c42-9a8c-d790d2bfc1da_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/aa569f13-e72d-454d-9ece-0bd82ca5bf2b_pasted-image-0.webp)

**Step 7. Test the integration**  

1\. Open your storefront and click on the chat widget icon.  
If **Enable form to collect user data** is turned on, shoppers will first be asked for their Name, Email, and Phone Number.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/3df88cb3-a764-4fa2-a2d0-6783af574ff6_pasted-image-0.webp)![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/8dbabaf5-df13-4f7d-b98f-9f7d9c6123b0_pasted-image-0.webp)

2\. Start a conversation.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/ae92oAbczjGo/BnkcI5atINc4/bbf066e8-507c-42e1-8fbc-783d783e57a1_pasted-image-0.webp)

Your Shopify store is now integrated with MSG91 for Automations (SMS/Email/WhatsApp triggers), the Hello Chat Widget, WhatsApp chat, and the AI Chat Bot.
