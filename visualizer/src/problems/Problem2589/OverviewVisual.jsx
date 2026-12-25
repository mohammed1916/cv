const css = `
.ov2589 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2589 svg { width: 100%; max-width: 420px; height: auto; }
.ov2589 .box { fill: var(--surface2); stroke: var(--border); }
.ov2589 .hi { fill: var(--primary); opacity: 0.35; }
.ov2589 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2589 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2589 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2589-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2589-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2589 .move { animation: ov2589-a 4s ease-in-out infinite; }
.ov2589 .pulse { animation: ov2589-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2589 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2589" role="img" aria-label="Task intervals on a timeline with chosen points">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[10,50,"a"],[30,80,"b"]].map(([s,e,n],i)=><g key={n}><rect className="box" x={s} y={24+i*30} width={e-s} height="20" rx="4" /></g>)}
        {[40,70].map((x,i)=><circle key={i} cx={x} cy="90" r="6" className="hi" />)}
        <text className="dim" x="160" y="122">choose few points that hit every task</text>
      </svg>
      <p className="cap">Find the fewest time points needed to finish all tasks</p>
    </div>
  )
}
