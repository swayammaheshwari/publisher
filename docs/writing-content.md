---
title: Writing content
description: The Markdown you can use, with examples.
---

## Front matter

The block at the top of a file sets its title and summary. All fields are optional.

```yaml
---
title: My page
description: One line shown in listings and search.
date: 2026-12-30
tags: [guide]
---
```

## Formatting

You can use **bold**, _italic_, `inline code`, [links](https://nextjs.org) and lists.

### Tables

| Field | Used for |
| --- | --- |
| `title` | Page heading and listing |
| `description` | Summary and search |
| `date` | Sorting blogs and changelog |

### Code

```js
export function greet(name) {
  return `Hello, ${name}`;
}
```

### Task lists

- [x] Write the page
- [ ] Share it
