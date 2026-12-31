// Builds request examples for an endpoint. Safe to use in the browser.
export const LANGUAGES = [
  { id: 'curl', label: 'cURL' },
  { id: 'python', label: 'Python' },
  { id: 'js', label: 'JavaScript' },
  { id: 'node', label: 'Node' },
  { id: 'php', label: 'PHP' },
];

export function stringify(value) {
  return typeof value === 'string' ? value : JSON.stringify(value, null, 2);
}

// The request for an endpoint. Secrets are shown as placeholders.
export function toRequest(operation) {
  const secret = (p) => `${p.prefix ?? ''}${p.placeholder}`;
  const valueOf = (p) => (p.secret ? secret(p) : p.value || `<${p.name}>`);
  const inPlace = (location) => operation.parameters.filter((p) => p.in === location);

  let route = operation.path;
  for (const p of inPlace('path')) {
    route = route.replace(`{${p.name}}`, p.value ? encodeURIComponent(p.value) : `{${p.name}}`);
  }
  // When a file marks no query parameter as required, show them all.
  const all = inPlace('query');
  const needed = all.filter((p) => p.required || p.value);
  const query = (needed.length ? needed : all).map((p) => `${p.name}=${valueOf(p)}`);

  return {
    method: operation.method,
    url: `${operation.server}${route}${query.length ? `?${query.join('&')}` : ''}`,
    headers: inPlace('header')
      .filter((p) => p.required || p.value || p.secret)
      .map((p) => [p.name, valueOf(p)]),
    body: operation.body?.example ?? null,
    contentType: operation.body?.contentType ?? '',
  };
}

const shell = (text) => String(text).replace(/'/g, `'\\''`);
const php = (text) => `'${String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const indent = (text, spaces) => text.replace(/\n/g, `\n${' '.repeat(spaces)}`);

function encodeBody({ body, contentType }) {
  if (contentType.includes('x-www-form-urlencoded') && typeof body === 'object') {
    return new URLSearchParams(body).toString();
  }
  return stringify(body);
}

const builders = {
  curl(request) {
    const lines = [`curl --request ${request.method}`, `--url '${shell(request.url)}'`];
    const multipart = request.contentType.includes('multipart');
    for (const [name, value] of request.headers) {
      if (multipart && name.toLowerCase() === 'content-type') continue;
      lines.push(`--header '${shell(`${name}: ${value}`)}'`);
    }
    if (request.body !== null) {
      if (multipart) {
        for (const [key, value] of Object.entries(request.body)) {
          lines.push(`--form '${shell(`${key}=${stringify(value)}`)}'`);
        }
      } else {
        lines.push(`--data '${shell(encodeBody(request))}'`);
      }
    }
    return lines.join(' \\\n  ');
  },

  js(request) {
    const headers = indent(JSON.stringify(Object.fromEntries(request.headers), null, 2), 2);
    let body = '';
    if (request.body !== null) {
      body = request.contentType.includes('json')
        ? `,\n  body: JSON.stringify(${indent(JSON.stringify(request.body, null, 2), 2)})`
        : `,\n  body: ${JSON.stringify(encodeBody(request))}`;
    }
    return `const response = await fetch(${JSON.stringify(request.url)}, {
  method: '${request.method}',
  headers: ${headers}${body}
});

const data = await response.json();
console.log(data);`;
  },

  node(request) {
    const headers = indent(JSON.stringify(Object.fromEntries(request.headers), null, 2), 2);
    let data = '';
    if (request.body !== null) {
      const value = request.contentType.includes('x-www-form-urlencoded')
        ? JSON.stringify(encodeBody(request))
        : indent(JSON.stringify(request.body, null, 2), 2);
      data = `,\n  data: ${value}`;
    }
    return `import axios from 'axios';

const { data } = await axios({
  method: '${request.method}',
  url: ${JSON.stringify(request.url)},
  headers: ${headers}${data}
});

console.log(data);`;
  },

  python(request) {
    const json = request.body !== null && request.contentType.includes('json');
    const literal = (value) =>
      JSON.stringify(value, null, 2)
        .replace(/(:\s|^\s*)true(,?)$/gm, '$1True$2')
        .replace(/(:\s|^\s*)false(,?)$/gm, '$1False$2')
        .replace(/(:\s|^\s*)null(,?)$/gm, '$1None$2');
    const payload =
      request.body === null
        ? ''
        : `payload = ${json ? literal(request.body) : JSON.stringify(encodeBody(request))}\n`;
    const argument = request.body === null ? '' : `,\n    ${json ? 'json' : 'data'}=payload`;

    return `import requests

url = ${JSON.stringify(request.url)}
headers = ${literal(Object.fromEntries(request.headers))}
${payload}
response = requests.request(
    "${request.method}",
    url,
    headers=headers${argument}
)

print(response.text)`;
  },

  php(request) {
    const headers = request.headers.map(([name, value]) => `    ${php(`${name}: ${value}`)},`);
    const body =
      request.body === null ? '' : `\n  CURLOPT_POSTFIELDS => ${php(encodeBody(request))},`;

    return `<?php

$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => ${php(request.url)},
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => '${request.method}',
  CURLOPT_HTTPHEADER => [
${headers.join('\n')}
  ],${body}
]);

echo curl_exec($curl);
curl_close($curl);`;
  },
};

export function snippet(language, operation) {
  return builders[language](toRequest(operation));
}

// A plain description of one endpoint, to paste into an AI assistant.
export function instructions(operation) {
  const parameters = operation.parameters
    .map((p) => `- ${p.name} (${p.in}, ${p.required ? 'required' : 'optional'}) ${p.description}`.trim())
    .join('\n');
  const responses = operation.responses
    .map((r) => `### ${r.status} ${r.description}\n${r.example === null ? '' : `\`\`\`json\n${stringify(r.example)}\n\`\`\``}`)
    .join('\n\n');

  return `# ${operation.title}

${operation.description}

${operation.method} ${operation.server}${operation.path}

## Parameters
${parameters || 'None'}

## Example request
\`\`\`bash
${snippet('curl', operation)}
\`\`\`

## Responses
${responses}
`;
}
