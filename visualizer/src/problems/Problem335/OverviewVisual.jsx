export default function OverviewVisual() {
  const pts = [[190, 110], [190, 40], [120, 40], [120, 110], [150, 110]];
  return (
    <div className="ov335" role="img" aria-label="Each new move can only cross an earlier move in one of three shapes; test those shapes against the last few moves">
      <style>{`
.ov335 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov335 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov335 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov335 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov335 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov335 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov335 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov335-hl 6s infinite; }
.ov335 .k0 { animation-delay: 0s; } .ov335 .k1 { animation-delay: 2s; } .ov335 .k2 { animation-delay: 4s; }
.ov335 .mv { fill: var(--primary); animation: ov335-hl 6s infinite; opacity: 0.35; }
.ov335-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov335-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov335-cap 6s infinite; }
.ov335-cap.k1 { animation-delay: 2s; } .ov335-cap.k2 { animation-delay: 4s; }
.ov335-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov335-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov335-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov335 .hl, .ov335 .mv, .ov335-cap { animation: none; }
  .ov335 .hl, .ov335 .mv { opacity: 1; }
  .ov335-caps { display: flex; flex-direction: column; }
  .ov335-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <path className="ln" d={"M " + pts.map(p => p.join(" ")).join(" L ")} fill="none" />
        <path className="hl k2" d="M 120 110 L 150 110" fill="none" strokeWidth="4" />
        <text className="dm" x="190" y="160">the last move (up/left/down/right) crosses the one 3 back</text>
      </svg>
      <div className="ov335-caps">
        <span className="ov335-cap">Walk north, then west, then south, each move of length 2 or so</span>
        <span className="ov335-cap k1">The fourth move from the start touches the first and makes a closed loop</span>
        <span className="ov335-cap k2">A move that touches or crosses an earlier one in these shapes means return true</span>
      </div>
      <div className="ov335-goal">Goal: does a path of moves ever cross itself? Check only the nearby moves</div>
    </div>
  );
}
