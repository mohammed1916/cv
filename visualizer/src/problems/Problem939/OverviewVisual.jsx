export default function OverviewVisual() {
  return (
    <div className="ov-939" role="img" aria-label="Points on a grid: each pair of points is a diagonal, and the two missing corners are looked up to close a rectangle">
      <style>{`
        .ov-939 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-939 .diag { animation: ov939-d 4s ease-in-out infinite; }
        .ov-939 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov939-d { 0%, 100% { stroke-opacity: 0.2; } 50% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-939 .diag { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <rect x="50" y="20" width="140" height="80" fill="none" stroke="var(--border)" strokeDasharray="4 3" />
        <line className="diag" x1="50" y1="100" x2="190" y2="20" stroke="var(--primary)" strokeWidth="2.5" />
        {[[50, 100], [190, 20], [50, 20], [190, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i < 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />)}
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">look up the two other corners in a set</text>
      </svg>
      <p className="cap">Every pair of points could be a diagonal. Check whether the other two corners are present.</p>
    </div>
  );
}
