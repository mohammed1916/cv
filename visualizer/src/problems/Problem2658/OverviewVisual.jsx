const css = `
.ov2658 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2658 svg { width: 100%; max-width: 420px; height: auto; }
.ov2658 .box { fill: var(--surface2); stroke: var(--border); }
.ov2658 .hi { fill: var(--primary); opacity: 0.35; }
.ov2658 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2658 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2658 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2658-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2658-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2658 .move { animation: ov2658-a 4s ease-in-out infinite; }
.ov2658 .pulse { animation: ov2658-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2658 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2658" role="img" aria-label="Grid with a water region chosen for the largest total">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[2,0,3],[1,4,0],[0,5,2]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={v?((r+c)%2?"hi":"box"):"box"} x={80+c*42} y={12+r*32} width="36" height="26" rx="4" />))}
        <text className="pulse dim" x="160" y="124">connected water cells add up</text>
      </svg>
      <p className="cap">Collect the most fish from one connected water region</p>
    </div>
  )
}
