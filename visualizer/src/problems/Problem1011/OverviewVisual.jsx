export default function OverviewVisual() {
  return (
    <div className="ov-1011" role="img" aria-label="Packages loaded onto daily trips; a capacity test fills each day until the next package would exceed it">
      <style>{`
        .ov-1011 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1011 .day { animation: ov1011-d 4.5s ease-in-out infinite; }
        .ov-1011 .d2 { animation-delay: 1.5s; } .ov-1011 .d3 { animation-delay: 3s; }
        .ov-1011 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1011-d { 0%, 100% { opacity: 0.3; } 40%, 80% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1011 .day { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[0, 1, 2], [3, 4], [5, 6]].map((grp, d) => <g key={d} className={'day' + (d ? ' d' + (d + 1) : '')}><rect x={14 + d * 92} y="30" width="80" height="54" rx="6" fill="var(--surface2)" stroke="var(--border)" />{grp.map((p, j) => <rect key={p} x={22 + d * 92 + j * 22} y="62" width="18" height="16" rx="3" fill="var(--primary)" />)}<text x={54 + d * 92} y="50" textAnchor="middle" fontSize="10" fill="var(--text-dim)">day {d + 1}</text></g>)}
        <text x="140" y="102" textAnchor="middle" fontSize="11" fill="var(--text-dim)">binary search the smallest capacity that fits in D days</text>
      </svg>
      <p className="cap">Test a capacity by simulating days; if it needs more than D days, raise the capacity.</p>
    </div>
  );
}
