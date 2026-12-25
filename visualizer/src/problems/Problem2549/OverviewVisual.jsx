const css = `
.ov2549 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2549 svg { width: 100%; max-width: 420px; height: auto; }
.ov2549 .box { fill: var(--surface2); stroke: var(--border); }
.ov2549 .hi { fill: var(--primary); opacity: 0.35; }
.ov2549 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2549 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2549 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2549-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2549-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2549 .move { animation: ov2549-a 4s ease-in-out infinite; }
.ov2549 .pulse { animation: ov2549-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2549 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2549" role="img" aria-label="Board numbers growing as new values are added">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[5,10,20,25].map((v,i)=><g key={i}><circle cx={44+i*70} cy="56" r="20" className={i===3?"hi":"box"} /><text x={44+i*70} y="56">{v}</text></g>)}
        <text className="pulse dim" x="160" y="106">new values join the board each round</text>
        <text className="dim" x="160" y="122">count the unique numbers at the end</text>
      </svg>
      <p className="cap">Keep adding values that appear and count the distinct numbers</p>
    </div>
  )
}
