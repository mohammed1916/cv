export default function OverviewVisual() {
  const nodes = [[190, 22, "1", 3], [110, 86, "2", 1], [270, 86, "3", 2], [230, 150, "4", 1], [310, 150, "5", 1]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4]];
  return (
    <div className="ov366" role="img" aria-label="Remove the current leaves in rounds; a node leaves in the round equal to one more than the largest round of its children">
      <style>{`
.ov366 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov366 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov366 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov366 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov366 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov366 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov366 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov366-hl 6s infinite; }
.ov366 .k0 { animation-delay: 0s; } .ov366 .k1 { animation-delay: 2s; } .ov366 .k2 { animation-delay: 4s; }
.ov366 .mv { fill: var(--primary); animation: ov366-hl 6s infinite; opacity: 0.35; }
.ov366-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov366-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov366-cap 6s infinite; }
.ov366-cap.k1 { animation-delay: 2s; } .ov366-cap.k2 { animation-delay: 4s; }
.ov366-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov366-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov366-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov366 .hl, .ov366 .mv, .ov366-cap { animation: none; }
  .ov366 .hl, .ov366 .mv { opacity: 1; }
  .ov366-caps { display: flex; flex-direction: column; }
  .ov366-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t, r], i) => <g key={i}><circle className={"bx hl k" + (r - 1)} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="176">round 1: 4, 5, 2 · round 2: 3 · round 3: 1</text>
      </svg>
      <div className="ov366-caps">
        <span className="ov366-cap">Round 1 removes the leaves 4, 5 and 2</span>
        <span className="ov366-cap k1">Node 3 loses its children, so it is a leaf in round 2</span>
        <span className="ov366-cap k2">Round 3 removes the root 1: answer [[4, 5, 2], [3], [1]]</span>
      </div>
      <div className="ov366-goal">Goal: group nodes by the round in which they are removed</div>
    </div>
  );
}
