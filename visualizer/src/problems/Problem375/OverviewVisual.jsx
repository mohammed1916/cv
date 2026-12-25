export default function OverviewVisual() {
  return (
    <div className="ov375" role="img" aria-label="The worst case for guessing x is x plus the worse of the two sides; for each range pick the guess that minimises that worst case, using smaller ranges first">
      <style>{`
.ov375 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov375 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov375 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov375 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov375 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov375 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov375 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov375-hl 6s infinite; }
.ov375 .k0 { animation-delay: 0s; } .ov375 .k1 { animation-delay: 2s; } .ov375 .k2 { animation-delay: 4s; }
.ov375 .mv { fill: var(--primary); animation: ov375-hl 6s infinite; opacity: 0.35; }
.ov375-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov375-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov375-cap 6s infinite; }
.ov375-cap.k1 { animation-delay: 2s; } .ov375-cap.k2 { animation-delay: 4s; }
.ov375-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov375-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov375-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov375 .hl, .ov375 .mv, .ov375-cap { animation: none; }
  .ov375 .hl, .ov375 .mv { opacity: 1; }
  .ov375-caps { display: flex; flex-direction: column; }
  .ov375-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[1, 2, 3].map((g, i) => <g key={g}><rect className={"bx hl k" + i} x={20 + i * 116} y="24" width="100" height="44" rx="8" /><text className="tx" x={70 + i * 116} y="52">{"guess " + g}</text><text className="dm" x={70 + i * 116} y="72">{"worst " + [3, 2, 3][i]}</text></g>)}
        <text className="dm" x="190" y="112">range [1, 3]: guess 2 gives worst case 2</text>
      </svg>
      <div className="ov375-caps">
        <span className="ov375-cap">Guess 1 costs 1 plus the worst of the range [2, 3]: total 3</span>
        <span className="ov375-cap k1">Guess 3 costs 3 plus the worst of [1, 2]: total 3 as well</span>
        <span className="ov375-cap k2">Guess 2 leaves one side of one number each: total 2, which is the minimum</span>
      </div>
      <div className="ov375-goal">Goal: minimum money that guarantees a win in the guessing game</div>
    </div>
  );
}
