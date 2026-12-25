const css = `
.ov2558 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2558 svg { width: 100%; max-width: 420px; height: auto; }
.ov2558 .box { fill: var(--surface2); stroke: var(--border); }
.ov2558 .hi { fill: var(--primary); opacity: 0.35; }
.ov2558 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2558 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2558 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2558-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2558-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2558 .move { animation: ov2558-a 4s ease-in-out infinite; }
.ov2558 .pulse { animation: ov2558-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2558 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2558" role="img" aria-label="Piles of gifts shrinking each second">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[25,9,16].map((v,i)=><g key={i}><rect className={i===0?"hi":"box"} x={50+i*70} y={100-v*2} width="44" height={v*2} rx="5" /><text x={72+i*70} y="112">{v}</text></g>)}
        <text className="pulse dim" x="160" y="22">take the largest pile, shrink it</text>
      </svg>
      <p className="cap">Each second take the largest pile and leave its floor square root</p>
    </div>
  )
}
