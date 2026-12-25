const css = `
.ov2674 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2674 svg { width: 100%; max-width: 420px; height: auto; }
.ov2674 .box { fill: var(--surface2); stroke: var(--border); }
.ov2674 .hi { fill: var(--primary); opacity: 0.35; }
.ov2674 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2674 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2674 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2674-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2674-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2674 .move { animation: ov2674-a 4s ease-in-out infinite; }
.ov2674 .pulse { animation: ov2674-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2674 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2674" role="img" aria-label="Ring of nodes cut into two halves">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="64" r="44" fill="none" stroke="var(--border)" strokeWidth="2" />
        {[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3; const x=160+44*Math.cos(a), y=64+44*Math.sin(a); return <circle key={i} cx={x} cy={y} r="8" className={i<3?"hi":"box"} />})}
        <line className="pulse" x1="160" y1="16" x2="160" y2="112" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="124">two rings of near-equal size</text>
      </svg>
      <p className="cap">Split a circular list into two circular lists of nearly equal length</p>
    </div>
  )
}
