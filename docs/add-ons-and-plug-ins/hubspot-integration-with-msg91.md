---
source: "msg91-help"
title: "HubSpot - Integration with MSG91"
description: "Integrate HubSpot with MSG91 seamlessly today. Automate messaging, send SMS, OTP, and notifications directly from your CRM efficiently and securely."
---

Add WhatsApp, SMS, RCS and Emails to your HubSpot workflows via our MSG91 connector.

You can integrate it into your HubSpot Account by following a few simple steps shown below:

Install our app in your HubSpot account via this link - [Installation URL](https://app.hubspot.com/oauth/authorize?client_id=d4ea348f-a2eb-41f6-bc04-908b14c8187b&redirect_uri=https://msg91-hubspot-hdl4dftxbq-de.a.run.app/oauth/callback&scope=crm.objects.contacts.read)

Installation

1\. Choose the HubSpot account in which you want to install the app.

![Kb1723099489417186Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118735903_Kb1723099489417186Screenshot_2024-08-08_at_121446.webp)

2\. Review the permission which our app requests and click on "Connect App".

![Kb1723099584232477Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118735893_Kb1723099584232477Screenshot_2024-08-08_at_121621.webp)

3\. Once it is done, you will be redirected to MSG91 website, this means the installation is complete, now you can move forward with the configuration.

Configuration  
**1.** Go to your HubSpot Account and head to the Workflows section. Click on "**Create Workflow**" from the top right corner of the screen and select "From scratch" or "From template" based on your preference. For our example, we are selecting "From scratch".  

![Kb168147145253502Hub](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118736037_Kb168147145253502Hub1.webp)

**HubSpot Workflows Page**

**2**. Click on the "+" action and this will allow you to select the action you want to integrate into the Workflow. Under Available Actions, search for "MSG91" and select the "**MSG91 - Campaign**" tool from the list below. This will take us to configure the MSG91 Campaign tool for your Workspace

![Kb1681471708329233Hu](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118736073_Kb1681471708329233Hub2.webp)

**In the Workflow option**

**3.** You will see the Campaign options in the tool dialog box and you need to start by entering your MSG91 Account Authkey. It will then automatically fetch all the Campaigns that are in your MSG91 account. Select the Campaign that you wish to initiate based on your HubSpot Workflow preferences.  

![Kb1681471788039221Hu](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118736001_Kb1681471788039221Hub_3.webp)

**MSG91 Campaign tool options**

**4.** After selecting the Campaign from the Drop Down, you need to map the variables in the Campaign and set the Placeholders accordingly. For reference, you can refer to the "**Campaign Variables (JSON)**" field in the below screenshot. Once you have selected the variables, the Status dropdown will show "OK" which means all the variables have been mapped in the Campaign. After this, you can Save it.  
Voila! your HubSpot - MSG91 Integration is Complete!

![Kb1681472890944621Hu](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118736034_Kb1681472890944621Hub4.webp)

**Configure your Campaign and Map the variables with Placeholders**

**5.** You will see the HubSpot option in your MSG91 Campaigns. Upon clicking, you will be able to get the names of the variables present in the campaign.

![Kb1681564989883233Sc](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/S4-pMDK_pgQ9/1770118735962_Kb1681564989883233Screen_Shot_2023-04-14_at_85240_PM.webp)

HubSpot visibility in MSG91
