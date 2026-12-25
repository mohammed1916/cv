export default function OverviewVisual() {
  const nodes = [[60, 80, "a"], [190, 40, "b"], [320, 80, "c"]];
  return (
    <div className="ov399" role="img" aria-label="Each division is an edge both ways with its weight; a query multiplies weights along a path from the numerator to the denominator">
      <style>{`
.ov399 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov399 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov399 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov399 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov399 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov399 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov399 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov399-hl 6s infinite; }
.ov399 .k0 { animation-delay: 0s; } .ov399 .k1 { animation-delay: 2s; } .ov399 .k2 { animation-delay: 4s; }
.ov399 .mv { fill: var(--primary); animation: ov399-hl 6s infinite; opacity: 0.35; }
.ov399-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov399-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov399-cap 6s infinite; }
.ov399-cap.k1 { animation-delay: 2s; } .ov399-cap.k2 { animation-delay: 4s; }
.ov399-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov399-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov399-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov399 .hl, .ov399 .mv, .ov399-cap { animation: none; }
  .ov399 .hl, .ov399 .mv { opacity: 1; }
  .ov399-caps { display: flex; flex-direction: column; }
  .ov399-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx hl k" + i} cx={x} cy={y} r="18" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <line className="ln" x1="78" y1="72" x2="172" y2="48" />
        <line className="ln" x1="208" y1="48" x2="302" y2="72" />
        <text className="dm" x="120" y="54">a/b = 2</text>
        <text className="dm" x="260" y="54">b/c = 3</text>
        <text className="tx" x="190" y="142">query a/c = 2 × 3 = 6</text>
      </svg>
      <div className="ov399-caps">
        <span className="ov399-cap">Edge a to b with weight 2 (and b to a with 1/2)</span>
        <span className="ov399-cap k1">Edge b to c with weight 3; the path a to b to c is found by walking edges</span>
        <span className="ov399-cap k2">Multiply 2 × 3 = 6: the value of a/c</span>
      </div>
      <div className="ov399-goal">Goal: ratio of two variables by multiplying weights along a path</div>
    </div>
  );
}
