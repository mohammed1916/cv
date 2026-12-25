export default function OverviewVisual() {
  return (
    <div className="ov-1007" role="img" aria-label="Two rows of dominoes; each candidate value is tested by counting the rotations needed to make a row show it">
      <style>{`
        .ov-1007 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1007 .rot { transform-origin: center; animation: ov1007-r 4s ease-in-out infinite; }
        .ov-1007 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1007-r { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(180deg); } }
        @media (prefers-reduced-motion: reduce) { .ov-1007 .rot { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[2, 4], [4, 4], [4, 1]].map(([a, b], i) => <g key={i} className="rot" style={{ transformOrigin: (40 + i * 60) + 'px 40px', animationDelay: i * 0.3 + 's' }}><rect x={20 + i * 60} y="20" width="40" height="40" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={32 + i * 60} y="46" fontSize="13" fill="var(--text)">{a}</text><text x={48 + i * 60} y="46" fontSize="13" fill="var(--text)">{b}</text></g>)}
        <text x="140" y="96" textAnchor="middle" fontSize="11" fill="var(--text-dim)">test value 4: count the rotations needed per domino</text>
      </svg>
      <p className="cap">Try only the values on the first domino. For each, count how many dominoes need a turn to show it on top.</p>
    </div>
  );
}
