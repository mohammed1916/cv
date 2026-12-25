export default function OverviewVisual() {
  const chain = ["27", "9", "3", "1"];
  return (
    <div className="ov326" role="img" aria-label="Divide by three while the remainder is zero; the number is a power of three exactly when the value left is 1">
      <style>{`
.ov326 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov326 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov326 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov326 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov326 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov326 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov326 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov326-hl 6s infinite; }
.ov326 .k0 { animation-delay: 0s; } .ov326 .k1 { animation-delay: 2s; } .ov326 .k2 { animation-delay: 4s; }
.ov326 .mv { fill: var(--primary); animation: ov326-hl 6s infinite; opacity: 0.35; }
.ov326-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov326-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov326-cap 6s infinite; }
.ov326-cap.k1 { animation-delay: 2s; } .ov326-cap.k2 { animation-delay: 4s; }
.ov326-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov326-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov326-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov326 .hl, .ov326 .mv, .ov326-cap { animation: none; }
  .ov326 .hl, .ov326 .mv { opacity: 1; }
  .ov326-caps { display: flex; flex-direction: column; }
  .ov326-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 120">
        {chain.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={20 + i * 88} y="20" width="70" height="40" rx="8" /><text className="tx" x={55 + i * 88} y="45">{v}</text>{i < 3 ? <text className="dm" x={100 + i * 88} y="12">÷3</text> : null}</g>)}
        <text className="dm" x="190" y="92">27 → 9 → 3 → 1: all divisions exact, so power of three</text>
      </svg>
      <div className="ov326-caps">
        <span className="ov326-cap">27 divides by 3 with remainder 0: next is 9</span>
        <span className="ov326-cap k1">9 and 3 divide the same way</span>
        <span className="ov326-cap k2">Ends at 1, so 27 is a power of three: return true</span>
      </div>
      <div className="ov326-goal">Goal: test for a power of three with repeated division</div>
    </div>
  );
}
