'use client';

import { useState } from 'react';
import { LANGUAGES, snippet, stringify } from '../lib/snippets';
import CodeBlock from './CodeBlock';
import CopyButton from './CopyButton';

export default function CodePanel({ operation }) {
  const [language, setLanguage] = useState('curl');
  const [status, setStatus] = useState(operation.responses[0]?.status);
  const response = operation.responses.find((entry) => entry.status === status);
  const example = response && response.example !== null ? stringify(response.example) : null;

  return (
    <>
      <section className="panel">
        <div className="panel-bar">
          <div className="pills">
            {LANGUAGES.map((entry) => (
              <button
                key={entry.id}
                className={entry.id === language ? 'active' : ''}
                onClick={() => setLanguage(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <CopyButton text={snippet(language, operation)} />
        </div>
        <CodeBlock code={snippet(language, operation, true)} />
      </section>

      {response && (
        <section className="panel">
          <div className="panel-bar">
            <strong>Response</strong>
            <div className="pills grow">
              {operation.responses.map((entry) => (
                <button
                  key={entry.status}
                  className={entry.status === status ? 'active' : ''}
                  onClick={() => setStatus(entry.status)}
                >
                  <i className={`dot ${/^[23]/.test(entry.status) ? 'ok' : 'bad'}`} />
                  {entry.status}
                </button>
              ))}
            </div>
            {example && <CopyButton text={example} />}
          </div>
          <p className="panel-note">{response.description}</p>
          {example && <CodeBlock code={example} />}
        </section>
      )}
    </>
  );
}
