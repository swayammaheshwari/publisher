---
title: Configuration
description: How main.json controls what the site shows.
---

## Root main.json

The `main.json` at the project root controls the whole site.

| Key | What it does |
| --- | --- |
| `site` | Name, tagline and description |
| `navbar` | Links in the top bar, in order |
| `search` | Turns the search bar on or off |
| `landing` | Sections listed on the home page, with an item `limit` |
| `theme` | `mode` (dark or light) and `accent` colour |
| `sidebar` | `links` shown at the bottom of the sidebar |

## Folder main.json

Each folder has its own `main.json`.

```json
{
  "title": "Docs",
  "description": "Learn how the product works.",
  "layout": "docs",
  "order": ["getting-started"]
}
```

`layout` can be `docs`, `api`, `cards`, `timeline`, `faq`, `help` or `blog`. Names in `order` come first.
Folders can be [nested](./guides/advanced/nested-folders.md).

## Add a section

Create a folder with a `main.json` inside it, then add it to `navbar` and `landing` in the root file.
