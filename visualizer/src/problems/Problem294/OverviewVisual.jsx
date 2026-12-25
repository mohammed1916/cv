export default function OverviewVisual() {
  const st = ["+", "+", "+", "+"];
  const next = ["+", "-", "-", "+"];
  return (
    <div className="ov294" role="img" aria-label="Search flips: a move wins if the resulting position leaves the opponent with no winning move; a player with a winning flip picks it">
      <style>{`
.ov294 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov294 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov294 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov294 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov294 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov294 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov294 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov294-hl 6s infinite; }
.ov294 .k0 { animation-delay: 0s; } .ov294 .k1 { animation-delay: 2s; } .ov294 .k2 { animation-delay: 4s; }
.ov294 .mv { fill: var(--primary); animation: ov294-hl 6s infinite; opacity: 0.35; }
.ov294-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov294-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov294-cap 6s infinite; }
.ov294-cap.k1 { animation-delay: 2s; } .ov294-cap.k2 { animation-delay: 4s; }
.ov294-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov294-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov294-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov294 .hl, .ov294 .mv, .ov294-cap { animation: none; }
  .ov294 .hl, .ov294 .mv { opacity: 1; }
  .ov294-caps { display: flex; flex-direction: column; }
  .ov294-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {st.map((c, i) => <rect key={"s" + i} className={"bx" + (i === 1 || i === 2 ? " hl k0" : "")} x={20 + i * 50} y="10" width="40" height="34" rx="6" />)}
        {next.map((c, i) => <rect key={"n" + i} className={"bx hl k" + (i === 0 ? 1 : 2)} x={230 + i * 36} y="70" width="30" height="34" rx="6" />)}
        <text className="tx" x="190" y="122">flip the middle "++" to "+--+"</text>
        <text className="dm" x="190" y="142">opponent has no "++" left, so they cannot move</text>
      </svg>
      <div className="ov294-caps">
        <span className="ov294-cap">Flip the middle pair: the board becomes "+--+"</span>
        <span className="ov294-cap k1">The opponent has no adjacent "++" left and cannot flip</span>
        <span className="ov294-cap k2">The first player wins, so "++++" is a win: return true</span>
      </div>
      <div className="ov294-goal">Goal: does the first player have a forced win with the flip game?</div>
    </div>
  );
}
