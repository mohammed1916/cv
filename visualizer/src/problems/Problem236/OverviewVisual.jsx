export default function OverviewVisual() {
  const nodes = [[190, 24, "3"], [110, 86, "5"], [270, 86, "1"], [70, 150, "6"], [150, 150, "2"]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4]];
  return (
    <div className="ov236" role="img" aria-label="A plain binary tree has no order, so each subtree reports whether it found p or q; the first node where both sides report is the answer">
      <style>{`
.ov236 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov236 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov236 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov236 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov236 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov236 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov236 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov236-hl 6s infinite; }
.ov236 .k0 { animation-delay: 0s; } .ov236 .k1 { animation-delay: 2s; } .ov236 .k2 { animation-delay: 4s; }
.ov236 .mv { fill: var(--primary); animation: ov236-hl 6s infinite; opacity: 0.35; }
.ov236-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov236-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov236-cap 6s infinite; }
.ov236-cap.k1 { animation-delay: 2s; } .ov236-cap.k2 { animation-delay: 4s; }
.ov236-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov236-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov236-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov236 .hl, .ov236 .mv, .ov236-cap { animation: none; }
  .ov236 .hl, .ov236 .mv { opacity: 1; }
  .ov236-caps { display: flex; flex-direction: column; }
  .ov236-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 1 ? " hl k0" : i === 2 ? " hl k1" : "")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <circle className="hl k2" cx="190" cy="24" r="22" />
        <text className="dm" x="190" y="176">p = 5 on the left, q = 1 on the right</text>
      </svg>
      <div className="ov236-caps">
        <span className="ov236-cap">The left subtree of 5 returns 5 (p is found)</span>
        <span className="ov236-cap k1">The right subtree of 1 returns 1 (q is found)</span>
        <span className="ov236-cap k2">Root 3 receives one from each side, so 3 is the lowest common ancestor</span>
      </div>
      <div className="ov236-goal">Goal: find the split node using one post-order pass</div>
    </div>
  );
}
