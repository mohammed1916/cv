export default function OverviewVisual() {
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="ov216" role="img" aria-label="Digits 1 to 9 are picked in increasing order; the picks 1, 2 and 6 reach the target sum 9 with three digits">
      <style>{`
.ov216 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov216 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov216 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov216 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov216 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov216 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov216 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov216-hl 6s infinite; }
.ov216 .k0 { animation-delay: 0s; } .ov216 .k1 { animation-delay: 2s; } .ov216 .k2 { animation-delay: 4s; }
.ov216 .mv { fill: var(--primary); animation: ov216-hl 6s infinite; opacity: 0.35; }
.ov216-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov216-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov216-cap 6s infinite; }
.ov216-cap.k1 { animation-delay: 2s; } .ov216-cap.k2 { animation-delay: 4s; }
.ov216-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov216-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov216-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov216 .hl, .ov216 .mv, .ov216-cap { animation: none; }
  .ov216 .hl, .ov216 .mv { opacity: 1; }
  .ov216-caps { display: flex; flex-direction: column; }
  .ov216-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 110">
        {digits.map((d, i) => (
          <g key={i}>
            <rect className={"bx" + (d === 1 || d === 2 || d === 6 ? " hl k" + (d === 1 ? 0 : d === 2 ? 1 : 2) : "")} x={8 + i * 40} y="22" width="34" height="34" rx="6" />
            <text className="tx" x={25 + i * 40} y="45">{d}</text>
          </g>
        ))}
        <text className="dm" x="190" y="92">picks in increasing order: running sum 1, then 3, then 9</text>
      </svg>
      <div className="ov216-caps">
        <span className="ov216-cap">Pick 1: running sum 1, three digits still needed</span>
        <span className="ov216-cap k1">Pick 2: running sum 3, one digit still needed</span>
        <span className="ov216-cap k2">Pick 6: running sum 9 with exactly k = 3 digits, so record [1, 2, 6]</span>
      </div>
      <div className="ov216-goal">Goal: list every set of k distinct digits from 1 to 9 that sums to n</div>
    </div>
  );
}
