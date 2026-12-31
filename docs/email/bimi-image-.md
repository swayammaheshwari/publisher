---
source: "msg91-help"
title: "BIMI Implementation Guide for Verified Brand Logo & Blue Tick"
description: "Step-by-step BIMI setup: obtain VMC or CMC certificates, prepare an SVG Tiny PS logo, upload certificates, configure DMARC, publish the BIMI TXT DNS record, and validate the configuration."
---

**Introduction:**

Brand Indicators for Message Identification (BIMI) enables supported email providers to display your verified brand logo next to your emails, increasing brand recognition and customer trust.

After purchasing a Verified Mark Certificate (VMC) or Common Mark Certificate (CMC), you must publish a BIMI DNS record to complete the setup.

**How does the logo image and blue tick look like in your emails?**

![Screenshot 2026-07-07 at 3.33.33â¯PM.png](<https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/voPIm0nEpo0D/32058cfe-cb69-4bc8-9d04-11544bd004f9_Screenshot 2026-07-07 at 3.33.33â¯PM.webp>)

**Prerequisites:**

*   Before configuring BIMI, ensure you have:

*   A domain with SPF, DKIM, and DMARC configured correctly.

*   A DMARC policy of at least: p=quarantine, or p=reject

*   An SVG Tiny PS version of your logo.

*   A valid VMC or CMC certificate.

*   A publicly accessible HTTPS URL for:

*   Your SVG logo

*   Your VMC/CMC certificate

**Step 1: Prepare Your Logo**

Your logo must meet the BIMI requirements.

Logo Requirements

File format: SVG Tiny Portable/Secure

Publicly accessible

Hosted over HTTPS

Example:

[https://yourdomain.com/bimi/logo.svg](https://yourdomain.com/bimi/logo.svg)

After creating the logo URL:

*   Login to your MSG91 account.

*   Go to the Email.

*   Go to the Domain settings.

*   Select your Domain, and under domain verification. You will get the BIMI option as follows to add the logo & Certificate URL:

![bimi2.png](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/0NaLjnJLdiUy/voPIm0nEpo0D/b5e77f08-c4c0-482f-9f57-dad8269c4951_bimi2.webp)

**Step 2: Purchase the Certificate**

Purchase a CMC (Common Mark Certificate) & VMC (Verified Mark Certificate) certificate.

We can provide you with the same at a low price, and the pricing for the BIMI certification options is as follows:

Common Mark Certificate (CMC): USD 800

Verified Mark Certificate (VMC): USD 1,500

**Step 3:** **Upload the Certificate**

Upload your VMC or CMC certificate to your web server.

Example URL:

[https://yourdomain.com/bimi/vmc.pem](https://yourdomain.com/bimi/vmc.pem)

or

[https://yourdomain.com/bimi/cmc.pem](https://yourdomain.com/bimi/cmc.pem)

The certificate must:

*   Use HTTPS

*   Be publicly accessible

**Step 4: Verify Your DMARC Record**

Ensure your DMARC policy is either Quarantine or Reject.

Important: BIMI does not work if the DMARC policy is p=none.

**Step 5: Create the BIMI DNS Record**

Login to your DNS provider panel and create a new TXT record.

Record Details:

Field Value

Record Type TXT

Host/Name default.\_bimi

TTL Default or 3600 seconds

TXT Record Value (VMC):

v=BIMI1; l=[https://yourdomain.com/bimi/logo.svg](https://yourdomain.com/bimi/logo.svg); a=[https://yourdomain.com/bimi/vmc.pem](https://yourdomain.com/bimi/vmc.pem);

TXT Record Value (CMC):

v=BIMI1; l=[https://yourdomain.com/bimi/logo.svg](https://yourdomain.com/bimi/logo.svg); a=[https://yourdomain.com/bimi/cmc.pem](https://yourdomain.com/bimi/cmc.pem);

**Parameter Description**

Parameter Description

v=BIMI1 Specifies the BIMI version.

l= URL of the SVG Tiny PS logo.

a= URL of the VMC or CMC certificate.

**Step 6: Save the DNS Record**

After entering the record:

Click Save.

Wait for DNS propagation.

Propagation typically takes 15 minutes to 24 hours, depending on your DNS provider.

**Step 7: Validate the BIMI Record**

After propagation, verify that:

The BIMI TXT record is published correctly.

The logo URL is accessible.

The certificate URL is accessible.

DMARC is correctly configured.

SPF and DKIM are properly aligned.

You can use any BIMI validator to confirm the configuration.

Example- [https://mxtoolbox.com/SuperTool.aspx?action=bimi%3amsg91.com&run=toolpage](https://mxtoolbox.com/SuperTool.aspx?action=bimi%3amsg91.com&run=toolpage)

**Note:** Registered trademark for the logo is required.

If your requirement is only the verified tick, the VMC certificate is sufficient. However, if you want both the verified tick and your company logo to appear in email inboxes, you need both the CMC and VMC certificates.
