export default function OverviewVisual() {
  const before = [[0, 1, 0], [0, 1, 0], [0, 1, 0]];
  const after = [[0, 0, 0], [1, 1, 1], [0, 0, 0]];
  return (
    <div className="ov289" role="img" aria-label="Count each cell's live neighbours on the untouched board, then write the next state into a copy; the copy replaces the board at the end">
      <style>{`
.ov289 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov289 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov289 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov289 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov289 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov289 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov289 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov289-hl 6s infinite; }
.ov289 .k0 { animation-delay: 0s; } .ov289 .k1 { animation-delay: 2s; } .ov289 .k2 { animation-delay: 4s; }
.ov289 .mv { fill: var(--primary); animation: ov289-hl 6s infinite; opacity: 0.35; }
.ov289-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov289-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov289-cap 6s infinite; }
.ov289-cap.k1 { animation-delay: 2s; } .ov289-cap.k2 { animation-delay: 4s; }
.ov289-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov289-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov289-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov289 .hl, .ov289 .mv, .ov289-cap { animation: none; }
  .ov289 .hl, .ov289 .mv { opacity: 1; }
  .ov289-caps { display: flex; flex-direction: column; }
  .ov289-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {before.map((row, r) => row.map((v, c) => <rect key={"b" + r + c} className={"bx" + (v ? " hl k0" : "")} x={10 + c * 36} y={14 + r * 36} width="32" height="32" rx="4" />))}
        {after.map((row, r) => row.map((v, c) => <rect key={"a" + r + c} className={"bx" + (v ? " hl k2" : "")} x={210 + c * 36} y={14 + r * 36} width="32" height="32" rx="4" />))}
        <text className="dm" x="50" y="140">before</text>
        <text className="dm" x="250" y="140">after</text>
        <text className="dm" x="190" y="164">centre has 2 live neighbours: it survives</text>
      </svg>
      <div className="ov289-caps">
        <span className="ov289-cap">Centre cell has 2 live neighbours, so it stays alive</span>
        <span className="ov289-cap k1">An ends cell has 1 live neighbour, so it dies; a dead cell at the side gets 3 and comes alive</span>
        <span className="ov289-cap k2">Copy the next state back: a vertical bar becomes a horizontal bar</span>
      </div>
      <div className="ov289-goal">Goal: apply the life rules to every cell using only old values</div>
    </div>
  );
}
