export default function OverviewVisual() {
  const lo = [2, 1];
  const hi = [3];
  return (
    <div className="ov295" role="img" aria-label="Keep the lower half in a max-heap and the upper half in a min-heap; the two tops are the middle values, and the sizes differ by at most one">
      <style>{`
.ov295 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov295 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov295 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov295 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov295 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov295 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov295 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov295-hl 6s infinite; }
.ov295 .k0 { animation-delay: 0s; } .ov295 .k1 { animation-delay: 2s; } .ov295 .k2 { animation-delay: 4s; }
.ov295 .mv { fill: var(--primary); animation: ov295-hl 6s infinite; opacity: 0.35; }
.ov295-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov295-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov295-cap 6s infinite; }
.ov295-cap.k1 { animation-delay: 2s; } .ov295-cap.k2 { animation-delay: 4s; }
.ov295-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov295-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov295-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov295 .hl, .ov295 .mv, .ov295-cap { animation: none; }
  .ov295 .hl, .ov295 .mv { opacity: 1; }
  .ov295-caps { display: flex; flex-direction: column; }
  .ov295-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <text className="dm" x="60" y="18">lower half (max-heap)</text>
        <text className="dm" x="270" y="18">upper half (min-heap)</text>
        {lo.map((v, i) => <g key={"l" + i}><rect className={"bx" + (i === 0 ? " hl k0" : "")} x={30 + i * 60} y="32" width="48" height="34" rx="6" /><text className="tx" x={54 + i * 60} y="55">{v}</text></g>)}
        {hi.map((v, i) => <g key={"h" + i}><rect className="bx hl k1" x={240 + i * 60} y="32" width="48" height="34" rx="6" /><text className="tx" x={264 + i * 60} y="55">{v}</text></g>)}
        <text className="tx" x="190" y="110">median = (2 + 3) / 2 = 2.5 after 1, 2, 3</text>
        <rect className="hl k2" x="110" y="122" width="160" height="26" rx="8" />
      </svg>
      <div className="ov295-caps">
        <span className="ov295-cap">Insert 1, then 2: lower half holds 1, upper half 2</span>
        <span className="ov295-cap k1">Insert 3: it goes to the upper half, and the tops are 2 and 3</span>
        <span className="ov295-cap k2">The median is the top of the larger heap, or the mean of the two tops</span>
      </div>
      <div className="ov295-goal">Goal: running median in O(log n) per insert</div>
    </div>
  );
}
