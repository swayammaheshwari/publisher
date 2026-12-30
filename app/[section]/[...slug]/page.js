import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findNode, formatDate, getHeadings, getSection, toPost } from '../../../lib/content';
import BlogPost from '../../../components/BlogPost';
import Breadcrumbs from '../../../components/Breadcrumbs';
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
    { title: section.title, url: section.layout === 'api' ? `${section.url}?all` : section.url },
    // Tag groups have no page of their own, so they are plain text.
    ...trail.map((entry) => ({ title: entry.title, url: entry.url })),
  ];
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

  return wrap(
    <div className="doc">
      <article>
        <header className="page-head">
          <Breadcrumbs crumbs={crumbs} current={node.title} />
          <h1>{node.title}</h1>
          {node.kind !== 'spec' && node.description && <p>{node.description}</p>}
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

        {node.kind === 'folder' && (
          <div className="grid">
            {node.children.map((child) => (
              <ItemCard key={child.url} item={child} />
            ))}
          </div>
        )}

        <PageNav previous={previous} next={next} />
      </article>

      {headings.length > 0 && (
        <aside className="toc">
          <strong>On this page</strong>
          {headings.map((heading) => (
            <a key={heading.id} href={`#${heading.id}`} className={`level-${heading.level}`}>
              {heading.text}
            </a>
          ))}
        </aside>
      )}
    </div>
  );
}
