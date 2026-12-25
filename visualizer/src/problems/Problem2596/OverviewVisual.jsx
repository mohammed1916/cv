const css = `
.ov2596 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2596 svg { width: 100%; max-width: 420px; height: auto; }
.ov2596 .box { fill: var(--surface2); stroke: var(--border); }
.ov2596 .hi { fill: var(--primary); opacity: 0.35; }
.ov2596 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2596 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2596 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2596-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2596-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2596 .move { animation: ov2596-a 4s ease-in-out infinite; }
.ov2596 .pulse { animation: ov2596-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2596 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2596" role="img" aria-label="Knight jumps on a small board connecting numbers in order">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(r=>[0,1,2,3].map(c=><rect key={r+"-"+c} className={(r+c)%2?"hi":"box"} x={60+c*32} y={12+r*26} width="28" height="22" rx="3" />))}
        <path className="pulse" d="M74 23 L138 49 L106 75" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="124">each move must be an L-shaped knight jump</text>
      </svg>
      <p className="cap">Check if a grid is a valid knight's tour from the corner</p>
    </div>
  )
}
