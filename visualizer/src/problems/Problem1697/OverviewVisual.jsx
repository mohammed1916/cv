const css = `
.ov1697-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1697-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1697-st { opacity: 0; animation: ov1697-fade 12s linear infinite; }
.ov1697-st1 { animation-delay: 3s; }
.ov1697-st2 { animation-delay: 6s; }
.ov1697-st3 { animation-delay: 9s; }
@keyframes ov1697-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1697-edge { stroke: var(--border); stroke-width: 2; }
.ov1697-on { stroke: var(--primary); stroke-width: 3; }
.ov1697-new { stroke: var(--primary); stroke-width: 3; stroke-dasharray: 5 3; }
.ov1697-node { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1697-q { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1697-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1697-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1697-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1697-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1697-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1697-st { animation: none; opacity: 0; }
  .ov1697-st3 { opacity: 1; }
}
`

// Edges: 2-3 (length 1), 0-1 (length 2), 1-2 (length 4). Queries: (0, 2, limit 3) and (0, 2, limit 5).
const P = { 0: [40, 110], 1: [120, 50], 2: [200, 110], 3: [270, 40] }
const E = [[2, 3, 1], [0, 1, 2], [1, 2, 4]]
const Graph = ({ limit, queryNodes = [] }) => (
  <g>
    {E.map(([a, b, len]) => {
      const on = len < limit
      const fresh = len < limit && len >= limit - 1
      return (
        <g key={`${a}${b}`}>
          <line className={on ? (fresh ? 'ov1697-new' : 'ov1697-on') : 'ov1697-edge'} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} />
          <text className="ov1697-lb" x={(P[a][0] + P[b][0]) / 2} y={(P[a][1] + P[b][1]) / 2 - 6}>{len}</text>
        </g>
      )
    })}
    {Object.keys(P).map(k => (
      <g key={k}>
        <circle className={queryNodes.includes(Number(k)) ? 'ov1697-q' : 'ov1697-node'} cx={P[k][0]} cy={P[k][1]} r={16} />
        <text className="ov1697-tx" x={P[k][0]} y={P[k][1]}>{k}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1697-root" role="img" aria-label="Add edges shorter than each query limit, then check whether the two query nodes share a component.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1697-st ov1697-st0">
          <Graph limit={0} queryNodes={[0, 2]} />
          <text className="ov1697-cap" x={160} y={160}>Queries sorted by limit. Edges sorted by length.</text>
        </g>
        <g className="ov1697-st ov1697-st1">
          <Graph limit={3} queryNodes={[0, 2]} />
          <text className="ov1697-cap" x={160} y={160}>Limit 3: edges 1 and 2 join. 0 and 2 are apart. false.</text>
        </g>
        <g className="ov1697-st ov1697-st2">
          <Graph limit={5} queryNodes={[0, 2]} />
          <text className="ov1697-cap" x={160} y={160}>Limit 5 adds edge 1-2 (length 4). Now 0 and 2 connect.</text>
        </g>
        <g className="ov1697-st ov1697-st3">
          <Graph limit={5} queryNodes={[0, 2]} />
          <text className="ov1697-cap" x={160} y={160}>Answers in input order: [false, true]. Goal reached.</text>
        </g>
      </svg>
      <p className="ov1697-goal"><b>Goal:</b> for each query, say whether two nodes connect using only edges shorter than its limit.</p>
    </div>
  )
}
