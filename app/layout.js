import { Inter } from 'next/font/google';
import 'highlight.js/styles/github-dark.css';
import './globals.css';
import { getSiteConfig } from '../lib/content';
import { asset } from '../lib/asset';
import Navbar from '../components/Navbar';
import SearchModal from '../components/SearchModal';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Applies the visitor's saved theme before the page is drawn.
const SAVED_THEME = `var m=document.cookie.match(/(?:^|; )theme=(light|dark)/);if(m)document.documentElement.dataset.theme=m[1]`;

export function generateMetadata() {
  const { site } = getSiteConfig();
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    ...(site.favicon && { icons: { icon: asset(site.favicon) } }),
  };
}

export default function RootLayout({ children }) {
  const { site, theme, navbar, actions, search } = getSiteConfig();
  return (
    <html
      lang="en"
      className={inter.variable}
      data-theme={theme.mode}
      suppressHydrationWarning
      style={{ '--accent': theme.accent }}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: SAVED_THEME }} />
        <Navbar
          name={site.name}
          logo={site.logo}
          logoLight={site.logoLight}
          tabs={navbar}
          actions={actions}
          search={search}
          mode={theme.mode}
        />
        {children}
        {search.enabled && <SearchModal placeholder={search.placeholder} />}
      </body>
    </html>
  );
}
