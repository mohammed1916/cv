const css = `
.ov1676-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1676-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1676-st { opacity: 0; animation: ov1676-fade 12s linear infinite; }
.ov1676-st1 { animation-delay: 3s; }
.ov1676-st2 { animation-delay: 6s; }
.ov1676-st3 { animation-delay: 9s; }
@keyframes ov1676-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1676-edge { stroke: var(--border); stroke-width: 1.5; }
.ov1676-node { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1676-tgt { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1676-lca { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 2; }
.ov1676-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1676-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1676-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1676-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1676-st { animation: none; opacity: 0; }
  .ov1676-st3 { opacity: 1; }
}
`

// Tree: 7 at the top; 4 (children 2, 6) and 9 (children 8, 3). Targets are 2 and 6.
const pos = { 7: [160, 28], 4: [100, 92], 9: [220, 92], 2: [60, 156], 6: [140, 156], 8: [190, 156], 3: [250, 156] }
const edges = [[7, 4], [7, 9], [4, 2], [4, 6], [9, 8], [9, 3]]

const Tree = ({ targets = [], lca = null }) => (
  <g>
    {edges.map(([a, b]) => (
      <line key={`${a}-${b}`} className="ov1676-edge" x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} />
    ))}
    {Object.keys(pos).map(k => {
      const v = Number(k)
      const [x, y] = pos[v]
      const cls = v === lca ? 'ov1676-lca' : targets.includes(v) ? 'ov1676-tgt' : 'ov1676-node'
      return (
        <g key={v}>
          <circle className={cls} cx={x} cy={y} r={15} />
          <text className="ov1676-tx" x={x} y={y}>{v}</text>
        </g>
      )
    })}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1676-root" role="img" aria-label="Search a binary tree; the first node where two supplied targets are found on different sides is their lowest common ancestor.">
      <style>{css}</style>
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <g className="ov1676-st ov1676-st0">
          <Tree targets={[2, 6]} />
          <text className="ov1676-cap" x={160} y={186}>Targets: 2 and 6. Find the deepest node above both.</text>
        </g>
        <g className="ov1676-st ov1676-st1">
          <Tree targets={[2]} />
          <text className="ov1676-cap" x={160} y={186}>Node 2 is a target, so it reports itself upward.</text>
        </g>
        <g className="ov1676-st ov1676-st2">
          <Tree targets={[2, 6]} lca={4} />
          <text className="ov1676-cap" x={160} y={186}>Node 4 hears 2 from the left and 6 from the right.</text>
        </g>
        <g className="ov1676-st ov1676-st3">
          <Tree targets={[2, 6]} lca={4} />
          <text className="ov1676-cap" x={160} y={186}>Answer 4. The 9 side holds nothing, so it is ignored.</text>
        </g>
      </svg>
      <p className="ov1676-goal"><b>Goal:</b> return the lowest node that has every supplied node in its subtree, counting itself.</p>
    </div>
  )
}
