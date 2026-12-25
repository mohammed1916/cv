const css = `
.ov2536 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2536 svg { width: 100%; max-width: 420px; height: auto; }
.ov2536 .box { fill: var(--surface2); stroke: var(--border); }
.ov2536 .hi { fill: var(--primary); opacity: 0.35; }
.ov2536 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2536 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2536 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2536-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2536-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2536 .move { animation: ov2536-a 4s ease-in-out infinite; }
.ov2536 .pulse { animation: ov2536-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2536 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2536" role="img" aria-label="Grid with a square block lit up by a query">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {Array.from({length:12},(_,i)=><rect key={i} className={(i%4)>0&&(i%4)<3&&i>3&&i<9?"hi":"box"} x={40+(i%4)*52} y={16+Math.floor(i/4)*30} width="44" height="24" rx="3" />)}
        <rect className="pulse" x="88" y="46" width="104" height="54" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="124">add one to every cell in the block</text>
      </svg>
      <p className="cap">Each query adds one to a square block of the grid</p>
    </div>
  )
}
