export default function OverviewVisual() {
  const chars = ["2", "+", "(", "3", "-", "1", ")"];
  return (
    <div className="ov224" role="img" aria-label="Read the expression left to right; an open bracket saves the running total and sign, and a close bracket folds the inner total back in">
      <style>{`
.ov224 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov224 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov224 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov224 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov224 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov224 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov224 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov224-hl 6s infinite; }
.ov224 .k0 { animation-delay: 0s; } .ov224 .k1 { animation-delay: 2s; } .ov224 .k2 { animation-delay: 4s; }
.ov224 .mv { fill: var(--primary); animation: ov224-hl 6s infinite; opacity: 0.35; }
.ov224-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov224-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov224-cap 6s infinite; }
.ov224-cap.k1 { animation-delay: 2s; } .ov224-cap.k2 { animation-delay: 4s; }
.ov224-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov224-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov224-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov224 .hl, .ov224 .mv, .ov224-cap { animation: none; }
  .ov224 .hl, .ov224 .mv { opacity: 1; }
  .ov224-caps { display: flex; flex-direction: column; }
  .ov224-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {chars.map((c, i) => (
          <g key={i}>
            <rect className={"bx" + (i <= 1 ? " hl k0" : i <= 5 ? " hl k1" : " hl k2")} x={8 + i * 42} y="8" width="34" height="34" rx="6" />
            <text className="tx" x={25 + i * 42} y="31">{c}</text>
          </g>
        ))}
        <rect className="bx" x="20" y="70" width="150" height="44" rx="8" />
        <text className="dm" x="95" y="88">saved (total 2, sign +)</text>
        <text className="dm" x="95" y="104">inner total 3 - 1 = 2</text>
        <text className="dm" x="240" y="98">total 2 + 2 = 4</text>
      </svg>
      <div className="ov224-caps">
        <span className="ov224-cap">Start with total 2 and sign +, then read the + sign</span>
        <span className="ov224-cap k1">At "(" save total 2 and sign +, then compute 3 - 1 = 2 inside</span>
        <span className="ov224-cap k2">At ")" fold back: saved 2 + inner 2 = 4</span>
      </div>
      <div className="ov224-goal">Goal: evaluate nested brackets with one stack of saved totals</div>
    </div>
  );
}
