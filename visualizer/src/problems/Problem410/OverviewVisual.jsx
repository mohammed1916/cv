export default function OverviewVisual() {
  const nums = [7, 2, 5, 10, 8];
  return (
    <div className="ov410" role="img" aria-label="Guess a maximum sum, then greedily fill parts up to that sum and count them; a bound that needs at most m parts is feasible, so binary search the smallest one">
      <style>{`
.ov410 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov410 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov410 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov410 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov410 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov410 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov410 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov410-hl 6s infinite; }
.ov410 .k0 { animation-delay: 0s; } .ov410 .k1 { animation-delay: 2s; } .ov410 .k2 { animation-delay: 4s; }
.ov410 .mv { fill: var(--primary); animation: ov410-hl 6s infinite; opacity: 0.35; }
.ov410-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov410-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov410-cap 6s infinite; }
.ov410-cap.k1 { animation-delay: 2s; } .ov410-cap.k2 { animation-delay: 4s; }
.ov410-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov410-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov410-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov410 .hl, .ov410 .mv, .ov410-cap { animation: none; }
  .ov410 .hl, .ov410 .mv { opacity: 1; }
  .ov410-caps { display: flex; flex-direction: column; }
  .ov410-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx hl k" + (i < 3 ? 0 : 1)} x={10 + i * 70} y="18" width="58" height="36" rx="6" /><text className="tx" x={39 + i * 70} y="42">{v}</text></g>)}
        <text className="dm" x="190" y="92">bound 18: [7, 2, 5] sums 14 and [10, 8] sums 18: two parts</text>
        <text className="dm" x="190" y="112">the smallest feasible bound is 18</text>
      </svg>
      <div className="ov410-caps">
        <span className="ov410-cap">Try bound 18: greedily fill part 1 with 7, 2, 5 (sum 14, adding 10 would exceed 18)</span>
        <span className="ov410-cap k1">Part 2 takes 10 and 8 (sum 18, within the bound): 2 parts, which is allowed</span>
        <span className="ov410-cap k2">Binary search: 18 is the smallest bound that needs at most 2 parts</span>
      </div>
      <div className="ov410-goal">Goal: split an array into m parts minimising the largest part sum</div>
    </div>
  );
}
