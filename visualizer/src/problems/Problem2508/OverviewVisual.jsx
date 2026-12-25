const css = `
.ov2508 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2508 svg { width: 100%; max-width: 420px; height: auto; }
.ov2508 .box { fill: var(--surface2); stroke: var(--border); }
.ov2508 .hi { fill: var(--primary); opacity: 0.35; }
.ov2508 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2508 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2508 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2508-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2508-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2508 .move { animation: ov2508-a 4s ease-in-out infinite; }
.ov2508 .pulse { animation: ov2508-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2508 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2508" role="img" aria-label="Graph with odd-degree nodes paired by new dashed edges">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[60,30],[160,20],[260,40],[60,100],[260,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="13" className={i%2?"hi":"box"} />)}
        <line x1="60" y1="30" x2="160" y2="20" stroke="var(--border)" strokeWidth="2" />
        <line x1="60" y1="100" x2="260" y2="100" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 4" className="pulse" />
        <text className="dim" x="160" y="124">odd nodes are paired up by new edges</text>
      </svg>
      <p className="cap">Add at most two edges to make every node degree even</p>
    </div>
  )
}
