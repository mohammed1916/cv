export default function OverviewVisual() {
  return (
    <div className="ov-938" role="img" aria-label="A search tree where nodes inside the range are highlighted and branches that cannot hold values in range are greyed out">
      <style>{`
        .ov-938 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-938 .in { animation: ov938-in 4s ease-in-out infinite; }
        .ov-938 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov938-in { 0%, 100% { fill: var(--surface2); } 50%, 90% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-938 .in { animation: none; fill: var(--primary); } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="140" y1="20" x2="80" y2="50" stroke="var(--border)" strokeWidth="2" /><line x1="140" y1="20" x2="200" y2="50" stroke="var(--border)" strokeWidth="2" />
        <line x1="80" y1="50" x2="50" y2="90" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 3" /><line x1="200" y1="50" x2="230" y2="90" stroke="var(--border)" strokeWidth="2" />
        <circle className="in" cx="140" cy="20" r="12" stroke="var(--border)" /><circle className="in" cx="80" cy="50" r="12" stroke="var(--border)" />
        <circle cx="200" cy="50" r="12" fill="var(--surface2)" stroke="var(--border)" opacity="0.4" />
        <circle cx="50" cy="90" r="12" fill="var(--surface2)" stroke="var(--border)" opacity="0.3" /><circle cx="230" cy="90" r="12" fill="var(--surface2)" stroke="var(--border)" opacity="0.3" />
        <text x="140" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">skip subtrees that cannot be in range</text>
      </svg>
      <p className="cap">Left branches are skipped when the node is below the low end; right branches when it is above the high end.</p>
    </div>
  );
}
