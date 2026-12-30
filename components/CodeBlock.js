// Code with line numbers and light colouring for JSON, shell and common languages.
const TOKEN =
  /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'?)|((?<=\s|^)--[a-z][\w-]*)|(\b\d+(?:\.\d+)?\b)|(\b(?:true|false|null|True|False|None|const|await|import|from)\b)|(\b(?:curl|fetch|axios|requests|print|echo|console)\b)/g;

const NAMES = ['string', 'flag', 'number', 'keyword', 'call'];

function colour(line) {
  const parts = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const group = match.slice(1).findIndex((value) => value !== undefined);
    let name = NAMES[group];
    // A quoted word followed by ":" is a key.
    if (name === 'string' && /^\s*:/.test(line.slice(match.index + match[0].length))) name = 'key';
    parts.push(line.slice(last, match.index));
    parts.push(
      <span key={match.index} className={`tok-${name}`}>
        {match[0]}
      </span>
    );
    last = match.index + match[0].length;
  }
  parts.push(line.slice(last));
  return parts;
}

export default function CodeBlock({ code }) {
  return (
    <pre className="code">
      {code.split('\n').map((line, index) => (
        <div className="code-line" key={index}>
          {colour(line)}
        </div>
      ))}
    </pre>
  );
}
