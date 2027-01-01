// Files in public/ need the site's sub-path in front, as on GitHub Pages.
// Next adds it to links by itself, but not to images or plain <a> tags.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const asset = (src) => (src?.startsWith('/') && !src.startsWith('//') ? `${BASE}${src}` : src);
