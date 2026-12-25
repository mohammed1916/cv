const css = `
.ov2665 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2665 svg { width: 100%; max-width: 420px; height: auto; }
.ov2665 .box { fill: var(--surface2); stroke: var(--border); }
.ov2665 .hi { fill: var(--primary); opacity: 0.35; }
.ov2665 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2665 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2665 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2665-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2665-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2665 .move { animation: ov2665-a 4s ease-in-out infinite; }
.ov2665 .pulse { animation: ov2665-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2665 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2665" role="img" aria-label="Counter moving up, down and resetting">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[5,6,5,4].map((v,i)=><g key={i}><circle cx={40+i*76} cy="50" r="18" className={i===3?"hi":"box"} /><text x={40+i*76} y="50">{v}</text></g>)}
        <text className="pulse dim" x="160" y="106">increment, decrement, reset</text>
      </svg>
      <p className="cap">A counter with reset and decrement, starting from init</p>
    </div>
  )
}
