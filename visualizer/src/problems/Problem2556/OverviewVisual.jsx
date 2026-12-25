const css = `
.ov2556 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2556 svg { width: 100%; max-width: 420px; height: auto; }
.ov2556 .box { fill: var(--surface2); stroke: var(--border); }
.ov2556 .hi { fill: var(--primary); opacity: 0.35; }
.ov2556 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2556 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2556 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2556-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2556-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2556 .move { animation: ov2556-a 4s ease-in-out infinite; }
.ov2556 .pulse { animation: ov2556-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2556 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2556" role="img" aria-label="Binary grid with a path and a single flip">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[1,1,0],[1,0,1],[0,1,1]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={v?"hi":"box"} x={70+c*44} y={18+r*34} width="38" height="28" rx="4" />))}
        <rect className="pulse" x="114" y="52" width="38" height="28" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">flip one cell to cut every route</text>
      </svg>
      <p className="cap">Can one cell flip disconnect every path through a binary grid</p>
    </div>
  )
}
