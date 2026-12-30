import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { formatDate, getSection, getSiteConfig, toPost } from '../../lib/content';
import BlogList from '../../components/BlogList';
import HelpCenter from '../../components/HelpCenter';
import ItemCard from '../../components/ItemCard';
import Markdown from '../../components/Markdown';
import Shell from '../../components/Shell';

export async function generateMetadata({ params }) {
  const section = getSection((await params).section);
  return section ? { title: section.title, description: section.description } : {};
}

function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.url}>
          <summary>{item.title}</summary>
          {item.kind === 'page' ? (
            <Markdown base={item.dir}>{item.body}</Markdown>
          ) : (
            <p>
              <Link href={item.url}>Open the API reference</Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.url}>
          <time>{item.date ? formatDate(item.date) : ''}</time>
          <div>
            <h2>
              <Link href={item.url}>{item.title}</Link>
            </h2>
            {item.kind === 'page' ? (
              <Markdown base={item.dir}>{item.body}</Markdown>
            ) : (
              <p>{item.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Grid({ items }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <ItemCard key={item.url} item={item} />
      ))}
    </div>
  );
}

export default async function SectionPage({ params, searchParams }) {
  const section = getSection((await params).section);
  if (!section) notFound();
  if (section.layout === 'help') {
    return <HelpCenter section={section} site={getSiteConfig().site} />;
  }
  if (section.layout === 'blog') {
    const posts = section.items.filter((item) => item.kind === 'page').map(toPost);
    return (
      <main className="blog">
        <header className="blog-head">
          <span className="pill">{section.title}</span>
          <h1>{section.config.headline ?? section.title}</h1>
          <p>{section.description}</p>
        </header>
        {posts.length ? <BlogList posts={posts} /> : <p className="empty">Nothing here yet.</p>}
      </main>
    );
  }
  const sidebar = ['docs', 'api'].includes(section.layout);

  // An API section opens straight on its first endpoint. "?all" shows the overview.
  if (section.layout === 'api' && (await searchParams).all === undefined) {
    const spec = section.items.find((item) => item.kind === 'spec' && item.operations.length);
    if (spec) redirect(spec.operations[0].url);
  }

  const items = sidebar ? section.tree : section.items;
  const View = { faq: Faq, timeline: Timeline }[section.layout] ?? Grid;
  const body = (
    <>
      <header className="page-head">
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </header>
      {section.index && <Markdown base={section.url}>{section.index.body}</Markdown>}
      {items.length ? <View items={items} /> : <p className="empty">Nothing here yet.</p>}
    </>
  );

  if (sidebar) {
    return (
      <Shell section={section}>
        <div className="shell-page">{body}</div>
      </Shell>
    );
  }

  return <main className="container">{body}</main>;
}
