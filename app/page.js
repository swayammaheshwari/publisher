import Link from 'next/link';
import { getSection, getSiteConfig, toPost } from '../lib/content';
import PostCard from '../components/PostCard';
import Icon from '../components/Icon';
import ItemCard from '../components/ItemCard';
import SearchButton from '../components/SearchButton';

export default function Home() {
  const { site, search, landing } = getSiteConfig();
  const sections = landing.map((entry) => {
    const section = getSection(entry.folder);
    return { ...section, title: entry.title ?? section.title, limit: entry.limit ?? 3 };
  });

  return (
    <main>
      <section className="hero">
        <h1>{site.tagline || site.name}</h1>
        {site.description && <p>{site.description}</p>}
        {search.enabled && <SearchButton placeholder={search.placeholder} large />}
      </section>

      <div className="container">
        <div className="tiles">
          {sections.map((section) => (
            <Link className="tile" key={section.name} href={section.url}>
              <span className="tile-icon">
                <Icon name={section.icon} size={20} />
              </span>
              <span>
                <strong>{section.title}</strong>
                <small>{section.description}</small>
              </span>
            </Link>
          ))}
        </div>

        {sections.filter((section) => section.items.length).map((section) => (
          <section className="listing" key={section.name}>
            <div className="listing-head">
              <div>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>
              <Link className="view-all" href={section.url}>
                View all →
              </Link>
            </div>
            <div className="grid">
              {(section.layout === 'api' ? section.tree : section.items).slice(0, section.limit).map((item) =>
                section.layout === 'blog' && item.kind === 'page' ? (
                  <PostCard key={item.url} post={toPost(item)} />
                ) : (
                  <ItemCard key={item.url} item={item} />
                )
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
