'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { asset } from '../lib/asset';
import Icon from './Icon';
import SearchButton from './SearchButton';
import ThemeToggle from './ThemeToggle';

// Two rows: brand, search and your own buttons on top; the sections as tabs underneath.
export default function Navbar({ name, logo, logoLight, tabs, actions, search, mode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const inside = (href) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => setOpen(false), [pathname]);

  const buttons = actions.map((action) => (
    <Link
      key={action.label}
      className={action.style === 'button' ? 'action primary' : 'action'}
      href={action.href}
    >
      {action.label}
      {action.style === 'button' && <Icon name="arrow" size={14} />}
    </Link>
  ));

  return (
    <header className="topbar">
      <div className="topbar-row">
        <Link className="brand" href="/">
          {logo ? (
            <>
              <img className={`brand-image ${logoLight ? 'on-dark' : ''}`} src={asset(logo)} alt={name} />
              {logoLight && <img className="brand-image on-light" src={asset(logoLight)} alt={name} />}
            </>
          ) : (
            <>
              <span className="logo">{name.charAt(0)}</span>
              {name}
            </>
          )}
        </Link>
        <div className="topbar-search">
          {search.enabled && <SearchButton placeholder="Search" />}
        </div>
        <div className="topbar-actions">
          <div className="actions">{buttons}</div>
          <ThemeToggle initial={mode} />
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
      {open && <div className="actions-menu">{buttons}</div>}
      <nav className="tabs">
        {tabs.map((tab) => (
          <Link key={tab.href} href={tab.href} className={inside(tab.href) ? 'active' : ''}>
            {tab.icon && <Icon name={tab.icon} size={15} />}
            {tab.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
