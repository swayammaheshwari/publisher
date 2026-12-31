import Link from 'next/link';
import Breadcrumbs from './Breadcrumbs';
import HelpFooter from './HelpFooter';
import Markdown from './Markdown';
import PageNav from './PageNav';
import { Contents } from './ReadingTools';

// A help article or topic: one narrow column beside the sidebar.
export default function HelpArticle({ section, node, page, trail, headings, previous, next, name }) {
  const { footer, support } = section.config;
  const crumbs = [
    { title: 'Home', url: section.url },
    ...trail.map((entry) => ({ title: entry.title, url: entry.url })),
  ];

  return (
    <div className="help-page">
      <div className="help-column">
        <div className="help-top">
          <Breadcrumbs crumbs={crumbs} />
        </div>

        <article className="help-article">
          <h1>{node.title}</h1>
          {page && <Markdown base={page.dir}>{page.body}</Markdown>}

          {node.kind === 'folder' && (
            <section className="help-section">
              <h2>In this section</h2>
              <div>
                {node.children.map((child) => (
                  <Link key={child.url} href={child.url}>
                    <strong>{child.title}</strong>
                    <span>{(child.index ?? child).description}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <PageNav previous={previous} next={next} />
        </article>

        <HelpFooter name={name} links={footer} support={support} />
      </div>

      <aside className="help-side">
        <Contents key={node.url} headings={headings} />
      </aside>
    </div>
  );
}
