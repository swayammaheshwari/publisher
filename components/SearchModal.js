'use client';

import MiniSearch from 'minisearch';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';

export default function SearchModal({ placeholder }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    const show = () => setOpen(true);
    function onKey(event) {
      const typing =
        /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable;
      const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (shortcut || (event.key === '/' && !typing)) {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('open-search', show);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('open-search', show);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Reload each time it opens, so newly added files are searchable.
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    fetch('/api/search')
      .then((response) => response.json())
      .then((documents) => {
        const miniSearch = new MiniSearch({
          fields: ['title', 'section', 'text'],
          storeFields: ['url', 'title', 'section', 'description', 'method'],
          searchOptions: { prefix: true, fuzzy: 0.2, boost: { title: 3 }, combineWith: 'AND' },
        });
        miniSearch.addAll(documents);
        setIndex(miniSearch);
      });
  }, [open]);

  const results = useMemo(
    () => (index && query.trim() ? index.search(query).slice(0, 8) : []),
    [index, query]
  );

  if (!open) return null;

  function go(result) {
    setOpen(false);
    router.push(result.url);
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(Math.max(0, Math.min(active + 1, results.length - 1)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(Math.max(active - 1, 0));
    } else if (event.key === 'Enter' && results[active]) {
      go(results[active]);
    }
  }

  return (
    <div className="overlay" onMouseDown={() => setOpen(false)}>
      <div className="search-modal" onMouseDown={(event) => event.stopPropagation()}>
        <div className="search-input">
          <Icon name="search" size={18} />
          <input
            autoFocus
            value={query}
            placeholder={placeholder}
            aria-label="Search"
            onKeyDown={onKeyDown}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul>
          {results.map((result, position) => (
            <li key={result.id}>
              <button
                className={position === active ? 'active' : ''}
                onMouseEnter={() => setActive(position)}
                onClick={() => go(result)}
              >
                <span>{result.section}</span>
                <strong>
                  {result.method && (
                    <i className={`method ${result.method.toLowerCase()}`}>{result.method}</i>
                  )}
                  {result.title}
                </strong>
                <small>{result.description}</small>
              </button>
            </li>
          ))}
          {index && query.trim() && !results.length && (
            <li className="search-empty">No results for “{query}”</li>
          )}
          {!query.trim() && <li className="search-empty">Type to search pages and endpoints.</li>}
        </ul>
      </div>
    </div>
  );
}
