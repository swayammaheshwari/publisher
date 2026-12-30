'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function CopyButton({ text, label, className = 'icon-button' }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The browser blocked clipboard access. Leave the button unchanged.
    }
  }

  return (
    <button className={className} onClick={copy} aria-label={label ?? 'Copy'} title={label ?? 'Copy'}>
      <Icon name={copied ? 'check' : 'copy'} />
      {label && <span>{copied ? 'Copied' : label}</span>}
    </button>
  );
}
