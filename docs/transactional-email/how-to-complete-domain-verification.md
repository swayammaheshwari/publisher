---
source: "msg91-help"
title: "How to complete domain verification ?"
description: "Complete domain verification with MSG91 quickly. Authenticate ownership, configure DNS, and enable trusted, secure email sending efficiently for all campaigns."
---

To use MSG91 Email Services, you must first verify your sending domain by adding the required DNS records to your domain registrar's DNS settings.

MSG91 currently supports two domain verification setups:

1. **New CNAME-Based Verification:** Uses three CNAME records and one TXT record.

2. **Legacy TXT/MX-Based Verification:** Uses the existing TXT, MX, and CNAME records.

The verification panel displayed to you depends on when you added your domain to MSG91.

### 1. New CNAME-Based Domain Verification

All new clients adding a domain to MSG91 will automatically see the new CNAME-based verification panel.

In this setup, you need to add the following four DNS records to your domain registrar:

* **Sending CNAME Record:** Required for email sending.

* **DKIM (s1) CNAME Record:** Used for DKIM authentication.

* **DKIM (s2) CNAME Record:** Used for DKIM authentication.

* **DMARC TXT Record:** Used for DMARC authentication.

![Screenshot 2026-12-22 at 10.36.06 AM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/johlEpmo0lgl/bc79828b-6463-4d53-a931-99dff921758c_Screenshot 2026-12-22 at 10.36.06 AM.webp>)

#### Steps to verify your domain

**Step 1:** Log in to your MSG91 account and navigate to the Email section. Open Domain Settings and select the domain you want to verify.

**Step 2:** Under the Domain Verification tab, you will find the four DNS records required for verification.

**Step 3:** Log in to your domain registrar (GoDaddy, Hostinger, Namecheap, or any other provider) and navigate to the DNS Management section.

![txt-record1166202487](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/johlEpmo0lgl/1770119125156_txt-record11662024873520932.webp)

**Step 4:** Add all four DNS records using the exact Type, Hostname, and Value provided in your MSG91 panel.

Make sure to select the correct DNS record type (CNAME or TXT) while adding each record.

**Step 5:** Save the DNS changes and allow some time for the records to propagate.

**Step 6:** Return to the MSG91 panel and click on the **Verify** option to check the status of your DNS records.

![BlockNote image](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/johlEpmo0lgl/47b0a093-83dd-4bba-97bd-3773c25446ba_image.webp)

Once all four records are successfully verified, your domain verification will be completed, and you can proceed with creating email templates and sending emails.

**Video link -**

<https://www.youtube.com/embed/09-64mQAGRo>

### 2. Existing TXT/MX-Based Domain Verification (Legacy Setup)

Clients who added their domains to MSG91 before the new CNAME-based verification process was introduced may continue to see the previous domain verification panel.

This panel uses the existing TXT and MX DNS records for domain verification.

If you are already using this setup, you can continue with the existing configuration without making any changes.

#### Steps to add TXT records

**Step 1:** Log in to your domain registrar and navigate to the DNS Editor or DNS Management section.

**Step 2:** To add the SPF record:

a. Select the record type as **TXT**.

b. Under the Name/Hostname section, enter the hostname provided in the MSG91 DNS settings.

c. Under the Value/Content section, enter the SPF value provided in the MSG91 panel.

**Step 3:** To add the DKIM record:

a. Add another DNS record and select the record type as **TXT**.

b. Under the Name/Hostname section, enter the DKIM hostname provided in the MSG91 panel.

c. Under the Value/Content section, copy and enter the complete DKIM value provided in the DNS settings.\
\
**Step 4:** Similarly, add the MX and CNAME records using the respective hostnames and values provided in the MSG91 DNS settings.

**Step 5:** Once all the required DNS records have been added, return to the MSG91 panel and click on the **Verify** option under Domain Settings in Email.

Once all the required records are verified successfully, your domain will be ready to use with MSG91 Email Services.

### 3.Switching from Legacy Verification to the New CNAME Setup

If you have added your domain before the introduction of the new CNAME-based verification process, you may see an option to switch to the new setup.

To switch:

1. Open the Domain Verification tab for your existing domain.

2. You will see a notification banner indicating that a simpler CNAME-based setup is available.

3. Click on the **Switch to CNAME Setup** option.

![Screenshot 2026-12-22 at 11.13.03 AM.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/johlEpmo0lgl/9e3d951d-b0b4-4120-88b3-c639ddd8e49b_Screenshot 2026-12-22 at 11.13.03 AM.webp>)

1. The panel will display the new DNS configuration, consisting of three CNAME records and one TXT record.

2. Add the new DNS records to your domain registrar using the values provided in the MSG91 panel.

3. Click on **Verify** to check the status of the new records.

**Important points to note:**

* Once you switch to the new CNAME-based verification panel, you cannot switch back to the previous TXT/MX-based panel.

* Switching to the new setup will not affect your existing domain verification or the DNS configuration already completed using the TXT/MX-based setup.

* You do not need to worry about losing your existing domain verification when switching to the new panel.

* The new setup provides an alternative and simpler DNS verification method.

**Frequently Asked Questions (FAQs)**

**Q1. Which domain verification panel will I see when adding a new domain?**

All clients adding a new domain after the introduction of the updated verification process will automatically see the new CNAME-based verification panel.

**Q2. I added my domain before the new verification process. Why am I still seeing the old TXT/MX panel?**

Domains added before the updated verification process was introduced will continue to display the existing verification panel. You can continue using the existing setup or switch to the new CNAME-based setup using the option available in the panel.

**Q3. Can I switch back to the old TXT/MX verification panel after switching to the new CNAME setup?**

No. Once you switch to the new CNAME-based setup, you cannot revert to the previous TXT/MX-based verification panel.

**Q4. Will switching to the new CNAME setup affect my existing domain verification?**

No. Switching to the new CNAME-based setup will not impact the domain verification configuration already completed using the previous TXT/MX-based method.

**Q5. Do I need to remove my existing TXT and MX records when switching to the new CNAME setup?**

No changes to your existing DNS configuration are required solely because you have switched the verification panel. The existing domain verification setup will not be affected.

**Q6. How can I check whether my domain has been verified successfully?**

Navigate to the Domain Verification tab in your MSG91 account and click on the Verify option. The status of each DNS record will be displayed in the panel.

***
