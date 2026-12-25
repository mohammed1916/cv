const css = `
.ov2582 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2582 svg { width: 100%; max-width: 420px; height: auto; }
.ov2582 .box { fill: var(--surface2); stroke: var(--border); }
.ov2582 .hi { fill: var(--primary); opacity: 0.35; }
.ov2582 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2582 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2582 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2582-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2582-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2582 .move { animation: ov2582-a 4s ease-in-out infinite; }
.ov2582 .pulse { animation: ov2582-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2582 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2582" role="img" aria-label="Line of people with the pillow moving back and forth">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,4].map(i=><g key={i}><circle cx={40+i*56} cy="66" r="14" className={i===3?"hi":"box"} /><text x={40+i*56} y="66">{i}</text></g>)}
        <circle className="move" cx="40" cy="30" r="7" fill="var(--primary)" />
        <text className="dim" x="160" y="118">the pillow bounces back at the end</text>
      </svg>
      <p className="cap">A pillow passes along a line and bounces at the ends</p>
    </div>
  )
}
