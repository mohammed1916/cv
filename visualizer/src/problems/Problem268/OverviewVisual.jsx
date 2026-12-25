export default function OverviewVisual() {
  const nums = [3, 0, 1];
  return (
    <div className="ov268" role="img" aria-label="The full range 0..n adds up to n(n+1)/2; subtract the sum of the values you were given, and the gap is the missing number">
      <style>{`
.ov268 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov268 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov268 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov268 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov268 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov268 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov268 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov268-hl 6s infinite; }
.ov268 .k0 { animation-delay: 0s; } .ov268 .k1 { animation-delay: 2s; } .ov268 .k2 { animation-delay: 4s; }
.ov268 .mv { fill: var(--primary); animation: ov268-hl 6s infinite; opacity: 0.35; }
.ov268-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov268-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov268-cap 6s infinite; }
.ov268-cap.k1 { animation-delay: 2s; } .ov268-cap.k2 { animation-delay: 4s; }
.ov268-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov268-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov268-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov268 .hl, .ov268 .mv, .ov268-cap { animation: none; }
  .ov268 .hl, .ov268 .mv { opacity: 1; }
  .ov268-caps { display: flex; flex-direction: column; }
  .ov268-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 140">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 70} y="10" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="33">{v}</text></g>)}
        <rect className="hl k0" x="10" y="4" width="200" height="46" rx="8" />
        <text className="dm" x="190" y="78">expected 0+1+2+3 = 6</text>
        <rect className="hl k1" x="10" y="90" width="200" height="30" rx="8" />
        <text className="dm" x="190" y="110">actual 3+0+1 = 4</text>
        <rect className="hl k2" x="220" y="90" width="140" height="30" rx="8" />
        <text className="tx" x="290" y="110">6 - 4 = 2</text>
      </svg>
      <div className="ov268-caps">
        <span className="ov268-cap">Full sum of 0..3 is 6</span>
        <span className="ov268-cap k1">The values in the array add up to 4</span>
        <span className="ov268-cap k2">Gap 6 - 4 = 2, so 2 is the missing number</span>
      </div>
      <div className="ov268-goal">Goal: find the missing number in O(n) with no sort or extra array</div>
    </div>
  );
}
