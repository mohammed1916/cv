export default function OverviewVisual() {
  const bulbs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <div className="ov319" role="img" aria-label="A bulb is toggled once for each divisor; bulbs with an odd number of divisors end on, and those are exactly the perfect squares">
      <style>{`
.ov319 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov319 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov319 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov319 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov319 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov319 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov319 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov319-hl 6s infinite; }
.ov319 .k0 { animation-delay: 0s; } .ov319 .k1 { animation-delay: 2s; } .ov319 .k2 { animation-delay: 4s; }
.ov319 .mv { fill: var(--primary); animation: ov319-hl 6s infinite; opacity: 0.35; }
.ov319-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov319-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov319-cap 6s infinite; }
.ov319-cap.k1 { animation-delay: 2s; } .ov319-cap.k2 { animation-delay: 4s; }
.ov319-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov319-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov319-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov319 .hl, .ov319 .mv, .ov319-cap { animation: none; }
  .ov319 .hl, .ov319 .mv { opacity: 1; }
  .ov319-caps { display: flex; flex-direction: column; }
  .ov319-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {bulbs.map((b, i) => <g key={b}><circle className={"bx" + (b === 1 || b === 4 || b === 9 ? " hl k2" : "")} cx={26 + i * 34} cy="50" r="13" /><text className="dm" x={26 + i * 34} y="84" style={{ fontSize: 10 }}>{b}</text></g>)}
        <text className="dm" x="190" y="112">on bulbs: 1, 4, 9 (perfect squares)</text>
      </svg>
      <div className="ov319-caps">
        <span className="ov319-cap">Bulb 6 has divisors 1, 2, 3, 6: even count, so it ends off</span>
        <span className="ov319-cap k1">Bulb 9 has divisors 1, 3, 9: odd count, so it ends on</span>
        <span className="ov319-cap k2">Only 1, 4 and 9 are on: the answer is 3</span>
      </div>
      <div className="ov319-goal">Goal: count bulbs on after all rounds: floor(sqrt(n))</div>
    </div>
  );
}
