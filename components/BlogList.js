'use client';

import { useState } from 'react';
import Icon from './Icon';
import PostCard from './PostCard';

export default function BlogList({ posts }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const categories = ['All', ...new Set(posts.map((post) => post.category))];

  const term = query.trim().toLowerCase();
  const matches = posts.filter(
    (post) =>
      (category === 'All' || post.category === category) &&
      `${post.title} ${post.description} ${post.tags.join(' ')}`.toLowerCase().includes(term)
  );
  // The large card is only for the unfiltered view.
  const featured =
    category === 'All' && !term ? posts.find((post) => post.featured) ?? posts[0] : null;
  const rest = matches.filter((post) => post !== featured);

  return (
    <>
      {featured && <PostCard post={featured} featured />}

      <div className="blog-filters">
        <div className="chips">
          {categories.map((name) => (
            <button
              key={name}
              className={name === category ? 'active' : ''}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
              <small>
                {name === 'All' ? posts.length : posts.filter((post) => post.category === name).length}
              </small>
            </button>
          ))}
        </div>
        <label className="blog-search">
          <Icon name="search" size={15} />
          <input
            type="search"
            value={query}
            placeholder="Search posts"
            aria-label="Search posts"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>

      {rest.length > 0 && (
        <div className="post-grid">
          {rest.map((post) => (
            <PostCard key={post.url} post={post} />
          ))}
        </div>
      )}
      {!matches.length && <p className="empty">No posts match. Try another word or category.</p>}
    </>
  );
}
