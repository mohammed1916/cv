export default function OverviewVisual() {
  return (
    <div className="ov-888" role="img" aria-label="Two boxes of candy bars: one bar from each box swaps so the two totals become equal">
      <style>{`
        .ov-888 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-888 .swapA { animation: ov888-a 4s ease-in-out infinite; }
        .ov-888 .swapB { animation: ov888-b 4s ease-in-out infinite; }
        .ov-888 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov888-a { 0%, 30% { transform: translate(0, 0); } 60%, 100% { transform: translate(150px, 0); } }
        @keyframes ov888-b { 0%, 30% { transform: translate(0, 0); } 60%, 100% { transform: translate(-150px, 0); } }
        @media (prefers-reduced-motion: reduce) { .ov-888 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <rect x="10" y="20" width="110" height="70" rx="8" fill="var(--surface2)" stroke="var(--border)" />
        <rect x="160" y="20" width="110" height="70" rx="8" fill="var(--surface2)" stroke="var(--border)" />
        <rect className="swapA" x="30" y="42" width="34" height="22" rx="4" fill="var(--primary)" />
        <rect className="swapB" x="190" y="42" width="34" height="22" rx="4" fill="#b45309" />
        <text x="65" y="108" textAnchor="middle" fontSize="10" fill="var(--text-dim)">Alice total</text>
        <text x="215" y="108" textAnchor="middle" fontSize="10" fill="var(--text-dim)">Bob total</text>
      </svg>
      <p className="cap">Find one bar per box whose swap evens the totals: the gap must be exactly twice the bar difference.</p>
    </div>
  );
}
