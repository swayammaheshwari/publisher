import Link from 'next/link';
import Icon from './Icon';

export default function Breadcrumbs({ crumbs, current }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {crumbs.map((crumb) => (
        <span key={crumb.title}>
          {crumb.url ? <Link href={crumb.url}>{crumb.title}</Link> : crumb.title}
          <Icon name="chevron" size={12} />
        </span>
      ))}
      <b>{current}</b>
    </nav>
  );
}
