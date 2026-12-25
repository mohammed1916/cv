const css = `
.ov2510 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2510 svg { width: 100%; max-width: 420px; height: auto; }
.ov2510 .box { fill: var(--surface2); stroke: var(--border); }
.ov2510 .hi { fill: var(--primary); opacity: 0.35; }
.ov2510 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2510 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2510 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2510-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2510-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2510 .move { animation: ov2510-a 4s ease-in-out infinite; }
.ov2510 .pulse { animation: ov2510-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2510 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2510" role="img" aria-label="Grid with a path that counts zeros and ones">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[0,1,0],[1,0,1],[0,1,0]].map((row,r)=>row.map((v,c)=><g key={r+"-"+c}><rect className={v?"hi":"box"} x={60+c*50} y={12+r*34} width="42" height="28" rx="4" /><text x={81+c*50} y={26+r*34}>{v}</text></g>))}
        <text className="pulse dim" x="160" y="122">count zeros and ones along the path</text>
      </svg>
      <p className="cap">Check a path from top-left to bottom-right with equal zeros and ones</p>
    </div>
  )
}
