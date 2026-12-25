export default function OverviewVisual() {
  return (
    <div className="ov-981" role="img" aria-label="A map of times and values; each lookup returns the most recent value at or before the requested time">
      <style>{`
        .ov-981 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-981 .pick { animation: ov981-p 4s ease-in-out infinite; }
        .ov-981 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov981-p { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-981 .pick { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="14" y1="60" x2="266" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[[30, 'v1'], [90, 'v2'], [170, 'v3']].map(([x, v]) => <g key={v}><circle cx={x} cy="60" r="6" fill="var(--primary)" /><text x={x} y="48" textAnchor="middle" fontSize="10" fill="var(--text)">{v}</text></g>)}
        <rect className="pick" x="20" y="20" width="10" height="32" rx="3" fill="#b45309" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">binary search: latest time at or before the query</text>
      </svg>
      <p className="cap">Store each key's history in time order, then binary search it for the last entry not after the query time.</p>
    </div>
  );
}
