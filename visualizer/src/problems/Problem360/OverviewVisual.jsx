export default function OverviewVisual() {
  const xs = [-4, -2, 2, 4];
  const f = (x) => x * x + 3 * x;
  return (
    <div className="ov360" role="img" aria-label="A parabola is lowest near its vertex, so the sorted values fill the output from the outside in: largest at one end for a positive coefficient">
      <style>{`
.ov360 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov360 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov360 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov360 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov360 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov360 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov360 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov360-hl 6s infinite; }
.ov360 .k0 { animation-delay: 0s; } .ov360 .k1 { animation-delay: 2s; } .ov360 .k2 { animation-delay: 4s; }
.ov360 .mv { fill: var(--primary); animation: ov360-hl 6s infinite; opacity: 0.35; }
.ov360-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov360-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov360-cap 6s infinite; }
.ov360-cap.k1 { animation-delay: 2s; } .ov360-cap.k2 { animation-delay: 4s; }
.ov360-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov360-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov360-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov360 .hl, .ov360 .mv, .ov360-cap { animation: none; }
  .ov360 .hl, .ov360 .mv { opacity: 1; }
  .ov360-caps { display: flex; flex-direction: column; }
  .ov360-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {xs.map((x, i) => <g key={i}><rect className={"bx hl k" + (i === 0 ? 0 : i === 3 ? 1 : 2)} x={10 + i * 88} y="20" width="72" height="34" rx="6" /><text className="tx" x={46 + i * 88} y="43">{"f=" + f(x)}</text></g>)}
        <text className="dm" x="190" y="92">a &gt; 0: both ends are the largest values; fill from the back</text>
        <text className="dm" x="190" y="112">f(-4)=4, f(-2)=-2, f(2)=10, f(4)=28</text>
      </svg>
      <div className="ov360-caps">
        <span className="ov360-cap">Both ends of the input map to the largest values; fill the output from the back</span>
        <span className="ov360-cap k1">Pair the outer x values and move inward, placing the bigger output at the end</span>
        <span className="ov360-cap k2">Output sorted ascending: -2, 4, 10, 28</span>
      </div>
      <div className="ov360-goal">Goal: sort a quadratic's values in O(n) by two pointers from the ends</div>
    </div>
  );
}
