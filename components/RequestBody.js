'use client';

import { useState } from 'react';
import { stringify } from '../lib/snippets';
import CodeBlock from './CodeBlock';
import CopyButton from './CopyButton';

export default function RequestBody({ body }) {
  const [view, setView] = useState('example');
  const example = stringify(body.example);

  return (
    <section>
      <div className="section-head">
        <h2>Request body</h2>
        <code>{body.contentType}</code>
        <div className="segmented">
          <button className={view === 'example' ? 'active' : ''} onClick={() => setView('example')}>
            Example
          </button>
          <button className={view === 'fields' ? 'active' : ''} onClick={() => setView('fields')}>
            Description
          </button>
        </div>
        <CopyButton text={example} />
      </div>

      {view === 'example' ? (
        <div className="panel">
          <CodeBlock code={example} />
        </div>
      ) : (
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
              {body.fields.map((field, index) => (
                <tr key={index}>
                  <td style={{ paddingLeft: 14 + field.depth * 18 }}>
                    <code>{field.name}</code>
                  </td>
                  <td>
                    <code className="type">{field.type}</code>
                  </td>
                  <td className={field.required ? 'required' : 'optional'}>
                    {field.required ? 'Required' : 'Optional'}
                  </td>
                  <td>{field.description || '—'}</td>
                </tr>
              ))}
              {!body.fields.length && (
                <tr>
                  <td colSpan={4}>No field details in the API file.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
