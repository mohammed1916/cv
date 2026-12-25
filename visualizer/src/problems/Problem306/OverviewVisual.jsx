export default function OverviewVisual() {
  const digits = ["1", "1", "2", "3", "5", "8"];
  return (
    <div className="ov306" role="img" aria-label="Fix the first two numbers, then each next number must equal the sum of the two before it; try each split and extend while the sums match">
      <style>{`
.ov306 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov306 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov306 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov306 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov306 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov306 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov306 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov306-hl 6s infinite; }
.ov306 .k0 { animation-delay: 0s; } .ov306 .k1 { animation-delay: 2s; } .ov306 .k2 { animation-delay: 4s; }
.ov306 .mv { fill: var(--primary); animation: ov306-hl 6s infinite; opacity: 0.35; }
.ov306-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov306-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov306-cap 6s infinite; }
.ov306-cap.k1 { animation-delay: 2s; } .ov306-cap.k2 { animation-delay: 4s; }
.ov306-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov306-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov306-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov306 .hl, .ov306 .mv, .ov306-cap { animation: none; }
  .ov306 .hl, .ov306 .mv { opacity: 1; }
  .ov306-caps { display: flex; flex-direction: column; }
  .ov306-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 140">
        {digits.map((d, i) => <g key={i}><rect className={"bx hl k" + (i < 2 ? 0 : i < 4 ? 1 : 2)} x={10 + i * 58} y="20" width="46" height="36" rx="6" /><text className="tx" x={33 + i * 58} y="44">{d}</text></g>)}
        <text className="dm" x="60" y="82">1 + 1 = 2 ✓</text>
        <text className="dm" x="180" y="82">1 + 2 = 3 ✓</text>
        <text className="dm" x="300" y="82">2 + 3 = 5 ✓</text>
        <text className="dm" x="190" y="122">each term is the sum of the two before it, to the end</text>
      </svg>
      <div className="ov306-caps">
        <span className="ov306-cap">First two numbers 1 and 1: the third must be 2, and it is</span>
        <span className="ov306-cap k1">Next terms follow: 1 + 2 = 3 and then 2 + 3 = 5</span>
        <span className="ov306-cap k2">The sum chain continues to 8 at the end: the whole string is additive</span>
      </div>
      <div className="ov306-goal">Goal: decide if a digit string can be split into a Fibonacci-like sequence</div>
    </div>
  );
}
