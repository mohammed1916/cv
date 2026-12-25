const css = `
.ov2529 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2529 svg { width: 100%; max-width: 420px; height: auto; }
.ov2529 .box { fill: var(--surface2); stroke: var(--border); }
.ov2529 .hi { fill: var(--primary); opacity: 0.35; }
.ov2529 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2529 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2529 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2529-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2529-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2529 .move { animation: ov2529-a 4s ease-in-out infinite; }
.ov2529 .pulse { animation: ov2529-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2529 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2529" role="img" aria-label="Sorted line split into negatives and positives">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[-3,-1,0,2,4].map((v,i)=><g key={i}><rect className={v<0?"box":v>0?"hi":"box"} x={22+i*58} y="40" width="48" height="34" rx="6" /><text x={46+i*58} y="57">{v}</text></g>)}
        <text className="dim" x="160" y="108">larger of the positive and negative counts</text>
      </svg>
      <p className="cap">Count positive and negative numbers in a sorted array, keep the larger</p>
    </div>
  )
}
