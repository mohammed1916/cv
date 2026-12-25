export default function OverviewVisual() {
  const meet = [[0, 30, 0], [5, 10, 1], [15, 20, 0]];
  const x = (t) => 20 + t * 9;
  return (
    <div className="ov253" role="img" aria-label="Meetings sorted by start share rooms: a min-heap holds the end time of each busy room, and a new meeting reuses the earliest-ending room if it has finished">
      <style>{`
.ov253 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov253 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov253 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov253 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov253 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov253 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov253 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov253-hl 6s infinite; }
.ov253 .k0 { animation-delay: 0s; } .ov253 .k1 { animation-delay: 2s; } .ov253 .k2 { animation-delay: 4s; }
.ov253 .mv { fill: var(--primary); animation: ov253-hl 6s infinite; opacity: 0.35; }
.ov253-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov253-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov253-cap 6s infinite; }
.ov253-cap.k1 { animation-delay: 2s; } .ov253-cap.k2 { animation-delay: 4s; }
.ov253-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov253-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov253-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov253 .hl, .ov253 .mv, .ov253-cap { animation: none; }
  .ov253 .hl, .ov253 .mv { opacity: 1; }
  .ov253-caps { display: flex; flex-direction: column; }
  .ov253-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <line className="ln" x1="20" y1="22" x2="360" y2="22" />
        {meet.map(([s, e, r], i) => <g key={i}><rect className={"hl k" + i} x={x(s)} y={36 + r * 40} width={(e - s) * 9} height="28" rx="6" /><text className="tx" x={x(s) + (e - s) * 4.5} y={55 + r * 40}>{s + "-" + e}</text></g>)}
        <text className="dm" x="20" y="134">Room A: 0-30, then 15-20 needs a new room</text>
        <text className="dm" x="20" y="152">Room B: 5-10 overlaps 0-30, so it opens</text>
      </svg>
      <div className="ov253-caps">
        <span className="ov253-cap">0-30 takes a room; the heap holds its end time 30</span>
        <span className="ov253-cap k1">5-10 starts before 30, so no room is free: open a second room (heap holds 10 and 30)</span>
        <span className="ov253-cap k2">15-20 starts after 10 finishes, so reuse that room: 2 rooms are enough</span>
      </div>
      <div className="ov253-goal">Goal: minimum number of rooms; the heap size at the end is the answer</div>
    </div>
  );
}
