const css = `
.ov2587 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2587 svg { width: 100%; max-width: 420px; height: auto; }
.ov2587 .box { fill: var(--surface2); stroke: var(--border); }
.ov2587 .hi { fill: var(--primary); opacity: 0.35; }
.ov2587 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2587 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2587 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2587-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2587-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2587 .move { animation: ov2587-a 4s ease-in-out infinite; }
.ov2587 .pulse { animation: ov2587-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2587 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2587" role="img" aria-label="Numbers reordered so running sums stay positive">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[-3,5,-2,4].map((v,i)=><g key={i}><rect className={v>0?"hi":"box"} x={22+i*70} y="40" width="54" height="34" rx="6" /><text x={49+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">put positives first to keep totals up</text>
      </svg>
      <p className="cap">Reorder an array to keep as many prefix sums positive as possible</p>
    </div>
  )
}
