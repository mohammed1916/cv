export default function OverviewVisual() {
  const pts = [[0, 3], [3, 0], [1, 2], [2, 1], [4, 4]]
  return (
    <div className="ov3027" role="img" aria-label="Count placement pairs that frame an empty rectangle, sorting points so the scan stays fast on large input">
      <style>{`
        .ov3027 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3027 svg { overflow: visible; }
        .ov3027 .box { fill: none; stroke: var(--primary); stroke-width: 2; animation: ov3027-b 4.4s ease-in-out infinite; }
        .ov3027 .p { fill: var(--surface2); stroke: var(--text-dim); }
        .ov3027 .info { color: var(--text-dim); }
        @keyframes ov3027-b { 0%, 100% { opacity: 0.3 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3027 * { animation: none !important } }
      `}</style>
      <svg width="190" height="150" viewBox="0 0 190 150" role="presentation">
        <rect className="box" x="50" y="30" width="60" height="60" />
        {pts.map(([x, y], i) => <circle key={i} className="p" cx={20 + x * 30} cy={150 - y * 30} r="5" />)}
      </svg>
      <div className="info">sort the points, then sweep: only the rectangles without a point inside count</div>
    </div>
  )
}
