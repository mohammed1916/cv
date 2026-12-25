export default function OverviewVisual() {
  const nodes = [[190, 22, "3"], [110, 86, "2"], [270, 86, "3"], [150, 150, "3"], [310, 150, "1"]];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 4]];
  return (
    <div className="ov337" role="img" aria-label="Each node decides twice: rob it and take its children's skip values, or skip it and take the best of its children; solve from the leaves up">
      <style>{`
.ov337 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov337 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov337 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov337 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov337 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov337 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov337 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov337-hl 6s infinite; }
.ov337 .k0 { animation-delay: 0s; } .ov337 .k1 { animation-delay: 2s; } .ov337 .k2 { animation-delay: 4s; }
.ov337 .mv { fill: var(--primary); animation: ov337-hl 6s infinite; opacity: 0.35; }
.ov337-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov337-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov337-cap 6s infinite; }
.ov337-cap.k1 { animation-delay: 2s; } .ov337-cap.k2 { animation-delay: 4s; }
.ov337-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov337-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov337-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov337 .hl, .ov337 .mv, .ov337-cap { animation: none; }
  .ov337 .hl, .ov337 .mv { opacity: 1; }
  .ov337-caps { display: flex; flex-direction: column; }
  .ov337-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx hl k" + (i === 3 || i === 4 ? 0 : i === 1 || i === 2 ? 1 : 2)} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="180">best: rob 3, 3 and 1 = 7</text>
      </svg>
      <div className="ov337-caps">
        <span className="ov337-cap">Leaves: node 3 (rob 3, skip 0) and node 1 (rob 1, skip 0)</span>
        <span className="ov337-cap k1">Middle nodes: 2 robs 2 with children skipped; 3 on the right skips its child 1</span>
        <span className="ov337-cap k2">Root 3 chooses the better of robbing (3 + skipped children) or skipping: total 7</span>
      </div>
      <div className="ov337-goal">Goal: maximum money on a tree with no two directly linked houses robbed</div>
    </div>
  );
}
