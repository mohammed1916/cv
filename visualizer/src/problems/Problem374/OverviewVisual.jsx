export default function OverviewVisual() {
  const steps = [[1, 10, 5, "too low: go up"], [6, 10, 8, "too high: go down"], [6, 7, 6, "found"]];
  return (
    <div className="ov374" role="img" aria-label="Guess the middle of the range; a too-high answer removes the guess and everything above, a too-low answer removes the guess and everything below">
      <style>{`
.ov374 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov374 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov374 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov374 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov374 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov374 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov374 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov374-hl 6s infinite; }
.ov374 .k0 { animation-delay: 0s; } .ov374 .k1 { animation-delay: 2s; } .ov374 .k2 { animation-delay: 4s; }
.ov374 .mv { fill: var(--primary); animation: ov374-hl 6s infinite; opacity: 0.35; }
.ov374-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov374-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov374-cap 6s infinite; }
.ov374-cap.k1 { animation-delay: 2s; } .ov374-cap.k2 { animation-delay: 4s; }
.ov374-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov374-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov374-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov374 .hl, .ov374 .mv, .ov374-cap { animation: none; }
  .ov374 .hl, .ov374 .mv { opacity: 1; }
  .ov374-caps { display: flex; flex-direction: column; }
  .ov374-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {steps.map((s, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x="20" y={12 + i * 36} width="340" height="30" rx="8" /><text className="tx" x="60" y={32 + i * 36}>{"[" + s[0] + ", " + s[1] + "]"}</text><text className="dm" x="230" y={32 + i * 36}>{"guess " + s[2] + ": " + s[3]}</text></g>)}
        <text className="dm" x="190" y="122">pick 6 in [1, 10]: 3 guesses</text>
      </svg>
      <div className="ov374-caps">
        <span className="ov374-cap">Range [1, 10]: guess 5 is too low, so the answer is above 5</span>
        <span className="ov374-cap k1">Range [6, 10]: guess 8 is too high, so the answer is 6 or 7</span>
        <span className="ov374-cap k2">Range [6, 7]: guess 6 is the answer</span>
      </div>
      <div className="ov374-goal">Goal: find the hidden number in log n guesses</div>
    </div>
  );
}
