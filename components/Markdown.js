import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { asset } from '../lib/asset';

// Turns links between files (./other.md, ../api.yaml) into page addresses.
function toPageUrl(href, base) {
  const match = !/^([a-z]+:|\/|#)/i.test(href) && href.match(/^([^#?]+)\.(?:md|ya?ml|json)(#.*)?$/);
  if (!match) return href;
  const { pathname } = new URL(match[1], `http://site${base}/`);
  return `${pathname.replace(/\/index$/, '')}${match[2] ?? ''}`;
}

// "base" is the address of the folder the file is in.
export default function Markdown({ children, base = '' }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, rehypeHighlight]}
        components={{
          img({ node, src, alt = '', ...props }) {
            return <img src={asset(src)} alt={alt} {...props} />;
          },
          a({ node, href = '', ...props }) {
            const url = toPageUrl(href, base);
            return url.startsWith('/') ? <Link href={url} {...props} /> : <a href={url} {...props} />;
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
