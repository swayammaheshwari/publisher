'use client';

import Icon from './Icon';

export default function SearchButton({ placeholder, large = false }) {
  return (
    <button
      className={`search-button ${large ? 'large' : ''}`}
      onClick={() => window.dispatchEvent(new Event('open-search'))}
    >
      <Icon name="search" size={large ? 18 : 15} />
      <span>{placeholder}</span>
      <kbd>⌘K</kbd>
    </button>
  );
}
