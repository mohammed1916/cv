export default function OverviewVisual() {
  const nodes = [
    { id: 1, x: 120, y: 20, type: 'root' },
    { id: 2, x: 60, y: 70, type: 'inner' },
    { id: 3, x: 180, y: 70, type: 'leaf' },
    { id: 4, x: 30, y: 120, type: 'leaf' },
  ]
  const links = [[1, 2], [1, 3], [2, 4]]
  const pos = Object.fromEntries(nodes.map(n => [n.id, n]))
  const color = { root: '#0ea5e9', inner: '#f59e0b', leaf: '#16a34a' }
  return (
    <div className="ov3054" role="img" aria-label="Each tree node is labelled root, inner or leaf from its parent links">
      <style>{`
        .ov3054 { display: flex; flex-direction: column; align-items: center; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3054 svg { overflow: visible; }
        .ov3054 line { stroke: var(--border); stroke-width: 2; }
        .ov3054 .n { stroke-width: 2; fill: var(--surface2); animation: ov3054-p 3.6s ease-in-out infinite; }
        .ov3054 .t { fill: var(--text); text-anchor: middle; font-size: 11px; font-weight: 700; }
        .ov3054 .info { color: var(--text-dim); margin-top: 4px; }
        @keyframes ov3054-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3054 * { animation: none !important } }
      `}</style>
      <svg width="220" height="140" viewBox="0 0 220 140" role="presentation">
        {links.map(([a, b]) => <line key={a + '-' + b} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} />)}
        {nodes.map(n => (
          <g key={n.id}>
            <circle className="n" cx={n.x} cy={n.y} r="15" stroke={color[n.type]} />
            <text className="t" x={n.x} y={n.y + 4}>{n.type}</text>
          </g>
        ))}
      </svg>
      <div className="info">root has no parent, leaves have no children, the rest are inner</div>
    </div>
  )
}
