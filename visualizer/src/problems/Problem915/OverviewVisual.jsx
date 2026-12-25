export default function OverviewVisual() {
  return (
    <div className="ov-915" role="img" aria-label="An array with a running maximum on the left and a running minimum on the right; the cut sits where the two meet">
      <style>{`
        .ov-915 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-915 .cut { animation: ov915-cut 4.5s ease-in-out infinite; }
        .ov-915 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov915-cut { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(80px); } }
        @media (prefers-reduced-motion: reduce) { .ov-915 .cut { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[5, 0, 3, 8, 6, 9].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 42} y="34" width="34" height="28" rx="5" fill={i < 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={31 + i * 42} y="53" textAnchor="middle" fontSize="12" fill={i < 2 ? '#fff' : 'var(--text)'}>{v}</text>
          </g>
        ))}
        <line className="cut" x1="90" y1="20" x2="90" y2="78" stroke="#b45309" strokeWidth="3" />
        <text x="140" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">left max never exceeds right min</text>
      </svg>
      <p className="cap">Track the running maximum on the left and the running minimum on the right. The shortest valid left part ends at the first cut that satisfies it.</p>
    </div>
  );
}
