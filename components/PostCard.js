import Link from 'next/link';
import Cover from './Cover';

export function Byline({ post }) {
  return (
    <span className="byline">
      <span className="author-avatar">{post.author.charAt(0)}</span>
      <span>
        <strong>{post.author}</strong>
        <small>{[post.dateLabel, `${post.minutes} min read`].filter(Boolean).join(' · ')}</small>
      </span>
    </span>
  );
}

export default function PostCard({ post, featured = false }) {
  return (
    <Link className={`post-card ${featured ? 'featured' : ''}`} href={post.url}>
      <Cover post={post} />
      <span className="post-body">
        <span className="post-category">
          {featured && <b>Featured</b>}
          {post.category}
        </span>
        <span className="post-title">{post.title}</span>
        <span className="post-excerpt">{post.description}</span>
        <Byline post={post} />
      </span>
    </Link>
  );
}
