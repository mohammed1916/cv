const css = `
.ov2599 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2599 svg { width: 100%; max-width: 420px; height: auto; }
.ov2599 .box { fill: var(--surface2); stroke: var(--border); }
.ov2599 .hi { fill: var(--primary); opacity: 0.35; }
.ov2599 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2599 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2599 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2599-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2599-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2599 .move { animation: ov2599-a 4s ease-in-out infinite; }
.ov2599 .pulse { animation: ov2599-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2599 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2599" role="img" aria-label="Running total with negative steps removed">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,-5,4,-2].map((v,i)=><g key={i}><rect className={v<0?"hi":"box"} x={22+i*70} y="40" width="54" height="34" rx="6" /><text x={49+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">drop the fewest values, keep totals up</text>
      </svg>
      <p className="cap">Delete the fewest elements so every prefix sum stays non-negative</p>
    </div>
  )
}
