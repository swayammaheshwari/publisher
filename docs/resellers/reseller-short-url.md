---
source: "msg91-help"
title: "Reseller Short URL"
description: "Create and manage reseller short URLs using MSG91 effectively. Enable easy links for client onboarding, campaigns, and messaging services efficiently."
---

### What is a Short URL?

A URL shortener is a feature that converts a regular URL (the web address that starts with http://) into its condensed format. You can now save credits by cutting short the SMS length with our smart URL Shortener. Using this feature will automatically convert the long URL present in your SMS content into a short one. Once the SMS is delivered and the receiver clicks on the short URL received, it will redirect him/her to your original long URL.

**How you can use Short URL for your account?** 

*   Login to your MSG91 account. 

*   Go to the settings and under Company settings, you will find an option of Short URL service to enable it.   

![](https://storage.googleapis.com/kb-frontend-prod/static/293020/Kb1727761505156808reseller1.png)

*   Simply click on the toggle button to enable it and click on "Yes" after reading the details & once after enabling it, system will automatically start shortening the long URLs. 

![](https://storage.googleapis.com/kb-frontend-prod/static/293020/Kb1727761700115984rese2.png)

**How you can enable the short URL for clients?**

Go to the Reseller Settings and click on '**More**', select '**Short URL**', and toggle it on.   

![](https://storage.googleapis.com/kb-frontend-prod/static/293020/Kb1727762197649846res4.png)

A confirmation pop-up will appear—**click 'Yes' to enable.**

![](https://storage.googleapis.com/kb-frontend-prod/static/293020/Kb1727762239113881rese3.png)

**Limitations (The URL will only be replaced if)**

The length of URL with **hostname** > **9 & URL without hostname > 5**.

For example:

URL: [http://testdevu.mywire.org/welcome/](http://testdevu.mywire.org/welcome/)

URL with hostname: [testdevu.mywire.org/welcome/](http://testdevu.mywire.org/welcome/)

URL without hostname: /welcome/

Auto-convert short URLs will not work for "[cutt.ly](http://cutt.ly)", "[t.ly](http://t.ly)", "[bit.ly](http://bit.ly)", "[bl.ink](http://bl.ink)", "[rb.gy](http://rb.gy)", "[bit.do](http://bit.do)", "[is.gd](http://is.gd)", "[ow.ly](http://ow.ly)"

****  

**How this will help you?** 

This helps with CTA whitelisting on DLT. As per TRAI guidelines, if you're using a Redirection URL in your SMS, you must use a Short URL, and your header should be included in that URL.

To use the URL shortener, whitelist the domain [https://m.9m.io/](https://m.9m.io/) with all your headers on your DLT portal.

**Example**: If your header is ABCDEF, whitelist [https://m.9m.io/ABCDEF](https://m.9m.io/ABCDEF) on the DLT portal.

Happy messaging!
