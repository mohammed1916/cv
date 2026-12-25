export default function OverviewVisual() {
  return (
    <div className="ov-932" role="img" aria-label="Numbers split into odd and even halves that are mapped into a new arrangement with no three-term arithmetic progression">
      <style>{`
        .ov-932 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-932 .odd { animation: ov932-a 4s ease-in-out infinite; }
        .ov-932 .even { animation: ov932-b 4s ease-in-out infinite; }
        .ov-932 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov932-a { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes ov932-b { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-932 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((v, i) => (
          <g key={v}>
            <rect className={v % 2 ? 'odd' : 'even'} x={14 + i * 42} y="30" width="34" height="28" rx="5" fill={v % 2 ? 'var(--primary)' : '#0f766e'} />
            <text x={31 + i * 42} y="49" textAnchor="middle" fontSize="12" fill="#fff">{v}</text>
          </g>
        ))}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">build a permutation: odds map to one half, evens to the other</text>
      </svg>
      <p className="cap">Recursively split values into odd and even halves, so no three terms can form an arithmetic progression.</p>
    </div>
  );
}
