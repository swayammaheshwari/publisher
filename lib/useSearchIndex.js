'use client';

import MiniSearch from 'minisearch';
import { useEffect, useState } from 'react';
import { asset } from './asset';

// Builds the search index when `active` turns on, so newly added files are searchable.
export function useSearchIndex(active) {
  const [index, setIndex] = useState(null);

  useEffect(() => {
    if (!active) return;
    fetch(asset('/api/search'))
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
  }, [active]);

  return index;
}
