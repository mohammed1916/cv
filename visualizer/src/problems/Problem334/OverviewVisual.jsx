export default function OverviewVisual() {
  const nums = [2, 1, 5, 0, 4, 6];
  return (
    <div className="ov334" role="img" aria-label="Track the smallest value so far and the smallest value that already has a smaller value before it; any later value above the second one completes a triplet">
      <style>{`
.ov334 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov334 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov334 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov334 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov334 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov334 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov334 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov334-hl 6s infinite; }
.ov334 .k0 { animation-delay: 0s; } .ov334 .k1 { animation-delay: 2s; } .ov334 .k2 { animation-delay: 4s; }
.ov334 .mv { fill: var(--primary); animation: ov334-hl 6s infinite; opacity: 0.35; }
.ov334-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov334-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov334-cap 6s infinite; }
.ov334-cap.k1 { animation-delay: 2s; } .ov334-cap.k2 { animation-delay: 4s; }
.ov334-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov334-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov334-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov334 .hl, .ov334 .mv, .ov334-cap { animation: none; }
  .ov334 .hl, .ov334 .mv { opacity: 1; }
  .ov334-caps { display: flex; flex-direction: column; }
  .ov334-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx" + (i === 1 ? " hl k0" : i === 4 ? " hl k1" : i === 5 ? " hl k2" : "")} x={10 + i * 60} y="14" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="37">{v}</text></g>)}
        <text className="dm" x="190" y="84">first = 1, second = 4 (after 1), 6 is above 4: triplet 1, 4, 6</text>
        <text className="dm" x="190" y="110">no need for the full triplet to be stored</text>
      </svg>
      <div className="ov334-caps">
        <span className="ov334-cap">Value 1 becomes the smallest so far</span>
        <span className="ov334-cap k1">Value 4 is above 1: it becomes the second, a value with a smaller value before it</span>
        <span className="ov334-cap k2">Value 6 is above the second value, so the triplet 1, 4, 6 exists: return true</span>
      </div>
      <div className="ov334-goal">Goal: detect an increasing subsequence of length 3 in one pass</div>
    </div>
  );
}
