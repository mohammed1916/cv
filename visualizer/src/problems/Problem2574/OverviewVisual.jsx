const css = `
.ov2574 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2574 svg { width: 100%; max-width: 420px; height: auto; }
.ov2574 .box { fill: var(--surface2); stroke: var(--border); }
.ov2574 .hi { fill: var(--primary); opacity: 0.35; }
.ov2574 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2574 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2574 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2574-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2574-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2574 .move { animation: ov2574-a 4s ease-in-out infinite; }
.ov2574 .pulse { animation: ov2574-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2574 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2574" role="img" aria-label="Array with left and right sums around a pivot">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[10,4,8,3].map((v,i)=><g key={i}><rect className={i===2?"hi":"box"} x={22+i*70} y="40" width="54" height="34" rx="6" /><text x={49+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">difference between left and right sums</text>
      </svg>
      <p className="cap">For each index, compare sums on the left and right</p>
    </div>
  )
}
