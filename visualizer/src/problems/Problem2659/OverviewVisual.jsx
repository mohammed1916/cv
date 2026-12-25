const css = `
.ov2659 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2659 svg { width: 100%; max-width: 420px; height: auto; }
.ov2659 .box { fill: var(--surface2); stroke: var(--border); }
.ov2659 .hi { fill: var(--primary); opacity: 0.35; }
.ov2659 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2659 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2659 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2659-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2659-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2659 .move { animation: ov2659-a 4s ease-in-out infinite; }
.ov2659 .pulse { animation: ov2659-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2659 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2659" role="img" aria-label="Circle of numbers removed in order from the smallest">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="64" r="44" fill="none" stroke="var(--border)" strokeWidth="2" />
        {[3,1,4,2].map((v,i)=>{const a=i*Math.PI/2-Math.PI/2; const x=160+44*Math.cos(a), y=64+44*Math.sin(a); return <circle key={i} cx={x} cy={y} r="12" className={v===1?"hi":"box"} />})}
        <text className="pulse dim" x="160" y="124">cost depends on how far the rotation moves</text>
      </svg>
      <p className="cap">Remove the smallest value each step, paying by rotation</p>
    </div>
  )
}
