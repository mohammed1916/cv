const css = `
.ov2500 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2500 svg { width: 100%; max-width: 420px; height: auto; }
.ov2500 .box { fill: var(--surface2); stroke: var(--border); }
.ov2500 .hi { fill: var(--primary); opacity: 0.35; }
.ov2500 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2500 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2500 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2500-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2500-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2500 .move { animation: ov2500-a 4s ease-in-out infinite; }
.ov2500 .pulse { animation: ov2500-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2500 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2500" role="img" aria-label="Grid rows where the largest value in each row is removed">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[1,2,4],[3,3,1]].map((row,r)=>row.map((v,c)=><g key={r+"-"+c}><rect className={c===2?"hi":"box"} x={40+c*60} y={20+r*44} width="48" height="36" rx="6" /><text x={64+c*60} y={38+r*44}>{v}</text></g>))}
        <rect className="move" x="36" y="16" width="160" height="40" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">remove the largest per row, add the column max</text>
      </svg>
      <p className="cap">Repeatedly remove each row maximum and add the column peak</p>
    </div>
  )
}
