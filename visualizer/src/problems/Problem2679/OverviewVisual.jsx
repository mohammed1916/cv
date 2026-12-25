const css = `
.ov2679 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2679 svg { width: 100%; max-width: 420px; height: auto; }
.ov2679 .box { fill: var(--surface2); stroke: var(--border); }
.ov2679 .hi { fill: var(--primary); opacity: 0.35; }
.ov2679 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2679 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2679 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2679-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2679-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2679 .move { animation: ov2679-a 4s ease-in-out infinite; }
.ov2679 .pulse { animation: ov2679-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2679 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2679" role="img" aria-label="Matrix rows losing their largest value per round">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[7,2],[9,4],[3,8]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={c===0?"hi":"box"} x={70+c*64} y={16+r*32} width="52" height="24" rx="4" />))}
        <text className="pulse dim" x="160" y="122">take the row maxima, add the largest</text>
      </svg>
      <p className="cap">Remove the largest from each row, add the best removed value</p>
    </div>
  )
}
