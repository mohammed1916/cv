export default function OverviewVisual() {
  return (
    <div className="ov-1006" role="img" aria-label="A descending run of numbers with operators cycling through multiply, divide, add and subtract, folded left to right on a stack">
      <style>{`
        .ov-1006 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1006 .op { animation: ov1006-o 4s steps(4, end) infinite; }
        .ov-1006 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1006-o { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1006 .op { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[10, 9, 8, 7, 6].map((n, i) => <text key={i} x={18 + i * 48} y="44" fontSize="14" fill="var(--text)">{n}</text>)}
        {['×', '÷', '+', '−'].map((o, i) => <text key={o} className="op" x={38 + i * 48} y="66" fontSize="14" fill="var(--primary)">{o}</text>)}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the first term is multiplied; later ones fold into the stack</text>
      </svg>
      <p className="cap">Apply × and ÷ eagerly within each group; add or subtract the resulting term onto the running total.</p>
    </div>
  );
}
