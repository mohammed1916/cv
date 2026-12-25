export default function OverviewVisual() {
  const branches = [["1+2+3", "6 ✓"], ["1*2*3", "6 ✓"], ["1+23", "24 ✗"]];
  return (
    <div className="ov282" role="img" aria-label="Try a number then an operator, one digit at a time; an expression counts only if its total equals the target at the end">
      <style>{`
.ov282 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov282 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov282 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov282 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov282 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov282 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov282 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov282-hl 6s infinite; }
.ov282 .k0 { animation-delay: 0s; } .ov282 .k1 { animation-delay: 2s; } .ov282 .k2 { animation-delay: 4s; }
.ov282 .mv { fill: var(--primary); animation: ov282-hl 6s infinite; opacity: 0.35; }
.ov282-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov282-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov282-cap 6s infinite; }
.ov282-cap.k1 { animation-delay: 2s; } .ov282-cap.k2 { animation-delay: 4s; }
.ov282-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov282-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov282-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov282 .hl, .ov282 .mv, .ov282-cap { animation: none; }
  .ov282 .hl, .ov282 .mv { opacity: 1; }
  .ov282-caps { display: flex; flex-direction: column; }
  .ov282-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <rect className="bx" x="140" y="6" width="100" height="30" rx="8" />
        <text className="tx" x="190" y="26">"123", target 6</text>
        {branches.map((b, i) => <g key={i}><line className="ln" x1="190" y1="36" x2={70 + i * 120} y2="72" /><rect className={"bx hl k" + i} x={20 + i * 120} y="72" width="100" height="34" rx="8" /><text className="tx" x={70 + i * 120} y="94">{b[0]}</text><text className="dm" x={70 + i * 120} y="124">{"= " + b[1]}</text></g>)}
      </svg>
      <div className="ov282-caps">
        <span className="ov282-cap">Try 1 + 2 + 3: total 6, equal to the target, so it is kept</span>
        <span className="ov282-cap k1">Try 1 * 2 * 3: total 6 as well, so it is kept</span>
        <span className="ov282-cap k2">Try 1 + 23: total 24, which is not the target, so it is dropped</span>
      </div>
      <div className="ov282-goal">Goal: insert + - * between digits so the expression evaluates to target</div>
    </div>
  );
}
