export default function OverviewVisual() {
  const nodes = [[190, 22, "1"], [110, 86, "2"], [270, 86, "3"], [70, 150, "5"]];
  const edges = [[0, 1], [0, 2], [1, 3]];
  return (
    <div className="ov257" role="img" aria-label="Depth-first walk of the tree: push each value while going down and record the joined path at each leaf">
      <style>{`
.ov257 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov257 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov257 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov257 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov257 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov257 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov257 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov257-hl 6s infinite; }
.ov257 .k0 { animation-delay: 0s; } .ov257 .k1 { animation-delay: 2s; } .ov257 .k2 { animation-delay: 4s; }
.ov257 .mv { fill: var(--primary); animation: ov257-hl 6s infinite; opacity: 0.35; }
.ov257-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov257-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov257-cap 6s infinite; }
.ov257-cap.k1 { animation-delay: 2s; } .ov257-cap.k2 { animation-delay: 4s; }
.ov257-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov257-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov257-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov257 .hl, .ov257 .mv, .ov257-cap { animation: none; }
  .ov257 .hl, .ov257 .mv { opacity: 1; }
  .ov257-caps { display: flex; flex-direction: column; }
  .ov257-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className="bx" cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <path className="hl k0" d="M 190 22 L 110 86 L 70 150" fill="none" strokeWidth="4" />
        <path className="hl k1" d="M 190 22 L 270 86" fill="none" strokeWidth="4" />
        <text className="dm" x="190" y="182">paths: 1 to 2 to 5, and 1 to 3</text>
      </svg>
      <div className="ov257-caps">
        <span className="ov257-cap">Go down 1 then 2 then 5: a leaf, so record "1→2→5"</span>
        <span className="ov257-cap k1">Pop back up to 1 and go to the other side: the leaf 3 gives "1→3"</span>
        <span className="ov257-cap k2">Two leaves, two paths: the answer lists both</span>
      </div>
      <div className="ov257-goal">Goal: every root-to-leaf path as a string</div>
    </div>
  );
}
