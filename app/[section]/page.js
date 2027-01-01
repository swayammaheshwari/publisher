import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { formatDate, getSection, getSectionNames, getSiteConfig, toPost } from '../../lib/content';
import EndpointList from '../../components/EndpointList';
import DocsHome from '../../components/DocsHome';
import BlogList from '../../components/BlogList';
import HelpCenter from '../../components/HelpCenter';
import HelpHome from '../../components/HelpHome';
import ItemCard from '../../components/ItemCard';
import Markdown from '../../components/Markdown';
import Shell from '../../components/Shell';

// Only a static export needs the pages listed up front; a server renders them when asked.
export function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== '1') return [];
  return getSectionNames().map((section) => ({ section }));
}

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

export default async function SectionPage({ params }) {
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

  if (section.layout === 'api') {
    // Without an index.md of its own, the section opens on its first page.
    if (!section.index && section.tree[0]) redirect(section.tree[0].url);
    return (
      <Shell section={section}>
        <div className="doc">
          <article>
            <header className="page-head">
              <h1>{section.title}</h1>
            </header>
            {section.index && <Markdown base={section.url}>{section.index.body}</Markdown>}
            <EndpointList nodes={section.tree} />
          </article>
        </div>
      </Shell>
    );
  }
  if (section.layout === 'docs' && section.config.home === 'help') {
    const { site, search, sidebarLinks } = getSiteConfig();
    return (
      <Shell section={section}>
        <HelpHome
          section={section}
          heading={section.config.headline ?? 'How can we help you?'}
          search={search.enabled}
          name={site.name}
          links={sidebarLinks}
        />
      </Shell>
    );
  }
  if (section.layout === 'docs') {
    const { site } = getSiteConfig();
    const api = getSectionNames().find((name) => getSection(name).layout === 'api');
    return (
      <Shell section={section}>
        <DocsHome
          section={section}
          heading={section.config.headline ?? `${site.name} docs`}
          apiUrl={api ? `/${api}` : null}
        />
      </Shell>
    );
  }

  const View = { faq: Faq, timeline: Timeline }[section.layout] ?? Grid;

  return (
    <main className="container">
      <header className="page-head">
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </header>
      {section.index && <Markdown base={section.url}>{section.index.body}</Markdown>}
      {section.items.length ? (
        <View items={section.items} />
      ) : (
        <p className="empty">Nothing here yet.</p>
      )}
    </main>
  );
}
