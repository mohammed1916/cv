export default function OverviewVisual() {
  return (
    <div className="ov-873" role="img" aria-label="Sorted numbers with arcs linking pairs that could be consecutive terms of a Fibonacci chain">
      <style>{`
        .ov-873 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-873 .arc { stroke-dasharray: 90; stroke-dashoffset: 90; animation: ov873-draw 4s ease-in-out infinite; }
        .ov-873 .a2 { animation-delay: 1.3s; }
        .ov-873 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov873-draw { 0%, 15% { stroke-dashoffset: 90; } 50%, 90% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 90; } }
        @media (prefers-reduced-motion: reduce) { .ov-873 .arc { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 260 120" width="100%" style={{ maxWidth: 330 }} aria-hidden="true">
        {[1, 2, 3, 5, 8].map((v, i) => (
          <g key={v}>
            <circle cx={24 + i * 52} cy="90" r="16" fill="var(--surface2)" stroke="var(--border)" />
            <text x={24 + i * 52} y="95" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
          </g>
        ))}
        <path className="arc" d="M 24 70 Q 76 14 128 70" fill="none" stroke="var(--primary)" strokeWidth="2" pathLength="90" />
        <path className="arc a2" d="M 76 70 Q 128 14 180 70" fill="none" stroke="#b45309" strokeWidth="2" pathLength="90" />
      </svg>
      <p className="cap">Each pair (earlier, later) predicts the value before the earlier one. Extend chains that fit.</p>
    </div>
  );
}
