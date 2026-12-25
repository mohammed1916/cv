const css = `
.ov2649 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2649 svg { width: 100%; max-width: 420px; height: auto; }
.ov2649 .box { fill: var(--surface2); stroke: var(--border); }
.ov2649 .hi { fill: var(--primary); opacity: 0.35; }
.ov2649 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2649 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2649 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2649-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2649-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2649 .move { animation: ov2649-a 4s ease-in-out infinite; }
.ov2649 .pulse { animation: ov2649-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2649 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2649" role="img" aria-label="Nested array flattened as values are yielded">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="30" y="20" width="260" height="90" rx="10" fill="none" stroke="var(--border)" />
        {[1,2,3].map((v,i)=><circle key={i} cx={80+i*70} cy="66" r="14" className={i===0?"hi":"box"} />)}
        <text className="pulse dim" x="160" y="122">walk the nesting, yield each value</text>
      </svg>
      <p className="cap">Yield every non-array value from a nested array in order</p>
    </div>
  )
}
