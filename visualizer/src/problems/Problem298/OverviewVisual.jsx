export default function OverviewVisual() {
  const nodes = [[90, 22, "1"], [190, 86, "2"], [290, 150, "3"]];
  const edges = [[0, 1], [1, 2]];
  return (
    <div className="ov298" role="img" aria-label="Carry the current run down the tree; a child that is exactly one larger extends it, and any other child starts a new run of length one">
      <style>{`
.ov298 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov298 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov298 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov298 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov298 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov298 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov298 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov298-hl 6s infinite; }
.ov298 .k0 { animation-delay: 0s; } .ov298 .k1 { animation-delay: 2s; } .ov298 .k2 { animation-delay: 4s; }
.ov298 .mv { fill: var(--primary); animation: ov298-hl 6s infinite; opacity: 0.35; }
.ov298-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov298-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov298-cap 6s infinite; }
.ov298-cap.k1 { animation-delay: 2s; } .ov298-cap.k2 { animation-delay: 4s; }
.ov298-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov298-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov298-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov298 .hl, .ov298 .mv, .ov298-cap { animation: none; }
  .ov298 .hl, .ov298 .mv { opacity: 1; }
  .ov298-caps { display: flex; flex-direction: column; }
  .ov298-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx hl k" + i} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="30">run: 1 → 2 → 3, length 3</text>
      </svg>
      <div className="ov298-caps">
        <span className="ov298-cap">Start at 1 with a run of length 1</span>
        <span className="ov298-cap k1">Child 2 is exactly 1 larger, so the run grows to 2</span>
        <span className="ov298-cap k2">Child 3 extends it again: the longest run is 3</span>
      </div>
      <div className="ov298-goal">Goal: longest path where each step increases the value by exactly one</div>
    </div>
  );
}
