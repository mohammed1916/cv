const css = `
.ov2647 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2647 svg { width: 100%; max-width: 420px; height: auto; }
.ov2647 .box { fill: var(--surface2); stroke: var(--border); }
.ov2647 .hi { fill: var(--primary); opacity: 0.35; }
.ov2647 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2647 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2647 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2647-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2647-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2647 .move { animation: ov2647-a 4s ease-in-out infinite; }
.ov2647 .pulse { animation: ov2647-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2647 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2647" role="img" aria-label="Triangle of cells with a red colouring">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[0],[0,1],[0,1,2]].map((row,r)=>row.map((c)=><circle key={r+"-"+c} cx={160-r*22+c*44} cy={24+r*30} r="11" className={c===1?"hi":"box"} />))}
        <text className="pulse dim" x="160" y="122">colour cells, count valid patterns</text>
      </svg>
      <p className="cap">Colour a triangle so the rule holds, count the ways</p>
    </div>
  )
}
