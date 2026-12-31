---
source: "msg91-help"
title: "How to solve the Error: Your connection is not private?"
description: "Solve the error “Your connection is not private” with MSG91 guidance. Secure your connections, configure certificates, and maintain safe communication."
---

If you see the error "Your connection is not private" when clicking the "Unsubscribe link" or any other "Link" in an email sent through MSG91. Example shown below -

![Kb173074503030546617](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/wySUBN87CHr-/1770118699810_Kb17307450303054661730745029535.webp)

**Here are three possible solutions to resolve the issue:**

**Solution 1: Add SSL Certificate on your end**

This solution involves adding an SSL certificate to secure the subdomain where the link is hosted.

**Steps:**

*   Obtain an SSL certificate for the specific subdomain.

*   Install the SSL certificate on your server where the subdomain is hosted.

*   Ensure the certificate is configured correctly to avoid "untrusted" warnings.

**Solution 2: Disable HTTPS Redirection for the Subdomain**

If your server is set to redirect all traffic to HTTPS, you can disable this redirection specifically for the link's subdomain.

**Steps:**

*   Access your server configuration settings.

*   Identify the HTTPS redirection settings.

*   Exclude the link’s subdomain from this redirection.

## Solution 3: MSG91 Email – SSL Verification at our end (Recommended)

1.  Log in to **MSG91 → Email Settings → Domain Settings → SSL Verification**.

2.  Click **Request SSL** and copy the generated **CNAME record**.

3.  While adding the CNAME in DNS, **remove the trailing dot (**`.`**)** if present to avoid validation failure.

4.  Save the DNS record, return to MSG91, and click **Validate** (success popup confirms verification).

5.  Send a **test email** to confirm SSL-enabled delivery.  

**Refer to this detailed article for further assistance:** [**https://msg91.com/help/transactional-email/msg91-help-guide-email-ssl-verification-**](/docs/transactional-email/msg91-help-guide-email-ssl-verification-)
