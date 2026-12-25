const css = `
.ov2613 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2613 svg { width: 100%; max-width: 420px; height: auto; }
.ov2613 .box { fill: var(--surface2); stroke: var(--border); }
.ov2613 .hi { fill: var(--primary); opacity: 0.35; }
.ov2613 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2613 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2613 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2613-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2613-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2613 .move { animation: ov2613-a 4s ease-in-out infinite; }
.ov2613 .pulse { animation: ov2613-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2613 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2613" role="img" aria-label="Points with the nearest and farthest pairs joined">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[40,70],[70,40],[220,30],[270,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="8" className="hi" />)}
        <line x1="40" y1="70" x2="70" y2="40" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <line x1="40" y1="70" x2="270" y2="100" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 3" className="pulse" />
        <text className="dim" x="160" y="124">shortest and longest pair</text>
      </svg>
      <p className="cap">Find the closest and farthest point pairs</p>
    </div>
  )
}
