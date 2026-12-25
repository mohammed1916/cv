export default function OverviewVisual() {
  return (
    <div className="ov292" role="img" aria-label="Whenever the pile is not a multiple of four, the player to move can leave a multiple of four; with four stones the player to move loses">
      <style>{`
.ov292 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov292 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov292 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov292 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov292 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov292 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov292 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov292-hl 6s infinite; }
.ov292 .k0 { animation-delay: 0s; } .ov292 .k1 { animation-delay: 2s; } .ov292 .k2 { animation-delay: 4s; }
.ov292 .mv { fill: var(--primary); animation: ov292-hl 6s infinite; opacity: 0.35; }
.ov292-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov292-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov292-cap 6s infinite; }
.ov292-cap.k1 { animation-delay: 2s; } .ov292-cap.k2 { animation-delay: 4s; }
.ov292-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov292-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov292-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov292 .hl, .ov292 .mv, .ov292-cap { animation: none; }
  .ov292 .hl, .ov292 .mv { opacity: 1; }
  .ov292-caps { display: flex; flex-direction: column; }
  .ov292-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[0, 1, 2, 3].map(i => <circle key={i} className="bx hl k0" cx={60 + i * 40} cy="40" r="14" />)}
        <text className="dm" x="190" y="70">you take 1: 3 left</text>
        {[0, 1, 2].map(i => <circle key={"b" + i} className="bx hl k1" cx={60 + i * 40} cy="98" r="14" />)}
        <text className="dm" x="190" y="130">opponent takes all 3: you face 0 and lose</text>
      </svg>
      <div className="ov292-caps">
        <span className="ov292-cap">Four stones on the pile: whatever you take (1 to 3), 1 to 3 remain</span>
        <span className="ov292-cap k1">Opponent can take all of them, so the pile is empty on your turn</span>
        <span className="ov292-cap k2">Facing a multiple of four means you lose: return false</span>
      </div>
      <div className="ov292-goal">Goal: decide win or lose when at most three stones may be taken</div>
    </div>
  );
}
