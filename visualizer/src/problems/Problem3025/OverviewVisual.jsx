export default function OverviewVisual() {
  const pts = [[1, 4], [4, 1], [2, 3], [3, 2]]
  return (
    <div className="ov3025" role="img" aria-label="Count pairs where one point is the upper-left corner of a rectangle formed with the other point, and no other point sits inside it">
      <style>{`
        .ov3025 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3025 svg { overflow: visible; }
        .ov3025 .box { fill: color-mix(in srgb, var(--primary) 18%, transparent); stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; animation: ov3025-b 4s ease-in-out infinite; }
        .ov3025 .p { fill: var(--surface2); stroke: var(--text-dim); }
        .ov3025 .corner { fill: var(--primary); }
        .ov3025 .info { color: var(--text-dim); }
        @keyframes ov3025-b { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3025 * { animation: none !important } }
      `}</style>
      <svg width="190" height="150" viewBox="0 0 190 150" role="presentation">
        <rect className="box" x="30" y="30" width="60" height="60" />
        {pts.map(([x, y], i) => <circle key={i} className={i === 0 ? 'corner' : 'p'} cx={20 + x * 30} cy={150 - y * 30} r="5" />)}
      </svg>
      <div className="info">a rectangle counts only if it holds no other point inside</div>
    </div>
  )
}
