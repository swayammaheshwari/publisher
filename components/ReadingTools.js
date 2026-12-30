'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

// The thin bar under the navbar that fills as you read.
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function update() {
      const article = document.querySelector('.post-content');
      if (!article) return;
      const { top, height } = article.getBoundingClientRect();
      const distance = height - window.innerHeight * 0.6;
      const read = window.innerHeight * 0.3 - top;
      setProgress(Math.min(1, Math.max(0, distance > 0 ? read / distance : 1)));
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div className="reading-progress" style={{ transform: `scaleX(${progress})` }} />;
}

// "On this page", with the current heading marked.
export function Contents({ headings }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    function update() {
      const passed = headings.filter(
        (heading) => document.getElementById(heading.id)?.getBoundingClientRect().top < 140
      );
      setActive(passed.at(-1)?.id ?? headings[0]?.id);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav className="contents">
      <strong>On this page</strong>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          className={`level-${heading.level} ${heading.id === active ? 'active' : ''}`}
        >
          {heading.text}
        </a>
      ))}
    </nav>
  );
}

export function CopyLink() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The browser blocked clipboard access.
    }
  }

  return (
    <button className="copy-link" onClick={copy}>
      <Icon name={copied ? 'check' : 'copy'} size={14} />
      {copied ? 'Link copied' : 'Copy link'}
    </button>
  );
}
