export default function OverviewVisual() {
  const prices = [1, 2, 3, 0, 2];
  return (
    <div className="ov309" role="img" aria-label="Track three states each day: holding a share, just sold (cooldown), and resting; a buy must come from a day that was resting">
      <style>{`
.ov309 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov309 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov309 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov309 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov309 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov309 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov309 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov309-hl 6s infinite; }
.ov309 .k0 { animation-delay: 0s; } .ov309 .k1 { animation-delay: 2s; } .ov309 .k2 { animation-delay: 4s; }
.ov309 .mv { fill: var(--primary); animation: ov309-hl 6s infinite; opacity: 0.35; }
.ov309-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov309-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov309-cap 6s infinite; }
.ov309-cap.k1 { animation-delay: 2s; } .ov309-cap.k2 { animation-delay: 4s; }
.ov309-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov309-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov309-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov309 .hl, .ov309 .mv, .ov309-cap { animation: none; }
  .ov309 .hl, .ov309 .mv { opacity: 1; }
  .ov309-caps { display: flex; flex-direction: column; }
  .ov309-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {prices.map((p, i) => <g key={i}><rect className="bx" x={10 + i * 70} y="10" width="58" height="34" rx="6" /><text className="tx" x={39 + i * 70} y="33">{p}</text></g>)}
        <rect className="hl k0" x="10" y="10" width="58" height="34" rx="6" />
        <rect className="hl k1" x="150" y="10" width="128" height="34" rx="6" />
        <rect className="hl k2" x="290" y="10" width="78" height="34" rx="6" />
        <text className="dm" x="190" y="80">buy 1, sell 3 (profit 2), cooldown, buy 0, sell 2 (profit 2)</text>
        <text className="tx" x="190" y="112">best total profit = 3</text>
      </svg>
      <div className="ov309-caps">
        <span className="ov309-cap">Day 0 price 1: buy, enter the holding state</span>
        <span className="ov309-cap k1">Day 2 sell at 3: profit 2; next day is cooldown</span>
        <span className="ov309-cap k2">Buy at 0 after the cooldown, sell at 2: total 3</span>
      </div>
      <div className="ov309-goal">Goal: maximum profit with a one-day cooldown after each sale</div>
    </div>
  );
}
