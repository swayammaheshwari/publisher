---
source: "msg91-help"
title: "RCS Template Limitations iOS"
description: "Documentation outlining general validation for RCS message templates on iOS, including media specs (images, carousels, videos), CTA limits, and feature compatibility."
---

This document specifies the general validation for template creation, as well as the limitations on RCS message sending for iOS.

## **Media Suggestion / Best Practices**

### **Standalone Image**

**Supported Aspect Ratios & Dimensions:**

1.  **Aspect Ratio:** 16:9

    *   **Dimensions:** 960 × 540 px

    *   **Height:** Tall format

2.  **Aspect Ratio:** 4:3

    *   **Dimensions:** 960 × 720 px

    *   **Height:** Medium format

**Content Guidelines:**

*   **Title length:** Up to 200 characters

*   **Description length:** Up to 2000 characters

* * *

## **Carousel**

**Character Limits (Per Line):**

*   **Title:** 30–32 characters per line

*   **Description:** 40–45 characters per line

**Card Layout & Dimensions:**

Title Lines

Description Lines

Dimensions

Notes

1 line

1 line

1020 × 700 px

30 px padding required

1 line

2 lines

1020 × 650 px

30 px padding required

1 line

3 or more

1020 × 600 px

30 px padding required

2 lines

1 line

1020 × 650 px

30 px padding required

2 lines

2 lines

1020 × 600 px

30 px padding required

2 lines

3 or more

1020 × 580 px

30 px padding required

3 lines

1 line

1020 × 570 px

30 px padding required

* * *

## **Video**

**Supported Format:**

*   **Aspect Ratio:** 4:3

*   **Dimensions:** 960 × 720 px

**Best Practice:**

*   Maintain a **30 px safe padding area** to prevent cropping when expanded.

* * *

## **CTA (Call-To-Action)**

*   **Maximum Character Limit:** 25 characters

* * *

## **Limitations**

*   Banner is **not supported** on iOS devices

*   GIFs are **not supported** on iOS devices

*   Document sharing (incoming/outgoing) is **not supported** on iOS

*   Read receipts may be **disabled for some users**, hence not fully reliable

* * *

## **Feature Compatibility (iOS RCS)**

Feature Type

Supported

Comments

Images

✅ Yes

Fully supported

Carousel Cards

✅ Yes

Fully supported

Video

✅ Yes

Fully supported

CTA Buttons

✅ Yes

Fully supported

Banner

❌ No

Not supported

GIFs

❌ No

Received as static image

Document Sharing (Send/Receive)

❌ No

Not supported

Video Thumbnail

❌ No

Not supported

Line Break (`\n`) in basic message

❌ No

Not supported

Curly Brackets `{ }`

❌ No

Not supported

* * *

## **Note**

*   Always keep important content (text, logos, visuals) centered to avoid cropping across devices.

*   In iOS, the horizontal orientation of messaging cards is not supported.

*   Pdf file not supported.

*   Preview might differ from actual message.
