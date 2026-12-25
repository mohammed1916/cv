const css = `
.ov2675 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2675 svg { width: 100%; max-width: 420px; height: auto; }
.ov2675 .box { fill: var(--surface2); stroke: var(--border); }
.ov2675 .hi { fill: var(--primary); opacity: 0.35; }
.ov2675 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2675 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2675 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2675-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2675-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2675 .move { animation: ov2675-a 4s ease-in-out infinite; }
.ov2675 .pulse { animation: ov2675-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2675 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2675" role="img" aria-label="Objects flattened into rows under key headers">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["id","name","age"].map((h,i)=><g key={h}><rect className="hi" x={40+i*80} y="14" width="70" height="22" rx="4" /><text x={75+i*80} y="25">{h}</text></g>)}
        {[0,1].map(r=>["1","Ann","30"].map((v,c)=><g key={r+"-"+c}><rect className="box" x={40+c*80} y={42+r*30} width="70" height="24" rx="4" /><text x={75+c*80} y={54+r*30}>{v}</text></g>))}
        <text className="dim" x="160" y="122">columns are the sorted keys</text>
      </svg>
      <p className="cap">Turn an array of objects into a matrix with sorted key columns</p>
    </div>
  )
}
