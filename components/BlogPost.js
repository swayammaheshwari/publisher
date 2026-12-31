import Link from 'next/link';
import Cover from './Cover';
import Markdown from './Markdown';
import PostCard, { Byline } from './PostCard';
import { Contents, CopyLink, ReadingProgress } from './ReadingTools';

export default function BlogPost({ section, post, body, dir, headings, related }) {
  return (
    <main className="blog-article">
      <ReadingProgress key={post.url} />

      <header className="post-head">
        <nav className="post-path" aria-label="Breadcrumb">
          <Link href={section.url}>{section.title}</Link>
          <span>/</span>
          {post.category}
        </nav>
        <h1>{post.title}</h1>
        {post.description && <p>{post.description}</p>}
        <div className="post-meta">
          <Byline post={post} />
          <CopyLink />
        </div>
      </header>

      <div className="post-cover">
        <Cover post={post} />
      </div>

      <div className="post-layout">
        <article className="post-content">
          <Markdown base={dir}>{body}</Markdown>
          {post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          )}
        </article>
        <aside className="post-side">
          <Contents key={post.url} headings={headings} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="related">
          <div className="related-head">
            <h2>Keep reading</h2>
            <Link href={section.url}>All posts →</Link>
          </div>
          <div className="post-grid">
            {related.map((entry) => (
              <PostCard key={entry.url} post={entry} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
