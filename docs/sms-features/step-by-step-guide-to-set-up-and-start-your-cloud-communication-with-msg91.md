---
source: "msg91-help"
title: "Step-by-step guide to set up and start your Cloud Communication with MSG91"
description: "Follow step-by-step guide to set up cloud communication with MSG91. Configure APIs, SMS channels, and workflows for seamless messaging efficiently."
---

[MSG91](https://msg91.com/) is a CPaaS platform to help you communicate with your users on multiple channels that provide secure and robust APIs and ready-to-use tools.

Click here for Login/Signup- [https://control.msg91.com/signin/](https://control.msg91.com/signin/)  

## I. Configure the channel(s) that you would like to use

Communication Channels-

a. SMS

b. WhatsApp

c. Email  
d. Voice

### a. SMS-

### From the Sender ID approval process to creating templates and sending SMS - [Follow its doc here](/docs/text-sms/step-by-step-process-to-configure-sms)

### b. WhatsApp

From creating a Facebook Business account to adding the number and templates- [Follow its doc here](/docs/whatsapp/how-to-get-your-business-account-verified-on-whatsapp)

### c. Email

For full Email configuration from adding a domain to sending Email - [Follow its doc here](/docs/transactional-email/step-by-step-process-to-configure-email-api-in-msg91)

### d. Voice - 

From creating templates to sending voice- [Follow its doc here](/docs/voice/how-to-use-voice-services)

### **For any help in the below configuration, take help from our tech support team** [**https://calendly.com/support--msg91**](https://calendly.com/support--msg91)

## II. There are 5 services to use the above-configured channels

### a. Hello - Two-way communication with your customers - Tickets, Live Chat, Bot & Help-Centre - [HelpDoc](https://msg91.com/help/MSG91/what-is-hello)

Use Hello when you want to-  

i) Manage your customer email tickets

ii) Facilitate your customer with live chat and view its analytics

iii) Create internal teams to manage email tickets and live chat

iv) Connect your customer on call or on-screen sharing

v) Manage your Help articles/docs and publish them for customers

### **b. Se**gmento (Contact Management system) - [HelpDoc](https://msg91.com/help/MSG91/what-is-segmento-and-how-to-send-emails-using-it)

Step by Step guide to start Segmento and utilize it fully-  

i) Update your existing user data by CSV.

ii) Add API to bring new users and new user fields/attributes/events.

iii) Create Segments  

iv) Send messages over SMS, WhatsApp, Email, etc. (run campaign) manually to all users of a particular segment or Automate based on user falls in any segment.

### c. OTP verification service (Two-factor authentication)

Use the [Send OTP API](https://docs.msg91.com/p/tf9GTextN/e/B1NUt3C8MY/MSG91) for sending OTP SMS and using voice as backup in retry with the [Resend OTP API](https://docs.msg91.com/p/tf9GTextN/e/tWCcnGyFqX/MSG91) and verifying the OTP via the [Verify OTP API](https://docs.msg91.com/p/tf9GTextN/e/rvt11th_uj/MSG91).

Or you can integrate the Login with OTP Widget on your end and all these 3 APIs (Send, Resend, and Verify) will be called automatically. [HelpDoc](/docs/sendotp/how-to-integrate-the-new-login-with-otp-widget)

### d. Automate via RESTful APIs

Integrate a single Campaign API for all channels - [HelpDoc](https://msg91.com/help/what-is-campaign-and-how-to-use-it) \[Recommended\]

### e. Integrate APIs separately for every channel -

For very specific use case which is not being solved by Campaign APIs

Use dedicated APIs -

i) [For SMS](https://docs.msg91.com/p/tf9GTextN/e/Irz7-x1PK/MSG91)

ii) [For Email](https://docs.msg91.com/p/tf9GTextN/e/i_CZBd5bG/MSG91)

iii) [For Whatsapp](/developers/whatsapp)

**NOTE: If sent without a country code, submission and deduction depend on the detected country based on the starting number: For, 91xxxxxxxxxx, etc**
