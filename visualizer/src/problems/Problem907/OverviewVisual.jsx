export default function OverviewVisual() {
  return (
    <div className="ov-907" role="img" aria-label="Bars of values; each bar's span of dominance is highlighted as the smallest value in every subarray it covers">
      <style>{`
        .ov-907 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-907 .span { animation: ov907-span 5s ease-in-out infinite; }
        .ov-907 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov907-span { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.8; } }
        @media (prefers-reduced-motion: reduce) { .ov-907 .span { animation: none; opacity: 0.6; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 1, 2, 4].map((h, i) => <rect key={i} x={20 + i * 62} y={100 - h * 14} width="44" height={h * 14} rx="3" fill="var(--surface2)" stroke="var(--border)" />)}
        <rect className="span" x="20" y="10" width="124" height="90" rx="6" fill="var(--primary)" />
        <rect className="span" x="144" y="62" width="60" height="38" rx="4" fill="#b45309" />
        <text x="140" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each bar is the minimum over the span it dominates</text>
      </svg>
      <p className="cap">A monotonic stack finds how far each value stays the minimum on the left and right.</p>
    </div>
  );
}
