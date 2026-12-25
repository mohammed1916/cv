export default function OverviewVisual() {
  const a = [1, 2, 2, 1];
  const b = [2, 2];
  return (
    <div className="ov350" role="img" aria-label="Count the first array by value; for each value in the second array keep it while its count is positive, subtracting as you go">
      <style>{`
.ov350 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov350 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov350 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov350 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov350 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov350 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov350 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov350-hl 6s infinite; }
.ov350 .k0 { animation-delay: 0s; } .ov350 .k1 { animation-delay: 2s; } .ov350 .k2 { animation-delay: 4s; }
.ov350 .mv { fill: var(--primary); animation: ov350-hl 6s infinite; opacity: 0.35; }
.ov350-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov350-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov350-cap 6s infinite; }
.ov350-cap.k1 { animation-delay: 2s; } .ov350-cap.k2 { animation-delay: 4s; }
.ov350-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov350-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov350-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov350 .hl, .ov350 .mv, .ov350-cap { animation: none; }
  .ov350 .hl, .ov350 .mv { opacity: 1; }
  .ov350-caps { display: flex; flex-direction: column; }
  .ov350-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {a.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 60} y="10" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="32">{v}</text></g>)}
        {b.map((v, i) => <g key={"b" + i}><rect className="bx hl k" x={10 + i * 60} y="66" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="88">{v}</text></g>)}
        <rect className="hl k0" x="10" y="8" width="170" height="36" rx="8" />
        <rect className="hl k1" x="10" y="64" width="110" height="36" rx="8" />
        <rect className="hl k2" x="10" y="112" width="110" height="28" rx="8" />
        <text className="tx" x="65" y="131">result [2, 2]</text>
      </svg>
      <div className="ov350-caps">
        <span className="ov350-cap">Count of 2 in the first array is 2 (and of 1 is 2)</span>
        <span className="ov350-cap k1">Each 2 in the second array takes one from the count: 2 then 2 both fit</span>
        <span className="ov350-cap k2">Result [2, 2]: each value appears as many times as both arrays allow</span>
      </div>
      <div className="ov350-goal">Goal: intersection with multiplicity, as a counted match</div>
    </div>
  );
}
