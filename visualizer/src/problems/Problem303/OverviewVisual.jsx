export default function OverviewVisual() {
  const nums = [-2, 0, 3, -5, 2, -1];
  const pre = [0, -2, -2, 1, -4, -2, -3];
  return (
    <div className="ov303" role="img" aria-label="Store running totals once; a range sum is the total through the right end minus the total just before the left end">
      <style>{`
.ov303 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov303 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov303 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov303 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov303 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov303 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov303 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov303-hl 6s infinite; }
.ov303 .k0 { animation-delay: 0s; } .ov303 .k1 { animation-delay: 2s; } .ov303 .k2 { animation-delay: 4s; }
.ov303 .mv { fill: var(--primary); animation: ov303-hl 6s infinite; opacity: 0.35; }
.ov303-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov303-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov303-cap 6s infinite; }
.ov303-cap.k1 { animation-delay: 2s; } .ov303-cap.k2 { animation-delay: 4s; }
.ov303-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov303-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov303-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov303 .hl, .ov303 .mv, .ov303-cap { animation: none; }
  .ov303 .hl, .ov303 .mv { opacity: 1; }
  .ov303-caps { display: flex; flex-direction: column; }
  .ov303-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 58} y="20" width="48" height="32" rx="6" /><text className="tx" x={34 + i * 58} y="42">{v}</text></g>)}
        {pre.map((v, i) => <g key={"p" + i}><rect className={"bx" + (i === 0 || i === 3 ? " hl k0" : "")} x={10 + i * 50} y="88" width="42" height="30" rx="6" /><text className="tx" x={31 + i * 50} y="108">{v}</text></g>)}
        <text className="dm" x="190" y="140">sumRange(0, 2) = pre[3] - pre[0] = 1 - 0 = 1</text>
      </svg>
      <div className="ov303-caps">
        <span className="ov303-cap">Values row: -2, 0, 3 is the range we want</span>
        <span className="ov303-cap k1">Prefix totals: pre[3] = 1 and pre[0] = 0 are the two ends</span>
        <span className="ov303-cap k2">Difference 1 - 0 = 1: that is sumRange(0, 2)</span>
      </div>
      <div className="ov303-goal">Goal: any range sum in O(1) after one O(n) build</div>
    </div>
  );
}
