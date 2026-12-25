export default function OverviewVisual() {
  return (
    <div className="ov-1057" role="img" aria-label="Workers and bikes on a grid; each worker is paired with the closest free bike by Manhattan distance, shortest pairs first">
      <style>{`
        .ov-1057 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1057 .link { animation: ov1057-l 4s ease-in-out infinite; }
        .ov-1057 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1057-l { 0%, 100% { stroke-opacity: 0.2; } 50% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1057 .link { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <circle cx="50" cy="30" r="9" fill="var(--primary)" /><circle cx="50" cy="80" r="9" fill="var(--primary)" />
        <rect x="170" y="22" width="16" height="16" fill="#b45309" /><rect x="180" y="72" width="16" height="16" fill="#b45309" />
        <line className="link" x1="59" y1="30" x2="170" y2="30" stroke="var(--primary)" strokeWidth="2" />
        <line className="link" x1="59" y1="80" x2="180" y2="80" stroke="var(--primary)" strokeWidth="2" />
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">shortest Manhattan pairs first</text>
      </svg>
      <p className="cap">Sort all worker-bike distances; take the closest free pair, skipping anyone already assigned.</p>
    </div>
  );
}
