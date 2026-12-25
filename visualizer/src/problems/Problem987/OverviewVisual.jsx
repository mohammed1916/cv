export default function OverviewVisual() {
  return (
    <div className="ov-987" role="img" aria-label="A tree with nodes assigned columns left and right; values are read column by column from left to right and top to bottom">
      <style>{`
        .ov-987 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-987 .col { animation: ov987-c 4s steps(3, end) infinite; }
        .ov-987 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov987-c { 0% { transform: translateX(0); } 100% { transform: translateX(80px); } }
        @media (prefers-reduced-motion: reduce) { .ov-987 .col { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[-1, 'L'], [0, 'C'], [1, 'R']].map(([c, n], i) => <g key={n}><text x={60 + i * 80} y="14" textAnchor="middle" fontSize="11" fill="var(--text-dim)">col {c}</text><rect className={i === 0 ? 'col' : ''} x={44 + i * 80} y="24" width="32" height="70" rx="5" fill="var(--surface2)" stroke="var(--border)" /></g>)}
        <text x="60" y="60" textAnchor="middle" fontSize="12" fill="var(--text)">9</text><text x="140" y="46" textAnchor="middle" fontSize="12" fill="var(--text)">3</text><text x="140" y="80" textAnchor="middle" fontSize="12" fill="var(--text)">15</text><text x="220" y="62" textAnchor="middle" fontSize="12" fill="var(--text)">7</text>
      </svg>
      <p className="cap">Assign each node a column (left minus one, right plus one) and a row, then collect columns in order.</p>
    </div>
  );
}
