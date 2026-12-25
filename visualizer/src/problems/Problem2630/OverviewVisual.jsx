const css = `
.ov2630 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2630 svg { width: 100%; max-width: 420px; height: auto; }
.ov2630 .box { fill: var(--surface2); stroke: var(--border); }
.ov2630 .hi { fill: var(--primary); opacity: 0.35; }
.ov2630 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2630 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2630 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2630-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2630-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2630 .move { animation: ov2630-a 4s ease-in-out infinite; }
.ov2630 .pulse { animation: ov2630-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2630 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2630" role="img" aria-label="Argument chain nested into a lookup tree">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2].map(i=><g key={i}><rect className="box" x={40+i*80} y="30" width="60" height="30" rx="6" /><text x={70+i*80} y="45">{"arg"+(i+1)}</text>{i<2&&<line x1={100+i*80} y1="45" x2={120+i*80} y2="45" stroke="var(--primary)" strokeWidth="2" className="pulse" />}</g>)}
        <text className="dim" x="160" y="100">each argument is a branch of the tree</text>
      </svg>
      <p className="cap">Memoize with argument identity, using a tree of lookups</p>
    </div>
  )
}
