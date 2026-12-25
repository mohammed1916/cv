const css = `
.ov2668 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2668 svg { width: 100%; max-width: 420px; height: auto; }
.ov2668 .box { fill: var(--surface2); stroke: var(--border); }
.ov2668 .hi { fill: var(--primary); opacity: 0.35; }
.ov2668 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2668 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2668 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2668-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2668-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2668 .move { animation: ov2668-a 4s ease-in-out infinite; }
.ov2668 .pulse { animation: ov2668-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2668 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2668" role="img" aria-label="Salary rows grouped by employee with the newest kept">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["E1","jan"],["E1","mar"],["E2","feb"]].map(([e,d],i)=><g key={i}><rect className={d==="mar"||i===2?"hi":"box"} x="60" y={18+i*32} width="200" height="26" rx="5" /><text x="160" y={31+i*32}>{e+" · "+d}</text></g>)}
        <text className="pulse dim" x="160" y="122">keep the latest row per employee</text>
      </svg>
      <p className="cap">Find each employee latest salary by date</p>
    </div>
  )
}
