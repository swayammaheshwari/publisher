import Link from 'next/link';
import AskSearch from './AskSearch';
import HelpFooter from './HelpFooter';
import Icon from './Icon';

const SHOWN = 3;

// An optional card under the question box, set by "banner" in main.json.
function Banner({ title, text, href, button }) {
  return (
    <Link className="help-banner" href={href}>
      <span>
        <strong>{title}</strong>
        <em>{text}</em>
      </span>
      <b>
        {button} <Icon name="arrow" size={14} />
      </b>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        {[40, 80, 120, 160, 200].map((radius) => (
          <circle key={radius} cx="270" cy="180" r={radius} />
        ))}
        {[
          [152, 148], [190, 96], [262, 62], [222, 140], [304, 104], [120, 62], [238, 22],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" rx="2" />
        ))}
      </svg>
    </Link>
  );
}

// A help centre's front page: a question box, then each topic with its first articles.
export default function HelpHome({ section, heading, search, name, links }) {
  const { banner, footer, support } = section.config;
  // The biggest topics come first.
  const topics = section.tree
    .filter((node) => node.children)
    .sort((a, b) => b.children.length - a.children.length);
  const single = section.tree.filter((node) => !node.children);

  return (
    <div className="help-home">
      <h1>{heading}</h1>
      {search && <AskSearch />}
      {banner && <Banner {...banner} />}

      <h2 className="help-browse">Browse by topic</h2>
      <div className="topic-grid">
        {topics.map((topic) => (
          <section key={topic.url}>
            <h3>
              <Link href={topic.url}>{topic.title}</Link>
            </h3>
            {topic.children.slice(0, SHOWN).map((article) => (
              <Link key={article.url} href={article.url}>
                {article.title}
              </Link>
            ))}
            {topic.children.length > SHOWN && (
              <Link className="more" href={topic.url}>
                View all {topic.children.length} →
              </Link>
            )}
          </section>
        ))}
      </div>

      {single.length > 0 && (
        <>
          <h2 className="help-browse">More articles</h2>
          <div className="topic-grid singles">
            {single.map((article) => (
              <section key={article.url}>
                <Link href={article.url}>{article.title}</Link>
              </section>
            ))}
          </div>
        </>
      )}

      <HelpFooter name={name} links={footer ?? links} support={support} />
    </div>
  );
}
