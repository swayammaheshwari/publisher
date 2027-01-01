# Publisher

A Next.js site built from folders of Markdown and OpenAPI files.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, use `npm run build` and then `npm start`.

## Static hosting (GitHub Pages)

The site can also be built as plain files in `out/`:

```bash
rm -r app/api/ask   # needs a server, so leave it out of this build only
STATIC_EXPORT=1 BASE_PATH=/your-repo npm run build
```

Leave `BASE_PATH` out if the site sits at the root of its address. Without the AI route, the question
box lists the matching pages. Content is read when the site is built, so build again after editing.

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
- `navbar`: the tabs under the top bar, in order (`folder`, or `href` for an outside link), with an optional `icon`
- `actions`: your own links on the top bar, such as Login. Add `"style": "button"` for a filled button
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

To add a button to the top bar:

```json
"actions": [
  { "label": "Login", "href": "https://example.com/login" },
  { "label": "Get Started", "href": "https://example.com/signup", "style": "button" }
]
```

`site.logoLight` sets a second logo for the light theme. In a guide page, `icon` in the
front matter picks its sidebar icon.

## Help center

With `"layout": "help"`, the folder's `main.json` also takes:

- `hero`: `badge`, `title`, `text`
- `cards`: each with `icon`, `title`, `text`, `points`, `contacts` (`email` or `phone`, with an optional `whatsapp` number), `button`, and `featured` for the dark card
- `chat`: `title`, `text`, `status` and a `whatsapp` number, shown with a QR code

The `.md` files in the folder are listed below as help articles. Folders become categories.

## MSG91 content

`developers/` holds the APIs from [docs.msg91.com](https://docs.msg91.com/llms.txt), one folder per
product, and `docs/` holds the articles from [msg91.com/help](https://msg91.com/help).

In an API section a folder's `index.md` is its page, followed by the list of its APIs. The
section opens on its first page, unless it has an `index.md` of its own.

`"home": "help"` in `docs/main.json` turns the section into a help centre. Its front page has the
`headline`, an "Ask anything" box, an optional `banner` and the topics. Its articles are one narrow
column beside the sidebar. `footer` and `support` add the links
at the bottom and the floating support button. The box searches the site. To add AI answers, connect your service in
`app/api/ask/route.js`.

## Blog

With `"layout": "blog"`, posts can set `category`, `featured: true`, `author` and `cover`
(an image in `public/`). Without a `cover`, artwork is drawn in the site colour.
`headline` in the folder's `main.json` sets the large heading.

## Add a section

Create a folder with a `main.json` inside it, then list it in the root `navbar` and `landing`.
The names `app`, `api`, `components`, `lib`, `public` and `node_modules` are reserved.

"Try it" on an endpoint page sends the request from the visitor's browser, so your API must allow it (CORS).

Images go in `public/` and are linked as `/name.png`.
