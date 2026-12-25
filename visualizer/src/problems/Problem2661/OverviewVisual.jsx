const css = `
.ov2661 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2661 svg { width: 100%; max-width: 420px; height: auto; }
.ov2661 .box { fill: var(--surface2); stroke: var(--border); }
.ov2661 .hi { fill: var(--primary); opacity: 0.35; }
.ov2661 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2661 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2661 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2661-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2661-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2661 .move { animation: ov2661-a 4s ease-in-out infinite; }
.ov2661 .pulse { animation: ov2661-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2661 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2661" role="img" aria-label="Grid cells lit in paint order until a line completes">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(r=>[0,1,2,3].map(c=><rect key={r+"-"+c} className={r===1||c===2?"hi":"box"} x={70+c*30} y={12+r*26} width="26" height="20" rx="3" />))}
        <text className="pulse dim" x="160" y="124">stop at the first full row or column</text>
      </svg>
      <p className="cap">Find the first row or column that is fully painted</p>
    </div>
  )
}
