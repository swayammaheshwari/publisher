'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LANGUAGES, snippet, stringify } from '../lib/snippets';
import CodeBlock from './CodeBlock';
import CopyButton from './CopyButton';
import Icon from './Icon';

const GROUPS = [
  ['Authentication', (p) => p.secret],
  ['Headers', (p) => !p.secret && p.in === 'header'],
  ['Path', (p) => !p.secret && p.in === 'path'],
  ['Query', (p) => !p.secret && p.in === 'query'],
];
const keyOf = (p) => `${p.in}:${p.name}`;

function Section({ title, children }) {
  return (
    <details className="play-section" open>
      <summary>
        <Icon name="chevron" size={14} />
        {title}
      </summary>
      {children}
    </details>
  );
}

function Row({ name, type, required, description, children }) {
  return (
    <label className="play-row">
      <span>
        <code>{name}</code> <small>{type}</small>
        {required && <span className="badge-required">Required</span>}
        {description && <em>{description}</em>}
      </span>
      {children}
    </label>
  );
}

// The playground. It sends the request straight from the visitor's browser and stores nothing.
export default function TryIt({ operation }) {
  const [open, setOpen] = useState(false);
  const [server, setServer] = useState(operation.server);
  const [values, setValues] = useState(() =>
    Object.fromEntries(operation.parameters.map((p) => [keyOf(p), p.secret ? '' : p.value]))
  );
  const [body, setBody] = useState(operation.body ? stringify(operation.body.example) : '');
  const [language, setLanguage] = useState('curl');
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', close);
      document.body.style.overflow = '';
    };
  }, [open]);

  // The preview follows what you type. Keys stay as placeholders.
  function preview() {
    let example = body;
    try {
      example = JSON.parse(body);
    } catch {
      // Not valid JSON yet. Show the text as typed.
    }
    return snippet(language, {
      ...operation,
      server,
      parameters: operation.parameters.map((p) =>
        p.secret ? p : { ...p, value: values[keyOf(p)] }
      ),
      body: operation.body && { ...operation.body, example },
    });
  }

  async function send(event) {
    event.preventDefault();
    setSending(true);
    setResult(null);
    const started = performance.now();

    try {
      let route = operation.path;
      const query = new URLSearchParams();
      const headers = {};
      for (const p of operation.parameters) {
        const value = values[keyOf(p)];
        if (!value) continue;
        const full = p.prefix && !value.startsWith(p.prefix) ? p.prefix + value : value;
        if (p.in === 'path') route = route.replace(`{${p.name}}`, encodeURIComponent(value));
        if (p.in === 'query') query.set(p.name, full);
        if (p.in === 'header') headers[p.name] = full;
      }

      let payload = operation.body && !['GET', 'HEAD'].includes(operation.method) ? body : undefined;
      const type = operation.body?.contentType ?? '';
      if (payload && type.includes('x-www-form-urlencoded')) {
        payload = new URLSearchParams(JSON.parse(payload));
      } else if (payload && type.includes('multipart')) {
        const form = new FormData();
        Object.entries(JSON.parse(payload)).forEach(([key, value]) => form.append(key, value));
        payload = form;
        delete headers['content-type']; // The browser adds the boundary itself.
      }

      const suffix = query.toString() ? `?${query}` : '';
      const response = await fetch(`${server}${route}${suffix}`, {
        method: operation.method,
        headers,
        body: payload,
      });
      let text = await response.text();
      try {
        text = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // Not JSON. Show it as it came.
      }
      setResult({
        status: response.status,
        ok: response.ok,
        time: Math.round(performance.now() - started),
        text: text || '(empty response)',
      });
    } catch (error) {
      setResult({
        status: 'Failed',
        ok: false,
        text: `The request did not complete: ${error.message}\n\nThe server may be offline, or may block requests from a browser (CORS).`,
      });
    }
    setSending(false);
  }

  const modal = (
    <div className="overlay play-overlay" onMouseDown={() => setOpen(false)}>
      <form
        className="play"
        role="dialog"
        aria-label={operation.title}
        onSubmit={send}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="play-main">
          <div className="endpoint">
            <span className={`method ${operation.method.toLowerCase()}`}>{operation.method}</span>
            <code>
              {server}
              {operation.path}
            </code>
            <button className="button" disabled={sending}>
              {sending ? 'Sending…' : 'Send'}
            </button>
          </div>

          <Section title="Server">
            <Row name="Base URL" type="string">
              <input value={server} onChange={(event) => setServer(event.target.value)} />
            </Row>
          </Section>

          {GROUPS.map(([title, belongs]) => {
            const rows = operation.parameters.filter(belongs);
            if (!rows.length) return null;
            return (
              <Section key={title} title={title}>
                {rows.map((p) => (
                  <Row key={keyOf(p)} {...p}>
                    <input
                      type={p.secret ? 'password' : 'text'}
                      autoComplete="off"
                      value={values[keyOf(p)]}
                      placeholder={p.secret ? p.placeholder : p.type}
                      onChange={(event) =>
                        setValues({ ...values, [keyOf(p)]: event.target.value })
                      }
                    />
                  </Row>
                ))}
              </Section>
            );
          })}

          {operation.body && (
            <Section title="Body">
              <textarea
                rows={14}
                spellCheck={false}
                aria-label="Request body"
                value={body}
                onChange={(event) => setBody(event.target.value)}
              />
            </Section>
          )}
        </div>

        <div className="play-side">
          <div className="play-head">
            <strong>Request preview</strong>
            <button
              type="button"
              className="icon-button"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="panel">
            <div className="panel-bar">
              <div className="code-tabs">
                {LANGUAGES.map((entry) => (
                  <button
                    type="button"
                    key={entry.id}
                    className={entry.id === language ? 'active' : ''}
                    onClick={() => setLanguage(entry.id)}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
              <CopyButton text={preview()} />
            </div>
            <CodeBlock code={preview()} />
          </div>

          <strong>Response</strong>
          {result ? (
            <div className="panel">
              <div className="panel-bar">
                <span>
                  <i className={`dot ${result.ok ? 'ok' : 'bad'}`} />
                  {result.status}
                </span>
                {result.time !== undefined && <small>{result.time} ms</small>}
              </div>
              <CodeBlock code={result.text} />
            </div>
          ) : (
            <p className="play-empty">
              The response appears here. Send makes a real request with what you enter.
            </p>
          )}
        </div>
      </form>
    </div>
  );

  return (
    <>
      <button type="button" className="button try" onClick={() => setOpen(true)}>
        Try it
      </button>
      {/* Drawn on the body, so the page around it cannot clip it. */}
      {open && createPortal(modal, document.body)}
    </>
  );
}
