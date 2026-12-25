const css = `
.ov2497 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2497 svg { width: 100%; max-width: 420px; height: auto; }
.ov2497 .box { fill: var(--surface2); stroke: var(--border); }
.ov2497 .hi { fill: var(--primary); opacity: 0.35; }
.ov2497 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2497 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2497 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2497-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2497-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2497 .move { animation: ov2497-a 4s ease-in-out infinite; }
.ov2497 .pulse { animation: ov2497-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2497 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2497" role="img" aria-label="Star centred on a node with up to k leaves">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="62" r="18" fill="var(--primary)" opacity="0.4" stroke="var(--primary)" />
        <text x="160" y="62">c</text>
        {[[60,20],[260,20],[60,104],[260,104],[160,12]].map(([x,y],i)=><g key={i}><line x1="160" y1="62" x2={x} y2={y} stroke="var(--border)" strokeWidth="2" className="pulse" /><circle cx={x} cy={y} r="11" className="box" /></g>)}
        <text className="dim" x="160" y="126">take the k edges with the best sum</text>
      </svg>
      <p className="cap">Pick a centre node and its best neighbours, up to k edges</p>
    </div>
  )
}
