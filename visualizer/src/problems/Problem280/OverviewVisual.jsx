export default function OverviewVisual() {
  const before = [3, 5, 2, 1, 6, 4];
  const after = [3, 5, 1, 6, 2, 4];
  return (
    <div className="ov280" role="img" aria-label="Each pair must go up at even positions and down at odd ones; a pair that breaks the pattern is fixed with one swap">
      <style>{`
.ov280 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov280 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov280 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov280 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov280 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov280 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov280 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov280-hl 6s infinite; }
.ov280 .k0 { animation-delay: 0s; } .ov280 .k1 { animation-delay: 2s; } .ov280 .k2 { animation-delay: 4s; }
.ov280 .mv { fill: var(--primary); animation: ov280-hl 6s infinite; opacity: 0.35; }
.ov280-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov280-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov280-cap 6s infinite; }
.ov280-cap.k1 { animation-delay: 2s; } .ov280-cap.k2 { animation-delay: 4s; }
.ov280-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov280-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov280-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov280 .hl, .ov280 .mv, .ov280-cap { animation: none; }
  .ov280 .hl, .ov280 .mv { opacity: 1; }
  .ov280-caps { display: flex; flex-direction: column; }
  .ov280-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {before.map((v, i) => <g key={"b" + i}><rect className={"bx" + (i === 2 || i === 3 ? " hl k0" : "")} x={10 + i * 60} y="10" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="32">{v}</text></g>)}
        {after.map((v, i) => <g key={"a" + i}><rect className="bx hl k2" x={10 + i * 60} y="90" width="46" height="32" rx="6" /><text className="tx" x={33 + i * 60} y="112">{v}</text></g>)}
        <text className="dm" x="190" y="142">pattern: a ≤ b ≥ c ≤ d ... </text>
      </svg>
      <div className="ov280-caps">
        <span className="ov280-cap">Pair 2 and 1 at positions 2 and 3 breaks the up-down pattern</span>
        <span className="ov280-cap k1">Swap them so the pattern holds locally; the earlier pairs stay correct</span>
        <span className="ov280-cap k2">After all swaps the wiggle holds: 3 ≤ 5 ≥ 1 ≤ 6 ≥ 2 ≤ 4</span>
      </div>
      <div className="ov280-goal">Goal: rearrange so nums[0] ≤ nums[1] ≥ nums[2] ≤ … in one pass</div>
    </div>
  );
}
