const css = `
.ov2615 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2615 svg { width: 100%; max-width: 420px; height: auto; }
.ov2615 .box { fill: var(--surface2); stroke: var(--border); }
.ov2615 .hi { fill: var(--primary); opacity: 0.35; }
.ov2615 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2615 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2615 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2615-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2615-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2615 .move { animation: ov2615-a 4s ease-in-out infinite; }
.ov2615 .pulse { animation: ov2615-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2615 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2615" role="img" aria-label="Equal values linked across the array">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,1,3,1].map((v,i)=><g key={i}><rect className={v===1?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <path className="pulse" d="M45 32 Q 105 4 165 32 Q 225 4 285 32" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">sum distances to the same value</text>
      </svg>
      <p className="cap">For each index, sum distances to equal values elsewhere</p>
    </div>
  )
}
