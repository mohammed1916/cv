const css = `
.ov2653 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2653 svg { width: 100%; max-width: 420px; height: auto; }
.ov2653 .box { fill: var(--surface2); stroke: var(--border); }
.ov2653 .hi { fill: var(--primary); opacity: 0.35; }
.ov2653 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2653 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2653 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2653-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2653-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2653 .move { animation: ov2653-a 4s ease-in-out infinite; }
.ov2653 .pulse { animation: ov2653-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2653 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2653" role="img" aria-label="Sliding windows over numbers with a percentile pick">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[-3,2,-1,4,-5].map((v,i)=><g key={i}><rect className={i<3?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <rect className="move" x="18" y="32" width="150" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">pick a value from each window</text>
      </svg>
      <p className="cap">Beauty of each window: the x-th smallest negative or zero</p>
    </div>
  )
}
