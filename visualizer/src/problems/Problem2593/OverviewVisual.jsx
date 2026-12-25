const css = `
.ov2593 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2593 svg { width: 100%; max-width: 420px; height: auto; }
.ov2593 .box { fill: var(--surface2); stroke: var(--border); }
.ov2593 .hi { fill: var(--primary); opacity: 0.35; }
.ov2593 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2593 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2593 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2593-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2593-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2593 .move { animation: ov2593-a 4s ease-in-out infinite; }
.ov2593 .pulse { animation: ov2593-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2593 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2593" role="img" aria-label="Numbers in a row with taken ones highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,1,3,4,5].map((v,i)=><g key={i}><rect className={i===1||i===3?"box":"hi"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">take the smallest unmarked, mark neighbours</text>
      </svg>
      <p className="cap">Process elements by value, mark neighbours, sum what you take</p>
    </div>
  )
}
