export default function OverviewVisual() {
  const nodes = [[190, 24, "6"], [110, 86, "2"], [270, 86, "8"], [70, 150, "0"], [150, 150, "4"]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4]];
  return (
    <div className="ov235" role="img" aria-label="In a BST both targets 2 and 4 are smaller than 6, so go left; at node 2 the targets split, so 2 is the answer">
      <style>{`
.ov235 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov235 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov235 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov235 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov235 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov235 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov235 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov235-hl 6s infinite; }
.ov235 .k0 { animation-delay: 0s; } .ov235 .k1 { animation-delay: 2s; } .ov235 .k2 { animation-delay: 4s; }
.ov235 .mv { fill: var(--primary); animation: ov235-hl 6s infinite; opacity: 0.35; }
.ov235-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov235-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov235-cap 6s infinite; }
.ov235-cap.k1 { animation-delay: 2s; } .ov235-cap.k2 { animation-delay: 4s; }
.ov235-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov235-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov235-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov235 .hl, .ov235 .mv, .ov235-cap { animation: none; }
  .ov235 .hl, .ov235 .mv { opacity: 1; }
  .ov235-caps { display: flex; flex-direction: column; }
  .ov235-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className="bx" cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <circle className="hl k0" cx="190" cy="24" r="20" />
        <circle className="hl k1" cx="110" cy="86" r="20" />
        <circle className="hl k2" cx="110" cy="86" r="24" />
        <text className="dm" x="190" y="176">targets 2 and 4 both sit in the left subtree of 6</text>
      </svg>
      <div className="ov235-caps">
        <span className="ov235-cap">At 6 both targets are smaller, so move left</span>
        <span className="ov235-cap k1">At 2 one target is 2 itself and the other, 4, is larger: they split here</span>
        <span className="ov235-cap k2">So 2 is the lowest common ancestor</span>
      </div>
      <div className="ov235-goal">Goal: find the split node by comparing values, without visiting the whole tree</div>
    </div>
  );
}
