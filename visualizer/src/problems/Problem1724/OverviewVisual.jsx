const css = `
.ov1724-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1724-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1724-st { opacity: 0; animation: ov1724-fade 12s linear infinite; }
.ov1724-st1 { animation-delay: 3s; }
.ov1724-st2 { animation-delay: 6s; }
.ov1724-st3 { animation-delay: 9s; }
@keyframes ov1724-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1724-edge { stroke: var(--border); stroke-width: 2; }
.ov1724-path { stroke: var(--primary); stroke-width: 3.2; }
.ov1724-node { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1724-end { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1724-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1724-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1724-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1724-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1724-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1724-st { animation: none; opacity: 0; }
  .ov1724-st3 { opacity: 1; }
}
`

// Spanning forest built from edges 2-3 (1), 0-1 (2), 1-2 (4). The path from node 0 to node 2 is 0-1-2.
// Its largest edge is 4. A query with limit L is true only when that largest edge is below L.
const P = { 0: [40, 100], 1: [140, 40], 2: [240, 100], 3: [280, 26] }
const Tree = ({ path = false, endHot = false }) => (
  <g>
    <line className={path ? 'ov1724-path' : 'ov1724-edge'} x1={P[0][0]} y1={P[0][1]} x2={P[1][0]} y2={P[1][1]} />
    <line className={path ? 'ov1724-path' : 'ov1724-edge'} x1={P[1][0]} y1={P[1][1]} x2={P[2][0]} y2={P[2][1]} />
    <line className="ov1724-edge" x1={P[2][0]} y1={P[2][1]} x2={P[3][0]} y2={P[3][1]} />
    <text className="ov1724-lb" x={90} y={62}>2</text>
    <text className="ov1724-lb" x={196} y={62}>4</text>
    <text className="ov1724-lb" x={268} y={56}>1</text>
    {Object.keys(P).map(k => (
      <g key={k}>
        <circle className={endHot && (k === '0' || k === '2') ? 'ov1724-end' : 'ov1724-node'} cx={P[k][0]} cy={P[k][1]} r={15} />
        <text className="ov1724-tx" x={P[k][0]} y={P[k][1]}>{k}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1724-root" role="img" aria-label="Build a minimum spanning forest once; each query takes the largest edge on the tree path between its nodes and compares it with the limit.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1724-st ov1724-st0">
          <Tree />
          <text className="ov1724-cap" x={160} y={138}>Build the forest once from edges in length order.</text>
        </g>
        <g className="ov1724-st ov1724-st1">
          <Tree path endHot />
          <text className="ov1724-cap" x={160} y={138}>Query (0, 2): the path 0-1-2 has edges 2 and 4. Largest is 4.</text>
        </g>
        <g className="ov1724-st ov1724-st2">
          <Tree path endHot />
          <text className="ov1724-cap" x={160} y={138}>Limit 3: 4 is not below 3, so false.</text>
        </g>
        <g className="ov1724-st ov1724-st3">
          <Tree path endHot />
          <text className="ov1724-cap" x={160} y={138}>Limit 5: 4 is below 5, so true. Goal reached.</text>
        </g>
      </svg>
      <p className="ov1724-goal"><b>Goal:</b> answer many queries on a fixed graph, asking whether two nodes connect using only edges below a limit.</p>
    </div>
  )
}
