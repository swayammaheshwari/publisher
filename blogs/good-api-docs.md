---
title: What makes good API docs
description: Start with a request that works, then explain it.
date: 2026-12-28
author: Publisher Team
category: Engineering
featured: true
tags: [api, docs]
---

Readers want a request that works before they want theory. Give them that first, and the rest of the page has their attention.

## Lead with an example

Show a complete request that can be copied and run.

```bash
curl https://api.example.com/v1/books \
  -H "Authorization: Bearer YOUR_API_KEY"
```

Then show what comes back, so the reader knows when it has worked.

```json
[{ "id": "bk_123", "title": "The Pragmatic Programmer" }]
```

## Explain every field once

Each parameter needs a name, a type, whether it is required and one plain sentence.

| Question | Where to answer it |
| --- | --- |
| What do I send? | Parameters and request body |
| What do I get back? | Response examples |
| What can go wrong? | Error codes |

## Document the failures

An error message is often the first page a developer reads. Say what caused it and what to do next.

> A good error entry ends with an action, not only a description.

## Keep the reference generated

An OpenAPI file is a single source of truth. This site turns it into the [reference pages](/developers/bookstore-api).
