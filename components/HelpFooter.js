import { asset } from '../lib/asset';
import Icon from './Icon';

// The quiet end of every help page, and the floating support button.
export default function HelpFooter({ name, links = [], support }) {
  return (
    <>
      <footer className="help-footer">
        <span>© {name}</span>
        {links.map((link) => (
          <a key={link.label} href={asset(link.href)} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ))}
      </footer>
      {support && (
        <a className="help-support" href={asset(support.href)} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={16} /> {support.label}
        </a>
      )}
    </>
  );
}
