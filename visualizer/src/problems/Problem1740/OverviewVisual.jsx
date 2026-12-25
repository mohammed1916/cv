const css = `
.ov1740-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1740-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1740-st { opacity: 0; animation: ov1740-fade 12s linear infinite; }
.ov1740-st1 { animation-delay: 3s; }
.ov1740-st2 { animation-delay: 6s; }
.ov1740-st3 { animation-delay: 9s; }
@keyframes ov1740-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1740-edge { stroke: var(--border); stroke-width: 2; }
.ov1740-path { stroke: var(--primary); stroke-width: 3; }
.ov1740-n { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1740-anc { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1740-p { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 2; }
.ov1740-lca { fill: var(--primary); fill-opacity: .85; stroke: var(--primary); stroke-width: 2.4; }
.ov1740-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1740-dp { fill: var(--text-dim); font: 600 10px system-ui, sans-serif; text-anchor: start; }
.ov1740-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1740-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1740-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1740-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1740-st { animation: none; opacity: 0; }
  .ov1740-st3 { opacity: 1; }
}
`

// Tree: 3 at the root; 5 and 1 below it; 6, 2 under 5; 0, 8 under 1; 7, 4 under 2. Find the distance from p = 6 to q = 4.
const P = { 3: [160, 22], 5: [90, 68], 1: [230, 68], 6: [48, 116], 2: [130, 116], 0: [200, 116], 8: [262, 116], 7: [108, 164], 4: [152, 164] }
const E = [[3, 5], [3, 1], [5, 6], [5, 2], [1, 0], [1, 8], [2, 7], [2, 4]]
const DEPTH = { 3: 0, 5: 1, 1: 1, 6: 2, 2: 2, 0: 2, 8: 2, 7: 3, 4: 3 }
const Tree = ({ cls = () => 'ov1740-n', pathEdges = [] }) => (
  <g>
    {E.map(([a, b]) => {
      const on = pathEdges.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
      return <line key={`${a}${b}`} className={on ? 'ov1740-path' : 'ov1740-edge'} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} />
    })}
    {Object.keys(P).map(k => (
      <g key={k}>
        <circle className={cls(Number(k))} cx={P[k][0]} cy={P[k][1]} r={14} />
        <text className="ov1740-tx" x={P[k][0]} y={P[k][1]}>{k}</text>
        <text className="ov1740-dp" x={P[k][0] + 16} y={P[k][1] - 12}>{`d${DEPTH[k]}`}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1740-root" role="img" aria-label="Record each node's depth, mark the path from p up to the root, then climb from q until you reach that path; the distance is depth(p) + depth(q) - 2 times depth of the meeting node.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1740-st ov1740-st0">
          <Tree cls={k => (k === 6 ? 'ov1740-p' : k === 4 ? 'ov1740-p' : 'ov1740-n')} />
          <text className="ov1740-cap" x={160} y={12}>p = 6 and q = 4. Depths shown as d.</text>
        </g>
        <g className="ov1740-st ov1740-st1">
          <Tree cls={k => (k === 6 ? 'ov1740-p' : [5, 3].includes(k) ? 'ov1740-anc' : 'ov1740-n')} pathEdges={[[6, 5], [5, 3]]} />
          <text className="ov1740-cap" x={160} y={12}>Mark every ancestor of p: 6, 5, 3.</text>
        </g>
        <g className="ov1740-st ov1740-st2">
          <Tree cls={k => (k === 4 ? 'ov1740-p' : k === 2 ? 'ov1740-n' : k === 5 ? 'ov1740-lca' : [6, 3].includes(k) ? 'ov1740-anc' : 'ov1740-n')} pathEdges={[[4, 2], [2, 5]]} />
          <text className="ov1740-cap" x={160} y={12}>Climb from q: 4, then 2, then 5 is marked. LCA is 5.</text>
        </g>
        <g className="ov1740-st ov1740-st3">
          <text className="ov1740-big" x={250} y={60}>3</text>
          <text className="ov1740-cap" x={250} y={80}>2 + 3 - 2 x 1</text>
          <text className="ov1740-cap" x={250} y={98}>edges</text>
        </g>
      </svg>
      <p className="ov1740-goal"><b>Goal:</b> the number of edges on the path between two nodes of a binary tree.</p>
    </div>
  )
}
