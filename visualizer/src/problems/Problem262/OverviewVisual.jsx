export default function OverviewVisual() {
  const rows = [["day 1", "3 trips", "1 cancelled", "0.33"], ["day 2", "2 trips", "0 cancelled", "0.00"]];
  return (
    <div className="ov262" role="img" aria-label="Remove trips that use a banned user, then group the rest by day and divide cancelled trips by total trips for each day">
      <style>{`
.ov262 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov262 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov262 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov262 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov262 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov262 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov262 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov262-hl 6s infinite; }
.ov262 .k0 { animation-delay: 0s; } .ov262 .k1 { animation-delay: 2s; } .ov262 .k2 { animation-delay: 4s; }
.ov262 .mv { fill: var(--primary); animation: ov262-hl 6s infinite; opacity: 0.35; }
.ov262-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov262-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov262-cap 6s infinite; }
.ov262-cap.k1 { animation-delay: 2s; } .ov262-cap.k2 { animation-delay: 4s; }
.ov262-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov262-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov262-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov262 .hl, .ov262 .mv, .ov262-cap { animation: none; }
  .ov262 .hl, .ov262 .mv { opacity: 1; }
  .ov262-caps { display: flex; flex-direction: column; }
  .ov262-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={20 + i * 50} width="340" height="40" rx="8" /><text className="tx" x="50" y={45 + i * 50}>{r[0]}</text><text className="dm" x="190" y={45 + i * 50}>{r[1] + ", " + r[2]}</text><text className="tx" x="330" y={45 + i * 50}>{r[3]}</text></g>)}
        <text className="dm" x="190" y="130">a banned user's trips are dropped before counting</text>
        <text className="dm" x="190" y="150">ratio = cancelled / total, rounded to two places</text>
      </svg>
      <div className="ov262-caps">
        <span className="ov262-cap">Drop trips where the client or driver is banned, then group by day</span>
        <span className="ov262-cap k1">Day 1: 1 cancelled out of 3 trips, so the ratio is 0.33</span>
        <span className="ov262-cap k2">Day 2 has no cancellations: ratio 0.00</span>
      </div>
      <div className="ov262-goal">Goal: per-day cancellation rate over unbanned trips only (SQL in the solution)</div>
    </div>
  );
}
