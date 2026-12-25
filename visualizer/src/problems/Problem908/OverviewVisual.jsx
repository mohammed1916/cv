export default function OverviewVisual() {
  return (
    <div className="ov-908" role="img" aria-label="Each value has a band of allowed shifts; shifting all values inward shrinks the spread between the highest and lowest">
      <style>{`
        .ov-908 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-908 .band { animation: ov908-shrink 4.5s ease-in-out infinite; transform-origin: center; }
        .ov-908 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov908-shrink { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.5); } }
        @media (prefers-reduced-motion: reduce) { .ov-908 .band { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[10, 40, 70].map((x, i) => (
          <g key={i}>
            <rect className="band" x={x} y="20" width="36" height="80" rx="6" fill="var(--primary)" opacity="0.25" />
            <circle cx={x + 18} cy={[40, 60, 84][i]} r="6" fill="var(--primary)" />
          </g>
        ))}
        <line x1="160" y1="30" x2="260" y2="30" stroke="var(--border)" strokeDasharray="4 3" />
        <line x1="160" y1="78" x2="260" y2="78" stroke="var(--border)" strokeDasharray="4 3" />
        <text x="210" y="112" textAnchor="middle" fontSize="11" fill="var(--text-dim)">spread after shifting</text>
      </svg>
      <p className="cap">Each value can move within a band of width 2k. Shrink the spread by centring the values in their bands.</p>
    </div>
  );
}
