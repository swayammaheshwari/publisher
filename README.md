# Publisher

A Next.js site built from folders of Markdown and OpenAPI files.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, use `npm run build` and then `npm start`.

## Add content

| You want | Do this |
| --- | --- |
| A new page | Add a `.md` file to a section folder |
| An API reference | Add an OpenAPI or Swagger `.yaml`, `.yml` or `.json` file (usually in `developers/`). Each endpoint gets its own page |
| Nested pages | Add folders inside a section. An `index.md` is the folder's overview page |
| To hide a draft | Start the file name with `_`, or set `draft: true` |

Refresh the browser to see the change. The file name is the page address.

Optional front matter: `title`, `description`, `date`, `author`, `tags`.

## Configure

Root `main.json`:

- `site`: name, tagline, description, and optional `logo` and `favicon` (files in `public/`, such as `/logo.svg`)
- `navbar`: links in order (`folder`, or `href` for an outside link)
- `search`: `enabled` and `placeholder`
- `landing`: sections on the home page, each with an optional `title` and `limit`
- `theme`: default `mode` (`dark` or `light`) and `accent` colour. Visitors can switch with the navbar button
- `sidebar`: `links` shown under the docs and API sidebar

Folder `main.json`:

- `title`, `description`
- `layout`: `docs`, `api`, `cards`, `timeline`, `faq`, `help` or `blog`
- `icon`: `book`, `code`, `pen`, `spark`, `help`, `question` or `folder`
- `order`: file (without extension) and folder names to show first
- `sort`: `date` to show newest first

## Help center

With `"layout": "help"`, the folder's `main.json` also takes:

- `hero`: `badge`, `title`, `text`
- `cards`: each with `icon`, `title`, `text`, `points`, `contacts` (`email` or `phone`, with an optional `whatsapp` number), `button`, and `featured` for the dark card
- `chat`: `title`, `text`, `status` and a `whatsapp` number, shown with a QR code

The `.md` files in the folder are listed below as help articles. Folders become categories.

## Blog

With `"layout": "blog"`, posts can set `category`, `featured: true`, `author` and `cover`
(an image in `public/`). Without a `cover`, artwork is drawn in the site colour.
`headline` in the folder's `main.json` sets the large heading.

## Add a section

Create a folder with a `main.json` inside it, then list it in the root `navbar` and `landing`.
The names `app`, `api`, `components`, `lib`, `public` and `node_modules` are reserved.

"Try it" on an endpoint page sends the request from the visitor's browser, so your API must allow it (CORS).

Images go in `public/` and are linked as `/name.png`.
