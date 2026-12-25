export default function OverviewVisual() {
  return (
    <div className="ov-1069" role="img" aria-label="Sales rows grouped by product; the quantities for each product are added into one total">
      <style>{`
        .ov-1069 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1069 .sum { animation: ov1069-s 4s ease-in-out infinite; }
        .ov-1069 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1069-s { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1069 .sum { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[2, 3, 5].map((q, i) => <g key={i}><rect x={14 + i * 52} y="28" width="42" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={35 + i * 52} y="45" textAnchor="middle" fontSize="12" fill="var(--text)">{q}</text></g>)}
        <text className="sum" x="14" y="86" fontSize="13" fill="var(--primary)">2 + 3 + 5 = 10 per product</text>
      </svg>
      <p className="cap">Group sales by product id and add up the quantity column for each group.</p>
    </div>
  );
}
