const css = `
.ov2639 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2639 svg { width: 100%; max-width: 420px; height: auto; }
.ov2639 .box { fill: var(--surface2); stroke: var(--border); }
.ov2639 .hi { fill: var(--primary); opacity: 0.35; }
.ov2639 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2639 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2639 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2639-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2639-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2639 .move { animation: ov2639-a 4s ease-in-out infinite; }
.ov2639 .pulse { animation: ov2639-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2639 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2639" role="img" aria-label="Grid columns with widths measured as the longest value">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[-15,1,3],[15,7,12]].map((row,r)=>row.map((v,c)=><rect key={r+"-"+c} className={c===0?"hi":"box"} x={40+c*70} y={16+r*36} width={60} height="28" rx="4" />))}
        <text className="pulse dim" x="160" y="120">width = longest value in that column</text>
      </svg>
      <p className="cap">Find each column width as the longest entry in the column</p>
    </div>
  )
}
