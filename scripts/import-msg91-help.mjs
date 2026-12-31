// Adds the msg91.com/help articles to docs/, read through DocStar's public API.
// Run: node scripts/import-msg91-help.mjs
// It replaces everything it added before (marked "msg91-help"), so hand edits there are lost.
import fs from 'node:fs';
import path from 'node:path';
import { clean } from './clean.mjs';

const API = 'https://api.docstar.io/p';
const COLLECTION = 'vtYXax8DDrLB'; // MSG91 Help Doc
const SOURCE = 'msg91-help';
const OUT = path.join(process.cwd(), 'docs');

async function get(route, query) {
  const url = `${API}/${route}?${new URLSearchParams({ collectionId: COLLECTION, ...query })}`;
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return response.text();
    if (attempt === 4) throw new Error(`${response?.status ?? 'No answer'} for ${url}`);
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  }
}

// The published page tree, in the order of the help centre's sidebar.
async function readTree() {
  const data = JSON.parse(await get('getSideBarData'));
  const pages = new Map(data.pages.map((page) => [page.id, page]));
  const root = data.pages.find((page) => page.type === 0);
  const build = (ids, parents) =>
    ids.flatMap((id) => {
      const page = pages.get(id);
      if (!page) return [];
      const route = [...parents, page.urlName];
      const title = page.name.trim().split('\n')[0].trim();
      return [{ slug: page.urlName, route, title, children: build(page.child ?? [], route) }];
    });
  return build(root.child, []);
}

const flatten = (nodes) => nodes.flatMap((node) => [node, ...flatten(node.children)]);

async function inBatches(items, size, task) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map(task));
    process.stdout.write(`\rRead ${Math.min(i + size, items.length)} of ${items.length}`);
  }
  console.log();
}

// Runs a change on the text outside code blocks and inline code.
const outsideCode = (text, change) =>
  text
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((part, i) => (i % 2 ? part : change(part)))
    .join('');

const address = (url) => url.replace(/ /g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29');
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '';

// Personal contacts in the articles, apart from MSG91's public ones.
const scrub = (text) =>
  clean(text)
    .split(/(https?:\/\/[^\s)"'>]+)/)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/\b(?!(?:support|sales|partners|accounts|plugin|hello|teamcrm)@)[\w.+-]+@msg91\.com/g, 'user@example.com')
            .replace(/[\w.+-]+@[\w-]+\.mailer91\.com/g, 'user@example.com')
            // MSG91's office numbers (73169 14...) and obvious samples stay.
            .replace(/(?<![\w])(\+?91[- ]?)?(?!73169\s?14|9{10}|8{10}|9876543210)[6-9]\d{9}(?![\w])/g, '$19XXXXXXXXX')
    )
    .join('');

function tidy(source, title) {
  let text = scrub(source)
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/\u200b/g, '')
    .replace(/^[\s\u00a0]+$/gm, '');
  const subpages = text.lastIndexOf('## Subpages');
  if (subpages !== -1) text = text.slice(0, subpages);

  text = outsideCode(text, (part) =>
    part
      .replace(/<img\s[^>]*>/g, (tag) => `![${attribute(tag, 'alt')}](${address(attribute(tag, 'src'))})`)
      .replace(/<(?:video-embed|iframe)\s[^>]*>(?:\s*<\/(?:video-embed|iframe)>)?/g, (tag) =>
        `[▶ Watch the video](${address(attribute(tag, 'src'))})`
      )
      .replace(/<alert[^>]*>([\s\S]*?)<\/alert>/g, (match, note) => `> ${note.trim().replace(/\n/g, '\n> ')}`)
      .replace(/<\/?(u|block-color)(\s[^>]*)?>/g, '')
  );

  // The page title is the only first level heading.
  text = text.trim().replace(/^# +(.*)\n?/, (line, heading) => (heading.replace(/\*/g, '').trim() === title ? '' : line));
  let first = false;
  outsideCode(text, (part) => ((first ||= /^# /m.test(part)), part));
  if (first) text = outsideCode(text, (part) => part.replace(/^(#{1,5}) /gm, '#$1 '));
  return text.trim();
}

// SEO text that is really an error message from a writing tool is left out.
function describe(source) {
  const line = source.match(/^description: (.*)$/m)?.[1]?.trim() ?? '';
  const text = line.replace(/^(['"])(.*)\1$/, '$2').replace(/''/g, "'");
  return /^[>|]|please provide|i'm unable|i cannot/i.test(text) ? '' : scrub(text);
}

// Links between help articles and API pages stay on this site when the page is here.
function localLinks(text, routes, bySlug) {
  return text
    .replace(/https?:\/\/(?:www\.)?msg91\.com\/help\/([^\s)"'>\]#?]+)/g, (match, found) => {
      const route = found.replace(/\/$/, '').replace(/\.md$/, '');
      // Old links can differ in case or name a folder the article has since left.
      const lower = route.toLowerCase();
      const local = routes.has(lower) ? lower : bySlug.get(lower.split('/').pop());
      return local ? `/docs/${local}` : match;
    })
    .replace(/https:\/\/docs\.msg91\.com\/([\w/-]+?)(?:\.md)?(?=[\s)"'\]#?]|$)/g, (match, route) =>
      ['.yml', '.md', '/index.md'].some((end) => fs.existsSync(path.join('developers', route + end)))
        ? `/developers/${route}`
        : match
    );
}

const frontMatter = (data) =>
  `---\n${Object.entries(data)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')}\n---\n`;

// What an earlier run added, so pages removed from the help centre disappear here too.
function added(entry) {
  const full = path.join(OUT, entry.name);
  const file = entry.isDirectory() ? path.join(full, 'main.json') : full;
  if (!fs.existsSync(file)) return false;
  const text = fs.readFileSync(file, 'utf8');
  return entry.isDirectory() ? JSON.parse(text).source === SOURCE : text.startsWith(`---\nsource: "${SOURCE}"`);
}

const tree = await readTree();
const all = flatten(tree);
await inBatches(all, 6, async (node) => {
  const source = await get('getPublishedMarkdownByPath', { path: node.route.join('/') });
  if (!source.startsWith('---')) throw new Error(`Not Markdown: ${node.route.join('/')}`);
  node.description = describe(source);
  node.body = tidy(source, node.title);
});

const routes = new Set(all.map((node) => node.route.join('/')));
// Reversed, so the first article with a name wins.
const bySlug = new Map([...all].reverse().map((node) => [node.slug, node.route.join('/')]));

const previous = fs.readdirSync(OUT, { withFileTypes: true }).filter(added);
for (const entry of previous) fs.rmSync(path.join(OUT, entry.name), { recursive: true });

function write(node, folder, top) {
  const meta = { title: node.title, description: node.description };
  const body = localLinks(node.body, routes, bySlug);
  const target = path.join(folder, node.slug);
  if (top && (fs.existsSync(target) || fs.existsSync(`${target}.md`))) {
    throw new Error(`docs/${node.slug} already exists and was not added by this script`);
  }
  if (!node.children.length) {
    fs.writeFileSync(`${target}.md`, `${frontMatter({ source: SOURCE, ...meta })}\n${body}\n`);
    return;
  }
  fs.mkdirSync(target, { recursive: true });
  const config = { source: SOURCE, ...meta, order: node.children.map((child) => child.slug) };
  fs.writeFileSync(path.join(target, 'main.json'), `${JSON.stringify(config, null, 2)}\n`);
  fs.writeFileSync(path.join(target, 'index.md'), `${frontMatter(meta)}\n${body}\n`);
  for (const child of node.children) write(child, target, false);
}

for (const node of tree) write(node, OUT, true);

const file = path.join(OUT, 'main.json');
const config = JSON.parse(fs.readFileSync(file, 'utf8'));
const replaced = new Set([...previous.map((entry) => entry.name.replace(/\.md$/, '')), ...tree.map((node) => node.slug)]);
config.order = [...(config.order ?? []).filter((name) => !replaced.has(name)), ...tree.map((node) => node.slug)];
fs.writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Added ${all.length} help articles in ${tree.length} topics to docs/`);
