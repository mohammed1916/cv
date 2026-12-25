export default function OverviewVisual() {
  const nodes = [{ id: 0, x: 20, y: 50 }, { id: 1, x: 100, y: 20 }, { id: 2, x: 100, y: 80 }, { id: 3, x: 180, y: 50 }]
  const edges = [[0, 1, 'red'], [1, 3, 'blue'], [0, 2, 'blue'], [2, 3, 'red']]
  return (
    <figure className="ov1129" aria-label="Walk from node 0 along edges whose colours alternate between red and blue">
      <style>{`
        .ov1129 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1129 svg { width: 210px; height: 100px; overflow: visible; }
        .ov1129 .e { stroke-width: 3; }
        .ov1129 .red { stroke: #c0392b; }
        .ov1129 .blue { stroke: #2563eb; }
        .ov1129 .walk { stroke: var(--primary); stroke-dasharray: 6 4; animation: ov1129-run 3.6s linear infinite; }
        @keyframes ov1129-run { to { stroke-dashoffset: -40 } }
        .ov1129 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1129 text { font-size: 10px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1129 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1129 .walk { animation: none } }
      `}</style>
      <svg viewBox="0 0 210 100" role="img" aria-label="small graph with red and blue edges">
        {edges.map(([a, b, c]) => {
          const p = nodes[a]; const q = nodes[b]
          return <line key={`${a}-${b}`} className={`e ${c}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} />
        })}
        <line className="walk" x1="20" y1="50" x2="100" y2="20" />
        {nodes.map(n => <g key={n.id}><circle cx={n.x} cy={n.y} r="12" /><text x={n.x} y={n.y}>{n.id}</text></g>)}
      </svg>
      <div className="note">a path may only switch colour at each step; red edges and blue edges must alternate</div>
    </figure>
  )
}
