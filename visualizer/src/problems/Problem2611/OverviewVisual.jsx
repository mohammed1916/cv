const css = `
.ov2611 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2611 svg { width: 100%; max-width: 420px; height: auto; }
.ov2611 .box { fill: var(--surface2); stroke: var(--border); }
.ov2611 .hi { fill: var(--primary); opacity: 0.35; }
.ov2611 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2611 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2611 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2611-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2611-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2611 .move { animation: ov2611-a 4s ease-in-out infinite; }
.ov2611 .pulse { animation: ov2611-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2611 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2611" role="img" aria-label="Two mice choosing cheese with rewards">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[4,1],[3,2],[2,3]].map(([a,b],i)=><g key={i}><rect className="box" x={40+i*72} y="24" width="54" height="34" rx="6" /><text x={67+i*72} y="41">{a+"/"+b}</text></g>)}
        <text className="pulse dim" x="160" y="104">the bigger gain eats each cheese</text>
      </svg>
      <p className="cap">Mice take cheese by reward difference, with exactly k for the first mouse</p>
    </div>
  )
}
