const css = `
.ov2646 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2646 svg { width: 100%; max-width: 420px; height: auto; }
.ov2646 .box { fill: var(--surface2); stroke: var(--border); }
.ov2646 .hi { fill: var(--primary); opacity: 0.35; }
.ov2646 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2646 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2646 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2646-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2646-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2646 .move { animation: ov2646-a 4s ease-in-out infinite; }
.ov2646 .pulse { animation: ov2646-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2646 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2646" role="img" aria-label="Tree with trips and price halving on some nodes">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="24" x2="90" y2="66" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="24" x2="230" y2="66" stroke="var(--border)" strokeWidth="2" />
        {[[160,24],[90,66],[230,66]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="12" className={i===0?"hi":"box"} />)}
        <text className="pulse dim" x="160" y="118">trips pay the price along their path</text>
      </svg>
      <p className="cap">Choose prices on tree nodes to minimise total trip cost</p>
    </div>
  )
}
