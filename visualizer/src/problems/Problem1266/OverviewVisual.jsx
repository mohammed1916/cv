export default function OverviewVisual() {
  const pts = [[1, 1], [3, 4], [6, 5]]
  return (
    <figure className="ov1266" aria-label="Visit points in order, where each second allows one diagonal, horizontal or vertical step">
      <style>{`
        .ov1266 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1266 svg { width: 220px; height: 130px; overflow: visible; }
        .ov1266 .seg { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 6 4; animation: ov1266-run 3.6s linear infinite; }
        @keyframes ov1266-run { to { stroke-dashoffset: -40 } }
        .ov1266 circle { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
        .ov1266 text { font-size: 9px; fill: var(--text); text-anchor: middle; }
        .ov1266 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1266 .seg { animation: none } }
      `}</style>
      <svg viewBox="0 0 220 130" role="img" aria-label="three points joined in order">
        {pts.slice(1).map(([x, y], i) => (
          <line key={i} className="seg" x1={pts[i][0] * 30} y1={120 - pts[i][1] * 20} x2={x * 30} y2={120 - y * 20} />
        ))}
        {pts.map(([x, y], i) => (
          <g key={i}><circle cx={x * 30} cy={120 - y * 20} r="6" /><text x={x * 30} y={106 - y * 20}>{i + 1}</text></g>
        ))}
      </svg>
      <div className="note">between two points the time is the larger of the horizontal and vertical distances</div>
    </figure>
  )
}
