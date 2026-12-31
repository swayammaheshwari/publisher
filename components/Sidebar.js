'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const same = (url, pathname) => decodeURI(url) === decodeURI(pathname);

function contains(node, pathname) {
  if (!node.children) return same(node.url, pathname);
  if (node.folder && same(node.folder, pathname)) return true;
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
        {node.method ? (
          <span className={`method ${node.method.toLowerCase()}`}>
            {node.method === 'DELETE' ? 'DEL' : node.method}
          </span>
        ) : (
          node.icon && <Icon name={node.icon} size={15} />
        )}
        <span className="tree-text">{node.title}</span>
      </Link>
    );
  }

  const children = open && (
    <div className="tree-children">
      {node.children.map((child, index) => (
        <Node key={child.url ?? `${child.title}-${index}`} node={child} pathname={pathname} />
      ))}
    </div>
  );

  // A folder with its own page: the name opens the page, the arrow folds the list.
  if (node.url) {
    return (
      <div className="tree-group">
        <div className={`tree-row ${same(node.url, pathname) ? 'active' : ''}`}>
          <Link href={node.url} onClick={() => setOpen(true)}>
            <span className="tree-text">{node.title}</span>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`${open ? 'Close' : 'Open'} ${node.title}`}
          >
            <Icon name="chevron" size={14} />
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className="tree-group">
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        {node.icon && <Icon name={node.icon} size={15} />}
        <span className="tree-text">{node.title}</span>
        <Icon name="chevron" size={14} />
      </button>
      {children}
    </div>
  );
}

// A heading with its pages. Clicking the heading folds it away.
function Group({ group, pathname }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="tree-section">
      {group.title && (
        <button className="tree-heading" onClick={() => setOpen(!open)} aria-expanded={open}>
          {group.title}
          <Icon name="chevron" size={13} />
        </button>
      )}
      {open &&
        group.nodes.map((node, index) => (
          <Node key={node.url ?? `${node.title}-${index}`} node={node} pathname={pathname} />
        ))}
    </div>
  );
}

// "menu" shows the list behind a button, for pages without a sidebar.
export default function Sidebar({ title, groups, links, menu }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const tree = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  // A long list starts at the top on every page, so bring the current one into view.
  useEffect(() => {
    const box = tree.current;
    const current = box?.querySelector('.active');
    if (!current) return;
    const offset = current.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (offset > box.clientHeight - 80) box.scrollTop += offset - box.clientHeight / 3;
  }, [pathname, open]);

  useEffect(() => {
    const close = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const list = (
    <div className="tree" ref={tree}>
      {groups.map((group) => (
        <Group key={group.title ?? 'all'} group={group} pathname={pathname} />
      ))}
    </div>
  );

  if (menu) {
    return (
      <div className="contents-menu">
        <button onClick={() => setOpen(!open)} aria-expanded={open}>
          {title} <Icon name="chevron" size={14} />
        </button>
        {open && (
          <>
            <div className="contents-shade" onClick={() => setOpen(false)} />
            <div className="contents-panel">{list}</div>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setOpen(true)}>
        <Icon name="menu" /> {title}
      </button>
      {open && <div className="sidebar-shade" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {list}
        {links.length > 0 && (
          <div className="sidebar-links">
            {links.map((link) =>
              link.href.startsWith('http') ? (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ) : (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              )
            )}
          </div>
        )}
      </aside>
    </>
  );
}
