export default function OverviewVisual() {
  const x = (v) => 20 + v * 40;
  return (
    <div className="ov352" role="img" aria-label="Keep sorted disjoint ranges; a new value can join a range, extend one, bridge two neighbours, or start its own range">
      <style>{`
.ov352 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov352 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov352 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov352 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov352 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov352 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov352 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov352-hl 6s infinite; }
.ov352 .k0 { animation-delay: 0s; } .ov352 .k1 { animation-delay: 2s; } .ov352 .k2 { animation-delay: 4s; }
.ov352 .mv { fill: var(--primary); animation: ov352-hl 6s infinite; opacity: 0.35; }
.ov352-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov352-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov352-cap 6s infinite; }
.ov352-cap.k1 { animation-delay: 2s; } .ov352-cap.k2 { animation-delay: 4s; }
.ov352-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov352-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov352-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov352 .hl, .ov352 .mv, .ov352-cap { animation: none; }
  .ov352 .hl, .ov352 .mv { opacity: 1; }
  .ov352-caps { display: flex; flex-direction: column; }
  .ov352-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="20" y1="90" x2="360" y2="90" />
        <rect className="hl k0" x={x(1) - 8} y="66" width="16" height="16" rx="8" />
        <rect className="hl k1" x={x(1) - 8} y="66" width={x(3) - x(1) + 16} height="16" rx="8" />
        <rect className="hl k2" x={x(6) - 8} y="66" width={x(7) - x(6) + 16} height="16" rx="8" />
        {[1, 2, 3, 6, 7].map(v => <text key={v} className="dm" x={x(v)} y="112">{v}</text>)}
      </svg>
      <div className="ov352-caps">
        <span className="ov352-cap">Value 1 starts the range [1, 1]</span>
        <span className="ov352-cap k1">Values 3 and then 2 bridge the gap: the ranges merge into [1, 3]</span>
        <span className="ov352-cap k2">Value 6 then 7 form the second range [6, 7]</span>
      </div>
      <div className="ov352-goal">Goal: summary of the stream as sorted disjoint intervals</div>
    </div>
  );
}
