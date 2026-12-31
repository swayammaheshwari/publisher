import { getSection, getSectionNames } from '../../../lib/content';

export const dynamic = 'force-dynamic';

export function GET() {
  const documents = getSectionNames().flatMap((name) => {
    const section = getSection(name);
    return section.items.flatMap((item) => {
      const entry = {
        id: item.url,
        url: item.url,
        title: item.title,
        description: item.description,
        section: section.title,
        text: `${item.description} ${item.tags.join(' ')} ${item.text}`,
      };
      if (item.kind === 'operation') {
        entry.method = item.method;
        entry.description = item.path;
      }
      const operations = (item.operations ?? []).map((operation) => ({
        id: operation.url,
        url: operation.url,
        title: operation.title,
        method: operation.method,
        description: operation.path,
        section: item.title,
        text: `${operation.method} ${operation.path} ${operation.description} ${operation.tag}`,
      }));
      return [entry, ...operations];
    });
  });

  return Response.json(documents);
}
