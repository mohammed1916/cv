export default function OverviewVisual() {
  return (
    <div className="ov-955" role="img" aria-label="A grid of strings; columns are deleted whenever a column would break the order of rows not yet separated">
      <style>{`
        .ov-955 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-955 .bad { animation: ov955-b 4s ease-in-out infinite; }
        .ov-955 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov955-b { 0%, 40% { opacity: 1; } 60%, 100% { opacity: 0.15; } }
        @media (prefers-reduced-motion: reduce) { .ov-955 .bad { animation: none; opacity: 0.15; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['c', 'b', 'a'], ['d', 'a', 'b'], ['e', 'f', 'c']].map((row, r) => row.map((ch, c) => (
          <text key={r + '' + c} className={c === 1 ? 'bad' : ''} x={40 + c * 60} y={30 + r * 24} textAnchor="middle" fontSize="13" fill="var(--text)">{ch}</text>
        )))}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">faded column = deleted (it breaks row order)</text>
      </svg>
      <p className="cap">Scan columns left to right and keep only those that keep every row in order where earlier columns did not settle it.</p>
    </div>
  );
}
