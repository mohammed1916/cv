const css = `
.ov2617 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2617 svg { width: 100%; max-width: 420px; height: auto; }
.ov2617 .box { fill: var(--surface2); stroke: var(--border); }
.ov2617 .hi { fill: var(--primary); opacity: 0.35; }
.ov2617 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2617 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2617 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2617-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2617-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2617 .move { animation: ov2617-a 4s ease-in-out infinite; }
.ov2617 .pulse { animation: ov2617-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2617 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2617" role="img" aria-label="Grid with jump lengths shown in each cell">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[3,1,2],[2,0,1],[1,2,3]].map((row,r)=>row.map((v,c)=><g key={r+"-"+c}><rect className={r===0&&c===0?"hi":"box"} x={70+c*52} y={14+r*36} width="46" height="30" rx="4" /><text x={93+c*52} y={29+r*36}>{v}</text></g>))}
        <text className="pulse dim" x="160" y="126">each cell jumps up to its value</text>
      </svg>
      <p className="cap">Reach the bottom-right with the fewest visited cells, jumps limited per cell</p>
    </div>
  )
}
