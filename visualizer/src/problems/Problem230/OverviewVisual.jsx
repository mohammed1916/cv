export default function OverviewVisual() {
  const nodes = [[190, 24, "3"], [100, 86, "1"], [280, 86, "4"], [140, 150, "2"]];
  const edges = [[0, 1], [0, 2], [1, 3]];
  return (
    <div className="ov230" role="img" aria-label="In-order walk of a BST visits values in sorted order; the third visited value is the answer for k = 3">
      <style>{`
.ov230 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov230 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov230 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov230 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov230 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov230 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov230 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov230-hl 6s infinite; }
.ov230 .k0 { animation-delay: 0s; } .ov230 .k1 { animation-delay: 2s; } .ov230 .k2 { animation-delay: 4s; }
.ov230 .mv { fill: var(--primary); animation: ov230-hl 6s infinite; opacity: 0.35; }
.ov230-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov230-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov230-cap 6s infinite; }
.ov230-cap.k1 { animation-delay: 2s; } .ov230-cap.k2 { animation-delay: 4s; }
.ov230-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov230-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov230-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov230 .hl, .ov230 .mv, .ov230-cap { animation: none; }
  .ov230 .hl, .ov230 .mv { opacity: 1; }
  .ov230-caps { display: flex; flex-direction: column; }
  .ov230-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 0 ? " hl k2" : "")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="176">in-order: 1, 2, 3, 4</text>
        <circle className="hl k0" cx="100" cy="86" r="16" />
        <circle className="hl k1" cx="140" cy="150" r="16" />
      </svg>
      <div className="ov230-caps">
        <span className="ov230-cap">Visit 1: the first value in sorted order, count = 1</span>
        <span className="ov230-cap k1">Visit 2: count = 2, the walk goes up to 3 next</span>
        <span className="ov230-cap k2">Visit 3: count = 3, so 3 is the 3rd smallest</span>
      </div>
      <div className="ov230-goal">Goal: stop the in-order walk at the k-th visit</div>
    </div>
  );
}
