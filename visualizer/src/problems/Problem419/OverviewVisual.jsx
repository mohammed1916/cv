export default function OverviewVisual() {
  const board = [["X", ".", ".", "X"], [".", ".", ".", "X"], [".", ".", ".", "."]];
  return (
    <div className="ov419" role="img" aria-label="Count each ship by its top-left cell only: an X counts when the cell above and the cell to its left are not X">
      <style>{`
.ov419 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov419 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov419 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov419 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov419 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov419 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov419 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov419-hl 6s infinite; }
.ov419 .k0 { animation-delay: 0s; } .ov419 .k1 { animation-delay: 2s; } .ov419 .k2 { animation-delay: 4s; }
.ov419 .mv { fill: var(--primary); animation: ov419-hl 6s infinite; opacity: 0.35; }
.ov419-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov419-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov419-cap 6s infinite; }
.ov419-cap.k1 { animation-delay: 2s; } .ov419-cap.k2 { animation-delay: 4s; }
.ov419-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov419-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov419-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov419 .hl, .ov419 .mv, .ov419-cap { animation: none; }
  .ov419 .hl, .ov419 .mv { opacity: 1; }
  .ov419-caps { display: flex; flex-direction: column; }
  .ov419-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {board.map((row, r) => row.map((v, c) => <rect key={r + "-" + c} className={"bx" + (v === "X" ? " hl k" + (c === 0 && r === 0 ? 0 : c === 3 && r === 0 ? 0 : 1) : "")} x={20 + c * 60} y={12 + r * 44} width="50" height="36" rx="5" />))}
        <text className="dm" x="250" y="40">top-left of ship 1: count</text>
        <text className="dm" x="250" y="60">top-left of ship 2: count</text>
        <text className="dm" x="250" y="100">the lower X continues ship 2: no count</text>
      </svg>
      <div className="ov419-caps">
        <span className="ov419-cap">Cell (0,0) has nothing above or left as X: one battleship counted</span>
        <span className="ov419-cap k1">Cell (0,3) has nothing above and nothing left as X: second ship counted</span>
        <span className="ov419-cap k2">Cell (1,3) has an X above it, so it belongs to a ship already counted: total 2</span>
      </div>
      <div className="ov419-goal">Goal: count battleships on a board with one-pass top-left detection</div>
    </div>
  );
}
