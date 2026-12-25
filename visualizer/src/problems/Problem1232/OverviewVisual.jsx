export default function OverviewVisual() {
  const pts = [[1, 1], [2, 2], [3, 3], [4, 4]]
  return (
    <figure className="ov1232" aria-label="Check whether all points lie on one straight line">
      <style>{`
        .ov1232 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1232 svg { width: 180px; height: 150px; overflow: visible; }
        .ov1232 .axis { stroke: var(--border); stroke-width: 1; }
        .ov1232 .line { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 200; animation: ov1232-draw 4s ease-in-out infinite; }
        @keyframes ov1232-draw { 0%, 100% { stroke-dashoffset: 200 } 50% { stroke-dashoffset: 0 } }
        .ov1232 circle { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
        .ov1232 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1232 .line { animation: none; stroke-dashoffset: 0 } }
      `}</style>
      <svg viewBox="0 0 180 150" role="img" aria-label="points on a line">
        <line className="axis" x1="10" y1="140" x2="170" y2="140" /><line className="axis" x1="10" y1="140" x2="10" y2="10" />
        <line className="line" x1="20" y1="130" x2="160" y2="20" />
        {pts.map(([x, y]) => <circle key={x} cx={x * 30} cy={140 - y * 30} r="5" />)}
      </svg>
      <div className="note">compare the slope between a fixed pair and every other point; all must match</div>
    </figure>
  )
}
