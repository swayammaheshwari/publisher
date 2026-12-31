---
source: "msg91-help"
title: "Email Validation for Failure Control and Limitations"
description: "Explore email validation: what it is, how it reduces delivery failures by filtering invalid addresses, and best practices for list hygiene and consent."
---

**What is Email Validation?**  

Email validation is a preventive measure used to reduce email delivery failures. It helps identify incorrect, invalid, or non-existent email addresses before an email is triggered.

**How to use it? Validate All Emails Before Sending**  

[/docs/transactional-email/how-to-validate-your-recipient-email-address](/docs/transactional-email/how-to-validate-your-recipient-email-address)

**Validate All Emails Before Sending**  

MSG91 provides a domain-level setting that allows you to automatically validate recipient email addresses before sending emails through a selected domain.

**How to enable it**

*   Go to Email → Domain Settings.

*   Select the domain for which you want to enable email validation.

*   Open the Domain Configuration section.

*   Find the Validate before send email option.

*   Turn on the Enable toggle.  

Once enabled, recipient email addresses for emails sent through the selected domain will be validated automatically before the emails are sent.  

**Note:**

1.  This feature is different from manual Single Email Validation and Bulk Validation. Manual validation allows you to validate specific addresses or lists yourself, while this setting automatically validates recipients as part of the email sending process.

2.  Email validation charges will be applicable as per your active subscription plan.

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/4acad175-5a17-4981-a10e-bed26a4a0274_image.webp)

**When should you use this feature?**

1.  When you want all emails sent through a particular domain to undergo recipient validation automatically.

2.  When emails are triggered dynamically and you do not want to manually validate every recipient.

3.  When you want to make recipient validation a standard part of your sending workflow.  

**Important Disclaimer**  

Email validation does not guarantee email delivery and cannot confirm ownership or control of an email address.

No email service provider or validation system can offer 100% accurate validation results.

**What Email Validation Can Do**

*   Detect invalid email formats

*   Identify non-existent or incorrect email addresses

*   Reduce hard bounces caused by obvious errors

*   Prevent emails from being triggered to clearly invalid addresses

**Prevent failures caused by:**

*   Temporary server issues

*   Full inboxes

*   Spam filtering or blocking

*   Recipient-side restrictions

*   Best Practices & Responsibility of the Sender

*   Ensure that emails are triggered only to your registered and consented audience  

**Avoid sending emails to:**

*   Old or outdated user data

*   Users who are no longer associated with your services

*   Users who are no longer interested or have disengaged

*   Regularly clean and update your contact database

*   Do not rely solely on validation for deliverability—maintain proper list hygiene and consent practices

**Note:** Email validation is a supportive tool, not a guarantee. It helps minimize failures by filtering out invalid addresses, but the responsibility of sending emails to the right, updated, and consented audience lies with the sender.
