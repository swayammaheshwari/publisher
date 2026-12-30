---
title: Designing an OTP screen people can finish
description: Small choices decide whether a sign-in code helps or frustrates.
date: 2026-12-24
author: Publisher Team
category: Product
tags: [otp, design]
---

A one-time password screen looks simple. Most of the trouble comes from what happens when the code does not arrive.

## Say where the code went

Show the masked number or email address, with a clear way to correct it.

## Make typing easy

Let the browser fill the code for you.

```html
<input inputmode="numeric" autocomplete="one-time-code" maxlength="6" />
```

Allow pasting. A single field is easier to use than six separate boxes.

## Plan for the delay

Offer **Resend** after a short countdown, and offer another channel if the first one keeps failing.

## Protect the flow

- Expire each code after a few minutes
- Limit attempts and resend requests
- Never write codes to logs
