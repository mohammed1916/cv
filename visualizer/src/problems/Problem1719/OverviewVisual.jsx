const css = `
.ov1719-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1719-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1719-st { opacity: 0; animation: ov1719-fade 12s linear infinite; }
.ov1719-st1 { animation-delay: 3s; }
.ov1719-st2 { animation-delay: 6s; }
.ov1719-st3 { animation-delay: 9s; }
@keyframes ov1719-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1719-edge { stroke: var(--border); stroke-width: 2; }
.ov1719-hot { stroke: var(--primary); stroke-width: 2.6; }
.ov1719-node { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1719-uni { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1719-chain { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 3; }
.ov1719-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1719-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1719-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1719-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1719-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1719-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1719-st { animation: none; opacity: 0; }
  .ov1719-st3 { opacity: 1; }
}
`

// Invented pairs: 1-2, 1-3, 2-3. Every node is related to every other node in this group.
const P = { 1: [70, 40], 2: [160, 110], 3: [250, 40] }
const E = [[1, 2], [1, 3], [2, 3]]
const Graph = ({ uni = [], hot = false, chain = false }) => (
  <g>
    {E.map(([a, b]) => (
      <line key={`${a}${b}`} className={hot ? 'ov1719-hot' : 'ov1719-edge'} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} />
    ))}
    {chain && <path className="ov1719-chain" d="M70 40 L160 110 L250 40" fill="none" />}
    {Object.keys(P).map(k => (
      <g key={k}>
        <circle className={uni.includes(Number(k)) ? 'ov1719-uni' : 'ov1719-node'} cx={P[k][0]} cy={P[k][1]} r={16} />
        <text className="ov1719-tx" x={P[k][0]} y={P[k][1]}>{k}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1719-root" role="img" aria-label="Find the nodes related to every other node in the group, stack them into a chain, and count the ways the chain can be ordered.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <g className="ov1719-st ov1719-st0">
          <Graph />
          <text className="ov1719-cap" x={160} y={150}>Pairs 1-2, 1-3, 2-3 form a triangle.</text>
        </g>
        <g className="ov1719-st ov1719-st1">
          <Graph hot uni={[1, 2, 3]} />
          <text className="ov1719-cap" x={160} y={150}>Each node is related to the other two: all are universal.</text>
        </g>
        <g className="ov1719-st ov1719-st2">
          <Graph uni={[1, 2, 3]} chain />
          <text className="ov1719-cap" x={160} y={150}>Two or more universal nodes: the order can swap, so ways = 2.</text>
        </g>
        <g className="ov1719-st ov1719-st3">
          <text className="ov1719-big" x={160} y={96}>ways = 2</text>
          <text className="ov1719-cap" x={160} y={124}>Goal: number of valid orderings of the pairs, modulo a prime.</text>
        </g>
      </svg>
      <p className="ov1719-goal"><b>Goal:</b> count the ways to arrange the pairs so every group has a single chain of universal nodes.</p>
    </div>
  )
}
