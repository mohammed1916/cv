export default function OverviewVisual() {
  return (
    <div className="ov-1040" role="img" aria-label="Stones on a line: a window of stone positions gives the fewest moves, and the two end gaps give the most">
      <style>{`
        .ov-1040 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1040 .win { animation: ov1040-w 4.5s ease-in-out infinite; }
        .ov-1040 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1040-w { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1040 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={14 + i * 32} y="60" width="26" height="6" rx="3" fill="var(--border)" />)}
        {[4, 5, 7, 11].map((p, i) => <circle key={p} cx={27 + i * 60} cy="46" r="10" fill={i === 0 ? 'var(--primary)' : '#b45309'} />)}
        <rect className="win" x="14" y="26" width="96" height="40" rx="7" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">slide a window of n positions: fewest moves</text>
      </svg>
      <p className="cap">Sort the stones; the fewest moves come from the sliding window, the most from filling the outer gaps.</p>
    </div>
  );
}
