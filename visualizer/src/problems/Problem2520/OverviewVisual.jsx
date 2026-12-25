const css = `
.ov2520 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2520 svg { width: 100%; max-width: 420px; height: auto; }
.ov2520 .box { fill: var(--surface2); stroke: var(--border); }
.ov2520 .hi { fill: var(--primary); opacity: 0.35; }
.ov2520 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2520 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2520 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2520-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2520-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2520 .move { animation: ov2520-a 4s ease-in-out infinite; }
.ov2520 .pulse { animation: ov2520-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2520 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2520" role="img" aria-label="Digits of a number, with divisible ones lit">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["3","6","3"].map((d,i)=><g key={i}><rect className={i===1?"hi":"box"} x={60+i*70} y="34" width="54" height="44" rx="8" /><text x={87+i*70} y="56">{d}</text></g>)}
        <text className="pulse dim" x="160" y="104">does the number divide by this digit</text>
      </svg>
      <p className="cap">Count the digits that divide the whole number</p>
    </div>
  )
}
