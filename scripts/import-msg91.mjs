// Rebuilds developers/ from https://docs.msg91.com/llms.txt: the written pages and the APIs.
// Run: node scripts/import-msg91.mjs
import fs from 'node:fs';
import path from 'node:path';
import { clean } from './clean.mjs';

const SOURCE = 'https://docs.msg91.com/llms.txt';
const OUT = path.join(process.cwd(), 'developers');

const ABOUT = {
  sms: 'Send SMS, manage templates, and read logs and analytics.',
  otp: 'Send, verify and resend one-time passwords.',
  'otp-widget': 'Add OTP sign-in with the MSG91 widget.',
  email: 'Send email, manage templates and validate addresses.',
  whatsapp: 'Templates, messages, catalogs and groups on WhatsApp.',
  voice: 'Voice messages, IVR, click to call and recordings.',
  rcs: 'Rich messages, carousels and RCS analytics.',
  hello: 'Tickets, inboxes, drafts and bots in Hello.',
  segmento: 'Contacts, phonebooks, events and journeys.',
  campaign: 'Launch multi-channel campaigns.',
  subaccount: 'Add client accounts.',
  oneapi: 'Reach a user over several channels with one request.',
};

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.text();
}

// Lines like "- [Title](url)".
const links = (text, ending) =>
  [...text.matchAll(/^- \[([^\]]+)\]\((https:\/\/docs\.msg91\.com\/[^)\s]+)\)/gm)]
    .map(([, title, url]) => ({ title: title.trim(), url }))
    .filter((link) => link.url.endsWith(ending));

// MSG91's export turns each table cell into its own paragraph. Put the tables back together.
function tables(text) {
  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  const header = ['Key', 'Format', 'Requirement', 'Description'];
  const out = [];
  const row = (cells) => `| ${cells.map((c) => c.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|')).join(' | ')} |`;

  for (let i = 0; i < blocks.length; i++) {
    if (!header.every((name, n) => blocks[i + n] === `**${name}**`)) {
      out.push(blocks[i]);
      continue;
    }
    const rows = [row(header), row(header.map(() => '---'))];
    let next = i + header.length;
    while (/^(required|optional|implicit|mandatory|conditional)/i.test(blocks[next + 2] ?? '')) {
      rows.push(row(blocks.slice(next, next + header.length)));
      next += header.length;
    }
    out.push(rows.join('\n'));
    i = next - 1;
  }
  return out.join('\n\n');
}

// MSG91's page, without its front matter, list of subpages and HTML.
function tidy(source) {
  let text = clean(source)
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^## Subpages[\s\S]*$/m, '')
    .replace(/<\/?span[^>]*>/g, '')
    .replace(/<code>([\s\S]*?)<\/code>/g, (match, code) =>
      code.includes('\n') ? `\n\`\`\`\n${code}\n\`\`\`\n` : `\`${code}\``
    )
    .replace(/\u200b/g, '');
  // The page title is the only first level heading.
  if (/^# /m.test(text)) text = text.replace(/^(#{1,5}) /gm, '#$1 ');
  return tables(text).trim();
}

const page = (title, body) => `---\ntitle: ${JSON.stringify(title)}\n---\n\n${body}\n`;

const save = (file, data) => fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);

// A module lists endpoints, and may list smaller modules of its own.
async function read({ title, url }) {
  const text = await get(url);
  const folder = url.split('/').at(-2);
  const [modules, endpoints] = await Promise.all([
    Promise.all(links(text, '/llms.txt').map(read)),
    Promise.all(
      links(text, '.openapi.yml').map(async (link) => ({
        name: path.basename(link.url, '.openapi.yml'),
        spec: clean(await get(link.url)),
      }))
    ),
  ]);
  const body = tidy(await get(url.replace('/llms.txt', '.md')));
  return { title, folder, modules, endpoints, body };
}

function write(module, parent) {
  const folder = path.join(parent, module.folder);
  fs.mkdirSync(folder, { recursive: true });
  for (const { name, spec } of module.endpoints) {
    fs.writeFileSync(path.join(folder, `${name}.yml`), spec);
  }
  fs.writeFileSync(path.join(folder, 'index.md'), page(module.title, module.body));
  save(path.join(folder, 'main.json'), {
    title: module.title,
    description: ABOUT[module.folder] ?? '',
    order: [...module.endpoints.map((e) => e.name), ...module.modules.map((m) => m.folder)],
  });
  return module.endpoints.length + module.modules.reduce((sum, m) => sum + write(m, folder), 0);
}

// Download everything before touching the folder, so a failure changes nothing.
const root = await get(SOURCE);
const modules = await Promise.all(links(root, '/llms.txt').map(read));
// Pages that belong to no product, such as the overview.
const guides = await Promise.all(
  links(root, '.md').map(async (link) => ({
    name: path.basename(link.url, '.md'),
    // MSG91's sidebar calls the overview "Cloud Communication".
    title: link.url.endsWith('/overview.md') ? 'Cloud Communication' : link.title,
    body: tidy(await get(link.url)),
  }))
);
if (!modules.length) throw new Error(`No modules found in ${SOURCE}`);

let total = 0;
for (const module of modules) {
  fs.rmSync(path.join(OUT, module.folder), { recursive: true, force: true });
  const count = write(module, OUT);
  total += count;
  console.log(`${module.title}: ${count}`);
}
console.log(`Total: ${total}`);

for (const guide of guides) {
  fs.writeFileSync(path.join(OUT, `${guide.name}.md`), page(guide.title, guide.body));
}

// Links between MSG91's pages should stay on this site when the page is here.
const files = fs.readdirSync(OUT, { recursive: true }).map(String);
const here = new Set(
  files.map((file) => file.replaceAll('\\', '/').replace(/(\/index)?\.(md|yml)$/, ''))
);
for (const file of files.filter((name) => name.endsWith('.md'))) {
  const full = path.join(OUT, file);
  const text = fs.readFileSync(full, 'utf8');
  const local = text.replace(
    /\]\(https:\/\/docs\.msg91\.com\/([\w\/-]+?)(\.md)?\)/g,
    (match, route) => (here.has(route) ? `](/developers/${route})` : match)
  );
  if (local !== text) fs.writeFileSync(full, local);
}

const config = JSON.parse(fs.readFileSync(path.join(OUT, 'main.json'), 'utf8'));
save(path.join(OUT, 'main.json'), {
  ...config,
  order: [...modules.map((module) => module.folder), ...guides.map((guide) => guide.name)],
});
