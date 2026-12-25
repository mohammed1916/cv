export default function OverviewVisual() {
  const digits = [1, 2, 9];
  return (
    <div className="ov369" role="img" aria-label="Remember the last digit that is not 9; increment it and set every digit after it to zero, using a dummy head node in case a new digit is needed">
      <style>{`
.ov369 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov369 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov369 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov369 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov369 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov369 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov369 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov369-hl 6s infinite; }
.ov369 .k0 { animation-delay: 0s; } .ov369 .k1 { animation-delay: 2s; } .ov369 .k2 { animation-delay: 4s; }
.ov369 .mv { fill: var(--primary); animation: ov369-hl 6s infinite; opacity: 0.35; }
.ov369-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov369-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov369-cap 6s infinite; }
.ov369-cap.k1 { animation-delay: 2s; } .ov369-cap.k2 { animation-delay: 4s; }
.ov369-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov369-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov369-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov369 .hl, .ov369 .mv, .ov369-cap { animation: none; }
  .ov369 .hl, .ov369 .mv { opacity: 1; }
  .ov369-caps { display: flex; flex-direction: column; }
  .ov369-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {digits.map((v, i) => <g key={i}><rect className={"bx hl k" + i} x={60 + i * 84} y="26" width="56" height="36" rx="6" /><text className="tx" x={88 + i * 84} y="50">{v}</text>{i < 2 ? <line className="ln" x1={116 + i * 84} y1="44" x2={144 + i * 84} y2="44" /> : null}</g>)}
        <text className="dm" x="190" y="100">129 + 1: the carry stops at 2, so 1 3 0 is the result</text>
      </svg>
      <div className="ov369-caps">
        <span className="ov369-cap">Walk the list and remember the last node whose digit is not 9: here it is 2</span>
        <span className="ov369-cap k1">Increment the 2 to 3 and turn the 9 after it into 0 (carry stops there)</span>
        <span className="ov369-cap k2">Result: 1 → 3 → 0, which is 130</span>
      </div>
      <div className="ov369-goal">Goal: add one to a number stored as a linked list of digits</div>
    </div>
  );
}
