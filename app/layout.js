import { cookies } from 'next/headers';
import { Inter } from 'next/font/google';
import 'highlight.js/styles/github-dark.css';
import './globals.css';
import { getSiteConfig } from '../lib/content';
import Navbar from '../components/Navbar';
import SearchModal from '../components/SearchModal';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Read the folders on every request, so new files show up on refresh.
export const dynamic = 'force-dynamic';

export function generateMetadata() {
  const { site } = getSiteConfig();
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    ...(site.favicon && { icons: { icon: site.favicon } }),
  };
}

export default async function RootLayout({ children }) {
  const { site, theme, navbar, actions, search } = getSiteConfig();
  // The visitor's choice wins over the default in main.json.
  const saved = (await cookies()).get('theme')?.value;
  const mode = ['light', 'dark'].includes(saved) ? saved : theme.mode;

  return (
    <html
      lang="en"
      className={inter.variable}
      data-theme={mode}
      style={{ '--accent': theme.accent }}
    >
      <body>
        <Navbar
          name={site.name}
          logo={site.logo}
          logoLight={site.logoLight}
          tabs={navbar}
          actions={actions}
          search={search}
          mode={mode}
        />
        {children}
        {search.enabled && <SearchModal placeholder={search.placeholder} />}
      </body>
    </html>
  );
}
