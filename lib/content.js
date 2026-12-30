// Reads main.json files and content folders. Runs on the server only.
import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import YAML from 'yaml';
import GithubSlugger from 'github-slugger';
import { parseSpec } from './openapi';

const ROOT = /* turbopackIgnore: true */ process.cwd();
const RESERVED = new Set(['app', 'api', 'components', 'lib', 'public', 'node_modules']);
const EXTENSIONS = ['.md', '.yaml', '.yml', '.json'];

function readJson(file) {
  const text = fs.readFileSync(file, 'utf8').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Invalid JSON in ${path.relative(ROOT, file)}: ${error.message}`);
  }
}

function readConfig(folder) {
  const file = path.join(/* turbopackIgnore: true */ ROOT, folder, 'main.json');
  return fs.existsSync(file) ? readJson(file) : {};
}

function humanize(name) {
  const words = name.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function isHidden(name) {
  return name.startsWith('.') || name.startsWith('_');
}

export function getSectionNames() {
  return fs
    .readdirSync(/* turbopackIgnore: true */ ROOT, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !isHidden(entry.name) &&
        !RESERVED.has(entry.name) &&
        fs.existsSync(path.join(/* turbopackIgnore: true */ ROOT, entry.name, 'main.json'))
    )
    .map((entry) => entry.name)
    .sort();
}

export const getSiteConfig = cache(() => {
  const config = readConfig('.');
  const sections = getSectionNames();
  const known = (entry) => sections.includes(entry.folder);
  const fallback = sections.map((folder) => ({ folder }));

  return {
    site: { name: 'Publisher', tagline: '', description: '', ...config.site },
    theme: { mode: 'dark', accent: '#255ea8', ...config.theme },
    search: { enabled: true, placeholder: 'Search...', ...config.search },
    sidebarLinks: config.sidebar?.links ?? [],
    navbar: (config.navbar ?? fallback)
      .filter((entry) => entry.href || known(entry))
      .map((entry) => ({
        label: entry.label ?? humanize(entry.folder),
        href: entry.href ?? `/${entry.folder}`,
      })),
    landing: (config.landing ?? fallback).filter(known),
  };
});

// Plain text of a Markdown string, for summaries and search.
function toText(markdown) {
  return markdown
    .replace(/```[^\n]*\n|```/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

function readMarkdown(source, name) {
  const { data, content } = matter(source);
  if (data.draft) return null;
  const heading = content.match(/^\s*#\s+(.+)\n?/);
  const body = heading ? content.replace(heading[0], '') : content;
  const firstParagraph = body.split(/\n\s*\n/).find((block) => /^[A-Za-z]/.test(block.trim()));

  return {
    kind: 'page',
    title: String(data.title ?? heading?.[1] ?? humanize(name)),
    description: String(data.description ?? toText(firstParagraph ?? '').slice(0, 160)),
    date: toDate(data.date),
    author: data.author ? String(data.author) : null,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: data.category ? String(data.category) : null,
    cover: data.cover ? String(data.cover) : null,
    featured: Boolean(data.featured),
    // About 200 words a minute.
    minutes: Math.max(1, Math.round(toText(body).split(' ').length / 200)),
    body,
    text: toText(body),
  };
}

// An OpenAPI file becomes a node with one child page per endpoint.
function readSpec(source, name, url) {
  const spec = YAML.parse(source);
  if (!spec?.openapi && !spec?.swagger) return null;
  const api = parseSpec(spec);
  const slugger = new GithubSlugger();
  const operations = api.operations.map((operation) => {
    const slug = slugger.slug(operation.name);
    return {
      ...operation,
      kind: 'operation',
      slug,
      url: `${url}/${slug}`,
      apiTitle: api.title || humanize(name),
    };
  });
  const tags = [...new Set(operations.map((operation) => operation.tag))];
  const children =
    tags.length > 1
      ? tags.map((tag) => ({
          kind: 'group',
          title: tag || 'Other',
          children: operations.filter((operation) => operation.tag === tag),
        }))
      : operations;

  return {
    kind: 'spec',
    title: api.title || humanize(name),
    description: api.description,
    version: api.version,
    servers: api.servers,
    operations,
    children,
    date: null,
    tags: [],
    text: operations.map((op) => `${op.method} ${op.path} ${op.title}`).join(' '),
  };
}

function readTree(folder, url, sort) {
  const config = readConfig(folder);
  const order = config.order ?? [];
  const nodes = [];
  const used = new Set();
  let index = null;

  const uniqueSlug = (base, suffix) => {
    const slug = used.has(base) ? `${base}-${suffix}` : base;
    used.add(slug);
    return slug;
  };

  const entries = fs
    .readdirSync(path.join(/* turbopackIgnore: true */ ROOT, folder), { withFileTypes: true })
    .filter((entry) => !isHidden(entry.name) && entry.name !== 'main.json')
    // Files first, so a file keeps the short address when a folder has the same name.
    .sort((a, b) => a.isDirectory() - b.isDirectory() || a.name.localeCompare(b.name));

  for (const entry of entries) {
    const relative = `${folder}/${entry.name}`;

    if (entry.isDirectory()) {
      const slug = uniqueSlug(entry.name, 'folder');
      const childUrl = `${url}/${encodeURIComponent(slug)}`;
      const child = readTree(relative, childUrl, sort);
      if (!child.children.length && !child.index) continue;
      nodes.push({
        kind: 'folder',
        name: entry.name,
        slug,
        url: childUrl,
        title: child.config.title ?? humanize(entry.name),
        description: child.config.description ?? '',
        children: child.children,
        index: child.index,
      });
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();
    if (!EXTENSIONS.includes(extension)) continue;
    const name = entry.name.slice(0, -extension.length);
    try {
      const source = fs.readFileSync(path.join(/* turbopackIgnore: true */ ROOT, relative), 'utf8');
      if (extension === '.md' && name === 'index') {
        const page = readMarkdown(source, path.basename(folder));
        if (page) index = { ...page, url, dir: url };
        continue;
      }
      const slug = uniqueSlug(name, extension.slice(1));
      const itemUrl = `${url}/${encodeURIComponent(slug)}`;
      const item =
        extension === '.md' ? readMarkdown(source, name) : readSpec(source, name, itemUrl);
      if (item) nodes.push({ ...item, name, slug, url: itemUrl, dir: url });
    } catch (error) {
      // One broken file should not take the whole site down.
      console.warn(`Skipped ${relative}: ${error.message}`);
    }
  }

  const rank = (node) => {
    const position = order.indexOf(node.name);
    return position === -1 ? order.length : position;
  };
  nodes.sort(
    (a, b) =>
      rank(a) - rank(b) ||
      (sort === 'date' ? (b.date ?? '').localeCompare(a.date ?? '') : 0) ||
      a.title.localeCompare(b.title)
  );

  return { config, children: nodes, index };
}

// Every Markdown page and API file in a tree, in reading order.
function flatten(nodes) {
  return nodes.flatMap((node) =>
    node.kind === 'folder' ? [...(node.index ? [node.index] : []), ...flatten(node.children)] : [node]
  );
}

export const getSection = cache((name) => {
  if (!getSectionNames().includes(name)) return null;
  const config = readConfig(name);
  const url = `/${name}`;
  const { children, index } = readTree(name, url, config.sort);

  return {
    name,
    url,
    title: config.title ?? humanize(name),
    description: config.description ?? '',
    layout: config.layout ?? 'cards',
    icon: config.icon ?? 'folder',
    tree: children,
    index,
    items: flatten(children),
    config,
  };
});

// Finds the node with this address, plus the folders above it.
export function findNode(nodes, url, trail = []) {
  for (const node of nodes) {
    if (node.url === url) return { node, trail };
    if (node.children) {
      const found = findNode(node.children, url, [...trail, node]);
      if (found) return found;
    }
  }
  return null;
}

// Trims the tree to what the sidebar needs.
export function toSidebar(nodes) {
  return nodes.map((node) => {
    if (node.kind === 'operation') {
      return { title: node.title, url: node.url, method: node.method };
    }
    if (node.kind === 'page') return { title: node.title, url: node.url };
    const children = toSidebar(node.children);
    if (node.kind === 'spec') children.unshift({ title: 'Introduction', url: node.url });
    if (node.kind === 'folder' && node.index) children.unshift({ title: 'Overview', url: node.url });
    return { title: node.title, children };
  });
}

// Headings for the "On this page" list. IDs match the ones rehype-slug creates.
export function getHeadings(markdown) {
  const slugger = new GithubSlugger();
  const headings = [];
  let inCode = false;

  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```')) inCode = !inCode;
    const match = !inCode && line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (!match) continue;
    const text = match[2].replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '');
    const id = slugger.slug(text);
    if (match[1].length === 2 || match[1].length === 3) {
      headings.push({ id, text, level: match[1].length });
    }
  }

  return headings;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// What the blog cards need from a Markdown page.
export function toPost(item) {
  // Counted from the oldest post, so neighbours get different artwork
  // and a new post does not change the older ones.
  const pages = getSection(item.url.split('/')[1]).items.filter((entry) => entry.kind === 'page');
  const art = pages.length - 1 - pages.findIndex((entry) => entry.url === item.url);

  return {
    art,
    url: item.url,
    title: item.title,
    description: item.description,
    category: item.category ?? 'Articles',
    cover: item.cover,
    featured: item.featured,
    author: item.author ?? getSiteConfig().site.name,
    dateLabel: item.date ? formatDate(item.date) : null,
    minutes: item.minutes,
    tags: item.tags,
  };
}
