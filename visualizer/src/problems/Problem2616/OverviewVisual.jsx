const css = `
.ov2616 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2616 svg { width: 100%; max-width: 420px; height: auto; }
.ov2616 .box { fill: var(--surface2); stroke: var(--border); }
.ov2616 .hi { fill: var(--primary); opacity: 0.35; }
.ov2616 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2616 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2616 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2616-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2616-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2616 .move { animation: ov2616-a 4s ease-in-out infinite; }
.ov2616 .pulse { animation: ov2616-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2616 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2616" role="img" aria-label="Sorted numbers paired neighbour by neighbour">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,5,6,9,11].map((v,i)=><g key={i}><rect className={i<2||(i>=4&&i<=5)?"hi":"box"} x={22+i*48} y="40" width="38" height="34" rx="6" /><text x={41+i*48} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">pair neighbours to limit the largest gap</text>
      </svg>
      <p className="cap">Pick p pairs with the smallest largest difference</p>
    </div>
  )
}
