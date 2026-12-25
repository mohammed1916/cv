export default function OverviewVisual() {
  const dp = [0, 1, 2, 3, 2, 1, 2, 3, 4, 3, 2, 3];
  return (
    <div className="ov322" role="img" aria-label="dp[a] is the fewest coins for amount a; each amount tries every coin and takes one more than the best smaller amount it leaves">
      <style>{`
.ov322 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov322 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov322 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov322 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov322 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov322 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov322 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov322-hl 6s infinite; }
.ov322 .k0 { animation-delay: 0s; } .ov322 .k1 { animation-delay: 2s; } .ov322 .k2 { animation-delay: 4s; }
.ov322 .mv { fill: var(--primary); animation: ov322-hl 6s infinite; opacity: 0.35; }
.ov322-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov322-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov322-cap 6s infinite; }
.ov322-cap.k1 { animation-delay: 2s; } .ov322-cap.k2 { animation-delay: 4s; }
.ov322-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov322-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov322-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov322 .hl, .ov322 .mv, .ov322-cap { animation: none; }
  .ov322 .hl, .ov322 .mv { opacity: 1; }
  .ov322-caps { display: flex; flex-direction: column; }
  .ov322-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {dp.map((v, i) => <g key={i}><rect className={"bx" + (i === 11 ? " hl k2" : i === 10 || i === 6 ? " hl k1" : i === 5 ? " hl k0" : "")} x={6 + i * 30} y="22" width="26" height="28" rx="4" /><text className="dm" x={19 + i * 30} y="16">{i}</text><text className="tx" x={19 + i * 30} y="41">{v}</text></g>)}
        <text className="dm" x="190" y="90">coins 1, 2, 5; dp[11] = dp[6] + 1 = 3 (5 + 5 + 1)</text>
      </svg>
      <div className="ov322-caps">
        <span className="ov322-cap">dp[5] = 1: a single coin of 5</span>
        <span className="ov322-cap k1">dp[11] comes from dp[6] + 1 (take a coin of 5 and continue from 6)</span>
        <span className="ov322-cap k2">The answer for amount 11 is 3 coins: 5 + 5 + 1</span>
      </div>
      <div className="ov322-goal">Goal: fewest coins summing to the amount, or -1 if impossible</div>
    </div>
  );
}
