const css = `
.ov2662 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2662 svg { width: 100%; max-width: 420px; height: auto; }
.ov2662 .box { fill: var(--surface2); stroke: var(--border); }
.ov2662 .hi { fill: var(--primary); opacity: 0.35; }
.ov2662 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2662 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2662 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2662-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2662-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2662 .move { animation: ov2662-a 4s ease-in-out infinite; }
.ov2662 .pulse { animation: ov2662-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2662 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2662" role="img" aria-label="Grid route with a shortcut road between two cells">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[40,60],[120,30],[200,30],[270,70]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="12" className={i===0||i===3?"hi":"box"} />)}
        <path className="pulse" d="M52 60 Q 120 5 200 30" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 3" />
        <text className="dim" x="160" y="118">take a special road when cheaper</text>
      </svg>
      <p className="cap">Cheapest path using special roads for shortcuts</p>
    </div>
  )
}
