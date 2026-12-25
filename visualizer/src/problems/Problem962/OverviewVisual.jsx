export default function OverviewVisual() {
  return (
    <div className="ov-962" role="img" aria-label="A ramp: the widest pair of positions where the earlier value is no bigger than the later value, found with a sweep from the right">
      <style>{`
        .ov-962 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-962 .ramp { animation: ov962-r 4.5s ease-in-out infinite; }
        .ov-962 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov962-r { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(80px); } }
        @media (prefers-reduced-motion: reduce) { .ov-962 .ramp { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[6, 0, 8, 2, 5, 9].map((v, i) => <g key={i}><rect x={14 + i * 42} y={80 - v * 6} width="34" height={v * 6} rx="4" fill="var(--surface2)" stroke="var(--border)" /></g>)}
        <line className="ramp" x1="14" y1="16" x2="14" y2="104" stroke="var(--primary)" strokeWidth="0" />
        <path d="M 31 22 L 220 22" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" />
        <text x="140" y="16" textAnchor="middle" fontSize="11" fill="var(--text-dim)">widest ramp across the top</text>
      </svg>
      <p className="cap">Keep a stack of decreasing left values; sweep from the right and match each right value against the widest earlier one.</p>
    </div>
  );
}
