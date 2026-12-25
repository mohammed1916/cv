const css = `
.ov2581 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2581 svg { width: 100%; max-width: 420px; height: auto; }
.ov2581 .box { fill: var(--surface2); stroke: var(--border); }
.ov2581 .hi { fill: var(--primary); opacity: 0.35; }
.ov2581 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2581 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2581 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2581-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2581-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2581 .move { animation: ov2581-a 4s ease-in-out infinite; }
.ov2581 .pulse { animation: ov2581-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2581 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2581" role="img" aria-label="Tree with candidate roots highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="24" x2="100" y2="66" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="24" x2="220" y2="66" stroke="var(--border)" strokeWidth="2" /><line x1="100" y1="66" x2="70" y2="110" stroke="var(--border)" strokeWidth="2" />
        {[[160,24],[100,66],[220,66],[70,110]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="12" className={i%2?"box":"hi"} />)}
        <text className="pulse dim" x="160" y="8">which root gives enough correct guesses</text>
      </svg>
      <p className="cap">Count nodes that could be the root given guessed edges</p>
    </div>
  )
}
