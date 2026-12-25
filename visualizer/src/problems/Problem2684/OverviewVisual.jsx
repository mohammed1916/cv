const css = `
.ov2684 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2684 svg { width: 100%; max-width: 420px; height: auto; }
.ov2684 .box { fill: var(--surface2); stroke: var(--border); }
.ov2684 .hi { fill: var(--primary); opacity: 0.35; }
.ov2684 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2684 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2684 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2684-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2684-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2684 .move { animation: ov2684-a 4s ease-in-out infinite; }
.ov2684 .pulse { animation: ov2684-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2684 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2684" role="img" aria-label="Grid with a path of increasing values">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[3,4,6],[2,5,7],[1,3,8]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={(r===0&&c<2)||(r===1&&c===2)?"hi":"box"} x={60+c*56} y={14+r*34} width="48" height="28" rx="4" />))}
        <text className="pulse dim" x="160" y="126">each move needs a strictly larger value</text>
      </svg>
      <p className="cap">Maximum moves in a grid going right or diagonally to larger values</p>
    </div>
  )
}
