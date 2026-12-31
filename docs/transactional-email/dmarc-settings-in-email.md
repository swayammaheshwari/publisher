---
source: "msg91-help"
title: "DMARC Settings in Email"
description: "Configure DMARC settings in MSG91 email. Learn how to protect your domain, reduce spam, and ensure email deliverability efficiently."
---

## What is DMARC-

DMARC is a DNS TXT record that assists receiving-mail-systems in deciding how to handle emails from your domain that don't pass SPF or DKIM validation.

![How SPF and DKIM work together with DMARC-lv81m2](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/m2RNtM96JPNF/1770118898001_Kb170597960571011705979604817.webp "How SPF and DKIM work together with DMARC")

## Gmail and Yahoo will require DMARC mandatorily starting from February 2024

Starting from February 2024, Gmail and Yahoo are requiring DMARC for bulk email senders who send over 5,000 emails per day.   

**Verify now to prevent email failure.**

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/m2RNtM96JPNF/d6f489db-01c7-452c-add8-d9f7b732c285_image.webp)

![](https://storage.googleapis.com/techdoc.walkover.in/vtYXax8DDrLB/NpGaBtGiP-n3/m2RNtM96JPNF/4429062e-2745-44bf-a093-ba8e1d21214b_image.webp)

![Kb170598067285985817](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/m2RNtM96JPNF/1770118897853_Kb17059806728598581705980672483.webp)

![Kb170598123834874117](https://storage.googleapis.com/dev-techdoc.walkover.in/migrated_images/vtYXax8DDrLB/m2RNtM96JPNF/1770118898122_Kb17059812383487411705981237712.webp)

A published DMARC record basically serves two purposes:

*   Tells the recipient server to either: Quarantine the message, Reject the message, or Allow the message to continue delivery.

*   Sends reports to an email address or addresses with data about all the messages seen from the domain.

If the domain has not published a DMARC record, the recipient server makes its own determination if the message should be delivered. Thus, DMARC helps easily identify threat senders, and prevent domain phishing, malware threats and a variety of security concerns by blocking fraudsters.

### Suggestions to use DMARC effectively -

1.  Analyse DMARC reports to identify passing, failing or unidentified sources.

2.  Make sure all your known email sources are passing DKIM and SPF and are compliant with DMARC.

3.  After monitoring for a few days, start to Quarantine those email sources that are not DMARC compliant.

4.  If you are able to cover all known sources, the next step is to gradually quarantine (p=quarantine) a portion of traffic (pct=10) and increase it over time. The quarantine will place non-compliant emails in spam/junk folders. Once comfortable, you can pull the trigger on the reject policy (p=reject). This will tell ISPs to discard the non-compliant emails completely, essentially stopping fraud on your domain as long as you control the approved sources.

5.  End goal: set a reject policy to reject any email that is non-compliant with DMARC.

### MSG91 DMARC Reports

*   Explore the Dashboard to know the DMARC policy distribution for the senders and the verification status of the registered domains.

*   Identify your top senders, their geological distribution and goto the **Geological Reports** section for a detailed analysis

*   Check your senders' DMARC Compliance and go to the **Compliance Reports** section for a detailed analysis

*   Identify the top DMARC reporters.
