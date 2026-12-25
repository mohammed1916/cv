const css = `
.ov2580 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2580 svg { width: 100%; max-width: 420px; height: auto; }
.ov2580 .box { fill: var(--surface2); stroke: var(--border); }
.ov2580 .hi { fill: var(--primary); opacity: 0.35; }
.ov2580 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2580 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2580 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2580-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2580-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2580 .move { animation: ov2580-a 4s ease-in-out infinite; }
.ov2580 .pulse { animation: ov2580-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2580 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2580" role="img" aria-label="Overlapping ranges joined so they stay together">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[10,40],[30,60],[80,100]].map(([a,b],i)=><rect key={i} className={i===2?"box":"hi"} x={20+a*2} y={20+i*32} width={(b-a)*2} height="20" rx="4" />)}
        <text className="dim" x="160" y="122">overlapping ranges share a group</text>
      </svg>
      <p className="cap">Count ways to split ranges into two groups where overlaps share</p>
    </div>
  )
}
