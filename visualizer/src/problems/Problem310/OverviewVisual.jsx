export default function OverviewVisual() {
  const nodes = [[30, 60], [110, 60], [190, 60], [270, 60], [350, 60]];
  const layer = [0, 4, 1, 3];
  return (
    <div className="ov310" role="img" aria-label="Remove all leaves layer by layer; the last one or two nodes left are the centres of the tree, the minimum-height roots">
      <style>{`
.ov310 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov310 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov310 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov310 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov310 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov310 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov310 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov310-hl 6s infinite; }
.ov310 .k0 { animation-delay: 0s; } .ov310 .k1 { animation-delay: 2s; } .ov310 .k2 { animation-delay: 4s; }
.ov310 .mv { fill: var(--primary); animation: ov310-hl 6s infinite; opacity: 0.35; }
.ov310-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov310-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov310-cap 6s infinite; }
.ov310-cap.k1 { animation-delay: 2s; } .ov310-cap.k2 { animation-delay: 4s; }
.ov310-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov310-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov310-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov310 .hl, .ov310 .mv, .ov310-cap { animation: none; }
  .ov310 .hl, .ov310 .mv { opacity: 1; }
  .ov310-caps { display: flex; flex-direction: column; }
  .ov310-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[0, 1, 2, 3].map(i => <line key={i} className="ln" x1={nodes[i][0]} y1="60" x2={nodes[i + 1][0]} y2="60" />)}
        {nodes.map(([x], i) => <circle key={i} className={"bx" + (i === 2 ? " hl k2" : layer.indexOf(i) < 2 ? " hl k0" : " hl k1")} cx={x} cy="60" r="16" />)}
        <text className="dm" x="190" y="112">path of 5 nodes: centre is node 2</text>
      </svg>
      <div className="ov310-caps">
        <span className="ov310-cap">Leaves 0 and 4 are the first layer removed</span>
        <span className="ov310-cap k1">Then 1 and 3 become leaves and go next</span>
        <span className="ov310-cap k2">Node 2 is the last one left: the minimum-height root</span>
      </div>
      <div className="ov310-goal">Goal: roots of minimum-height trees by peeling leaves in layers</div>
    </div>
  );
}
