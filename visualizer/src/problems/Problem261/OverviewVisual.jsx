export default function OverviewVisual() {
  const nodes = [[60, 30, "0"], [190, 30, "1"], [320, 30, "2"], [60, 130, "3"], [190, 130, "4"]];
  const edges = [[0, 1], [1, 2], [0, 3], [3, 4]];
  return (
    <div className="ov261" role="img" aria-label="A tree on n nodes has n - 1 edges and no cycle; union the endpoints of each edge, and an edge whose ends are already joined closes a cycle">
      <style>{`
.ov261 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov261 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov261 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov261 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov261 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov261 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov261 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov261-hl 6s infinite; }
.ov261 .k0 { animation-delay: 0s; } .ov261 .k1 { animation-delay: 2s; } .ov261 .k2 { animation-delay: 4s; }
.ov261 .mv { fill: var(--primary); animation: ov261-hl 6s infinite; opacity: 0.35; }
.ov261-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov261-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov261-cap 6s infinite; }
.ov261-cap.k1 { animation-delay: 2s; } .ov261-cap.k2 { animation-delay: 4s; }
.ov261-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov261-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov261-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov261 .hl, .ov261 .mv, .ov261-cap { animation: none; }
  .ov261 .hl, .ov261 .mv { opacity: 1; }
  .ov261-caps { display: flex; flex-direction: column; }
  .ov261-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className={"ln" + (i < 2 ? "" : "")} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className="bx" cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <rect className="hl k0" x="30" y="10" width="190" height="40" rx="10" />
        <rect className="hl k1" x="30" y="110" width="190" height="40" rx="10" />
        <text className="dm" x="190" y="164">5 nodes and 4 edges, no cycle: a valid tree</text>
      </svg>
      <div className="ov261-caps">
        <span className="ov261-cap">Union 0 with 1, then 1 with 2: they all share one root</span>
        <span className="ov261-cap k1">Union 0 with 3 and 3 with 4: still no edge joins two nodes already in one set</span>
        <span className="ov261-cap k2">4 edges on 5 nodes with no cycle, so the graph is a valid tree</span>
      </div>
      <div className="ov261-goal">Goal: decide if the edges form one tree with no cycle</div>
    </div>
  );
}
