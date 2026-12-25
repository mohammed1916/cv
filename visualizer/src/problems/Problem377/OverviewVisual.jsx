export default function OverviewVisual() {
  const dp = [1, 1, 2, 4, 7];
  return (
    <div className="ov377" role="img" aria-label="Count ordered ways to reach each total: a total gets the sum of ways for each smaller total minus a coin value, so each smaller total is already known">
      <style>{`
.ov377 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov377 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov377 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov377 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov377 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov377 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov377 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov377-hl 6s infinite; }
.ov377 .k0 { animation-delay: 0s; } .ov377 .k1 { animation-delay: 2s; } .ov377 .k2 { animation-delay: 4s; }
.ov377 .mv { fill: var(--primary); animation: ov377-hl 6s infinite; opacity: 0.35; }
.ov377-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov377-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov377-cap 6s infinite; }
.ov377-cap.k1 { animation-delay: 2s; } .ov377-cap.k2 { animation-delay: 4s; }
.ov377-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov377-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov377-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov377 .hl, .ov377 .mv, .ov377-cap { animation: none; }
  .ov377 .hl, .ov377 .mv { opacity: 1; }
  .ov377-caps { display: flex; flex-direction: column; }
  .ov377-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {dp.map((v, i) => <g key={i}><rect className={"bx" + (i === 4 ? " hl k2" : i === 3 ? " hl k1" : " hl k0")} x={20 + i * 70} y="20" width="56" height="34" rx="6" /><text className="dm" x={48 + i * 70} y="14">{"sum " + i}</text><text className="tx" x={48 + i * 70} y="42">{v}</text></g>)}
        <text className="dm" x="190" y="92">dp[4] = dp[3] + dp[2] + dp[1] = 4 + 2 + 1 = 7</text>
      </svg>
      <div className="ov377-caps">
        <span className="ov377-cap">dp[0] = 1 (the empty sequence) and dp[1] = 1 (just [1])</span>
        <span className="ov377-cap k1">dp[2] = 2: [1, 1] and [2]; dp[3] = 4</span>
        <span className="ov377-cap k2">dp[4] = dp[3] + dp[2] + dp[1] = 7 ordered ways, the answer</span>
      </div>
      <div className="ov377-goal">Goal: count ordered sequences of coins that add up to target</div>
    </div>
  );
}
