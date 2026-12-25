const css = `
.ov2660 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2660 svg { width: 100%; max-width: 420px; height: auto; }
.ov2660 .box { fill: var(--surface2); stroke: var(--border); }
.ov2660 .hi { fill: var(--primary); opacity: 0.35; }
.ov2660 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2660 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2660 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2660-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2660-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2660 .move { animation: ov2660-a 4s ease-in-out infinite; }
.ov2660 .pulse { animation: ov2660-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2660 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2660" role="img" aria-label="Two score rows compared turn by turn">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[10,7],[4,6]].map(([a,b],r)=>[a,b].map((v,c)=><rect key={r+"-"+c} className={c===r?"hi":"box"} x={70+c*80} y={20+r*40} width="50" height="30" rx="5" />))}
        <text className="pulse dim" x="160" y="122">doubled after a recent strike</text>
      </svg>
      <p className="cap">Score a bowling pair with strike bonus, decide the winner</p>
    </div>
  )
}
