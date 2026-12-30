import Link from 'next/link';

export default function PageNav({ previous, next }) {
  return (
    <nav className="page-nav">
      {previous && (
        <Link href={previous.url}>
          <small>← Previous</small>
          {previous.title}
        </Link>
      )}
      {next && (
        <Link href={next.url} className="next">
          <small>Next →</small>
          {next.title}
        </Link>
      )}
    </nav>
  );
}
