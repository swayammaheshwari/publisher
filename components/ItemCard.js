import Link from 'next/link';
import { formatDate } from '../lib/content';
import Icon from './Icon';

export default function ItemCard({ item }) {
  const footer = {
    spec: `${item.operations?.length} endpoints`,
    folder: `${item.children?.length} items`,
    operation: item.path,
  };

  return (
    <Link className="card" href={item.url}>
      {item.kind === 'spec' && (
        <span className="badge">API{item.version ? ` · v${item.version}` : ''}</span>
      )}
      {item.kind === 'folder' && (
        <span className="badge">
          <Icon name="folder" size={12} /> Folder
        </span>
      )}
      {item.kind === 'operation' && (
        <span className={`method ${item.method.toLowerCase()}`}>{item.method}</span>
      )}
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="meta">
        {footer[item.kind] ?? (item.date ? formatDate(item.date) : 'Read →')}
      </div>
    </Link>
  );
}
