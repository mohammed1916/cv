export default function OverviewVisual() {
  const chain = ["8", "4", "2", "1"];
  return (
    <div className="ov397" role="img" aria-label="Even numbers halve; odd numbers take one step down or up, choosing the one that reaches a power of two faster, until the value is 1">
      <style>{`
.ov397 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov397 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov397 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov397 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov397 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov397 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov397 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov397-hl 6s infinite; }
.ov397 .k0 { animation-delay: 0s; } .ov397 .k1 { animation-delay: 2s; } .ov397 .k2 { animation-delay: 4s; }
.ov397 .mv { fill: var(--primary); animation: ov397-hl 6s infinite; opacity: 0.35; }
.ov397-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov397-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov397-cap 6s infinite; }
.ov397-cap.k1 { animation-delay: 2s; } .ov397-cap.k2 { animation-delay: 4s; }
.ov397-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov397-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov397-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov397 .hl, .ov397 .mv, .ov397-cap { animation: none; }
  .ov397 .hl, .ov397 .mv { opacity: 1; }
  .ov397-caps { display: flex; flex-direction: column; }
  .ov397-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {chain.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={20 + i * 88} y="20" width="70" height="40" rx="8" /><text className="tx" x={55 + i * 88} y="45">{v}</text>{i < 3 ? <text className="dm" x={100 + i * 88} y="12">÷2</text> : null}</g>)}
        <text className="dm" x="190" y="92">8 → 4 → 2 → 1: 3 replacements</text>
      </svg>
      <div className="ov397-caps">
        <span className="ov397-cap">8 is even: divide by 2, giving 4</span>
        <span className="ov397-cap k1">4 and 2 are even: each halves again</span>
        <span className="ov397-cap k2">Reaches 1 after 3 replacements: the answer</span>
      </div>
      <div className="ov397-goal">Goal: fewest steps to reach 1 with halve, plus one, or minus one</div>
    </div>
  );
}
