// A post's cover: the "cover" image from front matter, or artwork drawn in the site colour.
const SHAPES = [
  <g key="rings">
    {[40, 75, 110, 145, 180].map((r) => (
      <circle key={r} cx="310" cy="40" r={r} />
    ))}
  </g>,
  <g key="waves">
    {[40, 75, 110, 145, 180].map((y) => (
      <path key={y} d={`M-10 ${y} C 90 ${y - 60}, 180 ${y + 60}, 260 ${y} S 380 ${y - 30}, 410 ${y}`} />
    ))}
  </g>,
  <g key="blocks">
    {[0, 1, 2, 3, 4].map((n) => (
      <rect key={n} x={170 + n * 34} y={150 - n * 28} width="120" height="120" rx="22" />
    ))}
  </g>,
  <g key="lines">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
      <path key={n} d={`M${60 + n * 48} -10 L${n * 48 - 70} 230`} />
    ))}
    <circle cx="300" cy="120" r="56" />
  </g>,
];

export default function Cover({ post }) {
  if (post.cover) {
    return (
      <span className="cover">
        <img src={asset(post.cover)} alt="" />
      </span>
    );
  }
  return (
    <span className={`cover art art-${post.art % 3}`}>
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {SHAPES[post.art % SHAPES.length]}
      </svg>
      <span className="cover-label">{post.category}</span>
    </span>
  );
}
