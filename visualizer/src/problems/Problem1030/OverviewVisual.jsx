export default function OverviewVisual() {
  return (
    <div className="ov-1030" role="img" aria-label="A grid of cells expanding outward in rings of equal distance from a chosen centre">
      <style>{`
        .ov-1030 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1030 .ring { animation: ov1030-r 4s ease-in-out infinite; }
        .ov-1030 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1030-r { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1030 .ring { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => {
          const d = Math.abs(r - 2) + Math.abs(c - 2);
          return <rect key={r + '' + c} className="ring" style={{ animationDelay: d * 0.4 + 's' }} x={18 + c * 42} y={4 + r * 22} width="36" height="18" rx="3" fill={d === 0 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />;
        }))}
        <text x="120" y="118" textAnchor="middle" fontSize="11" fill="var(--text-dim)">rings grow by Manhattan distance</text>
      </svg>
      <p className="cap">Sort cells by their distance from the centre; a bucket per distance gives the order without comparisons.</p>
    </div>
  );
}
