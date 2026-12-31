---
source: "msg91-help"
title: "What do you mean by API Security?"
description: "Learn what API security means with MSG91 properly. Protect credentials, secure endpoints, and maintain safe message delivery for all integrations."
---

### API SECURITY

It is an option that allows **you to send your messages only through whitelisted IPs via API**.

If API security is enabled and you try to send the SMS via any other IP then those requests will be rejected with [**error code 418**.](https://msg91.com/help/what-are-the-reason-for-error-codes-received-under-the-api-failed-1659611351899114) 

### Let us begin with how you can enable the **API Security** in your account -

1\. Log in to the MSG91 panel and select the **Authkey** option from the **username dropdown**. You can also access this dropdown from the bottom left if you are inside any service dashboard.

![Kb168543132051926616](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787437_Kb16854313205192661685431319644.webp)

2\. Enter the registered mobile number and verify with the OTP you will receive on the registered number.

![16591634146321660000](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787448_16591634146321659163417587235.webp)

3\. Now, select the arrow under the **Actions** tab of the authkey you wish to enable the IP security in. You can **enable/disable** the IP security from the **toggle**. Enter the IPs that you wish to whitelist for that particular authkey in the **Whitelisted IPs** section. The IPs that you have whitelisted for the company will be visible under the **Company's whitelisted IPs** section at the bottom.  

![Kb168543257487577416](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787427_Kb16854325748757741685432573518.webp)

4\. The IPs you whitelist in the **Company's whitelisted IPs** then they will be whitelisted for all the authkeys created in your MSG91 account. The **Recent IPs** will show you the IPs from which we have recently received the submissions from your account. You can whitelist them by the **+** icon given beside them.

![Kb168543309042496716](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787455_Kb16854330904249671685433089191.webp)

**NOTE:-**

\-> We support IPV6 & IPV4 addresses both. Eg: **2001:db8:3333:4444:5555:6666:7777:8888** (IPV6), **192.0.** **2.146 (IPV4)**

\-> We strongly recommend you to keep it enabled as this provides an **extra layer of security** to your account.

\-> If still you do not wish to have this security feature, you can **disable** it from the toggle in the authkey.

**By doing so, the API will be called by any IP address that is not whitelisted, and MSG91 cannot be held liable for any spamming/fraudulent activities using the API.**

### How to check from which IP the API requests are failing -

1.  Goto the **SMS** section from your MSG91 Dashboard.  

![Kb167481319908520316](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787474_Kb16748131990852031674813198462.webp)

2\. Select the **Failed Logs** section from the sidebar. The list of IPs by which the APIs got failed & you received the 418 error code is also available on the MSG91 **Dashboard** that you can copy & whitelist under Authkey section. 

![Kb167481310296493916](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787479_Kb16748131029649391674813102142.webp)

![Kb167481285776021716](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787477_Kb16748128577602171674812856449.webp)

3\. Now, if you have enabled the Additional Security option. Enter at least one **IP** here. And press **Yes** on the popup window.

4\. To whitelist more IPs, enter the IP address & click on **Whitelist** button.

![Screenshot 2022-10-0](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787458_Screenshot_2022-10-08_at_10401_PM1665214585895771.webp)

![Kb167481319908520316](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787474_Kb16748131990852031674813198462.webp)

2\. Select the **Failed Logs** section from the sidebar. The list of IPs by which the APIs got failed & you received the 418 error code is also available on the MSG91 **Dashboard** that you can copy & whitelist under Authkey section. 

![Kb167481310296493916](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787479_Kb16748131029649391674813102142.webp)

2\. We always send **alerts** on your registered mail ID as well as mobile number, when the API gets failed with **418 error** i.e. API security is enabled and you try to call the API via any other IP then, those requests will be **rejected.**

**Note:-**

\-> We also send alerts on the registered email ID when any changes been made in API security option of your MSG91 account that is new IP is **Added**, any IP is **Deleted**, Additional Security is **Enabled**, and Additional Security is **Disabled**.

* * *

### API SECURITY

It is an option that allows **you to send your messages only through whitelisted IPs via API**.

If API security is enabled and you try to send the SMS via any other IP then those requests will be rejected with [**error code 418**.](https://msg91.com/help/what-are-the-reason-for-error-codes-received-under-the-api-failed-1659611351899114) 

### Let us begin with how you can enable the **API Security** in your account -

1\. Log in to the MSG91 panel and select the **Authkey** option from the **username dropdown**. You can also access this dropdown from the bottom left if you are inside any service dashboard.

![Kb168543132051926616](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787437_Kb16854313205192661685431319644.webp)

2\. Enter the registered mobile number and verify with the OTP you will receive on the registered number.

![16591634146321660000](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787448_16591634146321659163417587235.webp)

3\. Now, select the arrow under the **Actions** tab of the authkey you wish to enable the IP security in. You can **enable/disable** the IP security from the **toggle**. Enter the IPs that you wish to whitelist for that particular authkey in the **Whitelisted IPs** section. The IPs that you have whitelisted for the company will be visible under the **Company's whitelisted IPs** section at the bottom.  

![Kb168543257487577416](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787427_Kb16854325748757741685432573518.webp)

4\. The IPs you whitelist in the **Company's whitelisted IPs** then they will be whitelisted for all the authkeys created in your MSG91 account. The **Recent IPs** will show you the IPs from which we have recently received the submissions from your account. You can whitelist them by the **+** icon given beside them.

![Kb168543309042496716](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787455_Kb16854330904249671685433089191.webp)

**NOTE:-**

\-> We support IPV6 & IPV4 addresses both. Eg: **2001:db8:3333:4444:5555:6666:7777:8888** (IPV6), **192.0.** **2.146 (IPV4)**

\-> We strongly recommend you to keep it enabled as this provides an **extra layer of security** to your account.

\-> If still you do not wish to have this security feature, you can **disable** it from the toggle in the authkey.

**By doing so, the API will be called by any IP address that is not whitelisted, and MSG91 cannot be held liable for any spamming/fraudulent activities using the API.**

### How to check from which IP the API requests are failing -

1.  Goto the **SMS** section from your MSG91 Dashboard.  

![Kb167481319908520316](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787474_Kb16748131990852031674813198462.webp)

2\. Select the **Failed Logs** section from the sidebar. The list of IPs by which the APIs got failed & you received the 418 error code is also available on the MSG91 **Dashboard** that you can copy & whitelist under Authkey section. 

![Kb167481310296493916](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787479_Kb16748131029649391674813102142.webp)

![Kb167481285776021716](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787477_Kb16748128577602171674812856449.webp)

3\. Now, if you have enabled the Additional Security option. Enter at least one **IP** here. And press **Yes** on the popup window.

4\. To whitelist more IPs, enter the IP address & click on **Whitelist** button.

![Screenshot 2022-10-0](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787458_Screenshot_2022-10-08_at_10401_PM1665214585895771.webp)

![Kb167481319908520316](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787474_Kb16748131990852031674813198462.webp)

2\. Select the **Failed Logs** section from the sidebar. The list of IPs by which the APIs got failed & you received the 418 error code is also available on the MSG91 **Dashboard** that you can copy & whitelist under Authkey section. 

![Kb167481310296493916](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/D28O0KlXY9Sb/1770118787479_Kb16748131029649391674813102142.webp)

2\. We always send **alerts** on your registered mail ID as well as mobile number, when the API gets failed with **418 error** i.e. API security is enabled and you try to call the API via any other IP then, those requests will be **rejected.**

**Note:-**

\-> We also send alerts on the registered email ID when any changes been made in API security option of your MSG91 account that is new IP is **Added**, any IP is **Deleted**, Additional Security is **Enabled**, and Additional Security is **Disabled**.

* * *
