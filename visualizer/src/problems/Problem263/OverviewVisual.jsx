export default function OverviewVisual() {
  const chain = [["30", "÷2"], ["15", "÷3"], ["5", "÷5"], ["1", "ugly"]];
  return (
    <div className="ov263" role="img" aria-label="Strip every factor of 2, then 3, then 5 from the value; if what remains is 1, the number is ugly">
      <style>{`
.ov263 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov263 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov263 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov263 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov263 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov263 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov263 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov263-hl 6s infinite; }
.ov263 .k0 { animation-delay: 0s; } .ov263 .k1 { animation-delay: 2s; } .ov263 .k2 { animation-delay: 4s; }
.ov263 .mv { fill: var(--primary); animation: ov263-hl 6s infinite; opacity: 0.35; }
.ov263-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov263-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov263-cap 6s infinite; }
.ov263-cap.k1 { animation-delay: 2s; } .ov263-cap.k2 { animation-delay: 4s; }
.ov263-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov263-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov263-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov263 .hl, .ov263 .mv, .ov263-cap { animation: none; }
  .ov263 .hl, .ov263 .mv { opacity: 1; }
  .ov263-caps { display: flex; flex-direction: column; }
  .ov263-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {chain.map((c, i) => <g key={i}><rect className={"bx hl k" + Math.min(i, 2)} x={20 + i * 88} y="20" width="72" height="44" rx="10" /><text className="tx" x={56 + i * 88} y="40">{c[0]}</text><text className="dm" x={56 + i * 88} y="56">{c[1]}</text></g>)}
        <text className="dm" x="190" y="104">14 would stop at 7, which is not 2, 3 or 5, so 14 is not ugly</text>
      </svg>
      <div className="ov263-caps">
        <span className="ov263-cap">30 is divisible by 2: 15 is left</span>
        <span className="ov263-cap k1">15 is divisible by 3: 5 is left</span>
        <span className="ov263-cap k2">5 is divisible by 5: 1 is left, and 1 means only 2, 3 and 5 were factors, so ugly</span>
      </div>
      <div className="ov263-goal">Goal: decide whether a number's only prime factors are 2, 3 and 5</div>
    </div>
  );
}
