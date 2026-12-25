const css = `
.ov2542 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2542 svg { width: 100%; max-width: 420px; height: auto; }
.ov2542 .box { fill: var(--surface2); stroke: var(--border); }
.ov2542 .hi { fill: var(--primary); opacity: 0.35; }
.ov2542 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2542 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2542 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2542-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2542-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2542 .move { animation: ov2542-a 4s ease-in-out infinite; }
.ov2542 .pulse { animation: ov2542-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2542 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2542" role="img" aria-label="Pairs of values with a chosen subset highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[4,2],[7,5],[3,1]].map(([a,b],i)=><g key={i}><rect className={i!==1?"hi":"box"} x={30+i*90} y="30" width="60" height="50" rx="6" /><text x={60+i*90} y="48">{a}</text><text className="dim" x={60+i*90} y="66">{b}</text></g>)}
        <text className="pulse dim" x="160" y="112">sum of the first column times the minimum second</text>
      </svg>
      <p className="cap">Pick k indices maximising sum times the smallest second value</p>
    </div>
  )
}
