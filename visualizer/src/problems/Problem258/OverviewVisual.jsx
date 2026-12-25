export default function OverviewVisual() {
  const steps = [["38", "3 + 8 = 11"], ["11", "1 + 1 = 2"], ["2", "done"]];
  return (
    <div className="ov258" role="img" aria-label="Add the digits of the number, replace the number with that sum, and repeat until a single digit remains">
      <style>{`
.ov258 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov258 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov258 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov258 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov258 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov258 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov258 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov258-hl 6s infinite; }
.ov258 .k0 { animation-delay: 0s; } .ov258 .k1 { animation-delay: 2s; } .ov258 .k2 { animation-delay: 4s; }
.ov258 .mv { fill: var(--primary); animation: ov258-hl 6s infinite; opacity: 0.35; }
.ov258-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov258-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov258-cap 6s infinite; }
.ov258-cap.k1 { animation-delay: 2s; } .ov258-cap.k2 { animation-delay: 4s; }
.ov258-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov258-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov258-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov258 .hl, .ov258 .mv, .ov258-cap { animation: none; }
  .ov258 .hl, .ov258 .mv { opacity: 1; }
  .ov258-caps { display: flex; flex-direction: column; }
  .ov258-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {steps.map((s, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 120} y="20" width="100" height="50" rx="10" /><text className="tx" x={70 + i * 120} y="44">{s[0]}</text><text className="dm" x={70 + i * 120} y="60">{s[1]}</text>{i < 2 ? <line className="ln" x1={124 + i * 120} y1="45" x2={138 + i * 120} y2="45" /> : null}</g>)}
        <text className="dm" x="190" y="108">no loop or extra space: digit sum repeats until one digit</text>
      </svg>
      <div className="ov258-caps">
        <span className="ov258-cap">38: digits 3 and 8 sum to 11</span>
        <span className="ov258-cap k1">11: digits 1 and 1 sum to 2, which is below ten</span>
        <span className="ov258-cap k2">Single digit 2 is the answer</span>
      </div>
      <div className="ov258-goal">Goal: the digital root, repeated digit sums until the value is below 10</div>
    </div>
  );
}
