const css = `
.ov2503 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2503 svg { width: 100%; max-width: 420px; height: auto; }
.ov2503 .box { fill: var(--surface2); stroke: var(--border); }
.ov2503 .hi { fill: var(--primary); opacity: 0.35; }
.ov2503 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2503 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2503 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2503-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2503-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2503 .move { animation: ov2503-a 4s ease-in-out infinite; }
.ov2503 .pulse { animation: ov2503-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2503 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2503" role="img" aria-label="Grid of values with cells below a query threshold highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {Array.from({length:12},(_,i)=>{const v=[1,3,0,2,5,4,1,6,2,0,3,4][i]; return <g key={i}><rect className={v<3?"hi":"box"} x={24+(i%4)*68} y={18+Math.floor(i/4)*34} width="58" height="28" rx="5" /><text x={53+(i%4)*68} y={32+Math.floor(i/4)*34}>{v}</text></g>})}
        <text className="pulse dim" x="160" y="124">grow the region as the query value rises</text>
      </svg>
      <p className="cap">Count cells reachable from the corner below each query value</p>
    </div>
  )
}
