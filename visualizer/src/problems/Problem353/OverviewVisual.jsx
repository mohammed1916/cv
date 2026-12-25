export default function OverviewVisual() {
  const body = [[1, 1], [0, 1], [0, 0]];
  const food = [2, 2];
  return (
    <div className="ov353" role="img" aria-label="The head enters the front of a queue and the tail leaves from the back unless food was eaten; a set of occupied cells catches collisions in O(1)">
      <style>{`
.ov353 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov353 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov353 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov353 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov353 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov353 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov353 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov353-hl 6s infinite; }
.ov353 .k0 { animation-delay: 0s; } .ov353 .k1 { animation-delay: 2s; } .ov353 .k2 { animation-delay: 4s; }
.ov353 .mv { fill: var(--primary); animation: ov353-hl 6s infinite; opacity: 0.35; }
.ov353-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov353-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov353-cap 6s infinite; }
.ov353-cap.k1 { animation-delay: 2s; } .ov353-cap.k2 { animation-delay: 4s; }
.ov353-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov353-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov353-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov353 .hl, .ov353 .mv, .ov353-cap { animation: none; }
  .ov353 .hl, .ov353 .mv { opacity: 1; }
  .ov353-caps { display: flex; flex-direction: column; }
  .ov353-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => <rect key={r + "-" + c} className="bx" x={40 + c * 50} y={10 + r * 46} width="44" height="40" rx="4" />))}
        {body.map(([r, c], i) => <rect key={"b" + i} className={"hl k" + Math.min(2, i)} x={40 + c * 50} y={10 + r * 46} width="44" height="40" rx="4" />)}
        <circle className="mv" cx={40 + food[1] * 50 + 22} cy={10 + food[0] * 46 + 20} r="7" />
        <text className="dm" x="270" y="50">food: eat grows the body</text>
        <text className="dm" x="270" y="72">a move without food drops the tail</text>
      </svg>
      <div className="ov353-caps">
        <span className="ov353-cap">Snake of length 3 moves: the head enters a new cell at the front</span>
        <span className="ov353-cap k1">Without food the tail cell leaves from the back of the queue</span>
        <span className="ov353-cap k2">Eating the food keeps the tail, so the body grows and the score rises</span>
      </div>
      <div className="ov353-goal">Goal: report the score after each move, or -1 when the snake hits a wall or itself</div>
    </div>
  );
}
