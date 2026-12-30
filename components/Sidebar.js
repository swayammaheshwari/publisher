'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import SearchButton from './SearchButton';

const same = (url, pathname) => decodeURI(url) === decodeURI(pathname);

function contains(node, pathname) {
  if (node.url) return same(node.url, pathname);
  return node.children.some((child) => contains(child, pathname));
}

function Node({ node, pathname }) {
  const active = contains(node, pathname);
  const [open, setOpen] = useState(active);

  // Open the group when you arrive on one of its pages.
  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  if (!node.children) {
    return (
      <Link className={`tree-link ${active ? 'active' : ''}`} href={node.url}>
        {node.method && (
          <span className={`method ${node.method.toLowerCase()}`}>
            {node.method === 'DELETE' ? 'DEL' : node.method}
          </span>
        )}
        {node.title}
      </Link>
    );
  }

  return (
    <div className="tree-group">
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        {node.title}
        <Icon name="chevron" size={14} />
      </button>
      {open && (
        <div className="tree-children">
          {node.children.map((child, index) => (
            <Node key={child.url ?? `${child.title}-${index}`} node={child} pathname={pathname} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ title, url, tree, links, search }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setOpen(true)}>
        <Icon name="menu" /> {title}
      </button>
      {open && <div className="sidebar-shade" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {search.enabled && <SearchButton placeholder="Search docs…" />}
        <div className="tree">
          <Link className={`tree-title ${same(url.split('?')[0], pathname) ? 'active' : ''}`} href={url}>
            {title}
          </Link>
          {tree.map((node, index) => (
            <Node key={node.url ?? `${node.title}-${index}`} node={node} pathname={pathname} />
          ))}
        </div>
        {links.length > 0 && (
          <div className="sidebar-links">
            {links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </aside>
    </>
  );
}
