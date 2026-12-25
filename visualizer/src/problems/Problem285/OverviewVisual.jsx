export default function OverviewVisual() {
  const nodes = [[190, 22, "2"], [110, 86, "1"], [270, 86, "3"]];
  const edges = [[0, 1], [0, 2]];
  return (
    <div className="ov285" role="img" aria-label="Walk down from the root: a node bigger than the target is a candidate, and a smaller candidate must be in its left subtree">
      <style>{`
.ov285 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov285 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov285 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov285 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov285 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov285 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov285 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov285-hl 6s infinite; }
.ov285 .k0 { animation-delay: 0s; } .ov285 .k1 { animation-delay: 2s; } .ov285 .k2 { animation-delay: 4s; }
.ov285 .mv { fill: var(--primary); animation: ov285-hl 6s infinite; opacity: 0.35; }
.ov285-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov285-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov285-cap 6s infinite; }
.ov285-cap.k1 { animation-delay: 2s; } .ov285-cap.k2 { animation-delay: 4s; }
.ov285-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov285-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov285-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov285 .hl, .ov285 .mv, .ov285-cap { animation: none; }
  .ov285 .hl, .ov285 .mv { opacity: 1; }
  .ov285-caps { display: flex; flex-direction: column; }
  .ov285-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 1 ? " hl k0" : i === 0 ? " hl k1" : " hl k2")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="160">target 1: successor is the smallest value bigger than 1</text>
      </svg>
      <div className="ov285-caps">
        <span className="ov285-cap">Start at 2: it is bigger than 1, so it is a candidate; go left</span>
        <span className="ov285-cap k1">Node 1 is the target itself: no bigger value on its left</span>
        <span className="ov285-cap k2">The candidate from above is 2, the in-order successor</span>
      </div>
      <div className="ov285-goal">Goal: the next larger value in a BST without a full in-order walk</div>
    </div>
  );
}
