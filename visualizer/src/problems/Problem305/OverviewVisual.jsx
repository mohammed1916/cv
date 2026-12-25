export default function OverviewVisual() {
  const steps = [[[0, 0]], [[0, 1]], [[2, 2]]];
  return (
    <div className="ov305" role="img" aria-label="Each new land cell starts an island; every land neighbour in a different island merges with it and lowers the island count">
      <style>{`
.ov305 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov305 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov305 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov305 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov305 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov305 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov305 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov305-hl 6s infinite; }
.ov305 .k0 { animation-delay: 0s; } .ov305 .k1 { animation-delay: 2s; } .ov305 .k2 { animation-delay: 4s; }
.ov305 .mv { fill: var(--primary); animation: ov305-hl 6s infinite; opacity: 0.35; }
.ov305-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov305-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov305-cap 6s infinite; }
.ov305-cap.k1 { animation-delay: 2s; } .ov305-cap.k2 { animation-delay: 4s; }
.ov305-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov305-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov305-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov305 .hl, .ov305 .mv, .ov305-cap { animation: none; }
  .ov305 .hl, .ov305 .mv { opacity: 1; }
  .ov305-caps { display: flex; flex-direction: column; }
  .ov305-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => <rect key={r + "-" + c} className={"bx" + (steps[0][0][0] === r && steps[0][0][1] === c ? " hl k0" : "") + (steps[1][0][0] === r && steps[1][0][1] === c ? " hl k1" : "") + (steps[2][0][0] === r && steps[2][0][1] === c ? " hl k2" : "")} x={14 + c * 40} y={10 + r * 40} width="36" height="36" rx="4" />))}
        <text className="dm" x="210" y="30">add (0,0): 1 island</text>
        <text className="dm" x="210" y="60">add (0,1): joins it, still 1</text>
        <text className="dm" x="210" y="90">add (2,2): new island, 2</text>
      </svg>
      <div className="ov305-caps">
        <span className="ov305-cap">Add land at (0,0): a new island, count 1</span>
        <span className="ov305-cap k1">Add land at (0,1): next to the island, merge, count stays 1</span>
        <span className="ov305-cap k2">Add land at (2,2): nothing touches it, a new island, count 2</span>
      </div>
      <div className="ov305-goal">Goal: island count after each addition using union-find</div>
    </div>
  );
}
