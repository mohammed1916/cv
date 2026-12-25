const css = `
.ov2642 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2642 svg { width: 100%; max-width: 420px; height: auto; }
.ov2642 .box { fill: var(--surface2); stroke: var(--border); }
.ov2642 .hi { fill: var(--primary); opacity: 0.35; }
.ov2642 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2642 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2642 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2642-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2642-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2642 .move { animation: ov2642-a 4s ease-in-out infinite; }
.ov2642 .pulse { animation: ov2642-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2642 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2642" role="img" aria-label="Directed weighted edges with a shortest route">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[40,60],[140,24],[240,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="14" className="box" />)}
        <line x1="54" y1="56" x2="126" y2="30" stroke="var(--border)" strokeWidth="2" /><line x1="154" y1="30" x2="226" y2="56" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <text className="dim" x="160" y="116">add edges, then ask for the cheapest route</text>
      </svg>
      <p className="cap">Design a weighted directed graph with shortest path queries</p>
    </div>
  )
}
