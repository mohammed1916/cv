export default function OverviewVisual() {
  return (
    <div className="ov-931" role="img" aria-label="A grid where each cell adds its cheapest neighbour above, filling downward row by row to the best total">
      <style>{`
        .ov-931 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-931 .row { animation: ov931-row 4.5s ease-in-out infinite; }
        .ov-931 .r2 { animation-delay: 1.2s; } .ov-931 .r3 { animation-delay: 2.4s; }
        .ov-931 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov931-row { 0%, 10% { opacity: 0.25; } 30%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-931 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[[2, 1, 3], [4, 2, 1], [1, 5, 2]].map((row, r) => (
          <g key={r} className={'row' + (r ? ' r' + (r + 1) : '')}>
            {row.map((v, c) => <g key={c}><rect x={30 + c * 60} y={10 + r * 36} width="48" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={54 + c * 60} y={29 + r * 36} textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
          </g>
        ))}
        <path d="M 54 66 L 54 80" stroke="var(--primary)" strokeWidth="2" />
        <text x="120" y="114" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each cell adds the min of the three cells above</text>
      </svg>
      <p className="cap">Walk down the rows; each cell takes its cheapest allowed neighbour above and adds its own value.</p>
    </div>
  );
}
