export default function OverviewVisual() {
  const meet = [[2, 4], [7, 10]];
  const x = (t) => 20 + t * 30;
  return (
    <div className="ov252" role="img" aria-label="Sort meetings by start, then check each pair of neighbours: if one starts before the previous one ends, the rooms clash">
      <style>{`
.ov252 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov252 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov252 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov252 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov252 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov252 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov252 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov252-hl 6s infinite; }
.ov252 .k0 { animation-delay: 0s; } .ov252 .k1 { animation-delay: 2s; } .ov252 .k2 { animation-delay: 4s; }
.ov252 .mv { fill: var(--primary); animation: ov252-hl 6s infinite; opacity: 0.35; }
.ov252-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov252-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov252-cap 6s infinite; }
.ov252-cap.k1 { animation-delay: 2s; } .ov252-cap.k2 { animation-delay: 4s; }
.ov252-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov252-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov252-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov252 .hl, .ov252 .mv, .ov252-cap { animation: none; }
  .ov252 .hl, .ov252 .mv { opacity: 1; }
  .ov252-caps { display: flex; flex-direction: column; }
  .ov252-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="20" y1="20" x2="360" y2="20" />
        {meet.map(([s, e], i) => <g key={i}><rect className={"hl k" + i} x={x(s)} y={40 + i * 36} width={(e - s) * 30} height="26" rx="6" /><text className="tx" x={x(s) + (e - s) * 15} y={58 + i * 36}>{s + "-" + e}</text></g>)}
        <text className="dm" x="190" y="130">sorted by start: 2-4 then 7-10; 7 is not before 4, no clash</text>
      </svg>
      <div className="ov252-caps">
        <span className="ov252-cap">Sort the meetings by start time: 2-4 first, 7-10 second</span>
        <span className="ov252-cap k1">Check neighbours: 7 starts after 4 ends, so the two do not overlap</span>
        <span className="ov252-cap k2">No pair overlaps, so one room is enough: return true</span>
      </div>
      <div className="ov252-goal">Goal: can one person attend all meetings? Check sorted neighbours only</div>
    </div>
  );
}
