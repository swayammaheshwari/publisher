---
title: Nested folders
description: Put folders inside folders to group pages.
---

## How it works

Folders can go as deep as you like. Each one becomes a group in the sidebar.

```text
docs/
  main.json
  guides/
    main.json
    index.md
    advanced/
      main.json
      nested-folders.md
```

## Folder settings

A nested `main.json` is optional. It sets the group's `title`, `description` and `order`.
The `order` list can name both files and folders.

## API files too

The same works in `developers/`. Put OpenAPI files in folders to group them.
