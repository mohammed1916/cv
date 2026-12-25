const css = `
.ov2550 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2550 svg { width: 100%; max-width: 420px; height: auto; }
.ov2550 .box { fill: var(--surface2); stroke: var(--border); }
.ov2550 .hi { fill: var(--primary); opacity: 0.35; }
.ov2550 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2550 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2550 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2550-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2550-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2550 .move { animation: ov2550-a 4s ease-in-out infinite; }
.ov2550 .pulse { animation: ov2550-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2550 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2550" role="img" aria-label="Polygon with monkeys moving clockwise or counter">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4].map(i=>{const a=i*2*Math.PI/5-Math.PI/2; const x=160+50*Math.cos(a), y=66+40*Math.sin(a); return <circle key={i} cx={x} cy={y} r="9" className={i%2?"hi":"box"} />})}
        <circle className="pulse" cx="160" cy="66" r="4" fill="var(--primary)" />
        <text className="dim" x="160" y="124">each monkey picks a direction</text>
      </svg>
      <p className="cap">Count collisions of monkeys moving around a polygon</p>
    </div>
  )
}
