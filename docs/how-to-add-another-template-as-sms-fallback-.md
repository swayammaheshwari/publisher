---
source: "msg91-help"
title: "How to Configure a Fallback SMS Template in MSG91"
description: "Learn how to configure a fallback SMS template in MSG91, including approval and variable requirements, so messages can be retried with a secondary template."
---

To minimize SMS delivery failures caused by template or header blocking or due to other reasons, MSG91 allows you to configure a **fallback SMS template**.

If the primary template fails to deliver, MSG91 will automatically attempt to send the SMS using the configured secondary template.\
\
**Prerequisites**

Before configuring a fallback template, ensure that:

* Both primary and secondary templates are approved.

* Both templates have the same number of variables.

* Variable names are identical in both templates.\
  \
  **Steps to Configure a Fallback Template**

1. Log in to your MSG91 dashboard.

2. Navigate to **SMS → Templates**.

![Untitled Design.png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/nNUwtVr04K1J/8cb438ca-ce3e-475a-8a83-ad1462a0cd88_Untitled Design.webp>)

1. Select the primary SMS template for which you want to configure a fallback.

2. Click on the **Fallback** option.

3. Select the secondary template that should be used if the primary template fails.

![Untitled Design (1).png](<https://storage.googleapis.com/techdoc.walkover.in/orgs/11327/pages/nNUwtVr04K1J/3ae89831-5905-45a9-8bf1-4d7b4c222e5a_Untitled Design (1).webp>)

1. Save the configuration.

This configuration helps you prevent the failure of important messages like OTP templates or other transactional templates due to unwanted errors
