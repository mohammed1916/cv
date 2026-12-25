export default function OverviewVisual() {
  const nodes = [[190, 22, "3"], [110, 86, "9"], [270, 86, "20"], [230, 150, "15"], [310, 150, "7"]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4]];
  return (
    <div className="ov404" role="img" aria-label="Pass down whether a node is a left child; a leaf adds its value only when it is on the left">
      <style>{`
.ov404 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov404 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov404 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov404 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov404 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov404 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov404 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov404-hl 6s infinite; }
.ov404 .k0 { animation-delay: 0s; } .ov404 .k1 { animation-delay: 2s; } .ov404 .k2 { animation-delay: 4s; }
.ov404 .mv { fill: var(--primary); animation: ov404-hl 6s infinite; opacity: 0.35; }
.ov404-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov404-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov404-cap 6s infinite; }
.ov404-cap.k1 { animation-delay: 2s; } .ov404-cap.k2 { animation-delay: 4s; }
.ov404-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov404-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov404-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov404 .hl, .ov404 .mv, .ov404-cap { animation: none; }
  .ov404 .hl, .ov404 .mv { opacity: 1; }
  .ov404-caps { display: flex; flex-direction: column; }
  .ov404-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 1 ? " hl k0" : i === 3 ? " hl k1" : "")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="182">left leaves: 9 and 15 → sum 24</text>
      </svg>
      <div className="ov404-caps">
        <span className="ov404-cap">9 is a left child and a leaf: add 9</span>
        <span className="ov404-cap k1">15 is the left child of 20, a leaf: add 15</span>
        <span className="ov404-cap k2">7 is a right child, so it is skipped; total 24</span>
      </div>
      <div className="ov404-goal">Goal: sum of all left-leaf values</div>
    </div>
  );
}
