import { instructions } from '../lib/snippets';
import Breadcrumbs from './Breadcrumbs';
import CodePanel from './CodePanel';
import CopyButton from './CopyButton';
import Markdown from './Markdown';
import PageNav from './PageNav';
import RequestBody from './RequestBody';
import TryIt from './TryIt';

const GROUPS = [
  ['header', 'Headers', 'Sent with every request to this endpoint.'],
  ['path', 'Path parameters', 'Part of the address.'],
  ['query', 'Query parameters', 'Added after the ? in the address.'],
  ['cookie', 'Cookies', 'Sent as cookies.'],
];

function Parameters({ title, note, rows }) {
  return (
    <section>
      <h2>{title}</h2>
      <p className="note">{note}</p>
      <div className="table-wrap">
        <table className="params">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Required</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.name}>
                <td>
                  <code>{p.name}</code>
                </td>
                <td>
                  <code className="type">{p.type}</code>
                </td>
                <td className={p.required ? 'required' : 'optional'}>
                  {p.required ? 'Required' : 'Optional'}
                </td>
                <td>{p.description || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function OperationView({ operation, crumbs, previous, next }) {
  return (
    <div className="operation">
      <article className="operation-main">
        <Breadcrumbs crumbs={crumbs} current={operation.title} />
        <h1>
          {operation.title}
          {operation.deprecated && <span className="deprecated">Deprecated</span>}
        </h1>
        {operation.description && (
          <Markdown base={operation.url}>{operation.description}</Markdown>
        )}

        <div className="endpoint">
          <div className="endpoint-url">
            <span className={`method ${operation.method.toLowerCase()}`}>{operation.method}</span>
            <code>
              <span>{operation.server}</span>
              {operation.path}
            </code>
            <CopyButton text={`${operation.server}${operation.path}`} />
          </div>
          <div className="endpoint-actions">
            <TryIt operation={operation} />
            <details>
              <summary>Explain URL</summary>
              <dl>
                <dt>Method</dt>
                <dd>{operation.method}</dd>
                <dt>Base URL</dt>
                <dd>{operation.server}</dd>
                <dt>Path</dt>
                <dd>{operation.path}</dd>
                {operation.parameters
                  .filter((p) => p.in === 'path')
                  .map((p) => (
                    <div className="dl-row" key={p.name}>
                      <dt>{`{${p.name}}`}</dt>
                      <dd>{p.description || `A ${p.type} you provide.`}</dd>
                    </div>
                  ))}
              </dl>
            </details>
          </div>
        </div>

        {GROUPS.map(([location, title, note]) => {
          const rows = operation.parameters.filter((p) => p.in === location);
          return rows.length ? (
            <Parameters key={location} title={title} note={note} rows={rows} />
          ) : null;
        })}

        {operation.body && <RequestBody key={operation.url} body={operation.body} />}

        <PageNav previous={previous} next={next} />
      </article>

      <aside className="operation-side">
        <CodePanel key={operation.url} operation={operation} />
      </aside>

      <CopyButton
        className="ai-button"
        label="Copy instructions for your AI"
        text={instructions(operation)}
      />
    </div>
  );
}
