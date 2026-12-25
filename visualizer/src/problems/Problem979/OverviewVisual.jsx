export default function OverviewVisual() {
  return (
    <div className="ov-979" role="img" aria-label="A tree with coins on nodes; each edge carries the surplus or deficit of coins below it, and the moves are the sum of those amounts">
      <style>{`
        .ov-979 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-979 .flow { stroke-dasharray: 6 4; animation: ov979-f 2s linear infinite; }
        .ov-979 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov979-f { to { stroke-dashoffset: -20; } }
        @media (prefers-reduced-motion: reduce) { .ov-979 .flow { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line className="flow" x1="120" y1="20" x2="70" y2="60" stroke="var(--primary)" strokeWidth="2" /><line className="flow" x1="120" y1="20" x2="170" y2="60" stroke="#b45309" strokeWidth="2" />
        <circle cx="120" cy="20" r="12" fill="var(--surface2)" stroke="var(--border)" /><circle cx="70" cy="60" r="12" fill="var(--surface2)" stroke="var(--border)" /><circle cx="170" cy="60" r="12" fill="var(--surface2)" stroke="var(--border)" />
        <text x="120" y="25" textAnchor="middle" fontSize="11" fill="var(--text)">3</text><text x="70" y="65" textAnchor="middle" fontSize="11" fill="var(--text)">0</text><text x="170" y="65" textAnchor="middle" fontSize="11" fill="var(--text)">0</text>
        <text x="120" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each edge moves coins toward balance</text>
      </svg>
      <p className="cap">Work bottom-up: each edge's moves equal the absolute surplus of its subtree. Sum them.</p>
    </div>
  );
}
