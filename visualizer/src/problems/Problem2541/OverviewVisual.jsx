const css = `
.ov2541 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2541 svg { width: 100%; max-width: 420px; height: auto; }
.ov2541 .box { fill: var(--surface2); stroke: var(--border); }
.ov2541 .hi { fill: var(--primary); opacity: 0.35; }
.ov2541 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2541 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2541 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2541-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2541-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2541 .move { animation: ov2541-a 4s ease-in-out infinite; }
.ov2541 .pulse { animation: ov2541-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2541 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2541" role="img" aria-label="Two arrays linked by k steps">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,8,1].map((v,i)=><g key={i}><rect className="box" x={28+i*60} y="20" width="44" height="26" rx="5" /><text x={50+i*60} y="33">{v}</text></g>)}
        {[5,12,4].map((v,i)=><g key={i}><rect className="box" x={28+i*60} y="82" width="44" height="26" rx="5" /><text x={50+i*60} y="95">{v}</text></g>)}
        <line className="pulse" x1="72" y1="46" x2="72" y2="80" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">each move shifts a value by k</text>
      </svg>
      <p className="cap">Pair up elements with steps of k to make two arrays equal</p>
    </div>
  )
}
