export default function OverviewVisual() {
  return (
    <div className="ov-1013" role="img" aria-label="An array with two cut markers; the running sum marks each third, and both cuts must land on the one-third and two-thirds totals">
      <style>{`
        .ov-1013 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1013 .cut { animation: ov1013-c 4.5s ease-in-out infinite; }
        .ov-1013 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1013-c { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1013 .cut { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 2, 4, 2, 4, 0].map((v, i) => <g key={i}><rect x={14 + i * 42} y="30" width="34" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 42} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <line className="cut" x1="92" y1="20" x2="92" y2="66" stroke="var(--primary)" strokeWidth="3" />
        <line className="cut" x1="176" y1="20" x2="176" y2="66" stroke="var(--primary)" strokeWidth="3" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each third sums to total ÷ 3</text>
      </svg>
      <p className="cap">Find the total; a valid split needs the running sum to hit one third, then two thirds, with the parts nonempty.</p>
    </div>
  );
}
