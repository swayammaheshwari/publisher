import { getSiteConfig, toSidebar } from '../lib/content';
import Sidebar from './Sidebar';

// Sidebar plus content, used by docs and API sections.
export default function Shell({ section, children }) {
  const { search, sidebarLinks } = getSiteConfig();

  return (
    <div className="shell">
      <Sidebar
        key={section.name}
        title={section.title}
        url={section.layout === 'api' ? `${section.url}?all` : section.url}
        tree={toSidebar(section.tree)}
        links={sidebarLinks}
        search={search}
      />
      <main className="shell-main">{children}</main>
    </div>
  );
}
