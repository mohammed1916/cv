export default function OverviewVisual() {
  const vals = [1, 10, 3, 5];
  return (
    <div className="ov346" role="img" aria-label="A fixed-size window slides over the stream; each new value enters the queue and the oldest leaves, and the average is the window total divided by its size">
      <style>{`
.ov346 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov346 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov346 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov346 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov346 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov346 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov346 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov346-hl 6s infinite; }
.ov346 .k0 { animation-delay: 0s; } .ov346 .k1 { animation-delay: 2s; } .ov346 .k2 { animation-delay: 4s; }
.ov346 .mv { fill: var(--primary); animation: ov346-hl 6s infinite; opacity: 0.35; }
.ov346-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov346-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov346-cap 6s infinite; }
.ov346-cap.k1 { animation-delay: 2s; } .ov346-cap.k2 { animation-delay: 4s; }
.ov346-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov346-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov346-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov346 .hl, .ov346 .mv, .ov346-cap { animation: none; }
  .ov346 .hl, .ov346 .mv { opacity: 1; }
  .ov346-caps { display: flex; flex-direction: column; }
  .ov346-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {vals.map((v, i) => <g key={i}><rect className={"bx" + (i < 3 ? " hl k" + i : "")} x={10 + i * 80} y="20" width="60" height="34" rx="6" /><text className="tx" x={40 + i * 80} y="43">{v}</text></g>)}
        <rect className="hl k2" x="150" y="14" width="150" height="46" rx="10" />
        <text className="dm" x="190" y="92">window size 3: sums 14 → 18 → 18; averages 4.67, 6</text>
      </svg>
      <div className="ov346-caps">
        <span className="ov346-cap">Window [1, 10, 3]: total 14, average 14 / 3 = 4.67</span>
        <span className="ov346-cap k1">Next value 5 enters; the oldest 1 leaves: window [10, 3, 5]</span>
        <span className="ov346-cap k2">Total 18 over size 3: average 6 — running total avoids re-adding the window</span>
      </div>
      <div className="ov346-goal">Goal: moving average of the last k values in O(1) per value</div>
    </div>
  );
}
