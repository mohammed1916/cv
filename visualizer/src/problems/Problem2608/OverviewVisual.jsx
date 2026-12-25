const css = `
.ov2608 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2608 svg { width: 100%; max-width: 420px; height: auto; }
.ov2608 .box { fill: var(--surface2); stroke: var(--border); }
.ov2608 .hi { fill: var(--primary); opacity: 0.35; }
.ov2608 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2608 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2608 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2608-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2608-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2608 .move { animation: ov2608-a 4s ease-in-out infinite; }
.ov2608 .pulse { animation: ov2608-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2608 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2608" role="img" aria-label="Graph with a short loop highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[60,30],[160,18],[260,40],[90,100],[230,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" className="box" />)}
        <path className="pulse" d="M60 30 L160 18 L260 40 L230 100 L90 100 Z" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="124">find the smallest loop, or none</text>
      </svg>
      <p className="cap">Shortest cycle length in an undirected graph</p>
    </div>
  )
}
