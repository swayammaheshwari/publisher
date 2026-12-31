import Link from 'next/link';

export function Method({ method }) {
  return (
    <span className={`method ${method.toLowerCase()}`}>{method === 'DELETE' ? 'DEL' : method}</span>
  );
}

// Every endpoint under a node, in sidebar order.
export function endpointsIn(node) {
  if (node.kind === 'operation') return [node];
  return (node.children ?? []).flatMap(endpointsIn);
}

// The contents of an API folder: endpoints as rows, sub-folders under their own heading.
export default function EndpointList({ nodes }) {
  const rows = nodes.filter((node) => node.kind === 'operation');
  const rest = nodes.filter((node) => node.kind !== 'operation');

  return (
    <>
      {rows.length > 0 && (
        <div className="endpoint-list">
          {rows.map((operation) => (
            <Link key={operation.url} href={operation.url}>
              <Method method={operation.method} />
              <strong>{operation.title}</strong>
              <code>{operation.path}</code>
            </Link>
          ))}
        </div>
      )}
      {rest.map((node) =>
        node.children ? (
          <section key={node.url ?? node.title} className="endpoint-group">
            <h3>{node.url ? <Link href={node.url}>{node.title}</Link> : node.title}</h3>
            <EndpointList nodes={node.children} />
          </section>
        ) : (
          <p key={node.url}>
            <Link href={node.url}>{node.title}</Link>
          </p>
        )
      )}
    </>
  );
}
