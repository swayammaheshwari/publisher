'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

// Switches between dark and light. The choice is kept in a cookie for a year.
export default function ThemeToggle({ initial }) {
  const [mode, setMode] = useState(initial);
  const next = mode === 'dark' ? 'light' : 'dark';

  // The saved choice is already on the page; the button only has to match it.
  useEffect(() => setMode(document.documentElement.dataset.theme), []);

  function toggle() {
    document.documentElement.dataset.theme = next;
    document.cookie = `theme=${next}; path=/; max-age=31536000; samesite=lax`;
    setMode(next);
  }

  return (
    <button className="theme-button" onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <Icon name={next === 'light' ? 'sun' : 'moon'} size={17} />
    </button>
  );
}
