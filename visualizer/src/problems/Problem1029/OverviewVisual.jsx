export default function OverviewVisual() {
  return (
    <div className="ov-1029" role="img" aria-label="People sorted by how much more one city costs; the cheapest switches fill each side until exactly half go to each city">
      <style>{`
        .ov-1029 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1029 .move { animation: ov1029-m 4.5s ease-in-out infinite; }
        .ov-1029 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1029-m { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-40px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1029 .move { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[-30, -10, 5, 20, 40, 60].map((d, i) => <g key={i} className={i === 4 ? 'move' : ''}><rect x={14 + i * 42} y="30" width="34" height="26" rx="5" fill={d < 0 ? 'var(--primary)' : '#b45309'} opacity="0.85" /><text x={31 + i * 42} y="48" textAnchor="middle" fontSize="10" fill="#fff">{d}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">blue sends to city A, amber to city B: half each</text>
      </svg>
      <p className="cap">Sort by cost difference; send the first half to city A. The total is the sum of the chosen costs.</p>
    </div>
  );
}
