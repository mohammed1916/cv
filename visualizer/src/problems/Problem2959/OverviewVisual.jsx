export default function OverviewVisual() {
  const nodes = [
    { id: 'A', x: 40, y: 30 }, { id: 'B', x: 110, y: 20 }, { id: 'C', x: 180, y: 40 },
    { id: 'D', x: 70, y: 100 }, { id: 'E', x: 150, y: 100 },
  ]
  const links = [['A', 'B'], ['B', 'C'], ['A', 'D'], ['D', 'E'], ['C', 'E']]
  const pos = Object.fromEntries(nodes.map(n => [n.id, n]))
  return (
    <div className="ov2959" role="img" aria-label="Pick subsets of branches where every pair stays within a maximum travel distance; count the valid subsets">
      <style>{`
        .ov2959 { display: flex; flex-direction: column; align-items: center; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2959 svg { overflow: visible; }
        .ov2959 line { stroke: var(--border); stroke-width: 2; }
        .ov2959 .n { fill: var(--surface2); stroke: var(--border); }
        .ov2959 .sel { fill: var(--primary); stroke: var(--primary); animation: ov2959-sel 4s ease-in-out infinite; }
        .ov2959 .t { fill: var(--text); text-anchor: middle; font-size: 11px; font-weight: 600; }
        .ov2959 .info { color: var(--text-dim); margin-top: 4px; }
        @keyframes ov2959-sel { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2959 * { animation: none !important } }
      `}</style>
      <svg width="230" height="130" viewBox="0 0 230 130" role="presentation">
        {links.map(([a, b]) => <line key={a + b} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} />)}
        {nodes.map(n => {
          const chosen = ['A', 'B', 'C'].includes(n.id)
          return (
            <g key={n.id}>
              <circle className={chosen ? 'sel' : 'n'} cx={n.x} cy={n.y} r="14" />
              <text className="t" x={n.x} y={n.y + 4} fill={chosen ? '#fff' : undefined}>{n.id}</text>
            </g>
          )
        })}
      </svg>
      <div className="info">a chosen set counts only if all pair distances stay within the limit</div>
    </div>
  )
}
