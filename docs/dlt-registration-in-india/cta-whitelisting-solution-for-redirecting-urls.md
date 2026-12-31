---
source: "msg91-help"
title: "CTA Whitelisting Solution for Redirecting URL"
description: "Use CTA whitelisting solution for redirecting URL with MSG91. Ensure compliance, secure links, and smooth user experience efficiently."
---

If URLs in your SMS content Redirect to another URL, we have a **AI-enabled-solution** which can be implemented without any Tech efforts at your end and at no additional cost.

Additionally, you will be able to **track click-rates for each recipient** (Mobile Number).

**AI-enabled-solution**:

You can pass any URL in your SMS content and we will Shorten that URL and send the same to the receiver.

Now, to ensure CTA whitelisting of URLs, you have to whitelist below URLs with **https** on your DLT Portal:  
[https://m.9m.io/add-all-your-SMS-header-here/](https://m.9m.io/add-your-header-here/)  

For example,

If you have 3 DLT approved Headers as: ABCDEF, JKLMNO, XYZ123

Then, you have to whitelist below 3 URLs on DLT Portal:

[https://m.9m.io/ABCDEF/](https://m.9m.io/MSGIND/)

[https://m.9m.io/JKLMNO/](https://m.9m.io/MSGINT/)

[https://m.9m.io/XYZ123/](https://m.9m.io/123456/)  

**Notes:**

1\. To use this Solution, kindly enable URL Shortener on MSG91 Account: [/docs/url-shortener/how-to-use-and-check-report-of-short-url](/docs/url-shortener/how-to-use-and-check-report-of-short-url) (This will not work in case you are using our SendOTP API).

2\. No need to whitelist CTAs on multiple DLT Portals, just whitelist on any one DLT.

3\. Only Alpha and Alphanumeric Headers allowed by DLT, so do not use this for SMS with Numeric Headers

4\. Any URL in your SMS content will be Shortened, so kindly cross check URLs that are already approved in Static parts of your SMS Template on DLT.  
5\. Auto-convert short URLs will not work for cutt.ly, t.ly, bit.ly, bl.ink, rb.gy, bit.do, is.gd, ow.ly  
6\. The Header is case sensitive so make sure whatever is approved on DLT use the same header for sending the SMS.
