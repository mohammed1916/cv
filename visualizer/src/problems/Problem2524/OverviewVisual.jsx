const css = `
.ov2524 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2524 svg { width: 100%; max-width: 420px; height: auto; }
.ov2524 .box { fill: var(--surface2); stroke: var(--border); }
.ov2524 .hi { fill: var(--primary); opacity: 0.35; }
.ov2524 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2524 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2524 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2524-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2524-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2524 .move { animation: ov2524-a 4s ease-in-out infinite; }
.ov2524 .pulse { animation: ov2524-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2524 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2524" role="img" aria-label="Sliding window with frequency bars">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,2,3,1].map((v,i)=><g key={i}><rect className={i<3?"hi":"box"} x={18+i*56} y="40" width="46" height="34" rx="6" /><text x={41+i*56} y="57">{v}</text></g>)}
        <rect className="move" x="14" y="32" width="150" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">count each value, combine into a score</text>
      </svg>
      <p className="cap">Score every window of length k by its value frequencies</p>
    </div>
  )
}
