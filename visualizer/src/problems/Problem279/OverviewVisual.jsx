export default function OverviewVisual() {
  const dp = [0, 1, 2, 3, 1, 2, 3, 4, 2, 1, 2, 3, 3];
  return (
    <div className="ov279" role="img" aria-label="Each answer is one square plus the best answer for what is left; fill a table for 0, 1, 2, ... up to n">
      <style>{`
.ov279 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov279 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov279 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov279 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov279 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov279 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov279 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov279-hl 6s infinite; }
.ov279 .k0 { animation-delay: 0s; } .ov279 .k1 { animation-delay: 2s; } .ov279 .k2 { animation-delay: 4s; }
.ov279 .mv { fill: var(--primary); animation: ov279-hl 6s infinite; opacity: 0.35; }
.ov279-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov279-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov279-cap 6s infinite; }
.ov279-cap.k1 { animation-delay: 2s; } .ov279-cap.k2 { animation-delay: 4s; }
.ov279-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov279-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov279-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov279 .hl, .ov279 .mv, .ov279-cap { animation: none; }
  .ov279 .hl, .ov279 .mv { opacity: 1; }
  .ov279-caps { display: flex; flex-direction: column; }
  .ov279-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {dp.map((v, i) => <g key={i}><rect className={"bx" + (i === 12 ? " hl k2" : "")} x={6 + i * 28} y="20" width="24" height="28" rx="4" /><text className="dm" x={18 + i * 28} y="14">{i}</text><text className="tx" x={18 + i * 28} y="38">{v}</text></g>)}
        <rect className="hl k0" x="6" y="20" width="24" height="28" rx="4" />
        <rect className="hl k1" x="62" y="20" width="24" height="28" rx="4" />
        <text className="dm" x="190" y="90">dp[12]: 12 - 4 = 8 has dp 2, so 2 + 1 = 3 (4 + 4 + 4)</text>
      </svg>
      <div className="ov279-caps">
        <span className="ov279-cap">dp[0] = 0, and dp[1] = 1 because 1 is a square</span>
        <span className="ov279-cap k1">Each dp[i] = 1 + min over squares s of dp[i - s]</span>
        <span className="ov279-cap k2">dp[12] = 3, for example 4 + 4 + 4</span>
      </div>
      <div className="ov279-goal">Goal: fewest square numbers that sum to n</div>
    </div>
  );
}
