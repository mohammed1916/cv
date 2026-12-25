export default function OverviewVisual() {
  const secret = ["1", "8", "0", "7"];
  const guess = ["7", "8", "1", "0"];
  return (
    <div className="ov299" role="img" aria-label="Count exact matches first (bulls); the leftover secret digits can pay for the guess digits in the wrong place, and each payment is a cow">
      <style>{`
.ov299 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov299 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov299 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov299 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov299 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov299 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov299 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov299-hl 6s infinite; }
.ov299 .k0 { animation-delay: 0s; } .ov299 .k1 { animation-delay: 2s; } .ov299 .k2 { animation-delay: 4s; }
.ov299 .mv { fill: var(--primary); animation: ov299-hl 6s infinite; opacity: 0.35; }
.ov299-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov299-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov299-cap 6s infinite; }
.ov299-cap.k1 { animation-delay: 2s; } .ov299-cap.k2 { animation-delay: 4s; }
.ov299-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov299-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov299-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov299 .hl, .ov299 .mv, .ov299-cap { animation: none; }
  .ov299 .hl, .ov299 .mv { opacity: 1; }
  .ov299-caps { display: flex; flex-direction: column; }
  .ov299-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {secret.map((d, i) => <g key={"s" + i}><rect className={"bx" + (d === guess[i] ? " hl k0" : "")} x={20 + i * 56} y="12" width="44" height="34" rx="6" /><text className="tx" x={42 + i * 56} y="35">{d}</text></g>)}
        {guess.map((d, i) => <g key={"g" + i}><rect className={"bx" + (d !== secret[i] ? " hl k1" : "")} x={20 + i * 56} y="66" width="44" height="34" rx="6" /><text className="tx" x={42 + i * 56} y="89">{d}</text></g>)}
        <rect className="hl k2" x="20" y="116" width="200" height="28" rx="8" />
        <text className="tx" x="120" y="135">bulls 1, cows 3</text>
      </svg>
      <div className="ov299-caps">
        <span className="ov299-cap">Position 1 matches (8 = 8): one bull; the other digits are not in place</span>
        <span className="ov299-cap k1">Leftover secret 1, 0, 7 and guess 7, 1, 0 pair up as wrong-place matches</span>
        <span className="ov299-cap k2">Result: 1 bull and 3 cows, as one string "1A3B"</span>
      </div>
      <div className="ov299-goal">Goal: count bulls (right digit, right place) and cows (right digit, wrong place)</div>
    </div>
  );
}
