import { cookies } from 'next/headers';
import 'highlight.js/styles/github-dark.css';
import './globals.css';
import { getSection, getSiteConfig, getSectionNames } from '../lib/content';
import Navbar from '../components/Navbar';
import SearchModal from '../components/SearchModal';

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
  const { site, theme, navbar, search } = getSiteConfig();
  const sidebarPaths = getSectionNames()
    .filter((name) => ['docs', 'api'].includes(getSection(name).layout))
    .map((name) => `/${name}`);
  // The visitor's choice wins over the default in main.json.
  const saved = (await cookies()).get('theme')?.value;
  const mode = ['light', 'dark'].includes(saved) ? saved : theme.mode;

  return (
    <html lang="en" data-theme={mode} style={{ '--accent': theme.accent }}>
      <body>
        <Navbar
          name={site.name}
          logo={site.logo}
          links={navbar}
          search={search}
          sidebarPaths={sidebarPaths}
          mode={mode}
        />
        {children}
        {search.enabled && <SearchModal placeholder={search.placeholder} />}
      </body>
    </html>
  );
}
