export default function OverviewVisual() {
  return (
    <div className="ov-1037" role="img" aria-label="Three points joined; the two edge slopes are compared, and equal slopes mean the points sit on one line">
      <style>{`
        .ov-1037 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1037 .edge { animation: ov1037-e 4s ease-in-out infinite; }
        .ov-1037 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1037-e { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1037 .edge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line className="edge" x1="40" y1="90" x2="120" y2="30" stroke="var(--primary)" strokeWidth="2" />
        <line x1="120" y1="30" x2="200" y2="90" stroke="var(--border)" strokeWidth="2" />
        <circle cx="40" cy="90" r="7" fill="var(--primary)" /><circle cx="120" cy="30" r="7" fill="var(--primary)" /><circle cx="200" cy="90" r="7" fill="var(--primary)" />
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">equal slopes mean a straight line: invalid</text>
      </svg>
      <p className="cap">Compare the cross product of the two edges; zero means collinear, so the points are not a boomerang.</p>
    </div>
  );
}
