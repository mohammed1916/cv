export default function OverviewVisual() {
  return (
    <div className="ov-960" role="img" aria-label="A list of strings; columns are kept only if they keep every row in order, and the longest set of kept columns is chosen">
      <style>{`
        .ov-960 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-960 .keep { animation: ov960-k 4.5s ease-in-out infinite; }
        .ov-960 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov960-k { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-960 .keep { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['a', 'z', 'b'], ['a', 'c', 'b'], ['a', 'b', 'd']].map((row, r) => row.map((ch, c) => <text key={r + '' + c} className={c !== 1 ? 'keep' : ''} x={50 + c * 80} y={30 + r * 24} textAnchor="middle" fontSize="13" fill="var(--text)">{ch}</text>))}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">keep the longest set of sorted columns</text>
      </svg>
      <p className="cap">Find the largest set of columns that every row reads in sorted order, by extending chains of compatible columns.</p>
    </div>
  );
}
