export default function OverviewVisual() {
  const x = (v) => 20 + v * 40;
  const y = (h) => 150 - h * 20;
  return (
    <div className="ov218" role="img" aria-label="Two buildings on a line; the sweep records a key point each time the tallest active height changes">
      <style>{`
.ov218 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov218 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov218 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov218 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov218 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov218 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov218 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov218-hl 6s infinite; }
.ov218 .k0 { animation-delay: 0s; } .ov218 .k1 { animation-delay: 2s; } .ov218 .k2 { animation-delay: 4s; }
.ov218 .mv { fill: var(--primary); animation: ov218-hl 6s infinite; opacity: 0.35; }
.ov218-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov218-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov218-cap 6s infinite; }
.ov218-cap.k1 { animation-delay: 2s; } .ov218-cap.k2 { animation-delay: 4s; }
.ov218-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov218-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov218-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov218 .hl, .ov218 .mv, .ov218-cap { animation: none; }
  .ov218 .hl, .ov218 .mv { opacity: 1; }
  .ov218-caps { display: flex; flex-direction: column; }
  .ov218-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        <line className="ln" x1="20" y1="150" x2="350" y2="150" />
        <rect className="hl k0" x={x(1)} y={y(3)} width={x(5) - x(1)} height={3 * 20} />
        <rect className="hl k1" x={x(3)} y={y(4)} width={x(8) - x(3)} height={4 * 20} />
        <circle className="mv k0" cx={x(1)} cy={y(3)} r="5" />
        <circle className="mv k1" cx={x(3)} cy={y(4)} r="5" />
        <circle className="mv k2" cx={x(8)} cy={y(0)} r="5" />
        <text className="dm" x={x(1) - 2} y="168">1</text>
        <text className="dm" x={x(3)} y="168">3</text>
        <text className="dm" x={x(5)} y="168">5</text>
        <text className="dm" x={x(8)} y="168">8</text>
      </svg>
      <div className="ov218-caps">
        <span className="ov218-cap">Building A starts at x=1 with height 3, so key point (1, 3)</span>
        <span className="ov218-cap k1">Building B starts at x=3 and is taller, so key point (3, 4)</span>
        <span className="ov218-cap k2">B ends at x=8 with nothing active, so key point (8, 0)</span>
      </div>
      <div className="ov218-goal">Goal: output the key points where the skyline's height changes</div>
    </div>
  );
}
