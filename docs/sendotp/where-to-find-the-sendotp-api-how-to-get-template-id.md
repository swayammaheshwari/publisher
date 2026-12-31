---
source: "msg91-help"
title: "How to create a template to Send OTP."
description: "Create a template to send OTP with MSG91. Customize messages, set variables, and automate verification workflows efficiently for all users reliably."
---

Check the below article or just check this quick video -

**Create Template**  

*   Login to your account and click on **OTP**.   

![Kb1682589719648074OT](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8R0xw20lGXQY/1770118715062_Kb1682589719648074OTP.webp)

**MSG91 Dashboard**

*   Click on "**Templates**"

![Kb170711489618788917](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8R0xw20lGXQY/1770118715146_Kb17071148961878891707114894428.webp)

*   Click on the "**Add template**" option on the top right.  

![Kb170711500337845217](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8R0xw20lGXQY/1770118715154_Kb17071150033784521707115001709.webp)

                                                                            **OTP Template View**

****  

****  

*   Fill in the details as required in the below fields. Once done, scroll down and click on the "Add Template" button. Add the variable for OTP placeholder as **##OTP##**To add the sender ID in MSG91, please refer to this [article](/docs/sender-id/how-to-add-sender-id-in-msg91).

**Add Template Dialogue Box**

*   You will see the **template ID** here, which is to be put in the Send OTP API.  

![Kb170711510496265170](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/8R0xw20lGXQY/1770118715156_Kb1707115104962651707115103042.webp)

**API Documentation**: [Just Click Here](https://docs.msg91.com/reference/sendotp):) 

Please check all 3 APIs, i.e., Send OTP, Resend OTP (via text or voice), and Verify OTP in the above API doc.  

ResendOTP on voice will not work in China.

**NOTE: If sent without a country code, submission and deduction depend on the detected country based on the starting number: For, 91xxxxxxxxxx, etc**
