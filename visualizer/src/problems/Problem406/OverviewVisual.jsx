export default function OverviewVisual() {
  const people = [[3, 0], [2, 0], [1, 1]];
  return (
    <div className="ov406" role="img" aria-label="Place the tallest people first; each shorter person is inserted at the index equal to the count of people in front who are at least as tall">
      <style>{`
.ov406 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov406 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov406 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov406 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov406 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov406 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov406 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov406-hl 6s infinite; }
.ov406 .k0 { animation-delay: 0s; } .ov406 .k1 { animation-delay: 2s; } .ov406 .k2 { animation-delay: 4s; }
.ov406 .mv { fill: var(--primary); animation: ov406-hl 6s infinite; opacity: 0.35; }
.ov406-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov406-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov406-cap 6s infinite; }
.ov406-cap.k1 { animation-delay: 2s; } .ov406-cap.k2 { animation-delay: 4s; }
.ov406-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov406-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov406-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov406 .hl, .ov406 .mv, .ov406-cap { animation: none; }
  .ov406 .hl, .ov406 .mv { opacity: 1; }
  .ov406-caps { display: flex; flex-direction: column; }
  .ov406-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {people.map((p, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 110} y="30" width="90" height="44" rx="8" /><text className="tx" x={65 + i * 110} y="50">{"h" + p[0]}</text><text className="dm" x={65 + i * 110} y="66">{"k=" + p[1]}</text></g>)}
        <text className="dm" x="190" y="112">result [[2,0],[1,1],[3,0]]: 1 sits at index 1 with one taller person in front</text>
      </svg>
      <div className="ov406-caps">
        <span className="ov406-cap">Place the tallest first: [3, 0] is the start of the queue</span>
        <span className="ov406-cap k1">Insert [2, 0] at index 0, in front of the taller one</span>
        <span className="ov406-cap k2">Insert [1, 1] at index 1: exactly one taller person is in front, as its k asks</span>
      </div>
      <div className="ov406-goal">Goal: rebuild a queue from heights and front-counts</div>
    </div>
  );
}
