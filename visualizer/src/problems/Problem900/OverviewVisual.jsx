export default function OverviewVisual() {
  return (
    <div className="ov-900" role="img" aria-label="Run-length pairs of count and value; an iterator consumes counts from the front and moves to the next pair when a run empties">
      <style>{`
        .ov-900 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-900 .eat { animation: ov900-eat 5s steps(4, end) infinite; }
        .ov-900 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov900-eat { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-900 .eat { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[3, 'x'], [1, 'y'], [2, 'z']].map(([n, v], i) => (
          <g key={i}>
            <rect x={14 + i * 86} y="22" width="78" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x={53 + i * 86} y="44" textAnchor="middle" fontSize="12" fill="var(--text)">{n} × {v}</text>
          </g>
        ))}
        <rect className="eat" x="14" y="16" width="20" height="46" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each call spends some of the current run's count</text>
      </svg>
      <p className="cap">Spend counts from the current run; when it empties, advance to the next run.</p>
    </div>
  );
}
