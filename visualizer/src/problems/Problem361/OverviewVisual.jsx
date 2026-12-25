export default function OverviewVisual() {
  const grid = [["E", "0", "E"], ["0", "W", "0"], ["E", "0", "0"]];
  return (
    <div className="ov361" role="img" aria-label="Each empty cell counts enemies in its row and column until a wall; a bomb placed there kills those enemies, so the best empty cell is the one with the highest total">
      <style>{`
.ov361 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov361 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov361 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov361 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov361 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov361 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov361 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov361-hl 6s infinite; }
.ov361 .k0 { animation-delay: 0s; } .ov361 .k1 { animation-delay: 2s; } .ov361 .k2 { animation-delay: 4s; }
.ov361 .mv { fill: var(--primary); animation: ov361-hl 6s infinite; opacity: 0.35; }
.ov361-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov361-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov361-cap 6s infinite; }
.ov361-cap.k1 { animation-delay: 2s; } .ov361-cap.k2 { animation-delay: 4s; }
.ov361-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov361-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov361-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov361 .hl, .ov361 .mv, .ov361-cap { animation: none; }
  .ov361 .hl, .ov361 .mv { opacity: 1; }
  .ov361-caps { display: flex; flex-direction: column; }
  .ov361-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {grid.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (v === "W" ? "" : "") + (r === 1 && c === 0 ? " hl k0" : r === 0 && c === 1 ? " hl k1" : r === 2 && c === 2 ? " hl k2" : "")} x={40 + c * 60} y={12 + r * 46} width="50" height="38" rx="6" /><text className="tx" x={65 + c * 60} y={36 + r * 46}>{v}</text></g>))}
        <text className="dm" x="280" y="50">best empty cells</text>
        <text className="dm" x="280" y="70">score 2 each</text>
      </svg>
      <div className="ov361-caps">
        <span className="ov361-cap">Cell (1,0): column hits E above and below, row stops at the wall: 2</span>
        <span className="ov361-cap k1">Cell (0,1): row hits E on both sides, column stops at the wall: 2</span>
        <span className="ov361-cap k2">Cell (2,2): one E to the left and one above: 2; the best is 2 kills</span>
      </div>
      <div className="ov361-goal">Goal: place one bomb on an empty cell to kill the most enemies, walls block</div>
    </div>
  );
}
