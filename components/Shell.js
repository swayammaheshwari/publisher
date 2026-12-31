import { getSiteConfig, sidebarGroups } from '../lib/content';
import Sidebar from './Sidebar';

// Sidebar plus content, used by docs and API sections.
export default function Shell({ section, children }) {
  const { sidebarLinks } = getSiteConfig();

  return (
    <div className={`shell ${section.config.home === 'help' ? 'help-panel' : ''}`}>
      <Sidebar
        key={section.name}
        title={section.title}
        groups={sidebarGroups(section)}
        links={sidebarLinks}
      />
      <main className="shell-main">{children}</main>
    </div>
  );
}
