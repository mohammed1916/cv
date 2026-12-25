const css = `
.ov2610 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2610 svg { width: 100%; max-width: 420px; height: auto; }
.ov2610 .box { fill: var(--surface2); stroke: var(--border); }
.ov2610 .hi { fill: var(--primary); opacity: 0.35; }
.ov2610 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2610 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2610 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2610-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2610-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2610 .move { animation: ov2610-a 4s ease-in-out infinite; }
.ov2610 .pulse { animation: ov2610-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2610 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2610" role="img" aria-label="Integers placed into rows with no repeats per row">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[1,2,3],[1,4],[2]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className="box" x={30+c*60} y={16+r*36} width="46" height="28" rx="5" />))}
        <text className="pulse dim" x="160" y="120">each row holds distinct values only</text>
      </svg>
      <p className="cap">Split an array into the fewest rows of distinct values</p>
    </div>
  )
}
