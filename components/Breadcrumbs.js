import Link from 'next/link';

// The small line above a title, like "API REFERENCE / SMS".
export default function Breadcrumbs({ crumbs }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {crumbs.map((crumb) => (
        <span key={crumb.title}>
          {crumb.url ? <Link href={crumb.url}>{crumb.title}</Link> : crumb.title}
        </span>
      ))}
    </nav>
  );
}
