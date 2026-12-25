export default function OverviewVisual() {
  return (
    <div className="ov-910" role="img" aria-label="Sorted values; a split point adds k to the left part and subtracts k from the right, and the spread is compared">
      <style>{`
        .ov-910 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-910 .split { animation: ov910-split 4.5s ease-in-out infinite; }
        .ov-910 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov910-split { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-910 .split { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 3, 6, 8, 10].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 52} y="40" width="40" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={34 + i * 52} y="59" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
          </g>
        ))}
        <line className="split" x1="40" y1="24" x2="40" y2="82" stroke="var(--primary)" strokeWidth="3" />
        <text x="140" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">left part gets +k, right part gets −k, then compare the spread</text>
      </svg>
      <p className="cap">Sorted values make the best range easy to see: the cut sets the spread to the gap between ends.</p>
    </div>
  );
}
