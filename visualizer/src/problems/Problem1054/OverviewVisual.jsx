export default function OverviewVisual() {
  return (
    <div className="ov-1054" role="img" aria-label="Barcodes placed one by one; the most frequent remaining code is chosen, avoiding the code just placed">
      <style>{`
        .ov-1054 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1054 .pl { animation: ov1054-p 4s steps(4, end) infinite; }
        .ov-1054 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1054-p { 0% { opacity: 0.2; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1054 .pl { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 1, 2, 1].map((b, i) => <g key={i} className="pl" style={{ animationDelay: i * 0.2 + 's' }}><rect x={14 + i * 52} y="30" width="42" height="30" rx="5" fill={b === 1 ? 'var(--primary)' : '#b45309'} /><text x={35 + i * 52} y="50" textAnchor="middle" fontSize="12" fill="#fff">{b === 1 ? 'X' : 'Y'}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">no two neighbours are equal</text>
      </svg>
      <p className="cap">Always place the most common remaining code, unless it matches the last one placed; then take the next most common.</p>
    </div>
  );
}
