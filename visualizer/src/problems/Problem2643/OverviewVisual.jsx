const css = `
.ov2643 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2643 svg { width: 100%; max-width: 420px; height: auto; }
.ov2643 .box { fill: var(--surface2); stroke: var(--border); }
.ov2643 .hi { fill: var(--primary); opacity: 0.35; }
.ov2643 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2643 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2643 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2643-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2643-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2643 .move { animation: ov2643-a 4s ease-in-out infinite; }
.ov2643 .pulse { animation: ov2643-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2643 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2643" role="img" aria-label="Binary matrix with row counts compared">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[0,0,0],[0,1,1],[1,1,0]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={v?"hi":"box"} x={80+c*34} y={14+r*30} width="28" height="24" rx="3" />))}
        <text className="pulse dim" x="160" y="122">count the ones in each row</text>
      </svg>
      <p className="cap">Find the row with the most ones, smallest index on ties</p>
    </div>
  )
}
