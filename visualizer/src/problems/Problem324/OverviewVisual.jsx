export default function OverviewVisual() {
  const sorted = [1, 1, 1, 4, 5, 6];
  const out = [1, 6, 1, 5, 1, 4];
  return (
    <div className="ov324" role="img" aria-label="Sort a copy, then place the small half in reverse at even slots and the large half in reverse at odd slots, so no equal values touch">
      <style>{`
.ov324 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov324 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov324 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov324 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov324 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov324 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov324 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov324-hl 6s infinite; }
.ov324 .k0 { animation-delay: 0s; } .ov324 .k1 { animation-delay: 2s; } .ov324 .k2 { animation-delay: 4s; }
.ov324 .mv { fill: var(--primary); animation: ov324-hl 6s infinite; opacity: 0.35; }
.ov324-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov324-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov324-cap 6s infinite; }
.ov324-cap.k1 { animation-delay: 2s; } .ov324-cap.k2 { animation-delay: 4s; }
.ov324-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov324-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov324-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov324 .hl, .ov324 .mv, .ov324-cap { animation: none; }
  .ov324 .hl, .ov324 .mv { opacity: 1; }
  .ov324-caps { display: flex; flex-direction: column; }
  .ov324-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {sorted.map((v, i) => <g key={"s" + i}><rect className={"bx" + (i < 3 ? " hl k0" : " hl k1")} x={10 + i * 60} y="10" width="46" height="30" rx="6" /><text className="tx" x={33 + i * 60} y="31">{v}</text></g>)}
        {out.map((v, i) => <g key={"o" + i}><rect className="bx hl k2" x={10 + i * 60} y="92" width="46" height="30" rx="6" /><text className="tx" x={33 + i * 60} y="113">{v}</text></g>)}
        <text className="dm" x="190" y="142">small half reversed to even slots; large half reversed to odd slots</text>
      </svg>
      <div className="ov324-caps">
        <span className="ov324-cap">Sort: small half 1, 1, 1 and large half 4, 5, 6</span>
        <span className="ov324-cap k1">Place the large half in reverse on odd slots and the small half in reverse on even slots</span>
        <span className="ov324-cap k2">Result 1, 6, 1, 5, 1, 4: every peak is higher than its neighbours</span>
      </div>
      <div className="ov324-goal">Goal: wiggle order, so each odd index is a peak and each even index a valley</div>
    </div>
  );
}
