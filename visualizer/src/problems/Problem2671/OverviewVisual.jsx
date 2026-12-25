const css = `
.ov2671 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2671 svg { width: 100%; max-width: 420px; height: auto; }
.ov2671 .box { fill: var(--surface2); stroke: var(--border); }
.ov2671 .hi { fill: var(--primary); opacity: 0.35; }
.ov2671 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2671 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2671 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2671-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2671-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2671 .move { animation: ov2671-a 4s ease-in-out infinite; }
.ov2671 .pulse { animation: ov2671-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2671 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2671" role="img" aria-label="Value counts updated by add and delete">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[1,2],[3,1],[5,4]].map(([v,c],i)=><g key={v}><rect className="box" x={40+i*84} y="30" width="64" height="34" rx="6" /><text x={72+i*84} y="47">{v+" ×"+c}</text></g>)}
        <text className="pulse dim" x="160" y="104">is any value at the wanted count?</text>
      </svg>
      <p className="cap">A frequency tracker with add, delete and has-frequency checks</p>
    </div>
  )
}
