'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import SearchButton from './SearchButton';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ name, logo, links, search, sidebarPaths, mode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const inside = (href) => pathname === href || pathname.startsWith(`${href}/`);
  // The home page and sidebar pages have their own search button.
  const showSearch = search.enabled && pathname !== '/' && !sidebarPaths.some(inside);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="navbar">
      <Link className="brand" href="/">
        {logo ? (
          <img className="brand-image" src={logo} alt={name} />
        ) : (
          <>
            <span className="logo">{name.charAt(0)}</span>
            {name}
          </>
        )}
      </Link>
      {showSearch && <SearchButton placeholder="Search…" />}
      <nav className={open ? 'open' : ''}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={inside(link.href) ? 'active' : ''}>
            {link.label}
          </Link>
        ))}
      </nav>
      <ThemeToggle initial={mode} />
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
        <Icon name={open ? 'close' : 'menu'} size={20} />
      </button>
    </header>
  );
}
