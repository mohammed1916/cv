const css = `
.ov2571 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2571 svg { width: 100%; max-width: 420px; height: auto; }
.ov2571 .box { fill: var(--surface2); stroke: var(--border); }
.ov2571 .hi { fill: var(--primary); opacity: 0.35; }
.ov2571 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2571 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2571 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2571-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2571-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2571 .move { animation: ov2571-a 4s ease-in-out infinite; }
.ov2571 .pulse { animation: ov2571-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2571 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2571" role="img" aria-label="Number reduced to zero with power-of-two steps">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[32,8,2,1].map((v,i)=><g key={i}><rect className="box" x={22+i*72} y="34" width="58" height="34" rx="6" /><text x={51+i*72} y="51">{v}</text></g>)}
        <text className="pulse dim" x="160" y="104">choose steps that reach zero fastest</text>
      </svg>
      <p className="cap">Reduce an integer to zero by adding or subtracting powers of two</p>
    </div>
  )
}
