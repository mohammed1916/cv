const css = `
.ov2602 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2602 svg { width: 100%; max-width: 420px; height: auto; }
.ov2602 .box { fill: var(--surface2); stroke: var(--border); }
.ov2602 .hi { fill: var(--primary); opacity: 0.35; }
.ov2602 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2602 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2602 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2602-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2602-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2602 .move { animation: ov2602-a 4s ease-in-out infinite; }
.ov2602 .pulse { animation: ov2602-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2602 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2602" role="img" aria-label="Array values raised or lowered to a query value">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,5,9].map((v,i)=><g key={i}><rect className="box" x={40+i*80} y={80-v*4} width="50" height={v*4} rx="5" /></g>)}
        <line className="pulse" x1="20" y1="58" x2="300" y2="58" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 4" />
        <text className="dim" x="160" y="120">cost to pull every bar to one level</text>
      </svg>
      <p className="cap">Make all array elements equal with increments, for each query</p>
    </div>
  )
}
