export default function OverviewVisual() {
  const nums = [-2, 5, -1];
  const pre = [0, -2, 3, 2];
  return (
    <div className="ov327" role="img" aria-label="Count pairs of prefix sums whose difference lies in [lower, upper]; sorted halves let two pointers count the qualifying cross pairs during a merge">
      <style>{`
.ov327 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov327 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov327 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov327 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov327 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov327 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov327 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov327-hl 6s infinite; }
.ov327 .k0 { animation-delay: 0s; } .ov327 .k1 { animation-delay: 2s; } .ov327 .k2 { animation-delay: 4s; }
.ov327 .mv { fill: var(--primary); animation: ov327-hl 6s infinite; opacity: 0.35; }
.ov327-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov327-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov327-cap 6s infinite; }
.ov327-cap.k1 { animation-delay: 2s; } .ov327-cap.k2 { animation-delay: 4s; }
.ov327-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov327-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov327-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov327 .hl, .ov327 .mv, .ov327-cap { animation: none; }
  .ov327 .hl, .ov327 .mv { opacity: 1; }
  .ov327-caps { display: flex; flex-direction: column; }
  .ov327-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={20 + i * 70} y="10" width="54" height="34" rx="6" /><text className="tx" x={47 + i * 70} y="33">{v}</text></g>)}
        {pre.map((v, i) => <g key={"p" + i}><rect className={"bx" + (i === 0 ? " hl k0" : "")} x={20 + i * 70} y="66" width="54" height="30" rx="6" /><text className="tx" x={47 + i * 70} y="86">{v}</text></g>)}
        <text className="dm" x="190" y="126">range [-2, 2]: pairs (0,-2), (-2,2... ) give sums -2, 2, and 1 more, total 3</text>
      </svg>
      <div className="ov327-caps">
        <span className="ov327-cap">Prefix sums are 0, -2, 3, 2</span>
        <span className="ov327-cap k1">Pairs whose difference lies in [-2, 2] are counted from sorted halves</span>
        <span className="ov327-cap k2">Three pairs qualify, so the count is 3</span>
      </div>
      <div className="ov327-goal">Goal: count subarrays whose sum lies in a range, in O(n log n) by merge sort</div>
    </div>
  );
}
