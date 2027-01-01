import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  findNode,
  formatDate,
  getHeadings,
  getSection,
  getSectionNames,
  getSiteConfig,
  toPost,
} from '../../../lib/content';
import BlogPost from '../../../components/BlogPost';
import Breadcrumbs from '../../../components/Breadcrumbs';
import CopyButton from '../../../components/CopyButton';
import { Contents } from '../../../components/ReadingTools';
import EndpointList from '../../../components/EndpointList';
import HelpArticle from '../../../components/HelpArticle';
import ItemCard from '../../../components/ItemCard';
import Markdown from '../../../components/Markdown';
import OperationView from '../../../components/OperationView';
import PageNav from '../../../components/PageNav';
import Shell from '../../../components/Shell';

function safeDecode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

async function load(params) {
  const { section: name, slug } = await params;
  const section = getSection(name);
  if (!section) return {};
  const url = `/${name}/${slug.map((part) => encodeURIComponent(safeDecode(part))).join('/')}`;
  return { section, ...findNode(section.tree, url) };
}

// Every page address, for a static export. A server renders pages when asked instead.
export function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== '1') return [];
  const urls = (nodes) => nodes.flatMap((node) => [node.url, ...urls(node.children ?? [])]);
  return getSectionNames().flatMap((section) =>
    urls(getSection(section).tree)
      .filter(Boolean)
      .map((url) => ({ section, slug: url.split('/').slice(2).map(safeDecode) }))
  );
}

export async function generateMetadata({ params }) {
  const { node } = await load(params);
  return node ? { title: node.title, description: node.description } : {};
}

// Every page in sidebar order, for the Previous and Next links.
function pageOrder(nodes) {
  return nodes.flatMap((node) => {
    if (node.kind === 'page' || node.kind === 'operation') return [node];
    const own = node.kind === 'spec' || node.index ? [node] : [];
    return [...own, ...pageOrder(node.children)];
  });
}

export default async function ItemPage({ params }) {
  const { section, node, trail } = await load(params);
  if (!node) notFound();

  if (section.layout === 'blog' && node.kind === 'page') {
    const post = toPost(node);
    // Posts from the same category come first.
    const related = section.items
      .filter((item) => item.kind === 'page' && item.url !== node.url)
      .map(toPost)
      .sort((a, b) => (b.category === post.category) - (a.category === post.category))
      .slice(0, 3);
    return (
      <BlogPost
        section={section}
        post={post}
        body={node.body}
        dir={node.dir}
        headings={getHeadings(node.body)}
        related={related}
      />
    );
  }

  const sidebar = ['docs', 'api'].includes(section.layout);
  const crumbs = [
    { title: section.title, url: section.url },
    // Tag groups have no page of their own, so they are plain text.
    ...trail.map((entry) => ({ title: entry.title, url: entry.url })),
  ];
  // A page at the top level sits under the sidebar's first heading.
  if (section.layout === 'docs' && !trail.length && node.kind !== 'folder') {
    crumbs.push({ title: section.config.groupTitle ?? 'Getting Started' });
  }
  const pages = pageOrder(section.tree);
  const position = pages.findIndex((page) => page.url === node.url);
  const previous = position > 0 ? pages[position - 1] : null;
  const next = position >= 0 ? pages[position + 1] : null;
  const wrap = (content) =>
    sidebar ? <Shell section={section}>{content}</Shell> : <main>{content}</main>;

  if (node.kind === 'operation') {
    return wrap(<OperationView operation={node} crumbs={crumbs} previous={previous} next={next} />);
  }

  // A folder, an API introduction, or a Markdown page.
  const page = node.kind === 'folder' ? node.index : node.kind === 'page' ? node : null;
  const headings = page ? getHeadings(page.body) : [];

  if (section.config.home === 'help') {
    return wrap(
      <HelpArticle
        {...{ section, node, page, trail, headings, previous, next }}
        name={getSiteConfig().site.name}
      />
    );
  }

  // An API folder's page ends with the list of what is in it.
  const listing = node.kind === 'folder' && section.layout === 'api';
  const listTitle = `APIs in ${node.title}`;
  if (listing) headings.push({ id: 'in-this-folder', text: listTitle, level: 2 });

  return wrap(
    <div className="doc">
      <article>
        <header className="page-head">
          <Breadcrumbs crumbs={crumbs} />
          <h1>{node.title}</h1>
          {node.kind !== 'spec' && node.description && !(listing && page?.body) && (
            <p>{node.description}</p>
          )}
          {(node.date || node.author) && (
            <div className="meta">
              {[node.author, node.date && formatDate(node.date)].filter(Boolean).join(' · ')}
            </div>
          )}
        </header>

        {page && <Markdown base={page.dir}>{page.body}</Markdown>}

        {node.kind === 'spec' && (
          <>
            <Markdown base={node.dir}>{node.description}</Markdown>
            {node.servers[0] && (
              <p className="note">
                Base URL <code>{node.servers[0]}</code>
              </p>
            )}
            <div className="endpoint-list">
              {node.operations.map((operation) => (
                <Link key={operation.url} href={operation.url}>
                  <span className={`method ${operation.method.toLowerCase()}`}>
                    {operation.method}
                  </span>
                  <strong>{operation.title}</strong>
                  <code>{operation.path}</code>
                </Link>
              ))}
            </div>
          </>
        )}

        {node.kind === 'folder' &&
          (listing ? (
            <section className="api-listing">
              <h2 id="in-this-folder">{listTitle}</h2>
              <EndpointList nodes={node.children} />
            </section>
          ) : (
            <div className="grid">
              {node.children.map((child) => (
                <ItemCard key={child.url} item={child} />
              ))}
            </div>
          ))}

        <PageNav previous={previous} next={next} />
      </article>

      <aside className="doc-side">
        {page && (
          <CopyButton
            className="copy-page"
            label="Copy page"
            text={`# ${node.title}\n\n${page.body}`}
          />
        )}
        <Contents key={node.url} headings={headings} />
      </aside>
    </div>
  );
}
