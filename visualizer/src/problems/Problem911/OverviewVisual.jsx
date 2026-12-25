export default function OverviewVisual() {
  return (
    <div className="ov-911" role="img" aria-label="Votes arrive over time; the leader after each vote is recorded, then a query for a time finds the latest leader by binary search">
      <style>{`
        .ov-911 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-911 .q { animation: ov911-q 4s ease-in-out infinite; }
        .ov-911 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov911-q { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(150px); } }
        @media (prefers-reduced-motion: reduce) { .ov-911 .q { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="14" y1="60" x2="266" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[10, 40, 90, 150, 210].map((t, i) => (
          <g key={i}>
            <circle cx={14 + i * 60} cy="60" r="6" fill="var(--primary)" />
            <text x={14 + i * 60} y="82" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{'L' + (i % 2 ? 'B' : 'A')}</text>
          </g>
        ))}
        <rect className="q" x="10" y="20" width="12" height="28" rx="3" fill="#b45309" />
        <text x="140" y="24" textAnchor="middle" fontSize="11" fill="var(--text-dim)">query time → latest leader before it</text>
      </svg>
      <p className="cap">Precompute the leader after each vote, then binary search the timeline for the last vote at or before the query time.</p>
    </div>
  );
}
