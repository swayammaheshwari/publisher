---
source: "msg91-help"
title: "How to create a WhatsApp Template"
description: "Create WhatsApp templates with MSG91. Design messages, automate sending, and improve engagement effectively across business campaigns."
---

You can also refer to this video guide link: [https://youtu.be/1XoJ5evo3K4](https://youtu.be/1XoJ5evo3K4)

## **Types of WhatsApp Business Templates**

### 1.**Marketing Templates**

Used to send promotional offers, informational updates, or calls to action. Any template that doesn’t qualify as Utility or Authentication is considered a Marketing template.

### 2\. **Authentication Templates**

Designed to verify user identity through one-time passcodes (OTPs). These are commonly used during login, account recovery, or other verification steps in the user journey.  

There is some Prerequisites for WhatsApp Authentication Template.

1.  Your Meta Account must be verified.  
    You can complete Meta Verification here :- [https://business.facebook.com/latest/settings/business\_info](https://business.facebook.com/latest/settings/business_info)

2.  Your account should have healthy user engagement with customers.

### 3\. **Utility Templates**

Used to facilitate specific, agreed-upon requests or transactions, or to provide updates about ongoing transactions. Examples include post-purchase notifications, order updates, and recurring billing statements.

**Steps to create template**  

**Step 1:**  To create a template, simply go to the MSG91 dashboard, click on WhatsApp, then navigate to the Templates section, and select the Create Template option.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/7c8bdcd5-ed91-4742-aa49-035fe2146e1a_image.webp)

**Step 2:** A popup will appear on the screen.  

*   In the **Name** section, you can give the name to your template.

*   In the **Category** section, you can select the category of your template as Utility, Authentication , Marketing .

*   In the **Language** section, you can select your preferred language.

*   In the **Preview** section, you can see a preview of your template.

**Step 3 :** **Types of Marketing Templates**

1.  **Custom Templates**  
    Fully customizable messages with text, media (images, videos, documents), and interactive buttons (Quick Reply or Call-to-Action). Best for personalized campaigns or announcements.

2.  **Product Templates**  
    Highlight a single product from your WhatsApp Catalog with image, name, price, and CTA. Ideal for promoting individual items or limited-time offer.

    **Note:** Product Templates must be created on **Meta’s WhatsApp Manager**. Once approved, they will be available for use and integration within **MSG91**.

3.  **Carousel Templates**  
    Showcase up to 10 products (images, videos, documents) in a scrollable format. Each card includes product details and a CTA, perfect for displaying collections or bundles.

**Step 4:** After filling in the initial details, proceed to add the template content including the header, body, footer, and buttons as required.  
Make sure to include variable placeholders where needed.  

**Select your required header**

If you select the header as a media, then select media type image, video or document.

A WhatsApp message comprises different parts like a header, body, footer, and button, adding them to your message is optional, A body can have a maximum of 1024 characters, a footer can have a maximum of 60 characters, and each button can have a maximum of 20 characters.

**Header**: The header can be of the media type and can send over files like videos, images, and documents.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/e997d9da-0518-4e1d-b65e-a169e26f5f56_image.webp)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/2b6dadd9-01bd-4969-b7e4-dcc67e162aa4_image.webp)

**File Type of Document:** PDF, DOC(X), PPT(X), and XLS(X) \[Document file sizes can be up to 100MB.\]

**File Type of Image:** JPG, JPEG, and PNG \[Image sizes can be up to 5MB.\]

**File Type of Video:** MP4 and 3GPP \[Video sizes can be up to 16MB.\]

**Image Click Feature in WhatsApp Business Marketing Templates**

*   Meta has introduced a new feature allowing the image in a WhatsApp Business marketing template to act as a **clickable link**.

*   This feature links the image to the **first button** in the template.  

    **Example:** If a user clicks on the image in the WhatsApp Business marketing template, they will be redirected to the link provided in the **first button**.

## **Custom Variable Name in WhatsApp Templates**

You can create clearer and more meaningful templates by assigning **custom names to your variables** instead of using generic placeholders like `{{1}}`, `{{2}}`.

Select Variable Type as “Name“.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/af210fa6-965a-41c5-a73d-77ef9a8015a1_image.webp)

Then Add Variables in your template

![Screenshot 2026-02-26 at 4.16.47â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/36cf9b6c-1b7f-4d65-8481-0e698044cb7f_Screenshot 2026-02-26 at 4.16.47â¯PM.webp>)

Note: 1. You cannot add name variables in the carousel card body.

You can add a variable, using variable type as “Number”, then the variables will be like {{1}}{{2}}{{3}}

**Body**:  You can add your message content.  
**Note : Body content cannot start or end with a variable. If you add the variables in start or end of the content, your template will likely be rejected with error “Invalid Format”**

**Footer**: You Add a short line of text to the bottom of your message template.

**Button:** Create buttons that let customers respond to your message or take action such as a call to action, Quick reply, or Marketing opt-out.  

**Step 5:** Adding Buttons to Your Template

To add buttons to your WhatsApp template:

**Click on "Add Button"** to include the required type of button in your message.

You can choose from the following button types:

A. **Quick Reply (Custom Button)**

*   Allows users to respond with a predefined quick reply.

*   Supports up to **3 buttons**.

B. **Call-to-Action (CTA) Buttons**

These buttons prompt users to take a specific action. The available options include:  

1.  **Call Phone Number**

    *   Allows users to tap and make a phone call.

    *   **Maximum: 1 button**

2.  **Copy Offer Code**

    *   Allows users to quickly copy a promotional or discount code.

    *   **Maximum: 1 button**

**Visit Website**

*   Redirects users to a specified URL.

*   **Maximum: 2 buttons**  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/c8999d48-8a38-4286-b017-68c8d13612c7_image.webp)

**Step 6:** Add sample values for your variables using the **"Add Sample"** button to preview the template on the right side, and once you're satisfied with the setup, click **"Save"** to submit it for approval.  

**Authentication Template**  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/f9284e01-cc0a-46e5-b299-2d77b32d5936_image.webp)

Once you have finished the configuration, click on “Save” to proceed with Meta approval.

**Zero-Tap Authentication**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/e55657b7-548c-475d-bb4d-b4b453488270_image.webp)

Zero-Tap Authentication allows users to verify OTPs automatically on WhatsApp without manually entering the verification code, providing a faster and seamless verification experience.

### Steps:

1.  Click **Create Template**.

2.  Select **Authentication** as the template category.

3.  Enter the **Template Name** and **TTL**.

4.  Under **Code Delivery Setup**, select **Zero-tap auto-fill**.

5.  Click **Save** to submit the template.

*   **Utility Template**  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/UNOrg_0hlUs7/2745c132-e657-4e6d-a868-046239294af6_image.webp)

**Understanding Template Status Colors in MSG91**

Easily track the approval status of your WhatsApp templates using the color indicators .

*   **Green:** The template has been **approved** and is ready to use.

*   **Red:** The template has been **rejected** and cannot be used.

*   **Brown:** The template is **under review** and currently **in process**.

You can get the API cURL for the template by clicking on the **"code "** option available in the template section.

**WhatsApp Template Preview in Logs** – Now you can View message template previews directly in logs for easier tracking and debugging. Refer the image below.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/l_bf4csqcImd/1edd3040-505e-47ce-bffc-8bd0cc71719e_image.webp)

Product options in the WhatsApp template creation flow. You will now see the following two options while creating a template:

1.  Single Product

This option allows you to include one product in your WhatsApp template, giving users a comprehensive view of a specific product from your catalog.

2.  Multiple Products

This option allows you to include up to 30 products from your catalog in a single template. It is useful for showcasing a new collection, featured products, or a specific product category.

You can choose the appropriate option based on your business use case and the type of customer experience you want to provide.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/TAHYjx4ARyUo/9d1e80c7-d687-4b58-ac19-d6b8a44c4e41_image.webp)

**Limited Time Offer:-**  

There is a new addition to the **WhatsApp Template Creation** page called **Limited Time Offer**.

Using this feature, you can send **time-bound promotional offers** with an expiration date to your customers.

The template includes the following interactive buttons:

*   **Index 0:** **Copy Code** button – Allows users to copy the offer or coupon code directly.

*   **Index 1:** **Visit Website** button – Redirects users to your specified website or landing page to redeem the offer.

This feature is useful for running promotional campaigns with a limited validity period and providing a better customer experience.

**Enter the body content you want to send to the user.**

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/TAHYjx4ARyUo/17a4cc8c-709d-45cc-9014-cb939ef64857_Screenshot 2026-07-06 at 6.40.45â¯PM.webp>)

In Index 0, enter the promo code you want your users to apply on the website to avail of the offer.

In Index 1, enter your website link where users can go to redeem it.

Note: Both of these options can be added using the 'Add Button' feature.

![](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/TAHYjx4ARyUo/d2971101-8fab-4b1a-911a-eea0d097daa8_Screenshot 2026-07-06 at 6.40.54â¯PM.webp>)

**Below is the most common Frequently asked questions**  

**1\. Why was my WhatsApp template rejected as a scam?**

Templates are often rejected if Meta detects suspicious or unverified activity.

**2\. What happens if my business is unverified?**

If Meta can’t confirm your business identity, your template might be flagged or rejected.

Fix: Complete your Business Verification process in Meta Business Manager.

**3\. Can overly promotional or pushy language cause rejection?**

Yes. Words or phrases like “Grab now,” “Win big,” “Limited time offer” can trigger spam or scam detection.

Fix: Use professional, clear, and non-aggressive language.

**4\. Are shortened or suspicious links a problem?**

Yes. Links like [bit.ly](http://bit.ly) or unknown domains can look unsafe to Meta’s review systems.

Fix: Always use branded, trustworthy, and direct URLs.

**5\. Why should I mention my brand name in the template?**

Templates without brand identity may appear misleading or impersonating others.

Fix: Always include your business name in the message.

**6\. What kind of promises or claims lead to rejection?**

Unrealistic guarantees, financial schemes, or “too good to be true” offers (e.g., “Earn ₹10,000 daily!”) can get flagged.

Fix: Keep your content honest and realistic.

**7\. How does the template category affect approval?**

Choosing the wrong category (like “Utility” instead of “Marketing”) can cause rejection.

Fix: Always select the correct template category based on message intent.
