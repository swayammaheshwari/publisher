import { instructions } from '../lib/snippets';
import Breadcrumbs from './Breadcrumbs';
import CodePanel from './CodePanel';
import CopyButton from './CopyButton';
import Markdown from './Markdown';
import PageNav from './PageNav';
import TryIt from './TryIt';

const GROUPS = [
  ['header', 'Headers'],
  ['path', 'Path parameters'],
  ['query', 'Query parameters'],
  ['cookie', 'Cookies'],
];

// One parameter or body field.
function Field({ field }) {
  return (
    <div className="field" style={field.depth ? { marginLeft: field.depth * 20 } : undefined}>
      <div>
        {field.label && <span className="chip">{field.label}</span>}
        <code>{field.name}</code>
        <span className="type">{field.type}</span>
        {field.required && <span className="badge-required">Required</span>}
      </div>
      {field.description && <p>{field.description}</p>}
      {field.value && field.value !== field.description && (
        <div className="example">
          <small>Example:</small>
          <code>{field.value}</code>
        </div>
      )}
    </div>
  );
}

function Fields({ title, note, fields, children }) {
  return (
    <section className="fields">
      <h2>
        {title}
        {note && <code>{note}</code>}
      </h2>
      {fields.map((field, index) => (
        <Field key={`${field.name}-${index}`} field={field} />
      ))}
      {children}
    </section>
  );
}

export default function OperationView({ operation, crumbs, previous, next }) {
  const secrets = operation.parameters.filter((p) => p.secret);

  return (
    <div className="operation">
      <article className="operation-main">
        <Breadcrumbs crumbs={crumbs} />
        <div className="operation-title">
          <h1>
            {operation.title}
            {operation.deprecated && <span className="deprecated">Deprecated</span>}
          </h1>
          <CopyButton className="copy-page" label="Copy page" text={instructions(operation)} />
        </div>
        {operation.description && (
          <Markdown base={operation.url}>{operation.description}</Markdown>
        )}

        <div className="endpoint">
          <span className={`method ${operation.method.toLowerCase()}`}>{operation.method}</span>
          <code title={`${operation.server}${operation.path}`}>{operation.path}</code>
          <CopyButton text={`${operation.server}${operation.path}`} />
          <TryIt key={operation.url} operation={operation} />
        </div>

        {secrets.length > 0 && (
          <Fields
            title="Authentication"
            fields={secrets.map((p) => ({
              ...p,
              value: '',
              label: p.in === 'header' ? 'Header' : 'Query',
              required: true,
              description: p.description || 'Your authkey. Keep it private.',
            }))}
          />
        )}
        {GROUPS.map(([location, title]) => {
          const rows = operation.parameters.filter((p) => p.in === location && !p.secret);
          return rows.length ? <Fields key={location} title={title} fields={rows} /> : null;
        })}

        {operation.body && (
          <Fields title="Body" note={operation.body.contentType} fields={operation.body.fields}>
            {/* A body with no described fields is shown as it is. */}
            {!operation.body.fields.length && (
              <pre className="plain-example">{JSON.stringify(operation.body.example, null, 2)}</pre>
            )}
          </Fields>
        )}

        <PageNav previous={previous} next={next} />
      </article>

      <aside className="operation-side">
        <CodePanel key={operation.url} operation={operation} />
      </aside>
    </div>
  );
}
