export default function OverviewVisual() {
  return (
    <div className="ov-957" role="img" aria-label="A row of eight prison cells changing each day; the states repeat in a cycle, so the far day is reached by skipping whole cycles">
      <style>{`
        .ov-957 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-957 .cell { animation: ov957-c 4s steps(2, end) infinite; }
        .ov-957 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov957-c { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-957 .cell { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} className="cell" style={{ animationDelay: i * 0.1 + 's' }} x={14 + i * 33} y="30" width="26" height="26" rx="4" stroke="var(--border)" />)}
        <text x="140" y="84" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the pattern repeats: day N equals day N minus cycle</text>
      </svg>
      <p className="cap">Simulate day by day until a state repeats, then jump ahead by whole cycles.</p>
    </div>
  );
}
