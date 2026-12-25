export default function OverviewVisual() {
  return (
    <div className="ov-877" role="img" aria-label="A row of piles where two players take from either end in turn, and the best score lead is worked out for each sub-row">
      <style>{`
        .ov-877 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-877 .take { animation: ov877-take 4s ease-in-out infinite; }
        .ov-877 .t2 { animation-delay: 2s; }
        .ov-877 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov877-take { 0%, 40% { opacity: 1; } 55%, 100% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-877 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[5, 3, 4, 5, 2, 6].map((p, i) => (
          <g key={i} className={i === 0 ? 'take' : i === 5 ? 'take t2' : ''}>
            <rect x={12 + i * 42} y="36" width="34" height={12 + p * 5} rx="5" fill={i === 0 || i === 5 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={29 + i * 42} y="30" textAnchor="middle" fontSize="11" fill="var(--text)">{p}</text>
          </g>
        ))}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">players alternate taking the left or right end pile</text>
      </svg>
      <p className="cap">Ask: what lead can I force from this range? Score each choice against the best reply.</p>
    </div>
  );
}
