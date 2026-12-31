---
source: "msg91-help"
title: "Map approved DLT Template Id with respective Flow Id on MSG91 panel"
description: "Map approved DLT template IDs with respective flow IDs on MSG91 efficiently. Align templates and flows for compliant automated campaigns."
---

Accounts are template restricted i.e. you can only send messages which are approved at MSG91.

To get the approval of the Template from the DLT platform, add the DLT Template Id in your Flow on the MSG91 panel. You can read the document to create a Flow ID to Send SMS via API: [/docs/template/how-to-create-flow-id-to-send-sms-via-api](/docs/template/how-to-create-flow-id-to-send-sms-via-api)

1\. Log in to the MSG91 user dashboard and select SMS.

![Kb167651534191775716](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1fLHyVsGm_UY/1770118675281_Kb16765153419177571676515341188.webp)

2\. You will be directed to the **Templates** section in the sidebar. Create a template from the **Create template** button if not created or click on the **dropdown** on the right side of the template you wish to add the DLT Template ID in. Click on the **3 dots** and select the **Duplicate** option. 

![Kb167651854633689616](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1fLHyVsGm_UY/1770118675271_Kb16765185463368961676518545603.webp)

3\. Enter your approved template Id in “**DLT Template Id**” field. In the **SMS content** make sure to enter the approved content in the template and in **Sender ID**, make sure to pass the approved sender id for that template. To add the sender id in MSG91, refer to this [article](/docs/sender-id/how-to-add-sender-id-in-msg91). Once done, click on the **Create** button.

![Kb167651862410512116](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/1fLHyVsGm_UY/1770118675326_Kb16765186241051211676518623186.webp)

**Variable Mapping When creating a Template**

1.  Map your data fields to the template variables:

    *   Example: If your database has a "customer\_name" field, map it to `##name##`

2.  The system will replace variables with actual values when sending

3.  **Define Variable Names** (without `##`):

    *   Example: If your message contains `##name##`, add `name` as a variable.  

    ![Screenshot 2025-04-03 214201.png-wqgw6u](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/lIKevySUwJm5/1fLHyVsGm_UY/795bd566-874e-475c-afc6-d1334f5682c0_Screenshot 2025-04-03 214201.png>)

## Best Practices

*   Use clear, descriptive variable names

*   Test your template with sample data before sending to recipients

*   Ensure DLT Template ID is correct for Indian campaigns

*   Keep message length within SMS character limits (including variables).  

The template might show Pending/Rejected and the status will be automatically changed in some time. Please refresh in some time to check it. Once approved, don't forget to mark the latest version active by the **Mark default** option to use it.

Note- On DLT, the variables are passed as {#var#}. But on MSG91, the variables are passed as ##variable\_name##. Please watch this video for more help.
