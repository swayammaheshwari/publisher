---
source: "msg91-help"
title: "Invalid URL in Button Component Error"
description: "Troubleshoot the 'Invalid URL in Button Component Error' when sending messages with Meta-approved templates. Learn to verify the URL in templates, ensure correct values in requests (cURL, campaigns), and map URL fields to avoid missing or mismatched URLs."
---

## “Invalid URL in Button Component in request payload, Please check Code{JSON} in Template section for Valid Example“

This error may occur when a template contains a URL that has been approved by Meta, but the URL is not passed correctly while sending the message.

The error can occur in the following situations:

*   The approved template contains a URL, but no URL value is passed while sending the message.

*   An incorrect URL is passed instead of the URL approved for the template.

*   The message is sent using the **Send Message** option, a campaign, or any other sending option where the required URL value is incorrect.

*   The message is sent through cURL, but the required URL is either not included in the request payload or an incorrect URL is passed.

**Error Snap:**

![Screenshot 2026-07-22 at 2.09.27â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/omJedBQq04Ta/c69344a0-ccc7-4983-a161-cbc1570e414c_Screenshot 2026-07-22 at 2.09.27â¯PM.webp>)

#### Steps to Resolve the Issue

If the template contains a URL approved by Meta for the particular template, ensure that the correct URL value is provided while sending the message.

When sending messages through cURL/APT, the URL must be included in the request payload. The URL value passed in the request should correspond to the URL configured and approved in the Meta template.

Before sending the message, verify the following:

*   Confirm that the template contains a valid URL approved by Meta.

*   Ensure that the URL value passed in the message request is correct.

*   When using cURL/API, verify that the URL is included in the request payload.

*   Ensure that the URL value is not blank, missing, or incorrectly formatted.

*   Verify that the URL passed in the request matches the URL configured in the approved Meta template.

Following these checks can help prevent errors caused by missing, invalid, or mismatched URL values.  

**Update the URL Based on the Sending Method**

**cURL:**

When sending a message using cURL, replace the placeholder value with the actual URL approved in the Meta template.

For example, if the request contains a URL parameter with value, replace it with the approved URL before sending the request.

Once the correct, approved URL has been added to the cURL request, execute the cURL command. The message should then be sent successfully as intended.

![Screenshot 2026-07-22 at 5.15.57â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/omJedBQq04Ta/415cf2fb-981f-46ad-9099-35f18df65159_Screenshot 2026-07-22 at 5.15.57â¯PM.webp>)

**Campaign:**

When sending a campaign, the URL must be added directly to the CSV file.

While executing the campaign, you will be prompted to map the CSV columns according to the headers selected in the template. Select the column containing the URL and map it to the corresponding template variable.

Once the URL column and template variables are mapped correctly, you can proceed with the campaign.

![Screenshot 2026-07-22 at 6.19.59â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/RPVEvcowUVdg/omJedBQq04Ta/f86753aa-1bc0-47fd-bf1f-9eb8e32cdbaf_Screenshot 2026-07-22 at 6.19.59â¯PM.webp>)

If you continue to face any issues after following the steps above, please contact us at **\[**[**support@msg91.com**](mailto:support@msg91.com)**\]**. Our support team will be happy to assist you further.
