const css = `
.ov2592 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2592 svg { width: 100%; max-width: 420px; height: auto; }
.ov2592 .box { fill: var(--surface2); stroke: var(--border); }
.ov2592 .hi { fill: var(--primary); opacity: 0.35; }
.ov2592 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2592 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2592 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2592-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2592-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2592 .move { animation: ov2592-a 4s ease-in-out infinite; }
.ov2592 .pulse { animation: ov2592-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2592 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2592" role="img" aria-label="Array values swapped with larger ones">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[2,5],[4,7],[1,3]].map(([a,b],i)=><g key={i}><rect className="box" x={40+i*80} y="20" width="44" height="28" rx="5" /><text x={62+i*80} y="34">{a}</text><rect className="hi" x={40+i*80} y="66" width="44" height="28" rx="5" /><text x={62+i*80} y="80">{b}</text></g>)}
        <text className="dim" x="160" y="120">top row original, bottom row a larger pick</text>
      </svg>
      <p className="cap">Reorder an array so as many slots as possible beat the original</p>
    </div>
  )
}
