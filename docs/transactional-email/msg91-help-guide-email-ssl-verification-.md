---
source: "msg91-help"
title: "How to Complete Email SSL Verification"
description: "Step-by-step instructions to enable MSG91 SSL verification, add the correct CNAME DNS record, validate the SSL setup, and troubleshoot issues like trailing dots and CAA records affecting email links."
---

Use this recommended solution if you see the error "Your connection is not private" when clicking the "Unsubscribe link" or any other "Link" in an email sent through MSG91

### Step 1: Log in to MSG91 Panel

1.  Log in to your MSG91 account.

2.  Navigate to **Email Settings / Domain Settings** (as applicable in your panel).

3.  Locate the option for **SSL Verification**.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/5d158e7c-145e-4d39-ba67-594f6387ba0d_image.webp)

### Step 2: Request SSL Verification

1.  Click on **Request SSL**.

2.  After requesting, a **CNAME record value** will be generated.  

    ![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/61615957-9bdd-421c-8445-2b2192667baf_image.webp)

### Step 3: Carefully Check the CNAME Value

*   The generated CNAME value **may end with a dot (**`.`**)** as shown in the screenshot.

⚠️ **Important Note:**

*   Some DNS providers **automatically remove the trailing dot (**`.`**)**.

*   Some DNS providers **do not remove it**, which may cause SSL validation to fail.

✅ **To ensure successful validation, always remove the dot (**`.`**) at the end of the CNAME value before saving the DNS record.**

### Step 4: Add CNAME Record in DNS

1.  Log in to your **DNS provider panel**.

2.  Add a new **CNAME record** with the details provided by MSG91.

3.  Ensure:

    *   Host/Name is correct

    *   Value does **NOT** end with a dot (`.`)

4.  Save the record.

### Step 5: Validate SSL in MSG91

1.  Return to the MSG91 panel.

2.  Click on **Validate** after adding the DNS record.

3.  Wait for a few seconds.

**✅ Upon successful validation, a success pop-up will appear, and the SSL setup will show a verified status.**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/48f467d0-44cb-4e05-ad79-a768226eef9c_image.webp)

## Troubleshooting Tips

*   If validation fails:

    *   Recheck the CNAME value for any trailing dot (`.`)

    *   Ensure DNS propagation is complete (may take a few minutes)

    *   Confirm the record type is **CNAME**, not TXT or A record

    *   If you have CAA records added for your main domain then you need to check the records of Amazon/Aws and they are not added then please add the records of the Amazon.

**Additional troubleshooting steps:**  

If CAA records are **not configured**, you may proceed with the above SSL verification steps.  
If CAA records **are present** and **AWS is not authorized**, SSL validation may fail.  
In such cases, allow AWS in your CAA records by referring to the official guide:

[https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-caa.html](https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-caa.html)

**How to check CAA Records via third party tools?**

[https://www.whatsmydns.net/your-domain.com](https://www.whatsmydns.net/)

[http://dnschecker.org/#CAA/your-domain.com](http://dnschecker.org/#CAA/)

[https://www.nslookup.io/](https://www.nslookup.io/)

If you have found any records like below then you need to add the records of Amazon

![Screenshot 2026-04-20 at 4.09.31 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/daed3fa3-d5c2-456d-85d4-47a9d17d7a2f_Screenshot 2026-04-20 at 4.09.31 PM.webp>)

**How to add CAA records ?**

Go to your DNS panel and click on add record and in the hostname enter “@” and add all the 4 values of Amazon(aws)

*   [amazon.com](http://amazon.com)

*   [amazontrust.com](http://amazontrust.com)

*   [awstrust.com](http://awstrust.com)

*   [amazonaws.com](http://amazonaws.com)

**NOTE - CAA records needs to be added on main domain only.**

Here is the screenshot of the CAA records once it is added successfully on C-Panel

![image.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/0fb653ca-419e-4259-8c1a-309b3d7d2664_image.webp)

Once the record of Amazon are added on C-Panel then it will show records of Amazon/aws like this

![Screenshot 2026-04-20 at 3.15.59 PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/JKbESFFTp6W9/56e1f6bc-a949-4f6c-8bb9-0cbe7ad17b0c_Screenshot 2026-04-20 at 3.15.59 PM.webp>)
