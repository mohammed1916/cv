const css = `
.ov2672 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2672 svg { width: 100%; max-width: 420px; height: auto; }
.ov2672 .box { fill: var(--surface2); stroke: var(--border); }
.ov2672 .hi { fill: var(--primary); opacity: 0.35; }
.ov2672 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2672 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2672 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2672-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2672-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2672 .move { animation: ov2672-a 4s ease-in-out infinite; }
.ov2672 .pulse { animation: ov2672-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2672 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2672" role="img" aria-label="Row of cells coloured and the matching neighbours">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,2,0,2].map((c,i)=><rect key={i} className={i<2?"hi":"box"} x={22+i*70} y="40" width="56" height="34" rx="6" />)}
        <text className="pulse dim" x="160" y="108">count equal neighbours after each colour</text>
      </svg>
      <p className="cap">Count adjacent equal-colour pairs after each query</p>
    </div>
  )
}
