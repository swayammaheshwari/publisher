---
source: "msg91-help"
title: "How to Install and Configure the MSG91 Checkout App Shopify"
description: "Learn how to install and configure the MSG91 Checkout App on Shopify, including OTP channel setup, templates and tokens, widget integration, gateway setup, discounts, and post-checkout settings."
---

Schedule Meeting with MSG91 Checkout experts team for Demo - <https://calendly.com/revenue-squad/solutions-meet>\
\
To configure the MSG91 Checkout App\
Step 1: In your MSG91 account, click on OTP.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/61abc3e2-6219-404a-a8e1-7b3278fa0705_pasted-1792231973847.webp)

Step 2: In Widget Settings, select the required channel. You can choose Mobile, Email, or both.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/2b616a76-69c8-4a96-9e48-2a7829c8df41_pasted-1792231993588.webp)

Step 3: In Channel Configuration, select the Default template by clicking the checkbox. Alternatively, you can customize the template by getting it approved first, and then select the approved template from the available options.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/780241df-84cf-41f2-a59b-00ed59b21150_pasted-1792232013613.webp)

Step 4: Select the required Token. If you are using a new account, click Create Token to generate a new token.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/26c4fa6d-f9c7-4373-9ff8-7bc7c165e380_pasted-1792232033378.webp)

Step 5: Enter the Token Name and click Add to create the token.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/1b52ea8c-d20b-4ebd-bb3b-f911b1404ad2_pasted-1792232058755.webp)

Step 6: Set the Threshold Limit and Hits per Second (HPS). Specify the duration for which the User ID should be blocked if the threshold limit is exceeded. Once all the details are configured, click Save.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/1442fa70-c8a4-4459-af24-5ed62428a0e8_pasted-1792232081317.webp)

Step 7 : In Client-Side Integration, copy the Widget ID and Token Auth.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/e074f0a4-5007-443a-9556-4f13a7bc59fa_pasted-1792232098576.webp)

Step 8: To install the MSg91 checkout tool connect with MSG91 Shopify Expert team they will help you to installation. Schedule Meeting - <https://calendly.com/revenue-squad/solutions-meet>\
MSG91 Checkout tool install then check the Dashboard to view your checkout performance.

Date Range: Select a date range and click Apply to view data for that period. (Data will be visible when the complete checkout setup completed).

Transaction Fees Saved: View the estimated Shopify transaction fees saved on prepaid orders based on your applicable Shopify rate (e.g., 1% or 2%), along with the average savings per order.\
(Data will be visible when the complete checkout setup completed).

COD Fees Collected: View the total additional COD fees collected through MSG91 Checkout during the selected period. (Data will be visible when the complete checkout setup completed).

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/9ec2adbd-9287-470d-a50d-e12bc410ce88_pasted-1792232148610.webp)

Step 9: Enter the Widget ID and Token Auth.

To enable verification for missing customer details, select the Ask for Missing Email or Mobile checkbox. Then, enter the Verification Widget ID and Verification Token Auth, and click Save\
Configure Settings: Under Settings, configure the following options:

MSG91 Auth Key: Enter your MSG91 Auth Key to verify OTP tokens used during checkout. To create or find your Auth Key, refer to the [MSG91 Auth Key Help Doc](/docs/api/where-can-i-find-my-authentication-ke). 

After Checkout Redirect: Enable this option and enter a custom URL if you want to redirect customers to a specific page after successful checkout. This can be useful for directing customers to a thank-you page or other post-purchase page. If disabled, customers default redirect to the Shopify order details page.

Shopify Fees: The app detects your previous Shopify plan and applicable transaction fee rate. You can also enter a custom fee percentage if its diffrent. This rate is used on the Dashboard to estimate the transaction **fees you saved** through MSG91 Checkout.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/35976dad-ab1f-4d4f-964b-f3f5c9bcb1e9_pasted-1792232186577.webp)

Step 10: Under Payment Gateways, click on Add Gateway.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/22662474-93da-4012-8758-2c0803dec69b_pasted-1792232329195.webp)

Step 11: After clicking Add Gateway, enter the Merchant Key/API Key and Merchant Salt/API Secret provided by your payment gateway. Set the environment to Live, enable the checkbox, and click Save to apply the changes.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/2e775d99-1c98-400b-aa39-865f6c6b7827_pasted-1792232373276.webp)

**How to get Merchant Key/API Key and Merchant Salt/API Secret from Payment Gateway**\
**Razorpay:**\
\
- Login your Razorpay account then Click on Payments option.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/a7c9ca32-f802-476f-9814-0e268a43f4b7_pasted-1792233089361.webp)

- Then, Click on Website & API Keys.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/4ab3edc1-e8b3-4d77-b800-4aa223e4ca8d_pasted-1792233107877.webp)

- You can regenerate the Merchant Key/API Key and Merchant Salt/API Secret. If these credentials are already configured or being used elsewhere, make sure to update them there as well. Alternatively, you can check the records saved when you generated the keys for the first time and use credentials from there.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/656b450f-662e-4e46-9f9b-6c4c8c6a9610_pasted-1792233152928.webp)

OR\
Copy the Merchant Key/API Key and Merchant Salt/API Secret from the payment gateway platform where they are configured.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/e2c00b2d-456b-4e25-8f83-ea32edbf3e9c_pasted-1792233209115.webp)

**Payment Gateway Discounts:&#x20;**&#x55;nder Payment Gateways, click the Settings icon. You can set a discount for a specific payment method and enable the corresponding toggle to activate the discount.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/4172b7f6-8948-4441-9fa8-b1eb5a6de756_pasted-1792232453246.webp)

**Wallet:&#x20;**&#x59;ou can also enable the Wallet option here to choose the payment method through which you want to receive payments.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/15ffd27c-0807-4992-b087-b24f704f7db3_pasted-1792232522906.webp)

**COD Additional Fees / Partial COD:&#x20;**&#x59;ou can activate COD Additional Fees or Partial COD and set either a fixed amount or a percentage of the order value. You can also set the minimum and maximum order amount.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/150302ad-c85e-425a-8340-ad72258831ba_pasted-1792232547816.webp)

**Split Payment**

You can enable **Allow Split Payment&#x20;**&#x75;nder Payment Gateway settings to let customers pay the remaining balance using the Pay Balance option.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/29dccdc1-1681-4162-93d6-c79c6897ec8c_pasted-1792232570674.webp)

To add the Pay Balance button to your Shopify store:\
Enable Split payment form shopify store.\
1. Go to Online Store → Edit theme.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/271633e4-11da-478b-a529-9ef0622f3033_pasted-1792232626229.webp)

  2. Select Checkout and customer accounts.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/f2258c4f-d3bf-466d-90a4-b22e9ce3909e_pasted-1792232689715.webp)

 3. Select Checkout → Order status.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/9490f582-778b-43e0-8329-a87670f94a3c_pasted-1792232710482.webp)

4. From the left panel, click Add block and select Pay Balance in Checkout by MSG91.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/07dc6614-1df6-419e-94fb-5b6f79db18e0_pasted-1792232727181.webp)

5. On the right panel, enter the button name you want to display and click on save to save the changes.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/9787a61e-f2f7-4eee-92ad-e331bace378e_pasted-1792232755230.webp)

**How Split Payment will be displayed to the customer?**\
When a customer enables COD toggle , the split payment option will be visible.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/1b85d881-75da-431e-bac1-3d401a1a484f_pasted-1792232814435.webp)

When a customer places an order, the remaining payment balance will be displayed, allowing them to make payments in multiple installments.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/9842b04b-acba-4050-a20a-26f5da08dda0_pasted-1792232832716.webp)

**Discounts:&#x20;**&#x55;nder Discounts, you can set a percentage-based discount on the order value and specify the minimum quantity of items required to avail the discount.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/b2aaddba-7506-4874-aecb-eac1d2123737_pasted-1792232857992.webp)

**Free Gifts:&#x20;**&#x55;nder Free Gifts, you can enter the free gift name, set the minimum and maximum order total, select the gift products from your store, and create the rule.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/fb89311e-17fd-45c0-826f-2324c2b40a7a_pasted-1792232891142.webp)

**Offers:&#x20;**&#x55;nder Offers, you can select an offer from your Shopify store's offers and activate it on the MSG91 Checkout App.

![](https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/RXR3hFwpohEZ/8c0fc2c0-824e-4b0f-a66c-1599eadc4017_pasted-1792232920056.webp)

### **FAQ'S** What is the best checkout app for Shopify stores in India?

It depends on your biggest problem. If fake COD orders and checkout friction are costing you sales, the MSG91 Checkout App is built for that. It verifies buyers, collects a partial COD payment, and works with Razorpay, PayU, Cashfree, Stripe and Shopify Payments.

#### How can I reduce fake orders on Shopify?

Verify the buyer’s phone number before accepting the order. MSG91 lets customers confirm by OTP through SMS, WhatsApp, Email, Voice or Truecaller, so fake and mistyped numbers are filtered out at checkout.

#### How do I reduce COD cancellations and RTO in India?

Verify the buyer and collect a small advance payment. With MSG91’s partial COD, you set the upfront amount. MSG91 reports up to 30% lower return-to-origin risk for stores using this approach.

#### How do I add OTP verification to Shopify checkout?

Install the MSG91 Checkout App from the Shopify App Store, connect your MSG91 account, and choose your verification channels in the no-code dashboard. If one channel fails, the next one in your fallback order takes over.

#### Can I customize my Shopify checkout without coding?

Yes. MSG91 is a native Shopify Checkout Extension. You set channels, COD amounts and rules from its dashboard, and your theme stays untouched.

#### How long does it take to set up a checkout app on Shopify?

A few minutes. With MSG91, you install the app, connect your account (free sign-up, credits ready immediately), set your rules and go live. MSG91 says setup takes under five minutes.

#### How do I let customers check out with just their mobile number?

Use the MSG91 Checkout App. A customer verifies their mobile number with an OTP, and MSG91’s one-click checkout recognises returning customers and fills in their saved details and address, so they skip re-entering them.

#### How do I send shipping and delivery updates to customers?

Use MSG91 SMS or WhatsApp templates for each status: shipped, out for delivery and delivered.

#### Can I send WhatsApp or SMS order updates from Shopify?

Yes. MSG91 supports SMS, WhatsApp, Email and Voice from one account. Pick the channel and an approved template for each update. WhatsApp needs to be enabled in your MSG91 account first.
