export default function OverviewVisual() {
  const nodes = [
    { id: 'root', x: 120, y: 18, coins: 8 },
    { id: 'L', x: 60, y: 70, coins: 5 },
    { id: 'R', x: 180, y: 70, coins: 9 },
    { id: 'LL', x: 30, y: 122, coins: 4 },
  ]
  const edges = [['root', 'L'], ['root', 'R'], ['L', 'LL']]
  const pos = Object.fromEntries(nodes.map(n => [n.id, n]))
  return (
    <div className="ov2920" role="img" aria-label="Coins on tree nodes can be taken whole or halved, and the best total is collected">
      <style>{`
        .ov2920 { display: flex; flex-direction: column; align-items: center; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2920 svg { overflow: visible; }
        .ov2920 line { stroke: var(--border); stroke-width: 2; }
        .ov2920 .node { fill: var(--surface2); stroke: var(--border); }
        .ov2920 .half { fill: var(--primary); animation: ov2920-half 4s ease-in-out infinite; }
        .ov2920 .val { fill: var(--text); font-size: 12px; font-weight: 700; text-anchor: middle; }
        .ov2920 .info { color: var(--text-dim); }
        @keyframes ov2920-half { 0%, 30% { opacity: 0 } 55%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2920 * { animation: none !important } }
      `}</style>
      <svg width="230" height="150" viewBox="0 0 230 150" role="presentation">
        {edges.map(([a, b]) => <line key={a + b} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} />)}
        {nodes.map(n => (
          <g key={n.id}>
            <circle className="node" cx={n.x} cy={n.y} r="16" />
            <text className="val" x={n.x} y={n.y + 4}>{n.coins}</text>
          </g>
        ))}
        <circle className="half" cx="60" cy="70" r="5" />
      </svg>
      <div className="info">halve a node's coins repeatedly; take the best total</div>
    </div>
  )
}
