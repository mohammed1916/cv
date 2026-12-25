export default function OverviewVisual() {
  return (
    <div className="ov-867" role="img" aria-label="A 2 by 3 grid turns into a 3 by 2 grid, with each cell moving to its mirrored position">
      <style>{`
        .ov-867 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-867 .before { animation: ov867-a 5s ease-in-out infinite; }
        .ov-867 .after { animation: ov867-b 5s ease-in-out infinite; }
        .ov-867 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov867-a { 0%, 35% { opacity: 1; } 55%, 100% { opacity: 0; } }
        @keyframes ov867-b { 0%, 50% { opacity: 0; } 70%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-867 .before { animation: none; opacity: 1; } .ov-867 .after { animation: none; opacity: 0; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <g className="before">
          {[0, 1].map(r => [0, 1, 2].map(c => (
            <rect key={'a' + r + c} x={30 + c * 40} y={30 + r * 36} width="34" height="30" rx="4" fill="var(--surface2)" stroke="var(--border)" />
          )))}
          <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">2 rows by 3 columns</text>
        </g>
        <g className="after">
          {[0, 1, 2].map(r => [0, 1].map(c => (
            <rect key={'b' + r + c} x={60 + c * 40} y={14 + r * 30} width="34" height="26" rx="4" fill="var(--primary)" stroke="var(--border)" />
          )))}
          <text x="120" y="112" textAnchor="middle" fontSize="11" fill="var(--text-dim)">3 rows by 2 columns</text>
        </g>
      </svg>
      <p className="cap">Row i, column j moves to row j, column i. The shape flips from rows-by-columns to columns-by-rows.</p>
    </div>
  );
}
