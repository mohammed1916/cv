export default function OverviewVisual() {
  const a = [4, 9, 5];
  const b = [9, 4, 9, 8, 4];
  return (
    <div className="ov349" role="img" aria-label="Put the first array in a set, then keep each value of the second array that the set contains; a result set drops repeats">
      <style>{`
.ov349 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov349 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov349 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov349 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov349 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov349 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov349 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov349-hl 6s infinite; }
.ov349 .k0 { animation-delay: 0s; } .ov349 .k1 { animation-delay: 2s; } .ov349 .k2 { animation-delay: 4s; }
.ov349 .mv { fill: var(--primary); animation: ov349-hl 6s infinite; opacity: 0.35; }
.ov349-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov349-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov349-cap 6s infinite; }
.ov349-cap.k1 { animation-delay: 2s; } .ov349-cap.k2 { animation-delay: 4s; }
.ov349-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov349-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov349-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov349 .hl, .ov349 .mv, .ov349-cap { animation: none; }
  .ov349 .hl, .ov349 .mv { opacity: 1; }
  .ov349-caps { display: flex; flex-direction: column; }
  .ov349-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {a.map((v, i) => <g key={"a" + i}><rect className="bx hl k0" x={10 + i * 60} y="10" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="32">{v}</text></g>)}
        {b.map((v, i) => <g key={"b" + i}><rect className={"bx" + (v === 9 || v === 4 ? " hl k1" : "")} x={10 + i * 60} y="66" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="88">{v}</text></g>)}
        <rect className="hl k2" x="10" y="112" width="130" height="28" rx="8" />
        <text className="tx" x="75" y="131">result {"{4, 9}"}</text>
      </svg>
      <div className="ov349-caps">
        <span className="ov349-cap">The set holds 4, 9 and 5 from the first array</span>
        <span className="ov349-cap k1">Scan the second array: 9 and 4 are in the set; 8 is not, and repeats are dropped</span>
        <span className="ov349-cap k2">Result set {4, 9}: duplicates removed, order not important</span>
      </div>
      <div className="ov349-goal">Goal: distinct values common to both arrays</div>
    </div>
  );
}
