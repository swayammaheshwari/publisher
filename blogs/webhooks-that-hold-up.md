---
title: Webhooks that hold up in production
description: Verify, acknowledge quickly and expect the same event twice.
date: 2026-12-18
author: Engineering Team
category: Engineering
tags: [api, webhooks]
---

A webhook is a request you did not make, arriving when you did not choose. Build the handler with that in mind.

## Verify the sender

Check the signature or secret before reading the payload. Reject anything that fails.

## Answer first, work later

Save the event, return a success status, then process it in the background. A slow handler invites retries.

```js
app.post('/webhooks', async (request, response) => {
  await queue.add(request.body);
  response.sendStatus(202);
});
```

## Expect duplicates

Senders often retry. Store each event id and skip the ones you have already handled.
