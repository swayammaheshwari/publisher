---
source: "msg91-help"
title: "DLT Debugging Checklist"
description: "Use DLT debugging checklist with MSG91 effectively. Identify errors, troubleshoot issues, and maintain compliant messaging efficiently for all campaigns."
---

**\*Identify your API version here ->** [**HelpDoc**](/docs/dlt-registration-in-india/check-your-sms-api-and-dlt-parameters)

**\*According to your API version (base URL), pick one -**

For Sendhttp ([http://api.msg91.com/api/sendotp.php)-](http://api.msg91.com/api/sendotp.php\)-) [HelpDoc](https://www.google.com/url?q=https://docs.google.com/document/d/e/2PACX-1vRTPB7plSVAlJVq4JTAHWcHNErsjAjM3Vx39xrtIA0uk8YI__LOrYCP6XZOjB3VCVG3dpXp-K-m7nG9/pub&sa=D&source=editors&ust=1618557378260000&usg=AOvVaw3guCH4MxpBAwFsUMKcQie_)  

For V2 SMS API ([https://api.msg91.com/api/v2/sendsms)-](https://api.msg91.com/api/v2/sendsms\)-) [HelpDoc](https://www.google.com/url?q=https://docs.google.com/document/d/e/2PACX-1vRTPB7plSVAlJVq4JTAHWcHNErsjAjM3Vx39xrtIA0uk8YI__LOrYCP6XZOjB3VCVG3dpXp-K-m7nG9/pub&sa=D&source=editors&ust=1618557378260000&usg=AOvVaw3guCH4MxpBAwFsUMKcQie_)  

For SendOTP ([http://api.msg91.com/api/sendotp.php)-](http://api.msg91.com/api/sendotp.php\)-) [HelpDoc](https://www.google.com/url?q=https://docs.google.com/document/d/e/2PACX-1vRTPB7plSVAlJVq4JTAHWcHNErsjAjM3Vx39xrtIA0uk8YI__LOrYCP6XZOjB3VCVG3dpXp-K-m7nG9/pub&sa=D&source=editors&ust=1618557378260000&usg=AOvVaw3guCH4MxpBAwFsUMKcQie_)

**\*Recommended to use-**

One API/Flow/V5 ([https://api.msg91.com/api/v5/flow/](https://api.msg91.com/api/v5/flow/)) [HelpDoc OneAPI](https://www.google.com/url?q=https://docs.google.com/document/d/e/2PACX-1vQPOkhfJNedN68EhEeiVysRlNvf_2kQH5B6yEXZOQOnT8KnxLMjZraOGJ5AO_EyGMRgkJtpho_BiA-k/pub&sa=D&source=editors&ust=1618557378261000&usg=AOvVaw2hsHgHuM-7QABUTwVOrbDi)

OR 

Send OTP ([https://api.msg91.com/api/v5/otp](https://api.msg91.com/api/v5/otp)) [HelpDoc SendOTP](https://www.google.com/url?q=https://docs.google.com/document/d/e/2PACX-1vQPOkhfJNedN68EhEeiVysRlNvf_2kQH5B6yEXZOQOnT8KnxLMjZraOGJ5AO_EyGMRgkJtpho_BiA-k/pub&sa=D&source=editors&ust=1618557378261000&usg=AOvVaw2hsHgHuM-7QABUTwVOrbDi)  

Just add the DLT Template ID into the MSG91 Dashboard (Where you have created the flow/template).

**\*Make sure-**

The correct way to define a variable on DLT - {#var#}  

But, on MSG91 Flow/Template - ##VariableName## or ##OTP##

**\*For XML (**[**https://control.msg91.com/api/postsms.php**](https://www.google.com/url?q=https://control.msg91.com/api/postsms.php&sa=D&source=editors&ust=1618557378262000&usg=AOvVaw3SUtnnGXL8Jgfk22HsiG7M)**)**

                   <MESSAGE>

<AUTHKEY>{{AUTHKEY}}</AUTHKEY>

<SENDER>senderid</SENDER>

<ROUTE>route</ROUTE>

<CAMPAIGN></CAMPAIGN>

<DLT\_TE\_ID>dlt te id</DLT\_TE\_ID>

<COUNTRY>country code</COUNTRY>

 <SMS TEXT="message content" >

<ADDRESS TO="number"></ADDRESS>

</SMS>

</MESSAGE>

**\*Make Sure-**

**DLT\_TE\_ID, Header, and Content** combination must be correct as per your DLT portal.

If your content has a ‘+’ sign or Enter Key or any other special characters - Double encode the content. To encode - [https://www.urlencoder.org/](https://www.google.com/url?q=https://www.urlencoder.org/&sa=D&source=editors&ust=1618557378264000&usg=AOvVaw1QK5YUJWLLi0gEOEVVmjSM)

**\*Common DLT Scrubbing Error-**

Error 211 - No DLT Template ID or Invalid Template ID.  

Error 203 - PE ID missing or Header/Sender ID not approved.  

Error Description- [Template Id not found on DLT](/docs/dlt-registration-in-india/error-description-template-id-not-found-on-dlt)  

Error Description- [SMS not Matched with DLT Template](/docs/dlt-registration-in-india/error-description-sms-not-matched-with-dlt-template)  

Error Description- [Header/Sender Id not Associated with the DLT Template](/docs/dlt-registration-in-india/error-description-header-sender-id-not-associated-with-the-dlt-template)

**\*Still issues? Send us the below details-**

Screenshot of DLT PE/Entity ID from DLT portal- HelpDoc

[Export Approved Templates from DLT](/docs/dlt-registration-in-india/export-approved-templates-from-dlt-portal) and share them with us.

Your API URL- [HelpDoc](/docs/dlt-registration-in-india/check-your-sms-api-and-dlt-parameters)
