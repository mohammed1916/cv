const css = `
.ov2620 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2620 svg { width: 100%; max-width: 420px; height: auto; }
.ov2620 .box { fill: var(--surface2); stroke: var(--border); }
.ov2620 .hi { fill: var(--primary); opacity: 0.35; }
.ov2620 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2620 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2620 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2620-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2620-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2620 .move { animation: ov2620-a 4s ease-in-out infinite; }
.ov2620 .pulse { animation: ov2620-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2620 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2620" role="img" aria-label="Counter values ticking up with each call">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[5,6,7,8].map((v,i)=><g key={i}><circle cx={40+i*76} cy="56" r="20" className={i===3?"hi":"box"} /><text x={40+i*76} y="56">{v}</text></g>)}
        <text className="pulse dim" x="160" y="110">each call returns one more</text>
      </svg>
      <p className="cap">Return a counter that starts at init and rises by one per call</p>
    </div>
  )
}
