'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { asset } from '../lib/asset';
import { useSearchIndex } from '../lib/useSearchIndex';
import Icon from './Icon';
import Markdown from './Markdown';

// Words that say little, so a full question still finds pages.
const SMALL = new Set('a an and are can do does for from how i in is it my of on or the to what where why with'.split(' '));

function find(index, text, limit) {
  const words = text.toLowerCase().split(/\s+/).filter((word) => word && !SMALL.has(word));
  const query = words.join(' ') || text;
  const all = index.search(query);
  return (all.length ? all : index.search(query, { combineWith: 'OR' })).slice(0, limit);
}

export default function AskSearch({ placeholder = 'Ask anything' }) {
  const router = useRouter();
  const [used, setUsed] = useState(false);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [reply, setReply] = useState(null);
  const [busy, setBusy] = useState(false);
  const index = useSearchIndex(used);

  const results = useMemo(
    () => (index && query.trim() ? find(index, query.trim(), 6) : []),
    [index, query]
  );

  async function ask(event) {
    event.preventDefault();
    const question = query.trim();
    if (!question || busy) return;
    if (open && results[active]) return router.push(results[active].url);
    setOpen(false);
    setBusy(true);
    const data = await fetch(asset('/api/ask'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    })
      .then((response) => response.json())
      .catch(() => ({ answer: null }));
    setReply({ question, ...data });
    setBusy(false);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') setOpen(false);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(Math.min(active + 1, results.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(Math.max(active - 1, -1));
    }
  }

  const matches = reply && !reply.answer && index ? find(index, reply.question, 8) : [];

  return (
    <div
      className="ask"
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <form className="ask-box" onSubmit={ask}>
        <Icon name="search" size={18} />
        <input
          value={query}
          placeholder={placeholder}
          aria-label={placeholder}
          onFocus={() => {
            setUsed(true);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
            setReply(null);
          }}
        />
        <button type="submit" disabled={!query.trim() || busy} aria-label="Ask">
          <Icon name="arrow" size={16} />
        </button>
      </form>

      {open && results.length > 0 && (
        <ul className="ask-results">
          {results.map((result, position) => (
            <li key={result.id}>
              <Link className={position === active ? 'active' : ''} href={result.url}>
                <strong>{result.title}</strong>
                <small>{result.section}</small>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div aria-live="polite">
        {busy && <p className="ask-note">Looking…</p>}
        {reply?.answer && (
          <div className="ask-answer">
            <Markdown>{reply.answer}</Markdown>
            {reply.sources?.map((source) => (
              <Link key={source.url} href={source.url}>
                {source.title}
              </Link>
            ))}
          </div>
        )}
        {reply && !reply.answer && (
          <div className="ask-answer">
            <p className="ask-note">
              {matches.length
                ? 'AI answers are not connected yet. These pages match your question:'
                : 'No page matches your question.'}
            </p>
            {matches.map((result) => (
              <Link key={result.id} href={result.url}>
                {result.title} <small>{result.section}</small>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
