---
source: "msg91-help"
title: "All You Need to Know about Transactional Email of MSG91"
description: "Learn all you need to know about MSG91 transactional email. Configure, send, and track emails effectively for professional communication."
---

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/658c8e67-964e-4e60-a824-c952354127df_image.webp)

**Note**: If your email services are not enabled you will see an error popping on the right side of your screen when you enter the email panel and you won’t be able to see the micro-services on the page. So make sure your email services are enabled.

### Dashboard

The dashboard shows you the count of the percentage of sent emails, delivered emails, and failed emails.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/ae0b7564-2362-4957-a6c6-7639a959e31e_image.webp)

### Templates

In the Template section you will get the information of your email templates like - Template Name, Status, Subject and Mail Type (OTP, Promotional and Transactional).

For adding the email template you need to click on the **Add Template** as shown in the below image.

Here you can create the template of the email you would be intending to send to your users and check all the templates created so far along with their statuses as active, rejected, or pending.

By clicking on the down arrow under the edit section, you can see all the versions of a particular template that you have created with a green tick on the active one.  By clicking on the three dots on the right side, you can see options like duplicate, mark active, and preview.  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/bce6a403-ba62-40dd-acbf-94caa7a23187_image.webp)

To understand how to create a template refer: [How to create a transactional email template with API Integration detail](/docs/transactional-email/how-to-create-a-transactional-email-template-with-api-integration-detail).

**Note: We do not support or promote promotional emails. If we determine that a template is intended for cold emailing, it may be reviewed at any stage and can be rejected accordingly.**

### Domains 

In this section, you can add and delete different subdomains and domains.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/80a63b8d-0c75-4a2c-825c-0ca0695abf6c_image.webp)

It will also show you the delivered, bounced, opened, and clicked rates for your subdomain or domain.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/952e1640-c892-4e48-834a-4a5c8272ce5f_image.webp)

On the top right part of the section, there’s a button labeled “Add Domain”. You can click on that button to add a new domain or subdomain. 

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/50d8fd65-e46d-4c83-976f-60d58c23b3d5_image.webp)

The verified domains or subdomains will have a Green tick on the left side of their name. 

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/13409366-9147-4eda-959d-bdfe63110422_image.webp)

You can only delete a domain if no emails were sent from that domain ID, only then will the Delete button pop up on the screen.

Note: You cannot delete a domain even if one email has been sent from that domain ID because it will create problems in the reports section.

### Domain Settings

Domain settings consist of Open tracking, Unsubscribe Tracking, DNS record section (TXT and MX).

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/b60eb354-8412-45b7-b43a-435748edca2e_image.webp)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/e69e02b7-7657-40b3-b5d2-96c6b43040d9_image.webp)

1)    TXT is only used for sending emails whereas MX is used for receiving emails.

2)    You will have a different key for both TXT and MX.

3)    First you have to add your domain name in the Domains section. Then you will register your subdomain name or the new user on your domain.

4)    Then you will be given a current value key by the API to verify the user or subdomain in the DNS records section. Copy the given current value and verify it from either your Linux platform or through your domain admin.

5)    After you verify the current value from the domain there will be a green tick and it will show your DNS verified.

6)    You have to do this process for both TXT ,MX and Cname.

### Logs 

Logs are used to check the status of each email individually.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/3dff1c34-4ec2-4937-892c-a392307beab9_image.webp)

*   If the email is delivered the status would be “OK” otherwise it would show “FAILED”.

*   By clicking on the email log you can check your whole email including the body, the name, and the subject of the email. You should check your email in this section before sending it to the recipients. 

### Failed logs

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/cba1d9a1-bfb9-4b1b-8644-0458f8f86834_image.webp)

By filtering the data with a date range you can see the failed logs along with the reason for their failure, hence correcting the mistake try to send the email again.

So, this was a brief discussion about the transactional email of MSG91. One question which might have popped up inside your head is about security. And yes, everything is secured in MSG91. It provides confidentiality, integrity, and authenticity. Emails are a great way for promoting businesses today. Many of the customers stay updated on the latest news about their favorite things through these emails. 

### Webhook old :

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/a79d3fbf-76bd-4214-a301-021c9ea140d9_image.webp)

*   Webhooks are basically automation of your transactions.

*   You can get individual reports for every email sent through webhooks.

*   You can just type the email id you want to send the email to and add the body or the template for the email and it's done. It is an automated task and it will give you individual reports for every email sent or received through webhooks.

Webhook New :

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/fed84972-6fcf-4e34-ba00-8fa4563da3e2_image.webp)

You can use the [Webhook (New)](/docs/webhook-new/how-to-receive-email-delivery-reports-via-webhook-new) feature on the MSG91 platform to receive delivery reports for your Emails.

### Analytics 

In a single window, you would see all the data to analyze the emails sent.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/065f27ca-fb5e-40e6-842e-3d9ef1323e06_image.webp)

In Analytics, you can check the breakdown of the emails sent.

*   There are three sections. Total, Engagement, and Dropped.

*   Total section consists of all the emails.

*   Engagement section consists of the emails that were opened and clicked by the recipients.

*   Dropped section consists of all the suppressed emails.

*   You can also export the report by clicking on the "Export" option on the right-hand side.  

### Suppressions

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/2646ee61-3c70-4a05-bb4e-0b0a0b5d1db3_image.webp)

#### 1\. **Bounced emails**:

Consider this as a bounced cheque. If your account doesn’t have the money required for the transaction to complete, the cheque will bounce. In this way, bounced emails won’t reach the recipient’s inbox.

Bounced emails are of two types:

a.    Soft-bounced emails: In soft-bounced emails, the emails don’t reach the recipient’s inbox because the inbox is full and it doesn’t have the necessary storage required to store the email.

b.    Hard-bounced emails: In hard-bounced emails, the emails don’t reach the recipient’s inbox due to several reasons.

Either the recipient has put your organization’s email in a spam list or the recipient might have blocked your domain address.

To avoid hard-bounce you have to either contact Gmail and request them to unblock the domain address but this is another process.

#### 2\. **Failed:** 

This consists of emails that failed to be sent to the recipient. Either it is the fault of the API or maybe that email address doesn’t exist anymore or maybe that email address was blocked by the domain head.

*   Now, two interesting options include Opened and Clicked.

*   You can also check which recipient has opened your promotional email and viewed it.

*   You can check the number of recipients who have clicked on your link which was drafted in your email template.

#### 3\. **Complaints:** 

If any recipient has unsubscribed from your emails and if that recipient was sent any mail from your business domain address then that email won’t be delivered by the API and instead gather up in the Complaints list. To avoid this keep deleting your Unsubscribed list.

Delivered emails will show you the emails that were successfully sent to the recipients.

### **Email Validation**

Please refer: [/docs/transactional-email/how-to-validate-your-recipient-email-address](/docs/transactional-email/how-to-validate-your-recipient-email-address)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/01822eed-21c4-404b-96bc-ee89e9dbf080_image.webp)

Bulk Validation :

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/2f32e0ad-117c-4981-b86e-1a7ddb3af0d1_image.webp)

Validate Email :  

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/InksvFxCJfMb/dcb961c9-80de-4f78-a182-71366f7449f9_image.webp)

* * *
