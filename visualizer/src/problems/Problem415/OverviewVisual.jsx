export default function OverviewVisual() {
  return (
    <div className="ov415" role="img" aria-label="Add the digits from the right with a carry; write each ones digit and pass the tens digit to the next column">
      <style>{`
.ov415 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov415 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov415 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov415 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov415 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov415 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov415 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov415-hl 6s infinite; }
.ov415 .k0 { animation-delay: 0s; } .ov415 .k1 { animation-delay: 2s; } .ov415 .k2 { animation-delay: 4s; }
.ov415 .mv { fill: var(--primary); animation: ov415-hl 6s infinite; opacity: 0.35; }
.ov415-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov415-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov415-cap 6s infinite; }
.ov415-cap.k1 { animation-delay: 2s; } .ov415-cap.k2 { animation-delay: 4s; }
.ov415-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov415-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov415-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov415 .hl, .ov415 .mv, .ov415-cap { animation: none; }
  .ov415 .hl, .ov415 .mv { opacity: 1; }
  .ov415-caps { display: flex; flex-direction: column; }
  .ov415-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[0, 1, 2].map(i => <g key={i}><rect className={"bx hl k" + i} x={60 + i * 80} y="30" width="54" height="34" rx="6" /><text className="tx" x={87 + i * 80} y="52">{["4", "3", "1"][2 - i]}</text></g>)}
        <text className="dm" x="20" y="48">11 + 123 = 134</text>
        <text className="dm" x="190" y="100">column sums: 3+1 = 4, 1+2 = 3, 0+1 = 1 with no carry</text>
      </svg>
      <div className="ov415-caps">
        <span className="ov415-cap">Rightmost column: 1 + 3 = 4 with no carry, write 4</span>
        <span className="ov415-cap k1">Next column: 1 + 2 = 3, write 3</span>
        <span className="ov415-cap k2">Last column: 0 + 1 = 1: the result is 134</span>
      </div>
      <div className="ov415-goal">Goal: sum of two non-negative integers stored as strings</div>
    </div>
  );
}
