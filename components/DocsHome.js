import Link from 'next/link';
import Icon from './Icon';
import Markdown from './Markdown';

const firstPage = (node) =>
  node.kind === 'folder' && !node.index ? firstPage(node.children[0]) : node;

function Card({ node, icon }) {
  return (
    <Link className="guide" href={node.url}>
      <span className="guide-art">
        <span>
          <Icon name={node.icon ?? icon} size={26} />
        </span>
      </span>
      <strong>{node.title} →</strong>
      <small>{node.description}</small>
    </Link>
  );
}

// The front page of the guides: a short introduction, then cards.
export default function DocsHome({ section, heading, apiUrl }) {
  const pages = section.tree.filter((node) => node.kind !== 'folder');
  const folders = section.tree.filter((node) => node.kind === 'folder');
  const start = section.tree[0] && firstPage(section.tree[0]);

  return (
    <div className="docs-home">
      <h1>{heading}</h1>
      <p className="lead">{section.description}</p>
      <div className="hero-actions">
        {start && (
          <Link className="action primary" href={start.url}>
            Quickstart <Icon name="arrow" size={14} />
          </Link>
        )}
        {apiUrl && (
          <Link className="action soft" href={apiUrl}>
            <Icon name="code" size={15} /> API reference
          </Link>
        )}
      </div>

      {section.index && <Markdown base={section.url}>{section.index.body}</Markdown>}

      {pages.length > 0 && (
        <section>
          <h2>{section.config.groupTitle ?? 'Get started'}</h2>
          <div className="guide-grid">
            {pages.map((node) => (
              <Card key={node.url} node={node} icon="file" />
            ))}
          </div>
        </section>
      )}
      {folders.map((folder) => (
        <section key={folder.url}>
          <h2>{folder.title}</h2>
          <div className="guide-grid">
            {folder.children.map((node) => (
              <Card key={node.url} node={node} icon={node.kind === 'folder' ? 'folder' : 'file'} />
            ))}
          </div>
        </section>
      ))}
      {!section.tree.length && <p className="empty">Nothing here yet.</p>}
    </div>
  );
}
