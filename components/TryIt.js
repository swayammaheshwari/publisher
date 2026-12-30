'use client';

import { useEffect, useState } from 'react';
import { stringify } from '../lib/snippets';
import CodeBlock from './CodeBlock';
import Icon from './Icon';

// Sends the request straight from the visitor's browser. Nothing is stored.
export default function TryIt({ operation }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      operation.parameters.map((p) => [`${p.in}:${p.name}`, p.secret ? '' : p.value])
    )
  );
  const [body, setBody] = useState(operation.body ? stringify(operation.body.example) : '');
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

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
        const value = values[`${p.in}:${p.name}`];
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
      const response = await fetch(`${operation.server}${route}${suffix}`, {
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

  return (
    <>
      <button className="button" onClick={() => setOpen(true)}>
        <Icon name="play" size={13} /> Try it
      </button>

      {open && (
        <div className="overlay drawer-overlay" onMouseDown={() => setOpen(false)}>
          <form className="drawer" onSubmit={send} onMouseDown={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <span className={`method ${operation.method.toLowerCase()}`}>{operation.method}</span>
              <strong>{operation.title}</strong>
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close">
                <Icon name="close" />
              </button>
            </div>
            <code className="drawer-url">
              {operation.server}
              {operation.path}
            </code>

            {operation.parameters.map((p) => (
              <label key={`${p.in}:${p.name}`}>
                <span>
                  {p.name} <small>{p.in}</small>
                  {p.required && <em>*</em>}
                </span>
                <input
                  type={p.secret ? 'password' : 'text'}
                  autoComplete="off"
                  value={values[`${p.in}:${p.name}`]}
                  placeholder={p.secret ? p.placeholder : p.type}
                  onChange={(event) =>
                    setValues({ ...values, [`${p.in}:${p.name}`]: event.target.value })
                  }
                />
              </label>
            ))}

            {operation.body && (
              <label>
                <span>Body</span>
                <textarea
                  rows={10}
                  spellCheck={false}
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                />
              </label>
            )}

            <button className="button" disabled={sending}>
              {sending ? 'Sending…' : 'Send request'}
            </button>

            {result && (
              <div className="panel">
                <div className="panel-bar">
                  <strong>
                    <i className={`dot ${result.ok ? 'ok' : 'bad'}`} />
                    {result.status}
                  </strong>
                  {result.time !== undefined && <small>{result.time} ms</small>}
                </div>
                <CodeBlock code={result.text} />
              </div>
            )}
          </form>
        </div>
      )}
    </>
  );
}
