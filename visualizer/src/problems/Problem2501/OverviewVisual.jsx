const css = `
.ov2501 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2501 svg { width: 100%; max-width: 420px; height: auto; }
.ov2501 .box { fill: var(--surface2); stroke: var(--border); }
.ov2501 .hi { fill: var(--primary); opacity: 0.35; }
.ov2501 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2501 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2501 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2501-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2501-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2501 .move { animation: ov2501-a 4s ease-in-out infinite; }
.ov2501 .pulse { animation: ov2501-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2501 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2501" role="img" aria-label="Numbers chained by squaring">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[2,0],[4,1],[16,2],[256,3]].map(([v,i])=><g key={v}><rect className="box" x={18+i*76} y="40" width="60" height="36" rx="8" /><text x={48+i*76} y="58">{v}</text></g>)}
        {[0,1,2].map(i=><text key={i} className="pulse dim" x={78+i*76} y="30">sq</text>)}
        <text className="dim" x="160" y="108">each step squares, find the longest run</text>
      </svg>
      <p className="cap">A chain where each value is the square of the one before</p>
    </div>
  )
}
