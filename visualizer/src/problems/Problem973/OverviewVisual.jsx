export default function OverviewVisual() {
  return (
    <div className="ov-973" role="img" aria-label="Points around the origin with a circle that shrinks until only the k nearest remain inside">
      <style>{`
        .ov-973 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-973 .shrink { transform-origin: 120px 60px; animation: ov973-s 5s ease-in-out infinite; }
        .ov-973 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov973-s { 0%, 100% { transform: scale(1.2); } 50% { transform: scale(0.6); } }
        @media (prefers-reduced-motion: reduce) { .ov-973 .shrink { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <circle className="shrink" cx="120" cy="60" r="44" fill="none" stroke="var(--primary)" strokeDasharray="4 3" />
        <line x1="20" y1="60" x2="220" y2="60" stroke="var(--border)" /><line x1="120" y1="8" x2="120" y2="112" stroke="var(--border)" />
        {[[140, 40], [96, 70], [170, 80], [60, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={i < 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />)}
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the k nearest fall inside the circle</text>
      </svg>
      <p className="cap">Compare squared distances, keep the k closest, and let the boundary shrink as better points are found.</p>
    </div>
  );
}
