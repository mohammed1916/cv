export default function OverviewVisual() {
  const nums = [1, 5, 11, 5];
  return (
    <div className="ov416" role="img" aria-label="Find whether some subset sums to half the total; mark reachable sums with a sweep from high to low so each number is used at most once">
      <style>{`
.ov416 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov416 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov416 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov416 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov416 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov416 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov416 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov416-hl 6s infinite; }
.ov416 .k0 { animation-delay: 0s; } .ov416 .k1 { animation-delay: 2s; } .ov416 .k2 { animation-delay: 4s; }
.ov416 .mv { fill: var(--primary); animation: ov416-hl 6s infinite; opacity: 0.35; }
.ov416-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov416-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov416-cap 6s infinite; }
.ov416-cap.k1 { animation-delay: 2s; } .ov416-cap.k2 { animation-delay: 4s; }
.ov416-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov416-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov416-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov416 .hl, .ov416 .mv, .ov416-cap { animation: none; }
  .ov416 .hl, .ov416 .mv { opacity: 1; }
  .ov416-caps { display: flex; flex-direction: column; }
  .ov416-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx" + (v === 11 ? " hl k2" : " hl k" + Math.min(1, i))} x={10 + i * 80} y="16" width="60" height="34" rx="6" /><text className="tx" x={40 + i * 80} y="39">{v}</text></g>)}
        <text className="dm" x="190" y="88">total 22, target 11 = 1 + 5 + 5</text>
        <text className="dm" x="190" y="108">reachable sums marked as the sweep adds each value</text>
      </svg>
      <div className="ov416-caps">
        <span className="ov416-cap">Total 22 is even, so the target half is 11</span>
        <span className="ov416-cap k1">Sweep each value over the reachable sums, from high to low</span>
        <span className="ov416-cap k2">11 becomes reachable through 1 + 5 + 5, so the answer is true</span>
      </div>
      <div className="ov416-goal">Goal: can the array split into two equal-sum parts? Subset sum DP</div>
    </div>
  );
}
