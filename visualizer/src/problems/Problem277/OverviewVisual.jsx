export default function OverviewVisual() {
  const people = [0, 1, 2];
  return (
    <div className="ov277" role="img" aria-label="Knows is a filter: one candidate survives by removing anyone who knows the next person; then the survivor is checked against everyone">
      <style>{`
.ov277 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov277 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov277 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov277 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov277 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov277 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov277 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov277-hl 6s infinite; }
.ov277 .k0 { animation-delay: 0s; } .ov277 .k1 { animation-delay: 2s; } .ov277 .k2 { animation-delay: 4s; }
.ov277 .mv { fill: var(--primary); animation: ov277-hl 6s infinite; opacity: 0.35; }
.ov277-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov277-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov277-cap 6s infinite; }
.ov277-cap.k1 { animation-delay: 2s; } .ov277-cap.k2 { animation-delay: 4s; }
.ov277-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov277-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov277-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov277 .hl, .ov277 .mv, .ov277-cap { animation: none; }
  .ov277 .hl, .ov277 .mv { opacity: 1; }
  .ov277-caps { display: flex; flex-direction: column; }
  .ov277-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {people.map(p => <g key={p}><circle className={"bx" + (p === 1 ? " hl k2" : p === 0 ? " hl k0" : " hl k1")} cx={70 + p * 110} cy="60" r="24" /><text className="tx" x={70 + p * 110} y="65">{p}</text></g>)}
        <line className="ln" x1="94" y1="60" x2="186" y2="60" />
        <text className="dm" x="140" y="52">0 knows 1: 0 is out</text>
        <text className="dm" x="190" y="130">then 1 is checked: everyone knows 1 and 1 knows nobody</text>
      </svg>
      <div className="ov277-caps">
        <span className="ov277-cap">0 knows 1, so 0 cannot be the celebrity: candidate becomes 1</span>
        <span className="ov277-cap k1">Candidate 1 is checked against 2: no knowing, so 1 stays</span>
        <span className="ov277-cap k2">Verify 1 with one more pass; it is known by all and knows nobody, so the answer is 1</span>
      </div>
      <div className="ov277-goal">Goal: find the celebrity in linear knows calls</div>
    </div>
  );
}
