export default function OverviewVisual() {
  const nums = [1, 2, 3, 4];
  const dp = [0, 0, 1, 2];
  return (
    <div className="ov413" role="img" aria-label="Each step that continues the same difference adds one more slice ending here, so the count grows by the number of slices from the previous step">
      <style>{`
.ov413 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov413 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov413 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov413 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov413 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov413 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov413 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov413-hl 6s infinite; }
.ov413 .k0 { animation-delay: 0s; } .ov413 .k1 { animation-delay: 2s; } .ov413 .k2 { animation-delay: 4s; }
.ov413 .mv { fill: var(--primary); animation: ov413-hl 6s infinite; opacity: 0.35; }
.ov413-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov413-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov413-cap 6s infinite; }
.ov413-cap.k1 { animation-delay: 2s; } .ov413-cap.k2 { animation-delay: 4s; }
.ov413-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov413-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov413-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov413 .hl, .ov413 .mv, .ov413-cap { animation: none; }
  .ov413 .hl, .ov413 .mv { opacity: 1; }
  .ov413-caps { display: flex; flex-direction: column; }
  .ov413-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i >= 2 ? 1 : 0)} x={10 + i * 80} y="16" width="60" height="32" rx="6" /><text className="tx" x={40 + i * 80} y="38">{v}</text><text className="dm" x={40 + i * 80} y="66">{"dp " + dp[i]}</text></g>)}
        <text className="dm" x="190" y="110">slices: [1,2,3], [2,3,4], [1,2,3,4] = 3 in total</text>
      </svg>
      <div className="ov413-caps">
        <span className="ov413-cap">Slice 1, 2, 3 ends at index 2: one slice, dp = 1</span>
        <span className="ov413-cap k1">Slice 2, 3, 4 ends at 3 and extends the previous slice: dp = 2</span>
        <span className="ov413-cap k2">Adding dp values across all ends: 1 + 2 = 3 arithmetic slices</span>
      </div>
      <div className="ov413-goal">Goal: count arithmetic subarrays of length at least three</div>
    </div>
  );
}
