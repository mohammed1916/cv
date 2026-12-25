const css = `
.ov2670 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2670 svg { width: 100%; max-width: 420px; height: auto; }
.ov2670 .box { fill: var(--surface2); stroke: var(--border); }
.ov2670 .hi { fill: var(--primary); opacity: 0.35; }
.ov2670 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2670 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2670 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2670-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2670-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2670 .move { animation: ov2670-a 4s ease-in-out infinite; }
.ov2670 .pulse { animation: ov2670-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2670 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2670" role="img" aria-label="Array with left and right distinct counts">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,1,3,2].map((v,i)=><g key={i}><rect className={i===2?"hi":"box"} x={22+i*70} y="40" width="54" height="34" rx="6" /><text x={49+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">left distinct count minus right</text>
      </svg>
      <p className="cap">Distinct values to the left minus those to the right, per index</p>
    </div>
  )
}
