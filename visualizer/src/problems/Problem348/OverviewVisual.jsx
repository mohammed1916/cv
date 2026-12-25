export default function OverviewVisual() {
  const board = [["X", "O", ""], ["", "X", "O"], ["", "", "X"]];
  return (
    <div className="ov348" role="img" aria-label="Give player 1 the value +1 and player 2 the value -1 in a row, column or diagonal count; a line of n equal marks is a win, and only lines through the new move are checked">
      <style>{`
.ov348 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov348 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov348 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov348 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov348 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov348 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov348 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov348-hl 6s infinite; }
.ov348 .k0 { animation-delay: 0s; } .ov348 .k1 { animation-delay: 2s; } .ov348 .k2 { animation-delay: 4s; }
.ov348 .mv { fill: var(--primary); animation: ov348-hl 6s infinite; opacity: 0.35; }
.ov348-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov348-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov348-cap 6s infinite; }
.ov348-cap.k1 { animation-delay: 2s; } .ov348-cap.k2 { animation-delay: 4s; }
.ov348-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov348-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov348-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov348 .hl, .ov348 .mv, .ov348-cap { animation: none; }
  .ov348 .hl, .ov348 .mv { opacity: 1; }
  .ov348-caps { display: flex; flex-direction: column; }
  .ov348-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {board.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (r === c ? " hl k2" : "")} x={40 + c * 60} y={12 + r * 50} width="54" height="44" rx="6" /><text className="tx" x={67 + c * 60} y={40 + r * 50}>{v}</text></g>))}
        <text className="dm" x="270" y="50">diagonal X X X</text>
        <text className="dm" x="270" y="70">wins for X</text>
      </svg>
      <div className="ov348-caps">
        <span className="ov348-cap">X plays a move: the running count for its row, column and diagonal updates</span>
        <span className="ov348-cap k1">O's moves reduce the count on their own lines, so they cannot win that line</span>
        <span className="ov348-cap k2">The main diagonal now holds three X marks: X wins</span>
      </div>
      <div className="ov348-goal">Goal: detect a winner after each move in O(1) with line counters</div>
    </div>
  );
}
