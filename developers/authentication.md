---
title: Authentication
description: How to send your API key with each request.
---

Every request needs an API key in the `Authorization` header.

```bash
curl https://api.example.com/v1/books \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## Errors

| Status | Meaning |
| --- | --- |
| `401` | The key is missing or wrong |
| `429` | Too many requests |

The full list of endpoints is in the [Bookstore API](./bookstore-api.yaml).
